// 이 파일은 게임에 등장하는 모든 포켓몬의 기본 데이터를 정의합니다.
// 각 포켓몬은 고유 ID(도감 번호)를 키로 가집니다.
const allPokemonData = {
    // 1번: 이상해씨
    1: {
        name: '이상해씨', // 포켓몬 이름
        type: '풀/독', // 포켓몬 타입
        img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png', // 포켓몬 이미지 URL
        baseStats: { hp: 45, attack: 49, defense: 49, specialAttack: 65, specialDefense: 65, speed: 45 }, // 종족값
        expGroup: '중간' // 경험치 그룹 (성장 속도): 빠름, 중간, 느림
    },
    // 4번: 파이리 (ID는 2로 지정)
    2: {
        name: '파이리',
        type: '불',
        img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png',
        baseStats: { hp: 39, attack: 52, defense: 43, specialAttack: 60, specialDefense: 50, speed: 65 },
        expGroup: '빠름'
    },
    // 7번: 꼬부기 (ID는 3으로 지정)
    3: {
        name: '꼬부기',
        type: '물',
        img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png',
        baseStats: { hp: 44, attack: 48, defense: 65, specialAttack: 50, specialDefense: 64, speed: 43 },
        expGroup: '중간'
    },
    // 25번: 피카츄 (ID는 4로 지정)
    4: {
        name: '피카츄',
        type: '전기',
        img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
        baseStats: { hp: 35, attack: 55, defense: 40, specialAttack: 50, specialDefense: 50, speed: 90 },
        expGroup: '느림'
    },
    // 16번: 구구 (ID는 5로 지정)
    5: {
        name: '구구',
        type: '노말/비행',
        img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/16.png',
        baseStats: { hp: 40, attack: 45, defense: 40, specialAttack: 35, specialDefense: 35, speed: 56 },
        expGroup: '빠름'
    },
    // 19번: 꼬렛 (ID는 6으로 지정)
    6: {
        name: '꼬렛',
        type: '노말',
        img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/19.png',
        baseStats: { hp: 30, attack: 56, defense: 35, specialAttack: 25, specialDefense: 35, speed: 72 },
        expGroup: '중간'
    },
};

// 이 파일은 게임에 등장하는 모든 아이템의 데이터를 정의합니다.
// 각 아이템은 고유 ID를 키로 가집니다.
const allItems = {
    1: { name: '상처약', description: '포켓몬의 HP를 20 회복시킨다.' },
    2: { name: '몬스터볼', description: '야생 포켓몬을 잡을 때 사용한다.' },
    3: { name: '이상한사탕', description: '포켓몬의 레벨을 1 올린다.' },
};