interface Card {
    suit: Suit;
    rank: Rank;
}

interface Cards {
    push: 
}

interface Suit {
    name: string[];
}

interface Rank {
    name: (number | string)[];
    value: number[];
}

const suit:Suit = {
    name: ['Hearts','Clubs','Diamonds','Spades']
}

const rank:Rank = {
    name: [2,3,4,5,6,7,8,9,10,'Jack','Queen','King','Ace'],
    value: [2,3,4,5,6,7,8,9,10,11]
}

let card:Card = {
    suit: suit,
    rank: rank,
}

let cards:Cards = [];



for(let rankCount = 0; rankCount <= rank.name.length - 1; rankCount++){
    for(let suitCount = 0; suitCount <= 3; suitCount++){
    cards.push(`${rank.name[rankCount]} of ${suit.name[suitCount]}`)
}
}





