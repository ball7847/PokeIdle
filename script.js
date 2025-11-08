// Import game data
import { adventureAreasData } from './game_data.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOMContentLoaded fired.');
    // --- DOM 요소 ---
    const gameContainer = document.getElementById('game-container');
    const tutorialOverlay = document.getElementById('tutorial-overlay');
    const views = document.querySelectorAll('.view');
    const navButtons = document.querySelectorAll('.nav-btn');
    const moneyDisplay = document.getElementById('money-display');

    // 튜토리얼 요소
    const newGameBtn = document.getElementById('new-game-btn');
    const continueGameMenuBtn = document.getElementById('continue-game-menu-btn');
    console.log('newGameBtn:', newGameBtn);
    console.log('continueGameMenuBtn:', continueGameMenuBtn);
    const tutorialScreens = document.querySelectorAll('.tutorial-screen');
    const dialogueText = document.getElementById('dialogue-text');
    const nextDialogueBtn = document.getElementById('next-dialogue-btn');
    const starterSelectionGrid = document.getElementById('starter-selection-grid');
    const characterSprite = document.getElementById('character-sprite'); // Reference to Professor Oak's sprite

    // New elements for continue/load flow
    const continueMenuScreen = document.getElementById('continue-menu-screen');
    const loadLocalDataBtn = document.getElementById('load-local-data-btn');
    const loadExternalDataMenuBtn = document.getElementById('load-external-data-menu-btn');
    const backToStartBtn = document.getElementById('back-to-start-btn');

    const externalLoadScreen = document.getElementById('external-load-screen');
    const loadFromFileBtn = document.getElementById('load-from-file-btn');
    const fileInput = document.getElementById('file-input');
    const loadByPastingBtn = document.getElementById('load-by-pasting-btn');
    const pasteLoadSection = document.getElementById('paste-load-section');
    const pasteDataTextarea = document.getElementById('paste-data-textarea');
    const confirmPasteLoadBtn = document.getElementById('confirm-paste-load-btn');
    const backToContinueMenuBtn = document.getElementById('back-to-continue-menu-btn');

    // Bag tab elements
    const bagSubNavButtons = document.querySelectorAll('#bag-tab-selector .sub-nav-btn');
    const reportSubView = document.getElementById('report-sub-view');
    const trainerSubView = document.getElementById('trainer-sub-view');
    const itemSubView = document.getElementById('item-sub-view');
    const settingsSubView = document.getElementById('settings-sub-view');

    // Report sub-view elements
    const saveToLocalDataBtn = document.getElementById('save-to-local-data-btn');
    const saveToFileBtn = document.getElementById('save-to-file-btn');
    const copyToClipboardBtn = document.getElementById('copy-to-clipboard-btn');
    const loadFromFileBtnReport = document.getElementById('load-from-file-btn-report');
    const fileInputReport = document.getElementById('file-input-report');
    const loadByPastingBtnReport = document.getElementById('load-by-pasting-btn-report');
    const pasteLoadSectionReport = document.getElementById('paste-load-section-report');
    const pasteDataTextareaReport = document.getElementById('paste-data-textarea-report');
    const confirmPasteLoadBtnReport = document.getElementById('confirm-paste-load-btn-report');

    // Trainer sub-view elements
    const trainerNameInput = document.getElementById('trainer-name-input');
    const saveTrainerNameBtn = document.getElementById('save-trainer-name-btn');
    const trainerGenderMaleRadio = document.getElementById('trainer-gender-male');
    const trainerGenderFemaleRadio = document.getElementById('trainer-gender-female');
    const trainerSprite = document.getElementById('trainer-sprite'); // Reference to trainer's sprite
    const playTimeSpan = document.getElementById('play-time');
    const gameProgressSpan = document.getElementById('game-progress');

    // Item sub-view elements
    const inventoryGrid = document.getElementById('inventory-grid');

    // 마을 탭
    const townSubNavButtons = document.querySelectorAll('#town-tab-selector .sub-nav-btn');
    const townSubView = document.getElementById('town-sub-view');
    const flySubView = document.getElementById('fly-sub-view');
    const pokemonCenterBtn = document.getElementById('pokemon-center-btn');
    const friendlyShopBtn = document.getElementById('friendly-shop-btn');
    const flyTabBtn = document.getElementById('fly-tab-btn'); // Reference to the Fly tab button
    const townTabTownBtn = document.getElementById('town-tab-town-btn'); // Reference to the Town tab button

    // 포켓몬 탭
    const subNavButtons = document.querySelectorAll('.sub-nav-btn');
    const subViews = document.querySelectorAll('.sub-view');
    const myPokemonGrid = document.getElementById('my-pokemon-grid');
    const pokedexGrid = document.getElementById('pokedex-grid');
    const pokemonDetailModal = document.getElementById('pokemon-detail-modal');
    const pokemonDetailName = document.getElementById('pokemon-detail-name');
    const pokemonDetailBody = document.getElementById('pokemon-detail-body');
    const closePokemonDetailModalBtn = pokemonDetailModal.querySelector('.close-btn');

    // 모험 탭
    const areaList = document.getElementById('area-list');
    const pokemonSelectionModal = document.getElementById('pokemon-selection-modal');
    const pokemonSelectionGrid = document.getElementById('pokemon-selection-grid');
    const closePokemonSelectionModalBtn = pokemonSelectionModal.querySelector('.close-btn');

    // 모험 화면
    const adventureScreen = document.getElementById('adventure-screen');
    const advMyPokemon = document.getElementById('adv-my-pokemon');
    const advOpponent = document.getElementById('adv-opponent');
    const logOutput = document.getElementById('log-output');
    const advReturnBtn = document.getElementById('modal-return-btn');
    const advCloseBtn = document.getElementById('modal-close-btn');

    // --- 게임 데이터 및 상태 ---
    const SAVE_KEY = 'pokeIdleSaveData'; // localStorage 키

    // --- 성격 데이터 ---
    const natureEffects = {
        "외로움을 타는": { up: "attack", down: "defense" },
        "고집스런": { up: "attack", down: "specialAttack" },
        "개구쟁이같은": { up: "attack", down: "specialDefense" },
        "용감한": { up: "attack", down: "speed" },
        "대담한": { up: "defense", down: "attack" },
        "장난꾸러기같은": { up: "defense", down: "specialAttack" },
        "촐랑거리는": { up: "defense", down: "specialDefense" },
        "무사태평한": { up: "defense", down: "speed" },
        "조심스러운": { up: "specialAttack", down: "attack" },
        "의젓한": { up: "specialAttack", down: "defense" },
        "덜렁거리는": { up: "specialAttack", down: "specialDefense" },
        "냉정한": { up: "specialAttack", down: "speed" },
        "차분한": { up: "specialDefense", down: "attack" },
        "얌전한": { up: "specialDefense", down: "defense" },
        "신중한": { up: "specialDefense", down: "specialAttack" },
        "건방진": { up: "specialDefense", down: "speed" },
        "겁쟁이같은": { up: "speed", down: "attack" },
        "성급한": { up: "speed", down: "defense" },
        "명랑한": { up: "speed", down: "specialAttack" },
        "천진난만한": { up: "speed", down: "specialDefense" },
        "수줍음을 타는": { up: null, down: null }, // 변화없음
        "노력하는": { up: null, down: null }, // 변화없음
        "온순한": { up: null, down: null }, // 변화없음
        "변덕스러운": { up: null, down: null }, // 변화없음
        "성실한": { up: null, down: null }  // 변화없음
    };

    const allNatures = Object.keys(natureEffects);
    const statNames = ["hp", "attack", "defense", "specialAttack", "specialDefense", "speed"];
    const allStatusConditions = ["화상", "독", "맹독", "마비", "잠듦", "얼음", "혼란", "풀죽음", "헤롱헤롱", "소금에 절여짐", "조여짐", "가루가 묻음", "기절"];

    function getDisplayStatus(status) {
        switch (status) {
            case 'idle': return '휴식 중';
            case 'adventuring': return '모험 중';
            default: return status; // Fallback for any other status
        }
    }

    // --- 능력치 계산 함수 ---
    function calculateStat(baseStat, individualValue, level, natureMultiplier = 1) {
        // [{(종족값*2)+개체값}*(레벨/100)+5]*성격보정
        return Math.floor((Math.floor(((baseStat * 2) + individualValue) * level / 100) + 5) * natureMultiplier);
    }

    function calculateMaxHp(baseHp, individualValue, level) {
        // {(종족값*2)+개체값+100}*(레벨/100)+10
        return Math.floor((Math.floor(((baseHp * 2) + individualValue + 100) * level / 100) + 10));
    }

    function getRandomIV() {
        return Math.floor(Math.random() * 32); // 0-31
    }

    function getRandomNature() {
        return allNatures[Math.floor(Math.random() * allNatures.length)];
    }

    function calculateAllStats(pokemon) {
        const pokemonData = allPokemonData[pokemon.id];
        const level = pokemon.level;

        // 개체값 초기화 (없으면 생성)
        if (!pokemon.individualValues) {
            pokemon.individualValues = {
                hp: getRandomIV(),
                attack: getRandomIV(),
                defense: getRandomIV(),
                specialAttack: getRandomIV(),
                specialDefense: getRandomIV(),
                speed: getRandomIV()
            };
        }

        // 성격 초기화 (없으면 생성)
        if (!pokemon.nature) {
            pokemon.nature = getRandomNature();
        }

        // 상태이상 초기화 (없으면 생성)
        if (pokemon.statusCondition === undefined) {
            pokemon.statusCondition = null;
        }

        const natureInfo = natureEffects[pokemon.nature];
        const multipliers = {
            attack: 1,
            defense: 1,
            specialAttack: 1,
            specialDefense: 1,
            speed: 1
        };

        if (natureInfo.up) {
            multipliers[natureInfo.up] = 1.1;
        }
        if (natureInfo.down) {
            multipliers[natureInfo.down] = 0.9;
        }

        // HP 계산
        pokemon.maxHp = calculateMaxHp(pokemonData.baseStats.hp, pokemon.individualValues.hp, level);
        pokemon.currentHp = pokemon.maxHp; // Full HP on calculation

        // 나머지 능력치 계산
        pokemon.attack = calculateStat(pokemonData.baseStats.attack, pokemon.individualValues.attack, level, multipliers.attack);
        pokemon.defense = calculateStat(pokemonData.baseStats.defense, pokemon.individualValues.defense, level, multipliers.defense);
        pokemon.specialAttack = calculateStat(pokemonData.baseStats.specialAttack, pokemon.individualValues.specialAttack, level, multipliers.specialAttack);
        pokemon.specialDefense = calculateStat(pokemonData.baseStats.specialDefense, pokemon.individualValues.specialDefense, level, multipliers.specialDefense);
        pokemon.speed = calculateStat(pokemonData.baseStats.speed, pokemon.individualValues.speed, level, multipliers.speed);
    }

    // 초기 게임 상태
    let state = {
        player: {
            name: '심향', // Default trainer name
            gender: '남', // Default trainer gender
            money: 0,
            pokemon: [],
            inventory: [],
            pokedex: {}
        },
        adventure: {
            areas: JSON.parse(JSON.stringify(adventureAreasData)), // Deep copy
            progressIntervals: {}
        }
    };

    // --- 튜토리얼 로직 ---
    const dialogues = {
        intro: [
            "포켓몬 세계에 온 것을 환영한다. 내 이름은 오박사. 모두가 포켓몬 박사라고 부르지!",
            "이 세계에는 포켓몬스터, 줄여서 포켓몬이라고 불리는 신비한 생명체들이 도처에 살고있다.",
            "...뭐 이 정도는 알고 있겠지. 준비는 되었나!",
            "아차차... 자네는 아직 포켓몬이 없겠군?",
            "이 포켓몬 중 좋아하는 포켓몬을 1마리 데려가려무나."
        ],
        outro: [
            "드디어 이제부터 너만의 이야기가 시작된다!",
            "즐거운 일도 괴로운 일도 한가득 너를 기다리고 있겠지!",
            "꿈과 모험과! 포켓몬스터의 세계로! 레츠 고-!"
        ]
    };
    let currentDialogue = [];
    let dialogueIndex = 0;

    function showTutorialScreen(screenId) {
        tutorialScreens.forEach(screen => screen.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');
    }

    function playDialogue(dialogueKey) {
        currentDialogue = dialogues[dialogueKey];
        dialogueIndex = 0;
        dialogueText.textContent = currentDialogue[dialogueIndex];
        showTutorialScreen('dialogue-screen');
    }

    nextDialogueBtn.addEventListener('click', () => {
        dialogueIndex++;
        if (dialogueIndex < currentDialogue.length) {
            dialogueText.textContent = currentDialogue[dialogueIndex];
        } else {
            if (currentDialogue === dialogues.intro) {
                renderStarterSelection();
                showTutorialScreen('starter-selection-screen');
            } else if (currentDialogue === dialogues.outro) {
                endTutorial();
            }
        }
    });

    function renderStarterSelection() {
        const starterIds = [1, 2, 3, 4]; // 이상해씨, 파이리, 꼬부기, 피카츄
        starterSelectionGrid.innerHTML = '';
        starterIds.forEach(id => {
            const pokemonData = allPokemonData[id];
            const card = document.createElement('div');
            card.className = 'starter-card';
            card.dataset.pokemonId = id;
            card.innerHTML = `<img src="${pokemonData.img}" alt="${pokemonData.name}"><p>${pokemonData.name}</p>`;
            card.addEventListener('click', () => selectStarter(id));
            starterSelectionGrid.appendChild(card);
        });
    }

    function selectStarter(pokemonId) {
        // 새로운 게임 시작 시 상태 초기화
        state = {
            player: {
                name: '심향', // Default trainer name for new game
                gender: '남', // Default trainer gender for new game
                money: 1000,
                pokemon: [],
                inventory: [ { itemId: 1, quantity: 5 }, { itemId: 2, quantity: 10 } ],
                pokedex: {}
            },
            adventure: {
                areas: JSON.parse(JSON.stringify(adventureAreasData)), // Deep copy
                progressIntervals: {}
            }
        };

        const level = 5;
        const newPokemon = { 
            id: pokemonId, 
            level: level, 
            status: 'idle',
            individualValues: { // All IVs set to 31
                hp: 31,
                attack: 31,
                defense: 31,
                specialAttack: 31,
                specialDefense: 31,
                speed: 31
            },
            nature: "온순한", // Fixed nature
            statusCondition: null // Initialize status condition
        };
        calculateAllStats(newPokemon); // 모든 능력치 계산 및 할당
        
        state.player.pokemon.push(newPokemon);
        state.player.pokedex[pokemonId] = { caught: true, seen: true };

        playDialogue('outro');
    }

    function endTutorial() {
        tutorialOverlay.style.display = 'none';
        gameContainer.style.display = 'flex';
        initializeGame();
    }

    newGameBtn.addEventListener('click', () => playDialogue('intro'));
    
    // Modified continue game flow
    continueGameMenuBtn.addEventListener('click', () => showTutorialScreen('continue-menu-screen'));
    loadLocalDataBtn.addEventListener('click', () => {
        const savedData = localStorage.getItem(SAVE_KEY);
        if (savedData) {
            loadFromData(savedData, false); // isSilent = false, show alert on success
        } else {
            alert('저장된 로컬 데이터가 없습니다.');
        }
    });
    loadExternalDataMenuBtn.addEventListener('click', () => showTutorialScreen('external-load-screen'));
    backToStartBtn.addEventListener('click', () => showTutorialScreen('start-screen'));
    backToContinueMenuBtn.addEventListener('click', () => showTutorialScreen('continue-menu-screen'));

    loadFromFileBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                loadFromData(e.target.result, false);
            };
            reader.readAsText(file);
        }
    });

    loadByPastingBtn.addEventListener('click', () => {
        pasteLoadSection.style.display = 'flex';
    });

    confirmPasteLoadBtn.addEventListener('click', () => {
        loadFromData(pasteDataTextarea.value, false);
    });


    function saveToLocalData() {
        const encodedData = saveState();
        if (encodedData) {
            alert('게임 데이터가 로컬에 저장되었습니다!');
        } else {
            alert('게임을 저장하는 데 실패했습니다.');
        }
    }

    // --- 데이터 관리 (저장/불러오기) ---
    function getSavableState() {
        const savableState = {
            player: state.player,
            adventure: { ...state.adventure, progressIntervals: {} }
        };
        return savableState;
    }

    function saveState() {
        try {
            const savableState = getSavableState();
            const dataStr = JSON.stringify(savableState);
            // 한글 등 유니코드 문자를 처리하기 위해 encodeURIComponent를 사용
            const encodedData = btoa(encodeURIComponent(dataStr));
            localStorage.setItem(SAVE_KEY, encodedData);
            return encodedData;
        } catch (error) {
            console.error('게임 상태 저장 중 오류 발생:', error);
            return null;
        }
    }

    function saveToFile() {
        const encodedData = saveState();
        if (encodedData) {
            const blob = new Blob([encodedData], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `pokeidle_save_${new Date().toISOString().slice(0, 10)}.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            alert('게임 데이터가 파일로 저장되었습니다.');
        } else {
            alert('게임을 저장하는 데 실패했습니다.');
        }
    }

    function saveToClipboard() {
        const encodedData = saveState();
        if (encodedData) {
            navigator.clipboard.writeText(encodedData).then(() => {
                alert('게임 데이터가 클립보드에 복사되었습니다.');
            }, () => {
                alert('클립보드에 복사하는 데 실패했습니다. 이 기능은 HTTPS 또는 localhost 환경에서만 동작할 수 있습니다.');
            });
        } else {
            alert('데이터를 클립보드에 복사하는 데 실패했습니다.');
        }
    }

    function loadFromData(encodedData, isSilent = false) {
        if (!encodedData || encodedData.trim() === '') {
            if (!isSilent) alert('붙여넣은 데이터가 없습니다.');
            return;
        }
        try {
            // 한글 등 유니코드 문자를 처리하기 위해 decodeURIComponent를 사용
            const dataStr = decodeURIComponent(atob(encodedData));
            const loadedState = JSON.parse(dataStr);

            if (loadedState && loadedState.player && loadedState.adventure) {
                Object.keys(state.adventure.progressIntervals).forEach(stopAdventure);
                state.player = loadedState.player;
                state.adventure = { ...loadedState.adventure, progressIntervals: {} };
                
                // 로드된 포켓몬들의 능력치를 재계산
                state.player.pokemon.forEach(p => {
                    calculateAllStats(p);
                });

                if (!isSilent) alert('게임을 성공적으로 불러왔습니다!');
                
                tutorialOverlay.style.display = 'none';
                gameContainer.style.display = 'flex';
                updateFlyTabState(); // Update Fly tab state after loading game
                updateTownTabName(); // Update Town tab name after loading game
                renderFlyLocations(); // Render fly locations after loading game
                initializeGame();
            } else {
                throw new Error('유효하지 않은 데이터 형식입니다.');
            }
        } catch (error) {
            console.error('불러오기 중 오류 발생:', error);
            if (!isSilent) alert('게임을 불러오는 데 실패했습니다. 데이터가 유효한지 확인해주세요.');
        }
    }

    // Placeholder for Trainer Info rendering
    function renderTrainerInfo() {
        trainerNameInput.value = state.player.name;
        if (state.player.gender === '남') {
            trainerGenderMaleRadio.checked = true;
            if (state.player.name === '레드') {
                trainerSprite.src = 'assets/trainer/Player_Red_pixel.png'; // Special Red sprite
            } else {
                trainerSprite.src = 'assets/trainer/Player_Gold_pixel.png'; // Default Male sprite
            }
        } else {
            trainerGenderFemaleRadio.checked = true;
            trainerSprite.src = 'assets/trainer/Player_Lyra_pixel.png'; // Default Female sprite
        }
        // Calculate play time and game progress later
        playTimeSpan.textContent = '0시간 0분';
        gameProgressSpan.textContent = '0%';
    }

    // Placeholder for Inventory rendering
    function renderInventory() {
        inventoryGrid.innerHTML = '';
        if (state.player.inventory.length === 0) {
            inventoryGrid.innerHTML = '<p>가방에 아이템이 없습니다.</p>';
            return;
        }
        state.player.inventory.forEach(item => {
            const itemData = allItems[item.itemId];
            const itemElement = document.createElement('div');
            itemElement.className = 'item-card'; // You might need to define this style
            itemElement.innerHTML = `
                <img src="${itemData.img}" alt="${itemData.name}">
                <p>${itemData.name} x${item.quantity}</p>
            `;
            inventoryGrid.appendChild(itemElement);
        });
    }

    // Report sub-view event listeners
    saveToLocalDataBtn.addEventListener('click', saveToLocalData);
    saveToFileBtn.addEventListener('click', saveToFile);
    copyToClipboardBtn.addEventListener('click', saveToClipboard);

    loadFromFileBtnReport.addEventListener('click', () => fileInputReport.click());
    fileInputReport.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                loadFromData(e.target.result, false);
            };
            reader.readAsText(file);
        }
    });

    loadByPastingBtnReport.addEventListener('click', () => {
        pasteLoadSectionReport.style.display = 'flex';
    });

    confirmPasteLoadBtnReport.addEventListener('click', () => {
        loadFromData(pasteDataTextareaReport.value, false);
    });

    // Trainer sub-view event listeners
    saveTrainerNameBtn.addEventListener('click', () => {
        state.player.name = trainerNameInput.value;
        renderTrainerInfo(); // Refresh sprite based on new name
        alert('이름이 변경되었습니다!');
    });

    trainerGenderMaleRadio.addEventListener('change', () => {
        if (trainerGenderMaleRadio.checked) {
            state.player.gender = '남';
            renderTrainerInfo(); // Refresh sprite based on new gender
            alert('성별이 소년으로 변경되었습니다!');
        }
    });

    trainerGenderFemaleRadio.addEventListener('change', () => {
        if (trainerGenderFemaleRadio.checked) {
            state.player.gender = '여';
            renderTrainerInfo(); // Refresh sprite based on new gender
            alert('성별이 소녀로 변경되었습니다!');
        }
    });

    // --- 메인 게임 로직 ---
    function initializeGame() {
        Object.keys(state.adventure.progressIntervals).forEach(stopAdventure);
        updateMoneyDisplay();
        renderMyPokemonGrid();
        renderPokedexGrid();
        renderAreas();
        updateFlyTabState(); // Call to set initial state of Fly tab
        updateTownTabName(); // Call to set initial state of Town tab name
        renderFlyLocations(); // Render fly locations
        switchView('town-view');
    }

    // --- 메인 UI 및 내비게이션 ---
    function updateMoneyDisplay() {
        moneyDisplay.textContent = `💰 ${state.player.money.toLocaleString()}원`;
    }

    function switchView(viewId) {
        views.forEach(view => view.classList.remove('active'));
        document.getElementById(viewId).classList.add('active');
        navButtons.forEach(button => {
            button.classList.remove('active');
            if (button.dataset.view === viewId) button.classList.add('active');
        });
        if (viewId === 'pokemon-view') {
            renderMyPokemonGrid();
            renderPokedexGrid();
        } else if (viewId === 'bag-view') {
            switchBagSubView('report-sub-view'); // Default to Report sub-view
        } else if (viewId === 'town-view') {
            switchTownSubView('town-sub-view'); // Default to Town sub-view
        }
    }
    navButtons.forEach(button => button.addEventListener('click', () => switchView(button.dataset.view)));

    // --- 마을 탭 ---
    // 마을 탭 하위 내비게이션
    function switchTownSubView(subviewId) {
        const townSubViews = [townSubView, flySubView];
        townSubViews.forEach(view => view.classList.remove('active'));
        document.getElementById(subviewId).classList.add('active');
        townSubNavButtons.forEach(button => {
            button.classList.remove('active');
            if (button.dataset.subview === subviewId) button.classList.add('active');
        });
        // Render content for active sub-view
        if (subviewId === 'fly-sub-view') {
            // renderFlyLocations(); // Will implement later if needed
        }
    }

    townSubNavButtons.forEach(button => {
        button.addEventListener('click', () => {
            switchTownSubView(button.dataset.subview);
        });
    });

    pokemonCenterBtn.addEventListener('click', () => {
        let healedCount = 0;
        state.player.pokemon.forEach(p => {
            // Only heal if the pokemon is NOT adventuring
            if (p.status !== 'adventuring' && (p.currentHp < p.maxHp || p.statusCondition !== null)) {
                p.currentHp = p.maxHp;
                p.status = 'idle'; // Ensure primary status is idle
                p.statusCondition = null; // Clear any status condition
                healedCount++;
            }
        });
        if (healedCount > 0) {
            alert(`${healedCount}마리의 포켓몬이 완전히 회복되었습니다!`);
            renderMyPokemonGrid();
        } else {
            alert('회복할 포켓몬이 없습니다.');
        }
    });

    // --- 포켓몬 탭 ---
    subNavButtons.forEach(button => {
        button.addEventListener('click', () => {
            const subviewId = button.dataset.subview;
            subNavButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            subViews.forEach(view => view.classList.remove('active'));
            document.getElementById(subviewId).classList.add('active');
        });
    });

    // --- 가방 탭 하위 내비게이션 ---
    function switchBagSubView(subviewId) {
        const bagSubViews = [reportSubView, trainerSubView, itemSubView, settingsSubView];
        bagSubViews.forEach(view => view.classList.remove('active'));
        document.getElementById(subviewId).classList.add('active');
        bagSubNavButtons.forEach(button => {
            button.classList.remove('active');
            if (button.dataset.subview === subviewId) button.classList.add('active');
        });

        // Render content for active sub-view
        if (subviewId === 'trainer-sub-view') {
            renderTrainerInfo();
        } else if (subviewId === 'item-sub-view') {
            renderInventory();
        }
    }

    bagSubNavButtons.forEach(button => {
        button.addEventListener('click', () => {
            switchBagSubView(button.dataset.subview);
        });
    });

    function renderMyPokemonGrid() {
        myPokemonGrid.innerHTML = '';
        if (state.player.pokemon.length === 0) {
            myPokemonGrid.innerHTML = '<p>보유한 포켓몬이 없습니다.</p>';
            return;
        }
        state.player.pokemon.forEach(p => {
            const pokemonData = allPokemonData[p.id];
            const iconCard = document.createElement('div');
            iconCard.className = 'pokemon-icon-card';
            iconCard.style.backgroundImage = `url(${pokemonData.img})`;
            iconCard.dataset.pokemonId = p.id;

            let statusClass = '';
            let statusTitle = '';

            if (p.statusCondition === '기절') {
                statusClass = 'red';
                statusTitle = '기절';
                // iconCard.classList.add('fainted'); // Removed this line
            } else if (p.status === 'adventuring') {
                statusClass = 'orange';
                statusTitle = '모험 중';
            } else if (p.status === 'idle') {
                statusClass = 'green';
                statusTitle = '휴식 중';
            }

            if (statusClass) {
                const statusIndicator = document.createElement('div');
                statusIndicator.className = `status-indicator ${statusClass}`;
                statusIndicator.title = statusTitle;
                iconCard.appendChild(statusIndicator);
            }
            
            iconCard.addEventListener('click', () => showPokemonDetailModal(p.id));
            myPokemonGrid.appendChild(iconCard);
        });
    }

    function renderPokedexGrid() {
        pokedexGrid.innerHTML = '';
        Object.keys(allPokemonData).forEach(id => {
            const pokemonData = allPokemonData[id];
            const pokedexEntry = state.player.pokedex[id];
            const iconCard = document.createElement('div');
            iconCard.className = 'pokemon-icon-card';
            if (pokedexEntry?.caught) {
                iconCard.style.backgroundImage = `url(${pokemonData.img})`;
                iconCard.dataset.pokemonId = id;
                iconCard.addEventListener('click', () => showPokemonDetailModal(id, true));
            } else {
                iconCard.classList.add('uncaught');
                iconCard.textContent = '?';
            }
            pokedexGrid.appendChild(iconCard);
        });
    }

    function showPokemonDetailModal(pokemonId, isPokedex = false) {
        const pokemon = state.player.pokemon.find(p => p.id == pokemonId);
        const pokemonData = allPokemonData[pokemonId];
        if (!pokemon && !isPokedex) return;
        pokemonDetailName.textContent = `${pokemon.nature} ${pokemonData.name}`;
        let bodyContent = `<img src="${pokemonData.img}" alt="${pokemonData.name}">`;
        if (pokemon) {
            let displayStatusText = getDisplayStatus(pokemon.status);
            if (pokemon.statusCondition) { // If any status condition exists
                displayStatusText += ` (${pokemon.statusCondition})`;
            }

            bodyContent += `
                <p><strong>레벨:</strong> ${pokemon.level}</p>
                <p><strong>타입:</strong> ${pokemonData.type}</p>
                <p><strong>체력:</strong> ${pokemon.currentHp} / ${pokemon.maxHp}</p>
                <p><strong>공격:</strong> ${pokemon.attack}</p>
                <p><strong>방어:</strong> ${pokemon.defense}</p>
                <p><strong>특수공격:</strong> ${pokemon.specialAttack}</p>
                <p><strong>특수방어:</strong> ${pokemon.specialDefense}</p>
                <p><strong>스피드:</strong> ${pokemon.speed}</p>
                <p><strong>상태:</strong> ${displayStatusText}</p>
            `;
        } else {
            bodyContent += `<p><strong>타입:</strong> ${pokemonData.type}</p><p>아직 잡지 못한 포켓몬입니다.</p>`;
        }
        pokemonDetailBody.innerHTML = bodyContent;
        pokemonDetailModal.style.display = 'flex';
    }
    closePokemonDetailModalBtn.addEventListener('click', () => pokemonDetailModal.style.display = 'none');

    // --- 모험 로직 ---
    function renderAreas() {
        areaList.innerHTML = '';
        state.adventure.areas.forEach(area => {
            if (!area.unlocked || area.type !== 'route') return; // Only render unlocked routes
            const areaCard = document.createElement('div');
            areaCard.className = 'area-card';
            areaCard.dataset.areaId = area.id;
            let statusText = '';
            const adventuringPokemon = area.adventuringPokemonId ? state.player.pokemon.find(p => p.id === area.adventuringPokemonId) : null;
            if (adventuringPokemon) {
                const pokemonData = allPokemonData[adventuringPokemon.id];
                areaCard.classList.add('adventuring');
                statusText = `${pokemonData.name} 모험 중...`;
            } else {
                statusText = `포켓몬을 보낼 수 있습니다.`;
            }
            areaCard.innerHTML = `<h3>${area.name}</h3><p>${statusText}</p>`;
            areaList.appendChild(areaCard);
        });
    }

    areaList.addEventListener('click', (e) => {
        const areaCard = e.target.closest('.area-card');
        if (!areaCard) return;
        const areaId = areaCard.dataset.areaId;
        const area = state.adventure.areas.find(a => a.id === areaId);
        if (area.adventuringPokemonId) {
            showAdventureScreen(areaId); // No timestamp needed
        } else {
            showPokemonSelectionModal(areaId);
        }
    });

    function showPokemonSelectionModal(areaId) {
        pokemonSelectionGrid.innerHTML = '';
        state.player.pokemon.forEach(p => {
            const pokemonData = allPokemonData[p.id];
            const card = document.createElement('div');
            card.className = 'selection-card';
            card.dataset.pokemonId = p.id;
            let statusText = `Lv.${p.level} | HP: ${p.currentHp}/${p.maxHp}`;
            if (p.status !== 'idle' || p.currentHp === 0) {
                card.classList.add('unavailable');
                statusText = p.status === 'adventuring' ? '모험 중' : '기절';
            }
            card.innerHTML = `<img src="${pokemonData.img}" alt="${pokemonData.name}"><p>${pokemonData.name}</p><p class="selection-status">${statusText}</p>`;
            if (!card.classList.contains('unavailable')) {
                card.addEventListener('click', () => {
                    deployPokemon(p.id, areaId);
                    pokemonSelectionModal.style.display = 'none';
                });
            }
            pokemonSelectionGrid.appendChild(card);
        });
        pokemonSelectionModal.style.display = 'flex';
    }
    closePokemonSelectionModalBtn.addEventListener('click', () => pokemonSelectionModal.style.display = 'none');

    function deployPokemon(pokemonId, areaId) {
        const pokemon = state.player.pokemon.find(p => p.id === pokemonId);
        const area = state.adventure.areas.find(a => a.id === areaId);
        if (!pokemon || !area || pokemon.status !== 'idle' || area.adventuringPokemonId) return;
        pokemon.status = 'adventuring';
        area.adventuringPokemonId = pokemonId;
        area.adventureState = 'road';
        const pokemonData = allPokemonData[pokemon.id];
        addLogMessage(`${area.name}으로 모험을 출발합니다.`, area);
        addLogMessage(`${state.player.name}: 가랏! ${pokemonData.name}!`, area);
        startAdventure(area.id);
        renderAreas();
        renderMyPokemonGrid();
    }

    function startAdventure(areaId) {
        const area = state.adventure.areas.find(a => a.id === areaId);
        if (!area) return;
        state.adventure.progressIntervals[areaId] = setInterval(() => handleAdventureEvent(areaId), 3000);
    }

    function handleAdventureEvent(areaId) {
        const area = state.adventure.areas.find(a => a.id === areaId);
        if (!area || !area.adventuringPokemonId) {
            stopAdventure(areaId);
            return;
        }
        const rand = Math.random();
        if (area.adventureState === 'road') {
            if (rand < 0.4) setAdventureState(area, 'bush');
            else if (rand < 0.7) addLogMessage('계속해서 길을 걷습니다...', area);
            else if (rand < 0.9) startBattle(area, 'trainer');
            else findItem(area);
        } else if (area.adventureState === 'bush') {
            if (rand < 0.5) startBattle(area, 'wild');
            else if (rand < 0.7) startBattle(area, 'trainer');
            else if (rand < 0.9) setAdventureState(area, 'road');
            else findItem(area);
        }
        renderAdventureScreen(area);
    }
    
    function setAdventureState(area, newState) {
        area.adventureState = newState;
        addLogMessage(newState === 'bush' ? '수풀 속으로 들어갔습니다.' : '다시 길로 나왔습니다.', area);
    }

    function findItem(area) {
        const itemIds = Object.keys(allItems);
        const randomItemId = itemIds[Math.floor(Math.random() * itemIds.length)];
        const itemData = allItems[randomItemId];
        let playerItem = state.player.inventory.find(i => i.itemId == randomItemId);
        if (playerItem) playerItem.quantity++;
        else state.player.inventory.push({itemId: randomItemId, quantity: 1});
        addLogMessage(`${itemData.name} 아이템을 주웠습니다!`, area);
    }

    function startBattle(area, opponentType) {
        const pokemon = state.player.pokemon.find(p => p.id === area.adventuringPokemonId);
        const opponentId = opponentType === 'trainer' ? 2 : 6; // Example opponent
        // Opponent's stats should also be calculated using the new system
        const opponentPokemon = { id: opponentId, level: pokemon.level }; // Assume opponent is same level
        calculateAllStats(opponentPokemon); // Calculate opponent's stats
        area.opponent = { ...opponentPokemon, currentHp: opponentPokemon.maxHp }; // Set current HP to max
        
        addLogMessage(`${area.opponent.name}(와)의 전투 시작!`, area);
        renderAdventureScreen(area);

        setTimeout(() => {
            const isWin = Math.random() > 0.4;
            if (isWin) {
                const earnedMoney = (opponentType === 'trainer' ? 50 : 10) * pokemon.level;
                state.player.money += earnedMoney;
                let logMsg = `전투 승리! ${earnedMoney}원을 얻었다!`;
                if (opponentType === 'trainer') {
                    area.trainersDefeated++;
                    logMsg += ` (다음 지역까지의 진행도: ${area.trainersDefeated}/${area.trainersToDefeat})`;
                    if (area.trainersDefeated >= area.trainersToDefeat) {
                        logMsg += `
${area.name}의 모든 트레이너를 이겼습니다!`;
                        if (area.unlocks && typeof area.unlocks === 'object') { // Check if unlocks is an object
                            const unlockedTown = state.adventure.areas.find(a => a.id === area.unlocks.town);
                            const unlockedArea = state.adventure.areas.find(a => a.id === area.unlocks.area);

                            if (unlockedTown && !unlockedTown.unlocked) {
                                unlockedTown.unlocked = true;
                                logMsg += `
새로운 마을: ${unlockedTown.name}(이)가 잠금 해제되었습니다!`;
                            }
                            if (unlockedArea && !unlockedArea.unlocked) {
                                unlockedArea.unlocked = true;
                                logMsg += `
새로운 지역: ${unlockedArea.name}(이)가 잠금 해제되었습니다!`;
                            }
                            renderAreas();
                            updateFlyTabState(); // Update Fly tab state after area unlock
                            updateTownTabName(); // Update Town tab name after area unlock
                            renderFlyLocations(); // Update fly locations after area unlock
                        }
                    }
                }
                addLogMessage(logMsg, area);
                updateMoneyDisplay();
            } else {
                const damage = Math.floor(pokemon.maxHp * (Math.random() * 0.3 + 0.3));
                pokemon.currentHp = Math.max(0, pokemon.currentHp - damage);
                addLogMessage(`전투 패배... ${damage}의 데미지를 입었다. (HP: ${pokemon.currentHp}/${pokemon.maxHp})`, area);
                if (pokemon.currentHp === 0) {
                    pokemon.statusCondition = '기절'; // Set status condition to fainted
                    addLogMessage(`${allPokemonData[pokemon.id].name}(이)가 쓰러져 모험을 중단합니다.`, area);
                    stopAdventure(area.id); // Stop the adventure interval
                    // Do NOT call returnPokemon here, adventure screen remains open
                }
            }
            area.opponent = null;
            renderAdventureScreen(area);
        }, 1500);
    }

    function stopAdventure(areaId) {
        if (state.adventure.progressIntervals[areaId]) {
            clearInterval(state.adventure.progressIntervals[areaId]);
            delete state.adventure.progressIntervals[areaId];
        }
    }

    function returnPokemon(areaId, isFainted = false) {
        const area = state.adventure.areas.find(a => a.id === areaId);
        if (!area) return;
        const pokemon = state.player.pokemon.find(p => p.id === area.adventuringPokemonId);
        if (pokemon) {
            pokemon.status = 'idle'; // Always set to idle after returning
            // statusCondition '기절' is set in startBattle if fainted
        }
        // stopAdventure is now called in startBattle if fainted, or implicitly when player returns
        area.adventuringPokemonId = null;
        area.adventureState = 'road';
        area.trainersDefeated = 0;
        hideAdventureScreen();
        renderAreas();
        renderMyPokemonGrid();
    }

    // --- 모험 화면 ---
    function showAdventureScreen(areaId) {
        const area = state.adventure.areas.find(a => a.id === areaId);
        if (!area) return;
        adventureScreen.dataset.currentAreaId = areaId;
        renderAdventureScreen(area); // No timestamp needed
        adventureScreen.style.display = 'flex';
    }

    function hideAdventureScreen() {
        adventureScreen.style.display = 'none';
    }

    function renderAdventureScreen(area) {
        const pokemon = state.player.pokemon.find(p => p.id === area.adventuringPokemonId);
        if (!pokemon) return;

        const pokemonData = allPokemonData[pokemon.id];
        const hpPercent = (pokemon.currentHp / pokemon.maxHp) * 100;

        advMyPokemon.innerHTML = `
            <img src="${pokemonData.img}" style="transform: scaleX(-1);">
            <div class="pokemon-info-box">
                <p>${pokemonData.name} (${pokemonData.gender === 'male' ? '♂' : '♀'}) Lv.${pokemon.level}</p>
                <div class="hp-bar-container">
                    <div class="hp-bar-fill" style="width: ${hpPercent}%;"></div>
                </div>
                <p class="hp-text">${pokemon.currentHp} / ${pokemon.maxHp}</p>
            </div>
        `;

        const hpBarFill = advMyPokemon.querySelector('.hp-bar-fill');
        hpBarFill.classList.remove('hp-bar-yellow', 'hp-bar-red');
        if (hpPercent <= 20) {
            hpBarFill.classList.add('hp-bar-red');
        } else if (hpPercent <= 50) {
            hpBarFill.classList.add('hp-bar-yellow');
        }

        if (area.opponent) {
            const opponentData = allPokemonData[area.opponent.id];
            const opponentHpPercent = (area.opponent.currentHp / area.opponent.maxHp) * 100;
            advOpponent.innerHTML = `
                <img src="${opponentData.img}">
                <div class="pokemon-info-box">
                    <p>${opponentData.name} Lv.${area.opponent.level}</p>
                    <div class="hp-bar-container">
                        <div class="hp-bar-fill" style="width: ${opponentHpPercent}%;"></div>
                    </div>
                    <p class="hp-text">${area.opponent.currentHp} / ${area.opponent.maxHp}</p>
                </div>
            `;
        } else {
            advOpponent.innerHTML = '';
        }

        logOutput.innerHTML = '';
        // Display only the last 10 log entries
        const recentLogs = area.log.slice(-10);
        recentLogs.forEach(entry => {
            const p = document.createElement('p');
            p.textContent = entry.message;
            logOutput.appendChild(p);
        });
        logOutput.scrollTop = logOutput.scrollHeight;
    }

    advReturnBtn.addEventListener('click', () => {
        const areaId = adventureScreen.dataset.currentAreaId;
        if (areaId) returnPokemon(areaId);
    });
    advCloseBtn.addEventListener('click', hideAdventureScreen);

    function addLogMessage(message, area) {
        const now = new Date();
        const fullMessage = `[${now.toLocaleTimeString()}] ${message}`;
        area.log.push({ timestamp: now, message: fullMessage });
        if (area.log.length > 200) area.log.shift();
    }

    // --- 게임 시작점 ---
    function main() {
        tutorialOverlay.style.display = 'flex';
        showTutorialScreen('start-screen');
    }

    function updateFlyTabState() {
        const route2 = state.adventure.areas.find(area => area.id === 'route-2');
        if (route2 && route2.unlocked) {
            flyTabBtn.disabled = false;
            flyTabBtn.textContent = '공중날기';
        } else {
            flyTabBtn.disabled = true;
            flyTabBtn.textContent = '공중날기 [잠금]';
        }
    }

    function updateTownTabName() {
        // Find the last unlocked town
        const unlockedTowns = state.adventure.areas.filter(area => area.unlocked && area.type === 'town');
        let currentTownName = '마을'; // Default to '마을'

        if (unlockedTowns.length > 0) {
            // Get the name of the last unlocked town
            currentTownName = unlockedTowns[unlockedTowns.length - 1].name;
        }
        townTabTownBtn.textContent = currentTownName;
    }

    function renderFlyLocations() {
        const flyLocationsGrid = document.getElementById('fly-locations-grid');
        flyLocationsGrid.innerHTML = ''; // Clear existing cards

        const unlockedTowns = state.adventure.areas.filter(area => area.unlocked && area.type === 'town');

        if (unlockedTowns.length === 0) {
            flyLocationsGrid.innerHTML = '<p>아직 해금된 마을이 없습니다.</p>';
            return;
        }

        unlockedTowns.forEach(town => {
            const card = document.createElement('div');
            card.className = 'fly-location-card unlocked'; // All rendered here are unlocked
            card.dataset.townId = town.id;
            card.innerHTML = `
                <h3>${town.name}</h3>
                <p class="small-text">잠금 해제: 포켓몬센터, 프렌들리숍</p>
            `;
            // Add event listener for flying to this town later if needed
            flyLocationsGrid.appendChild(card);
        });
    }

    main(); // Call the main function to start the game
});