const API_URL = 'https://pokeapi.co/api/v2/pokemon';
const TYPE_URL = 'https://pokeapi.co/api/v2/type';

class Pokemon {
    constructor(data) {
        this.id = data.id;
        this.name = data.name.charAt(0).toUpperCase() + data.name.slice(1);
        this.types = data.types.map(t => t.type.name.charAt(0).toUpperCase() + t.type.name.slice(1));
        this.image = data.sprites.front_default;
    }
}

async function fetchData(url, errorMessage) {
    const response = await fetch(url);
    if(!response.ok)
    {
        throw new Error(errorMessage)
    }
    return await response.json();
}

async function getPokemon(searchText) {
    const data = await fetchData(API_URL + '/' + String(searchText).toLowerCase().trim());
    return new Pokemon(data);
}

async function getPokemonbyType(type) {
    const data = await fetchData()
}

document.getElementById('search-form').addEventListener('submit', async event => {
    event.preventDefault();
    const query = document.getElementById('search-bar').value;
    try {
        const pokemon = await getPokemon(query);
        console.log(pokemon);
        showPokemon([pokemon])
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
    name.textContent = '#' + pokemon.id + ' ' + pokemon.name;
    const types = document.createElement('p');
    types.textContent = pokemon.types.join(', ');

    card.append(img, name, types);
    return card;
}

function showPokemon(list) {
    document.getElementById('cards').replaceChildren(...list.map(createCard));
}