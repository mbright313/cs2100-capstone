const API_URL = 'https://pokeapi.co/api/v2/pokemon';
const TYPE_URL = 'https://pokeapi.co/api/v2/type';

let searchCount = 0;

class Pokemon {
    constructor(data) {
        this.id = data.id;
        this.name = data.name;
        this.types = data.types.map(t => t.type.name.charAt(0).toUpperCase() + t.type.name.slice(1));
        this.image = data.sprites.front_default;
    }
}

async function fetchData(url, errorMessage) {
    const response = await fetch(url);
    if(!response.ok)
    {
        throw new Error(errorMessage);
    }
    return await response.json();
}

function validateTypes(type1, type2) {
    if(type1 === type2) {
        throw new Error("Pokemon cannot have two of the same type.");
    }
    else if(type1 === 'any' && type2 != 'none') {
        throw new Error("You must use \'Type 1\' as the primary type.");
    }
    return true;
}

//finds shared pokemon between the two lists and creates a new list using those pokemon
function scanTypeSearch(type1Names, type2Names) {
    const shared = [];
    for(let i = 0; i < type1Names.length; i++) {
        if(type2Names.includes(type1Names[i])) {
            shared.push(type1Names[i]);
        }
    }
    return shared;
}

async function getPokemon(searchText) {
    const data = await fetchData(API_URL + '/' + String(searchText).toLowerCase().trim(), "Pokemon could not be found.");
    return new Pokemon(data);
}

async function getPokemonbyType(type) {
    const data = await fetchData(TYPE_URL + "/" + type, 'Type not found.');
    const list = [];
    //iterates through every pokemon found through a type API call and adds them to a list
    for(let i = 0; i < data.pokemon.length - 1; i++) {
        const pokemonEntry = data.pokemon[i].pokemon;
        list.push(pokemonEntry.name);
    }
    return list;
}

//Search button Event Listener
document.getElementById('search-form').addEventListener('submit', async event => {
    event.preventDefault();

    searchCount = searchCount + 1;
    const currentSearch = searchCount;
    const searchValue = document.getElementById('search-bar').value;
    const type1 = document.getElementById('type-select').value;
    const type2 = document.getElementById('type2-select').value;

    try {
        if(searchValue === '' && type1 != "any" && type2 === "none") {
            const typeSearch = await getPokemonbyType(type1);
            await showPokemonList(typeSearch, currentSearch);
        }
        else if(searchValue === '' && type2 != "none") {
            if(validateTypes(type1, type2)) {
                const type1Search = await getPokemonbyType(type1);
                const type2Search = await getPokemonbyType(type2);
                const shared = scanTypeSearch(type1Search, type2Search);
                await showPokemonList(shared, currentSearch);
            }
        }
        else if(searchValue != '') {
            const pokemon = await getPokemon(searchValue);
            console.log(pokemon);
            await showPokemon([pokemon], currentSearch);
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
    name.textContent = '#' + pokemon.id + ' ' + pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
    const types = document.createElement('p');
    types.textContent = pokemon.types.join(', ');

    card.append(img, name, types);
    return card;
}

async function showPokemonList(list, currentSearch) {
    document.getElementById('cards').replaceChildren();
    for(let i = 0; i < list.length; i++) {
        console.log(list[i]);
        const pokemon = await getPokemon(list[i]);
        if(currentSearch !== searchCount) {
            return;
        }
        document.getElementById('cards').appendChild(createCard(pokemon));
    }
}
async function showPokemon(list, currentSearch) {
    document.getElementById('cards').replaceChildren();
    for(let i = 0; i < list.length; i++) {
        console.log(list[i]);
        const pokemon = await getPokemon(list[i].name);
        if(currentSearch !== searchCount) {
            return;
        }
        document.getElementById('cards').appendChild(createCard(pokemon));
    }
}