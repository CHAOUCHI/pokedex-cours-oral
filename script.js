async function main(){

    // 1. Je récupère tout les pokemons (array)
    const pokemons_arr = await fetch("https://pokebuildapi.fr/api/v1/pokemon/limit/3").then(res=>res.json())

    // 2.  for each pokemon
    pokemons_arr.forEach(pokemon_obj => {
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
        pokemon_elem.querySelector(".image").setAttribute("src",pokemon_obj.sprite)


        // c. appendCHild : afficher à l'écran
        const pokemonList_elem = document.querySelector(".pokemon-list");
        pokemonList_elem.appendChild(pokemon_elem);

    })
}

main();