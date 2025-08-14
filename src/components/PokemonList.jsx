import React from 'react'

function PokemonList({curPokemon}) {
   // console.log(curPokemon.types[0].type.name)
    // const type = curPokemon.types[0].type.name

    const type = curPokemon.types.map((curType)=>curType.type.name).join(",")
    

  return (
    <>
      <li key={curPokemon.id}>
       <h3>{curPokemon.name}</h3> 
        <img src={curPokemon.sprites.front_default} alt={curPokemon.name} />
        <p>{curPokemon.stats[5].base_stat}</p>
        <p>{curPokemon.stats[5].stat.name}</p>
        
        <p>
        {
            type
        }
        </p>
        </li>
    </>
  )
}

export default PokemonList
