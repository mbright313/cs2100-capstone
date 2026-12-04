const API_URL = 'https://pokeapi.co/api/v2/pokemon';

class Pokemon {
    constructor(data) {
        this.number = data.number;
        this.name = data.name;
        this.types = data.types.map(t => t.type.name);
        this.image = data.sprites.front_default;
    }
}

async function getPokemon(searchText) {
    try {
        const response = await fetch(API_URL + '/' + String(searchText).toLowerCase().trim());
    }
    catch(error) {
        throw new Error("Pokemon Not Found");
    }
    const data = await response.json();
    return new Pokemon(data);
}

function createCard(pokemon) {

}

document.getElementById('search-form').addEventListener('submit', async event => {
    event.preventDefault();
    const query = document.getElementById('search-bar').value;
    try {
        const pokemon = await getPokemon(query);
        console.log(pokemon);
    }
    catch(error) {
        document.getElementById('cards').textContent = error.message;
    }
});

function createCard(pokemon) {
    const card = document.createElement('article');
    card.className = 'card';
    const img = document.createElement('img');
    img.src = pokemon.image;
    img.alt = pokemon.name;
    const name = document.createElement('h3');
    name.textContent = '#' + pokemon.number + ' ' + pokemon.name;
    const types = document.createElement('p');
    types.textContent = pokemon.types.join(', ');

    card.append(img, name, types);
    return card;
}