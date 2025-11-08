// 포켓몬 도감 데이터
// 향후 이 파일에 더 많은 포켓몬 데이터를 추가할 수 있습니다.
const allPokemonData = {
    1: {
        name: '이상해씨', type: '풀/독', gender: 'male', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
        baseStats: { hp: 45, attack: 49, defense: 49, specialAttack: 65, specialDefense: 65, speed: 45 }
    },
    2: {
        name: '파이리', type: '불', gender: 'male', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png',
        baseStats: { hp: 39, attack: 52, defense: 43, specialAttack: 60, specialDefense: 50, speed: 65 }
    },
    3: {
        name: '꼬부기', type: '물', gender: 'female', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png',
        baseStats: { hp: 44, attack: 48, defense: 65, specialAttack: 50, specialDefense: 64, speed: 43 }
    },
    4: {
        name: '피카츄', type: '전기', gender: 'female', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
        baseStats: { hp: 35, attack: 55, defense: 40, specialAttack: 50, specialDefense: 50, speed: 90 }
    },
    5: {
        name: '구구', type: '노말/비행', gender: 'male', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/16.png',
        baseStats: { hp: 40, attack: 45, defense: 40, specialAttack: 35, specialDefense: 35, speed: 56 }
    },
    6: {
        name: '꼬렛', type: '노말', gender: 'female', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/19.png',
        baseStats: { hp: 30, attack: 56, defense: 35, specialAttack: 25, specialDefense: 35, speed: 72 }
    },
};

// 아이템 데이터
const allItems = {
    1: { name: '상처약', description: '포켓몬의 HP를 20 회복시킨다.' },
    2: { name: '몬스터볼', description: '야생 포켓몬을 잡을 때 사용한다.' },
    3: { name: '이상한사탕', description: '포켓몬의 레벨을 1 올린다.' },
};