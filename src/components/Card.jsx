import "../styles/Card.css";

export default function Card({ imgSource, name, clicked }) {
  let image = imgSource || null;
  return (
    <div className="container" onClick={clicked}>
      {image && <img src={image} alt="" />}
      <h2>{name}</h2>
    </div>
  );
}
