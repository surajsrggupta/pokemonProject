import React, { useEffect, useState } from "react";
import PokemonList from "./PokemonList";

function Pokemon() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("")
 

  const API = "https://pokeapi.co/api/v2/pokemon?limit=24";

  const fetchPokemon = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();

      const detailedFetch = data.results.map(async (curData) => {
        const res = await fetch(curData.url);
        const data = await res.json();
        return data;
      });
      const detailedData = await Promise.all(detailedFetch);
      console.log(detailedData)
      setPokemon(detailedData);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
      setError(error);
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  const searchPokemon = pokemon.filter((curPok)=>curPok.name.toLowerCase().includes(search.toLowerCase()))
 

  if (loading) {
    return (
      <div>
        <h2>Loading...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h3>{error.message}</h3>
      </div>
    );
  }

  return (
    <>
      <header>
        <h1>Pokemon</h1>
      </header>
      <section>
        <input type="text" value={search} onChange={(e)=> setSearch(e.target.value)} />
      </section>
      <section>
        <ul>
          {searchPokemon.map((curPokemon) => {
            return <PokemonList key={curPokemon.id} curPokemon= {curPokemon} />;
          })}
        </ul>
      </section>
    </>
  );
}

export default Pokemon;
