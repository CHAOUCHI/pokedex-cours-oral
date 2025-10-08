async function main() {

    // 1. Je récupère tout les pokemons (array)
    const pokemons_arr = await fetch("https://pokebuildapi.fr/api/v1/pokemon/limit/3").then(res => res.json())

    // 2.  for each pokemon
    pokemons_arr.forEach(pokemon_obj => {

        // a. create pokemon HTML Element
        const pokemon_elem = createPokemonItem(pokemon_obj);

        // c. appendCHild : afficher à l'écran
        const pokemonList_elem = document.querySelector(".pokemon-list");
        pokemonList_elem.appendChild(pokemon_elem);
        const pokemon_append_elem = pokemonList_elem.lastElementChild;

        pokemon_append_elem.addEventListener("click", () => {
            const pokemonId = pokemon_append_elem.querySelector(".pokeid").innerText;
            console.log(pokemonId);
            // fetch
            fetch("https://pokebuildapi.fr/api/v1/pokemon/" + pokemonId).then(res => res.json())
            .then(pokemon_obj => {

                editPokemonDetail(pokemon_obj);

            })
        })

    });

    // Left Panel
    const searchForm = document.querySelector(".search-pokemon");
    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);

        console.log(formData.get("search_input"));
        const pokemonName_str = formData.get("search_input");
        // fetch
        fetch("https://pokebuildapi.fr/api/v1/pokemon/" + pokemonName_str).then(res => res.json())
            .then(async pokemon_obj => {

                editPokemonDetail(pokemon_obj);
                if(pokemon_obj.apiEvolutions.length <= 0 )return;

                const evo_obj = await fetch("https://pokebuildapi.fr/api/v1/pokemon/" + pokemon_obj.apiEvolutions[0].pokedexId).then(res=>res.json());

                const evo_elem = createPokemonItem(evo_obj);
                // c. appendCHild : afficher à l'écran
                const pokemonDetail_elem = document.querySelector(".evolutation-container");
                pokemonDetail_elem.innerHTML = "";
                pokemonDetail_elem.appendChild(evo_elem);

            })

    })



}

main();


function editPokemonDetail(pokemon_obj) {
    console.log(pokemon_obj);

    // 1. querySelector
    const name_elem = document.querySelector(".detail-name");
    const id_elem = document.querySelector(".detail-id");
    const img_elem = document.querySelector(".detail-img");

    // 2. Modifier

    // contenu
    name_elem.innerText = pokemon_obj.name;
    id_elem.innerText = pokemon_obj.id;

    // attribut
    img_elem.setAttribute("src", pokemon_obj.image);




}


function createPokemonItem(pokemon_obj) {
    // console.log(pokemon_obj)
    const template_pokemon = document.querySelector(".template-pokemon");
    // a. je clone
    const pokemon_elem = template_pokemon.content.cloneNode(true);
    console.log(pokemon_elem)
    // b. je modifie 
    pokemon_elem.querySelector(".pokeid").innerText = pokemon_obj.id;

    // (text(p)  pokemon.name
    pokemon_elem.querySelector(".name").innerText = pokemon_obj.name;

    // et img (src)) pokemon.image
    pokemon_elem.querySelector(".image").setAttribute("src", pokemon_obj.sprite)

    return pokemon_elem;
}