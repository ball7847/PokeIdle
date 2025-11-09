// 이 파일은 PokeIdle 게임의 모험 및 전투 관련 로직을 담당하는 모듈입니다.
// script.js에서 'initializeAdventure' 함수를 호출하여 모듈을 초기화하고 사용합니다.

/**
 * 모험 모듈을 초기화하는 메인 함수입니다.
 * script.js로부터 게임의 전반적인 상태(state), DOM 요소, 헬퍼 함수 등을 담은 context 객체를 전달받습니다.
 * @param {object} context - 게임의 핵심 요소들을 담고 있는 객체
 * @returns {object} - 외부에서 호출할 수 있는 함수들(renderAreas, stopAdventure)을 담은 객체
 */
export function initializeAdventure(context) {
    // context 객체에서 필요한 요소들을 추출하여 변수에 할당합니다.
    const { 
        state,
        domElements,
        helpers,
        allPokemonData,
        allItems
    } = context;

    // --- 모험 지역 렌더링 및 포켓몬 배치 ---

    /**
     * 잠금 해제된 모험 지역 목록을 화면에 렌더링합니다.
     * 'route' 타입의 지역만 표시하며, 각 지역의 모험 상태(모험 중, 대기 중)를 함께 보여줍니다.
     */
    function renderAreas() {
        domElements.areaList.innerHTML = ''; // 기존 목록 초기화
        state.adventure.areas.forEach(area => {
            // 잠금 해제되었고, 타입이 'route'인 지역만 화면에 표시
            if (!area.unlocked || area.type !== 'route') return;

            const areaCard = document.createElement('div');
            areaCard.className = 'area-card';
            areaCard.dataset.areaId = area.id;

            let statusText = '';
            const adventuringPokemon = area.adventuringPokemonId ? state.player.pokemon.find(p => p.id === area.adventuringPokemonId) : null;

            if (adventuringPokemon) {
                // 포켓몬이 모험 중인 경우
                const pokemonData = allPokemonData[adventuringPokemon.id];
                areaCard.classList.add('adventuring');
                statusText = `${pokemonData.name} 모험 중...`;
            } else {
                // 모험 가능한 경우
                statusText = `포켓몬을 보낼 수 있습니다.`;
            }
            areaCard.innerHTML = `<h3>${area.name}</h3><p>${statusText}</p>`;
            domElements.areaList.appendChild(areaCard);
        });
    }

    /**
     * 모험에 보낼 포켓몬을 선택하는 모달 창을 표시합니다.
     * 현재 '휴식 중'이고 기절하지 않은 포켓몬만 선택 가능하도록 표시합니다.
     * @param {string} areaId - 포켓몬을 보낼 지역의 ID
     */
    function showPokemonSelectionModal(areaId) {
        domElements.pokemonSelectionGrid.innerHTML = ''; // 기존 목록 초기화
        state.player.pokemon.forEach(p => {
            const pokemonData = allPokemonData[p.id];
            const card = document.createElement('div');
            card.className = 'selection-card';
            card.dataset.pokemonId = p.id;

            let statusText = `Lv.${p.level} | HP: ${p.currentHp}/${p.maxHp}`;
            // 모험 중이거나 기절한 포켓몬은 선택 불가능하도록 처리
            if (p.status !== 'idle' || p.currentHp === 0) {
                card.classList.add('unavailable');
                statusText = p.status === 'adventuring' ? '모험 중' : '기절';
            }

            card.innerHTML = `<img src="${pokemonData.img}" alt="${pokemonData.name}"><p>${pokemonData.name}</p><p class="selection-status">${statusText}</p>`;
            
            // 선택 가능한 포켓몬 카드에만 클릭 이벤트를 추가
            if (!card.classList.contains('unavailable')) {
                card.addEventListener('click', () => {
                    deployPokemon(p.id, areaId);
                    domElements.pokemonSelectionModal.style.display = 'none'; // 모달 닫기
                });
            }
            domElements.pokemonSelectionGrid.appendChild(card);
        });
        domElements.pokemonSelectionModal.style.display = 'flex'; // 모달 표시
    }

    /**
     * 선택된 포켓몬을 지정된 모험 지역으로 보냅니다.
     * 포켓몬과 지역의 상태를 '모험 중'으로 변경하고, 모험을 시작합니다.
     * @param {number} pokemonId - 모험을 떠날 포켓몬의 ID
     * @param {string} areaId - 모험을 시작할 지역의 ID
     */
    function deployPokemon(pokemonId, areaId) {
        const pokemon = state.player.pokemon.find(p => p.id === pokemonId);
        const area = state.adventure.areas.find(a => a.id === areaId);

        // 예외 처리: 포켓몬이나 지역이 없거나, 포켓몬이 휴식 중이 아니거나, 지역에 이미 다른 포켓몬이 있는 경우
        if (!pokemon || !area || pokemon.status !== 'idle' || area.adventuringPokemonId) return;

        // 상태 변경
        pokemon.status = 'adventuring';
        area.adventuringPokemonId = pokemonId;
        area.adventureState = 'road'; // 초기 모험 상태는 '길'

        const pokemonData = allPokemonData[pokemon.id];
        addLogMessage(`${area.name}으로 모험을 출발합니다.`, area);
        addLogMessage(`${state.player.name}: 가랏! ${pokemonData.name}!`, area);

        startAdventure(area.id); // 모험 시작
        renderAreas(); // 지역 목록 UI 업데이트
        helpers.renderMyPokemonGrid(); // 내 포켓몬 목록 UI 업데이트
    }

    // --- 모험 진행 및 이벤트 처리 ---

    /**
     * 특정 지역에서의 모험을 시작합니다.
     * 주기적으로 `handleAdventureEvent` 함수를 호출하여 모험 이벤트를 발생시킵니다.
     * @param {string} areaId - 모험을 시작할 지역의 ID
     */
    function startAdventure(areaId) {
        const area = state.adventure.areas.find(a => a.id === areaId);
        if (!area) return;
        // 3초마다 handleAdventureEvent 함수를 실행하는 인터벌을 설정하고, ID를 저장
        state.adventure.progressIntervals[areaId] = setInterval(() => handleAdventureEvent(areaId), 3000);
    }

    /**
     * 모험 중에 발생하는 무작위 이벤트를 처리합니다.
     * 현재 모험 상태('road' 또는 'bush')에 따라 다른 종류의 이벤트(전투, 아이템 발견 등)가 발생합니다.
     * @param {string} areaId - 이벤트가 발생한 지역의 ID
     */
    function handleAdventureEvent(areaId) {
        const area = state.adventure.areas.find(a => a.id === areaId);
        // 모험 중인 포켓몬이 없으면 모험을 중단
        if (!area || !area.adventuringPokemonId) {
            stopAdventure(areaId);
            return;
        }

        // 상록숲 특별 이벤트 처리
        if (area.id === 'viridian-forest' && !area.escapedMaze) {
            if (Math.random() < 0.01) { // 1% 확률로 미로 탈출 이벤트 발생
                area.escapedMaze = true;
                let logMsg = "미로 같은 숲을 빠져나왔다. 숲의 구조가 눈에 익어간다...";

                // 회색시티 잠금 해제 로직
                if (area.unlocks && area.unlocks.town) {
                    const unlockedTown = state.adventure.areas.find(a => a.id === area.unlocks.town);
                    if (unlockedTown && !unlockedTown.unlocked) {
                        unlockedTown.unlocked = true;
                        state.player.currentLocationId = unlockedTown.id; // 플레이어 위치를 새 마을로 변경
                        logMsg += `
새로운 마을: ${unlockedTown.name}(으)로 이동했습니다!`;
                    }
                }
                addLogMessage(logMsg, area);
                
                // UI 업데이트
                helpers.updateFlyTabState();
                helpers.renderCurrentTown(); // 현재 마을 이름으로 탭 업데이트
                helpers.renderFlyLocations();
                renderAdventureScreen(area);
                return; // 이벤트 발생 시 다른 이벤트는 처리하지 않음
            }
        }

        const rand = Math.random(); // 0과 1 사이의 난수 생성

        if (area.id === 'route-22' && !area.rivalDefeated) {
            // 22번 도로에서 라이벌이 아직 격파되지 않았다면 라이벌 전투 우선
            if (rand < 0.5) startBattle(area, 'rival'); // 50% 확률로 라이벌과 전투
            else if (rand < 0.8) addLogMessage('계속해서 길을 걷습니다...', area); // 30% 확률로 아무 일도 없음
            else findItem(area); // 20% 확률로 아이템 발견
        } else if (area.adventureState === 'road') {
            // '길' 상태일 때의 이벤트 분기
            if (rand < 0.4) setAdventureState(area, 'bush'); // 40% 확률로 수풀로 들어감
            else if (rand < 0.7) addLogMessage('계속해서 길을 걷습니다...', area); // 30% 확률로 아무 일도 없음
            else if (rand < 0.9) startBattle(area, 'trainer'); // 20% 확률로 트레이너와 전투
            else findItem(area); // 10% 확률로 아이템 발견
        } else if (area.adventureState === 'bush') {
            // '수풀' 상태일 때의 이벤트 분기
            if (rand < 0.5) startBattle(area, 'wild'); // 50% 확률로 야생 포켓몬과 전투
            else if (rand < 0.7) startBattle(area, 'trainer'); // 20% 확률로 트레이너와 전투
            else if (rand < 0.9) setAdventureState(area, 'road'); // 20% 확률로 길로 나옴
            else findItem(area); // 10% 확률로 아이템 발견
        }
        renderAdventureScreen(area); // 모험 화면 UI 업데이트
    }

    /**
     * 모험 상태(길, 수풀)를 변경하고 로그 메시지를 추가합니다.
     * @param {object} area - 상태를 변경할 지역 객체
     * @param {string} newState - 새로운 모험 상태 ('road' 또는 'bush')
     */
    function setAdventureState(area, newState) {
        area.adventureState = newState;
        addLogMessage(newState === 'bush' ? '수풀 속으로 들어갔습니다.' : '다시 길로 나왔습니다.', area);
    }

    /**
     * 모험 중 아이템을 발견하는 이벤트를 처리합니다.
     * @param {object} area - 아이템을 발견한 지역 객체
     */
    function findItem(area) {
        const itemIds = Object.keys(allItems);
        const randomItemId = itemIds[Math.floor(Math.random() * itemIds.length)];
        const itemData = allItems[randomItemId];

        // 인벤토리에 이미 있는 아이템인지 확인
        let playerItem = state.player.inventory.find(i => i.itemId == randomItemId);
        if (playerItem) {
            playerItem.quantity++; // 있으면 수량 증가
        } else {
            state.player.inventory.push({ itemId: randomItemId, quantity: 1 }); // 없으면 새로 추가
        }
        addLogMessage(`${itemData.name} 아이템을 주웠습니다!`, area);
    }

    // --- 전투 로직 ---

    /**
     * 전투를 시작하고 결과를 처리합니다.
     * @param {object} area - 전투가 발생한 지역 객체
     * @param {string} opponentType - 상대의 종류 ('wild', 'trainer', 'rival')
     */
    function startBattle(area, opponentType) {
        const pokemon = state.player.pokemon.find(p => p.id === area.adventuringPokemonId);
        const pokemonData = allPokemonData[pokemon.id];
        
        let opponentId;
        let opponentName;
        let earnedMoney = 0;
        let gainedExp = 0;
        let logMsg = '';

        if (opponentType === 'trainer') {
            opponentId = 2; // 임시: 트레이너는 파이리
            opponentName = '트레이너';
            earnedMoney = 50 * pokemon.level;
        } else if (opponentType === 'wild') {
            opponentId = 6; // 임시: 야생은 꼬렛
            opponentName = '야생 포켓몬';
            earnedMoney = 10 * pokemon.level;
        } else if (opponentType === 'rival') {
            opponentId = 4; // 임시: 라이벌은 피카츄
            opponentName = '라이벌';
            earnedMoney = 100 * pokemon.level; // 라이벌 승리 시 더 많은 돈
        }

        const opponentPokemon = { id: opponentId, level: pokemon.level }; // 상대 레벨은 내 포켓몬과 동일
        helpers.calculateAllStats(opponentPokemon); // 상대 포켓몬 능력치 계산
        area.opponent = { ...opponentPokemon, currentHp: opponentPokemon.maxHp }; // 상대 포켓몬 정보 저장

        addLogMessage(`${opponentName} ${area.opponent.name}(와)의 전투 시작!`, area);
        renderAdventureScreen(area);

        // 1.5초 후 전투 결과 처리 (자동 전투)
        setTimeout(() => {
            const isWin = Math.random() > 0.4; // 60% 확률로 승리
            if (isWin) {
                // --- 전투 승리 ---
                state.player.money += earnedMoney;

                // 경험치 획득 로직
                const opponentPokemonData = allPokemonData[area.opponent.id];
                let baseExpValue = 0;
                if (opponentPokemonData.expGroup === '빠름') baseExpValue = 100;
                else if (opponentPokemonData.expGroup === '중간') baseExpValue = 150;
                else if (opponentPokemonData.expGroup === '느림') baseExpValue = 200;
                
                const opponentLevel = area.opponent.level;
                const playerLevel = pokemon.level;
                const expMultiplier = Math.pow(((2 * opponentLevel + 10) / (opponentLevel + playerLevel + 10)), 2.5);
                gainedExp = Math.floor((baseExpValue * opponentLevel / 5) * expMultiplier) + 1;

                pokemon.currentExp += gainedExp;
                addLogMessage(`${pokemonData.name}(은)는 ${gainedExp}의 경험치를 얻었다! (현재 경험치: ${pokemon.currentExp}/${pokemon.expToNextLevel})`, area);

                checkLevelUp(pokemon, area); // 레벨업 확인

                logMsg = `전투 승리! ${earnedMoney}원을 얻었다!`;
                
                if (opponentType === 'trainer') {
                    area.trainersDefeated++;
                    logMsg += ` (다음 지역까지의 진행도: ${area.trainersDefeated}/${area.trainersToDefeat})`;
                    
                    // 목표 트레이너 수를 채웠는지 확인
                    if (area.trainersDefeated >= area.trainersToDefeat) {
                        logMsg += `
${area.name}의 모든 트레이너를 이겼습니다!`;
                        // 새로운 지역 잠금 해제 로직
                        if (area.unlocks && typeof area.unlocks === 'object') {
                            // 마을 잠금 해제
                            if (area.unlocks.town) {
                                const unlockedTown = state.adventure.areas.find(a => a.id === area.unlocks.town);
                                if (unlockedTown && !unlockedTown.unlocked) {
                                    unlockedTown.unlocked = true;
                                    state.player.currentLocationId = unlockedTown.id; // 플레이어 위치를 새 마을로 변경
                                    logMsg += `
새로운 마을: ${unlockedTown.name}(으)로 이동했습니다!`;
                                }
                            }
                            // 단일 지역 잠금 해제 (기존 호환성)
                            if (area.unlocks.area) {
                                const unlockedArea = state.adventure.areas.find(a => a.id === area.unlocks.area);
                                if (unlockedArea && !unlockedArea.unlocked) {
                                    unlockedArea.unlocked = true;
                                    logMsg += `
새로운 지역: ${unlockedArea.name}(이)가 잠금 해제되었습니다!`;
                                }
                            }
                            // 여러 지역(배열) 잠금 해제
                            if (Array.isArray(area.unlocks.areas)) {
                                area.unlocks.areas.forEach(areaIdToUnlock => {
                                    const unlockedArea = state.adventure.areas.find(a => a.id === areaIdToUnlock);
                                    if (unlockedArea && !unlockedArea.unlocked) {
                                        unlockedArea.unlocked = true;
                                        logMsg += `
새로운 지역: ${unlockedArea.name}(이)가 잠금 해제되었습니다!`;
                                    }
                                });
                            }

                            // UI 업데이트
                            renderAreas();
                            helpers.updateFlyTabState();
                            helpers.renderCurrentTown(); // 현재 마을 이름으로 탭 업데이트
                            helpers.renderFlyLocations();
                        }
                    }
                } else if (opponentType === 'rival') {
                    area.rivalDefeated = true; // 라이벌 격파 표시
                    logMsg += `
라이벌을 쓰러뜨렸다! 더 이상 22번 도로에서는 라이벌이 나타나지 않을 것이다.`;
                    // 라이벌 격파 시 특별 보상 (예: 아이템)
                    const rareCandy = allItems[3]; // 이상한사탕
                    let playerItem = state.player.inventory.find(i => i.itemId === rareCandy.id);
                    if (playerItem) {
                        playerItem.quantity++;
                    } else {
                        state.player.inventory.push({ itemId: rareCandy.id, quantity: 1 });
                    }
                    logMsg += `
${rareCandy.name}을(를) 얻었다!`;
                }
                addLogMessage(logMsg, area);
                helpers.updateMoneyDisplay();
            } else {
                // --- 전투 패배 ---
                const damage = Math.floor(pokemon.maxHp * (Math.random() * 0.3 + 0.3)); // 최대 체력의 30%~60% 데미지
                pokemon.currentHp = Math.max(0, pokemon.currentHp - damage);
                addLogMessage(`전투 패배... ${damage}의 데미지를 입었다. (HP: ${pokemon.currentHp}/${pokemon.maxHp})`, area);
                
                // HP가 0이 되면 기절 처리
                if (pokemon.currentHp === 0) {
                    pokemon.statusCondition = '기절';
                    addLogMessage(`${pokemonData.name}(이)가 쓰러져 모험을 중단합니다.`, area);
                    stopAdventure(area.id); // 모험 중단
                }
            }
            area.opponent = null; // 전투 종료 후 상대 포켓몬 정보 초기화
            renderAdventureScreen(area);
        }, 1500);
    }

    /**
     * 포켓몬의 레벨업을 확인하고 처리합니다.
     * 경험치가 다음 레벨 경험치보다 많으면 레벨업을 반복합니다.
     * @param {object} pokemon - 레벨업을 확인할 포켓몬 객체
     * @param {object} area - 현재 모험 중인 지역 객체
     */
    function checkLevelUp(pokemon, area) {
        const pokemonData = allPokemonData[pokemon.id];
        while (pokemon.level < 100 && pokemon.currentExp >= pokemon.expToNextLevel) {
            pokemon.currentExp -= pokemon.expToNextLevel; // 다음 레벨 경험치를 빼고 남은 경험치는 유지
            pokemon.level++;
            addLogMessage(`${pokemonData.name}(이)가 레벨 ${pokemon.level}로 올랐다!`, area);
            helpers.calculateAllStats(pokemon); // 레벨업 후 능력치 재계산
            helpers.renderMyPokemonGrid(); // 내 포켓몬 목록 UI 업데이트
            renderAdventureScreen(area); // 모험 화면 UI 업데이트
        }
    }

    // --- 모험 중단 및 귀환 ---

    /**
     * 지정된 지역의 모험 진행 인터벌을 중단합니다.
     * @param {string} areaId - 모험을 중단할 지역의 ID
     */
    function stopAdventure(areaId) {
        if (state.adventure.progressIntervals[areaId]) {
            clearInterval(state.adventure.progressIntervals[areaId]);
            delete state.adventure.progressIntervals[areaId];
        }
    }

    /**
     * 모험 중인 포켓몬을 마을로 귀환시킵니다.
     * @param {string} areaId - 귀환할 지역의 ID
     */
    function returnPokemon(areaId) {
        const area = state.adventure.areas.find(a => a.id === areaId);
        if (!area) return;
        const pokemon = state.player.pokemon.find(p => p.id === area.adventuringPokemonId);
        if (pokemon) {
            pokemon.status = 'idle'; // 포켓몬 상태를 '휴식 중'으로 변경
        }
        // 지역 상태 초기화
        area.adventuringPokemonId = null;
        area.adventureState = 'road';
        area.trainersDefeated = 0;

        hideAdventureScreen(); // 모험 화면 숨기기
        renderAreas(); // 지역 목록 UI 업데이트
        helpers.renderMyPokemonGrid(); // 내 포켓몬 목록 UI 업데이트
    }

    // --- 모험 화면 UI 렌더링 ---

    /**
     * 모험 진행 화면을 표시합니다.
     * @param {string} areaId - 표시할 지역의 ID
     */
    function showAdventureScreen(areaId) {
        const area = state.adventure.areas.find(a => a.id === areaId);
        if (!area) return;
        domElements.adventureScreen.dataset.currentAreaId = areaId;
        renderAdventureScreen(area);
        domElements.adventureScreen.style.display = 'flex';
    }

    /**
     * 모험 진행 화면을 숨깁니다.
     */
    function hideAdventureScreen() {
        domElements.adventureScreen.style.display = 'none';
    }

    /**
     * 모험 화면의 내용을 렌더링합니다. (내 포켓몬, 상대 포켓몬, 로그 등)
     * @param {object} area - 렌더링할 지역 객체
     */
    function renderAdventureScreen(area) {
        const pokemon = state.player.pokemon.find(p => p.id === area.adventuringPokemonId);
        if (!pokemon) return;

        const pokemonData = allPokemonData[pokemon.id];
        const hpPercent = (pokemon.currentHp / pokemon.maxHp) * 100;

        // 내 포켓몬 정보 렌더링
        domElements.advMyPokemon.innerHTML = `
            <img src="${pokemonData.img}" style="transform: scaleX(-1);">
            <div class="pokemon-info-box">
                <p>${pokemonData.name} (${pokemon.gender === 'male' ? '♂' : '♀'}) Lv.${pokemon.level}</p>
                <div class="hp-bar-container">
                    <div class="hp-bar-fill" style="width: ${hpPercent}%;"></div>
                </div>
                <p class="hp-text">${pokemon.currentHp} / ${pokemon.maxHp}</p>
            </div>
        `;

        // HP 바 색상 변경
        const hpBarFill = domElements.advMyPokemon.querySelector('.hp-bar-fill');
        hpBarFill.classList.remove('hp-bar-yellow', 'hp-bar-red');
        if (hpPercent <= 20) {
            hpBarFill.classList.add('hp-bar-red');
        } else if (hpPercent <= 50) {
            hpBarFill.classList.add('hp-bar-yellow');
        }

        // 상대 포켓몬 정보 렌더링 (전투 중일 때만)
        if (area.opponent) {
            const opponentData = allPokemonData[area.opponent.id];
            const opponentGenderSymbol = area.opponent.gender === 'male' ? '♂' : '♀';
            const opponentHpPercent = (area.opponent.currentHp / area.opponent.maxHp) * 100;
            domElements.advOpponent.innerHTML = `
                <img src="${opponentData.img}">
                <div class="pokemon-info-box">
                    <p>${opponentData.name} (${opponentGenderSymbol}) Lv.${area.opponent.level}</p>
                    <div class="hp-bar-container">
                        <div class="hp-bar-fill" style="width: ${opponentHpPercent}%;"></div>
                    </div>
                    <p class="hp-text">${area.opponent.currentHp} / ${area.opponent.maxHp}</p>
                </div>
            `;
        } else {
            domElements.advOpponent.innerHTML = '';
        }

        // 로그 렌더링 (최신 10개만)
        domElements.logOutput.innerHTML = '';
        const recentLogs = area.log.slice(-10);
        recentLogs.forEach(entry => {
            const p = document.createElement('p');
            p.textContent = entry.message;
            domElements.logOutput.appendChild(p);
        });
        domElements.logOutput.scrollTop = domElements.logOutput.scrollHeight; // 스크롤을 맨 아래로
    }

    /**
     * 모험 로그에 메시지를 추가합니다.
     * @param {string} message - 추가할 로그 메시지
     * @param {object} area - 로그를 추가할 지역 객체
     */
    function addLogMessage(message, area) {
        const now = new Date();
        const fullMessage = `[${now.toLocaleTimeString()}] ${message}`;
        if (!area.log) area.log = []; // 로그 배열이 없으면 초기화
        area.log.push({ timestamp: now, message: fullMessage });
        if (area.log.length > 200) area.log.shift(); // 로그가 200개를 넘으면 가장 오래된 로그 삭제
    }

    // --- 이벤트 리스너 설정 ---

    // 모험 지역 카드 클릭 이벤트
    domElements.areaList.addEventListener('click', (e) => {
        const areaCard = e.target.closest('.area-card');
        if (!areaCard) return;
        const areaId = areaCard.dataset.areaId;
        const area = state.adventure.areas.find(a => a.id === areaId);
        if (area.adventuringPokemonId) {
            // 이미 모험 중이면 모험 화면 표시
            showAdventureScreen(areaId);
        } else {
            // 아니면 포켓몬 선택 모달 표시
            showPokemonSelectionModal(areaId);
        }
    });

    // 포켓몬 선택 모달 닫기 버튼
    domElements.closePokemonSelectionModalBtn.addEventListener('click', () => domElements.pokemonSelectionModal.style.display = 'none');
    // 모험 화면에서 '돌아와!' 버튼
    domElements.advReturnBtn.addEventListener('click', () => {
        const areaId = domElements.adventureScreen.dataset.currentAreaId;
        if (areaId) returnPokemon(areaId);
    });
    // 모험 화면 닫기 버튼
    domElements.advCloseBtn.addEventListener('click', hideAdventureScreen);

    // script.js에서 호출할 수 있도록 주요 함수들을 반환합니다.
    return {
        renderAreas,
        stopAdventure
    };
}
