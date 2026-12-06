const API_URL = 'https://pokeapi.co/api/v2/pokemon';
const TYPE_URL = 'https://pokeapi.co/api/v2/type';

class Pokemon {
    constructor(data) {
        this.id = data.id;
        this.name = data.name;
        this.types = data.types.map(t => t.type.name);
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
    const data = await fetchData(TYPE_URL + "/" + type, 'Type not found.');
    const list = [];
    //iterates through every pokemon found through a type API call and adds them to a list
    for(let i = 0; i < data.pokemon.length; i++) {
        const pokemonEntry = data.pokemon[i].pokemon;
        list.push(pokemonEntry.name);
    }
    return list;
}

//Search button Event Listener
document.getElementById('search-form').addEventListener('submit', async event => {
    event.preventDefault();
    const searchValue = document.getElementById('search-bar').value;
    const type1 = document.getElementById('type-select').value;
    const type2 = document.getElementById('type2-select').value;

    //validate types here?

    try {
        if(searchValue === '' && type1 != "any") {
            const typeSearch = await getPokemonbyType(type1);
            showPokemon(typeSearch);
        }
        else if(searchValue === '' && type2 != "none") {
            const typeSearch = awa
        }
        else if(searchValue != '') {
            const pokemon = await getPokemon(searchValue);
            console.log(pokemon);
            showPokemon([pokemon]);
        }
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

async function showPokemon(list) {
    document.getElementById('cards').replaceChildren();
    for(let i = 0; i < list.length - 1; i++) {
        console.log(list[i]);
        const pokemon = await getPokemon(list[i]);
        document.getElementById('cards').appendChild(createCard(pokemon));
    }
}