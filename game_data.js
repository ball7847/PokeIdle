// 이 파일은 게임의 모험 지역(마을, 도로 등) 데이터를 정의합니다.
// script.js에서 이 데이터를 가져와 게임 상태를 초기화합니다.
export const adventureAreasData = [
    // 태초마을: 시작 지점
    {
        id: 'pallet-town', // 지역 고유 ID
        name: '태초마을', // 지역 이름
        type: 'town', // 지역 종류 ('town' 또는 'route')
        unlocked: true, // 잠금 해제 여부
        facilities: [
            { id: 'my-house', name: '우리 집', description: '포켓몬을 회복할 수 있습니다.' },
            { id: 'oak-lab', name: '오박사 연구소', description: '포켓몬 도감을 받을 수 있습니다.' }
        ]
    },
    // 1번 도로: 첫 번째 모험 지역
    {
        id: 'route-1',
        name: '1번 도로',
        type: 'route',
        unlocked: true,
        adventuringPokemonId: null, // 현재 모험 중인 포켓몬 ID (없으면 null)
        log: [], // 이 지역의 모험 로그를 저장하는 배열
        adventureState: 'road', // 현재 모험 상태 ('road', 'bush' 등)
        opponent: null, // 현재 전투 중인 상대 포켓몬 정보 (없으면 null)
        trainersToDefeat: 5, // 다음 지역 해금을 위해 이겨야 하는 트레이너 수
        trainersDefeated: 0, // 현재까지 이긴 트레이너 수
        unlocks: { town: 'viridian-city', areas: ['route-22', 'route-2'] } // 1번 도로 클리어 시 해금되는 지역 ID들
    },
    // 상록시티
    {
        id: 'viridian-city',
        name: '상록시티',
        type: 'town',
        unlocked: false,
        facilities: [
            { id: 'pokemon-center', name: '포켓몬센터', description: '모든 포켓몬을 회복할 수 있습니다.' },
            { id: 'friendly-shop', name: '프렌들리숍', description: '아이템을 사고팔 수 있습니다.' }
        ]
    },
    // 22번 도로
    {
        id: 'route-22',
        name: '22번 도로',
        type: 'route',
        unlocked: false,
        adventuringPokemonId: null,
        log: [],
        adventureState: 'road',
        opponent: null,
                trainersToafeated: 1, // 라이벌 1명만 쓰러뜨리면 됨
                trainersDefeated: 0, // 현재까지 이긴 트레이너 수
                rivalDefeated: false, // 라이벌 격파 여부
                unlocks: null // 이 지역 클리어 시 추가로 해금되는 지역 없음
            },    // 2번 도로
    {
        id: 'route-2',
        name: '2번 도로',
        type: 'route',
        unlocked: false,
        adventuringPokemonId: null,
        log: [],
        adventureState: 'road',
        opponent: null,
        trainersToDefeat: 5, // 트레이너 5명 쓰러뜨리면 상록숲 해금
        trainersDefeated: 0,
        unlocks: { area: 'viridian-forest' } // 2번 도로 클리어 시 상록숲 잠금 해제
    },
    // 상록숲
    {
        id: 'viridian-forest',
        name: '상록숲',
        type: 'route',
        unlocked: false,
        adventuringPokemonId: null,
        log: [],
        adventureState: 'road',
        opponent: null,
        escapedMaze: false, // 미로 탈출 이벤트 달성 여부
        unlocks: { town: 'pewter-city' } // 상록숲 클리어 시 회색시티 잠금 해제
    },
    // 회색시티
    {
        id: 'pewter-city',
        name: '회색시티',
        type: 'town',
        unlocked: false,
        facilities: [
            { id: 'pokemon-center', name: '포켓몬센터', description: '모든 포켓몬을 회복할 수 있습니다.' },
            { id: 'friendly-shop', name: '프렌들리숍', description: '아이템을 사고팔 수 있습니다.' },
            { 
                id: 'pewter-gym', 
                name: '회색체육관', 
                description: '체육관 관장 웅이에게 도전할 수 있습니다.',
                leader: {
                    name: '웅이',
                    pokemon: [
                        { id: 24, level: 12 }, // 꼬마돌
                        { id: 33, level: 14 }  // 롱스톤
                    ],
                    reward: 1400,
                    badge: '볼더배지'
                },
                defeated: false, // 관장 격파 여부
                unlocks: { area: 'route-3' } // 체육관 클리어 시 3번 도로 잠금 해제
            }
        ]
    },
    // 3번 도로
    {
        id: 'route-3',
        name: '3번 도로',
        type: 'route',
        unlocked: false,
        adventuringPokemonId: null,
        log: [],
        adventureState: 'road',
        opponent: null,
        trainersToDefeat: 7,
        trainersDefeated: 0,
        unlocks: null
    }
];
