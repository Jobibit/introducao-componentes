function Card({ nome, descricao }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>{nome}</h3>
      <p>{descricao}</p>
    </div>
  );
}

export default Card;