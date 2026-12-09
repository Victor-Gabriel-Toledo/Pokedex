


const nameType = document.getElementById('nameType')
const listAtributos = document.getElementById('listAtributos')
const bgColor = document.querySelector('.backgroundType')
const base_stats = document.querySelector('.base_stats')

const notFoundTitle = document.getElementById('notFoundTitle')
const notFoundText = document.getElementById('notFoundText')
const notFoundBall = document.getElementById('notFoundBall')
const notFoundForm = document.getElementById('notFoundForm')
const notFoundInput = document.getElementById('notFoundInput')
const notFoundRandom = document.getElementById('notFoundRandom')

const maxRecords = 151

const urlParams = new URLSearchParams(window.location.search)
const pokemonName = urlParams.get('pokemon')

function formatHeight(height) {
    const heightInMeter = height / 10

    if (heightInMeter < 1) {
        const heightInCm = height * 10
        return `0,${heightInCm} cm`
    } else {
        return `${heightInMeter.toFixed(1)}0 m`
    }
}

function getStatsClass(level) {
    if (level < 45) {
        return `low`
    } else if (level >= 45 && level < 60) {
        return `medium`
    } else {
        return `high`
    }
}

function goTo(url) {
    window.location.href = url
}

function goToPokemon(nameOrNumber) {
    goTo(`./pokemon_details.html?pokemon=${encodeURIComponent(nameOrNumber)}`)
}

// Troca a página de detalhes pela tela de "não encontrado"
function showNotFound(title, text) {
    notFoundTitle.textContent = title
    notFoundText.textContent = text
    document.title = title
    bgColor.classList.add('is-not-found')
    notFoundInput.focus({ preventScroll: true })
}

function showLoadError(name, error) {
    if (name === null || name === '') {
        showNotFound('No Pokémon selected', 'The link is missing a Pokémon. Search for one below or go back to the Pokédex.')
    } else if (error && error.notFound) {
        showNotFound('Pokémon not found', `We couldn’t find “${name}”. Check the spelling or try a number from 1 to ${maxRecords}.`)
    } else {
        showNotFound('Couldn’t load this Pokémon', 'Something went wrong while loading. Check your connection and try again.')
    }
}

function loadPokemonDetail(name) {
    // sem nome na URL (?pokemon ou nada): nem chega a chamar a API
    if (name === null || name.trim() === '') {
        showLoadError(name === null ? null : '')
        return
    }

    pokeApi.getPokemonByName(name.trim().toLowerCase()).then((pokemon) => {
        bgColor.classList.add(`${pokemon.type}`)

        // cores do(s) tipo(s) usadas no gradiente de fundo (ver poke-detail.css)
        bgColor.style.setProperty('--c1', `var(--type-${pokemon.types[0]})`)
        if (pokemon.types[1]) {
            bgColor.style.setProperty('--c2', `var(--type-${pokemon.types[1]})`)
        }

        nameType.innerHTML = `
                <div class="nameNumber">
                    <h2>${pokemon.name}</h2>
                    <p id="number">#${pokemon.number}</p>
                </div>

                <div class="types">
                    ${pokemon.types.map((type) => `<p class="${type}">${type}</p>`).join('')}
                </div>

                <div class="imagePokemon">
                    <img src="${pokemon.photo}" alt="${pokemon.name}">
                </div>
        `

        listAtributos.innerHTML = `
                <ul class="list about__list">
                    <li>
                        <p class="label">Height</p>
                        <p>${formatHeight(pokemon.height)}</p>
                    </li>
                    <li>
                        <p class="label">Weight</p>
                        <p>${pokemon.weight} lbs</p>
                    </li>
                    <li>
                        <p class="label">Abilities</p>
                        <div class="value">
                            <p>${pokemon.abilities.map((ability) => ability).join(', ')}</p>
                        </div>
                    </li>
                </ul>

                <h3 style="color: black;">Breeding</h3>

                <ul class="list about__list">
                    <li>
                        <p class="label">Egg Groups</p>
                        <p class="value">${pokemon.eggGroup.join(', ')}</p>
                    </li>
                    <li>
                        <p class="label">Egg Cycle</p>
                        <p>${pokemon.eggCycle}</p>
                    </li>
                </ul>
        `
        base_stats.innerHTML = `
            <ul>
                ${pokemon.stats.map((s) => `
                    <li>
                        <p class="label">${s.name}</p>
                        <p class="value">${s.value}</p>
                        <div class="bar">
                            <div class="fill ${getStatsClass(s.value)}" style="width: ${Math.min(s.value, 100)}%;"></div>
                        </div>
                    </li>
                `).join(' ')}
            </ul>
        `
    }, (error) => showLoadError(name, error))
}

/* ---------- Tela de "não encontrado" ---------- */

notFoundForm.addEventListener('submit', (event) => {
    event.preventDefault()
    const value = notFoundInput.value.trim().toLowerCase().replace(/^#/, '')

    if (value === '') {
        notFoundInput.focus()
        return
    }
    goToPokemon(value)
})

notFoundRandom.addEventListener('click', () => {
    goToPokemon(Math.floor(Math.random() * maxRecords) + 1)
})

// clicar na pokébola faz ela balançar de novo
notFoundBall.addEventListener('click', () => {
    notFoundBall.classList.remove('is-wobbling')
    void notFoundBall.offsetWidth   // força o navegador a reiniciar a animação
    notFoundBall.classList.add('is-wobbling')
})

notFoundBall.addEventListener('animationend', () => {
    notFoundBall.classList.remove('is-wobbling')
})

loadPokemonDetail(pokemonName)
