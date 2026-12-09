# Pokédex 2.0
 
Uma Pokédex responsiva e animada, feita com HTML, CSS, Bootstrap e JavaScript puro. Os dados vêm da [PokéAPI](https://pokeapi.co/), e cada Pokémon ganha uma identidade visual própria com as cores do seu tipo.
 
## Prévia
 
### Listagem
 
Cards com gradiente nas cores dos tipos, barra de busca e botão para carregar mais Pokémon.
 
![Página inicial da Pokédex, com a barra de busca e os cards dos primeiros Pokémon](assets/image/Página-inicial-da-pokedex.png)
 
### Detalhes: aba About
 
Altura, peso, habilidades, grupos de ovos e ciclo de ovos.
 
![Página de detalhes do Bulbasaur com a aba About aberta](assets/image/bulbassaur.png)
 
### Detalhes: aba Base Stats
 
Status base com barras que se animam ao abrir a aba.
 
![Página de detalhes do Charizard com a aba Base Stats aberta](assets/image/charizard-status.png)
 
## Funcionalidades
 
- Listagem dos 151 Pokémon da primeira geração, carregados de 10 em 10 pelo botão **Load More**.
- Busca por **nome** (ou parte dele) e por **número**, como `char`, `pikachu`, `25` ou `#25`.
- Mensagem de "nenhum Pokémon encontrado" quando a busca não retorna resultado.
- Página de detalhes com duas abas:
  - **About:** altura, peso, habilidades, grupos de ovos (*Egg Groups*) e ciclo de ovos (*Egg Cycle*).
  - **Base Stats:** HP, Attack, Defense, Special-Attack, Special-Defense e Speed, com barras coloridas por faixa de valor.
- Cores e gradientes definidos pelo(s) tipo(s) do Pokémon. Quando há dois tipos, as duas cores se combinam.
- Tela própria quando o Pokémon não existe ou a URL vem sem parâmetro, com campo de busca, botão de voltar e um botão de Pokémon aleatório.
- Layout responsivo, de celulares a monitores ultrawide.
- Animações de entrada, hover e fundo, que respeitam a preferência de movimento reduzido do sistema.
 
## Tecnologias
 
- **HTML5**
- **CSS3:** variáveis CSS, Flexbox, Grid, Media Queries, `@keyframes` e View Transitions
- **Bootstrap:** usado nas abas da página de detalhes
- **JavaScript puro:** Fetch API, Promises e manipulação do DOM
- **[PokéAPI](https://pokeapi.co/)** como fonte dos dados
 
## Como executar
 
Não há dependências para instalar.
 
1. Clone o repositório:
   ```bash
   git clone <url-do-repositorio>
   ```
2. Abra a pasta do projeto no VS Code.
3. Com a extensão **Live Server**, clique em **Go Live** no `index.html`.
 
Qualquer servidor local estático também funciona. É preciso ter conexão com a internet, porque os dados da PokéAPI, as fontes e o Bootstrap são carregados online.
 
## Como funciona
 
1. A listagem (`index.html` e `main.js`) busca os Pokémon em `https://pokeapi.co/api/v2/pokemon` e monta um card para cada um.
2. Cada card é um link para `pokemon_details.html?pokemon=<nome>`.
3. A página de detalhes (`poke-details.js`) lê o nome na URL e faz **duas requisições em sequência**:
   - `/pokemon/<nome>`, com tipos, imagem, altura, peso, habilidades e status;
   - `/pokemon-species/<id>`, com os grupos de ovos (`egg_groups`) e o ciclo de ovos (`hatch_counter`).
4. Os dados são organizados em um objeto `Pokemon` (`pokemon-model.js`) e exibidos na tela.
5. A busca carrega a lista de nomes uma única vez, filtra no navegador e só busca os detalhes dos Pokémon que correspondem ao termo digitado.
 
## Estrutura do projeto
 
```
Pokedex/
├── index.html                # listagem
├── pokemon_details.html      # detalhes de um Pokémon
│
└── assets/
    ├── css/
    │   ├── global.css        # cores dos tipos, animações e estilos compartilhados
    │   ├── pokedex.css       # estilos da listagem e da busca
    │   └── poke-detail.css   # estilos da página de detalhes
    ├── image/
    └── js/
        ├── pokemon-model.js  # classe Pokemon
        ├── poke-api.js       # requisições à PokéAPI
        ├── main.js           # listagem, paginação e busca
        └── poke-details.js   # página de detalhes
```
## Créditos
 
Dados fornecidos pela [PokéAPI](https://pokeapi.co/). Pokémon e seus personagens são marcas registradas de Nintendo, Game Freak e Creatures Inc. 
Este é um projeto pessoal e educacional, sem fins lucrativos e sem vínculo com essas empresas.
 
