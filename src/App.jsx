import { useState, useEffect } from "react";
import PlayingField from "./components/PlayingField.jsx";
import ScoreBoard from "./components/ScoreBoard.jsx";
import "./App.css";

const basicURL = "https://pokeapi.co/api/v2/pokemon/";

const max = 1025;
const basicTwelve = [1, 8, 15, 22, 29, 36, 43, 50, 57, 64, 71, 78];
const basicSpots = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

function shuffleNumbers(number, max) {
  const shuffled = [];
  while (shuffled.length < number) {
    const rand = Math.floor(Math.random() * max) + 1;
    if (!shuffled.includes(rand)) {
      shuffled.push(rand);
    }
  }
  return shuffled;
}

async function fetchPokemonData(id) {
  try {
    const objectData = await fetch(`${basicURL}${id}/`);
    const data = await objectData.json();
    return {
      id: data.id,
      name: data.name,
      image: data.sprites.front_default,
      clicked: false,
    };
  } catch (error) {
    console.error("Error fetching Pokémon data:", error);
  }
}

function shuffle(array) {
  const result = [...array]; // clone to avoid mutating original
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function App() {
  const [pokemonData, setPokemonData] = useState([]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [chosenPokemon, setChosenPokemon] = useState(basicTwelve);

  function addScore(pokemonName) {
    const current = score + 1;
    const pokemon = pokemonData.find((pokemon) => pokemon.name === pokemonName);
    if (pokemon && !pokemon.clicked) {
      setScore(current);
      const updatedData = [...pokemonData];
      updatedData[pokemonData.indexOf(pokemon)] = { ...pokemon, clicked: true };
      setPokemonData(shuffle(updatedData));
      if (current >= highScore) {
        setHighScore(current);
      }
    } else if (pokemon && pokemon.clicked) {
      setScore(0);
      const resetData = pokemonData.map((p) => ({ ...p, clicked: false }));
      const shuffleData = shuffle(resetData);
      setPokemonData(shuffleData);
    }
  }

  function reShuffle() {
    setChosenPokemon(shuffleNumbers(chosenPokemon.length, max));
    setScore(0);
  }

  function resetShuffle() {
    setChosenPokemon(basicTwelve);
    setScore(0);
  }

  useEffect(() => {
    async function fetchAll() {
      const results = await Promise.all(basicSpots.map((id) => fetchPokemonData(chosenPokemon[id])));
      setPokemonData(results);
    }
    fetchAll();
  }, [chosenPokemon]);
  return (
    <>
      <ScoreBoard score={score} highScore={highScore} reShuffle={reShuffle} reset={resetShuffle} />
      <PlayingField Data={pokemonData} clicked={addScore} />
    </>
  );
}

export default App;
