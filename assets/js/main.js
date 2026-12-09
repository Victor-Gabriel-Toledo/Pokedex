const pokemonList = document.getElementById('pokemonList')
const loadMoreButton = document.getElementById('loadMoreButton')
const pagination = document.querySelector('.pagination')

const searchInput = document.getElementById('searchInput')
const searchStatus = document.getElementById('searchStatus')
const emptyState = document.getElementById('emptyState')
const emptyStateTitle = document.getElementById('emptyStateTitle')
const emptyStateText = document.getElementById('emptyStateText')
const emptyStateClear = document.getElementById('emptyStateClear')

const maxRecords = 151
const limit = 24
let offset = 0

let loadedPokemons = []      // tudo que a listagem normal já carregou (para restaurar após a busca)
let isSearching = false
let searchId = 0             // identifica a busca mais recente: respostas antigas são ignoradas
let searchTimer
let allNamesPromise          // nome/url dos 151 Pokémon, buscados uma única vez
const detailsCache = new Map()

function convertPokemonToLi(pokemon, index) {
    // --i controla o atraso da animação de entrada (máx. um lote de cards)
    return `
            <a href="./pokemon_details.html?pokemon=${pokemon.name}">
                <li class="pokemon ${pokemon.type}" style="--i: ${Math.min(index, limit - 1)}; --c1: var(--type-${pokemon.types[0]});${pokemon.types[1] ? ` --c2: var(--type-${pokemon.types[1]});` : ''}">
                    <span class="number">#${pokemon.number}</span>
                    <span class="name">${pokemon.name}</span>
                    <div class="detail">
                        <ol class="types">
                        ${pokemon.types.map((type) => `<li class="type ${type}">${type}</li>`).join('')}
                        </ol>

                        <img src="${pokemon.photo}" alt="${pokemon.name}">
                    </div>
                </li>
            </a>
        `
}

function renderPokemons(pokemons) {
    pokemonList.innerHTML = pokemons.map(convertPokemonToLi).join('')
}

function loadPokemonItens(offset, limit) {
    pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
        loadedPokemons = loadedPokemons.concat(pokemons)

        // durante uma busca, a lista na tela são os resultados: não misturar
        if (!isSearching) {
            pokemonList.insertAdjacentHTML('beforeend', pokemons.map(convertPokemonToLi).join(''))
        }
    })
}

/* ---------- Busca ---------- */

function getAllPokemonNames() {
    if (!allNamesPromise) {
        allNamesPromise = pokeApi.getAllPokemonNames(maxRecords).catch((error) => {
            allNamesPromise = undefined   // permite tentar de novo na próxima busca
            throw error
        })
    }
    return allNamesPromise
}

function getPokemonDetails(entry) {
    if (!detailsCache.has(entry.name)) {
        detailsCache.set(entry.name, pokeApi.getPokemonsDetails(entry).catch((error) => {
            detailsCache.delete(entry.name)
            throw error
        }))
    }
    return detailsCache.get(entry.name)
}

function getIdFromUrl(url) {
    return Number(url.split('/').filter(Boolean).pop())
}

function showEmptyState(title, text) {
    emptyStateTitle.textContent = title
    emptyStateText.textContent = text
    emptyState.hidden = false
}

function exitSearch() {
    isSearching = false
    searchStatus.textContent = ''
    emptyState.hidden = true
    pagination.hidden = false
    renderPokemons(loadedPokemons)
}

function search() {
    const rawTerm = searchInput.value.trim()
    const term = rawTerm.toLowerCase().replace(/^#/, '')
    const currentSearch = ++searchId

    emptyState.hidden = true

    if (!term) {
        if (isSearching) exitSearch()
        return
    }

    isSearching = true
    pagination.hidden = true
    searchStatus.textContent = 'Searching…'

    getAllPokemonNames()
        .then((entries) => entries.filter((entry) =>
            entry.name.includes(term) || getIdFromUrl(entry.url) === Number(term)
        ))
        .then((matches) => Promise.all(matches.map(getPokemonDetails)))
        .then((pokemons) => {
            if (currentSearch !== searchId) return

            renderPokemons(pokemons)

            if (pokemons.length === 0) {
                searchStatus.textContent = ''
                showEmptyState(
                    'No Pokémon found',
                    `We couldn’t find anything for “${rawTerm}”. Check the spelling or try a number from 1 to ${maxRecords}.`
                )
            } else {
                searchStatus.textContent = `${pokemons.length} Pokémon found`
            }
        })
        .catch((error) => {
            console.error(error)
            if (currentSearch !== searchId) return

            renderPokemons([])
            searchStatus.textContent = ''
            showEmptyState(
                'Search unavailable',
                'We couldn’t load the Pokémon right now. Check your connection and try again.'
            )
        })
}

// espera o usuário parar de digitar antes de buscar
searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer)
    searchTimer = setTimeout(search, 300)
})

emptyStateClear.addEventListener('click', () => {
    searchInput.value = ''
    search()
    searchInput.focus()
})

/* ---------- Listagem normal ---------- */

loadPokemonItens(offset, limit)

loadMoreButton.addEventListener('click', () => {
    offset += limit
    const qtdRecordWithNexPage = offset + limit

    if(qtdRecordWithNexPage >= maxRecords) {
        const newLimit = maxRecords - offset
        loadPokemonItens(offset, newLimit)

        loadMoreButton.parentElement.removeChild(loadMoreButton)
    } else {
        loadPokemonItens(offset, limit)
    }
})
