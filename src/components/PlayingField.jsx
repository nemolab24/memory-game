import "../styles/PlayingField.css";
import Card from "./Card.jsx";

function PlayingField({ Data, clicked }) {
  return (
    <div className="field">
      {Data.map((statPokemon) => (
        <Card
          key={statPokemon.id}
          name={statPokemon.name}
          imgSource={statPokemon.image}
          clicked={() => clicked(statPokemon.name)}
        />
      ))}
    </div>
  );
}

export default PlayingField;
