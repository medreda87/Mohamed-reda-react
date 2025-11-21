function RecipeItem(props) {

const Difficulty = ({ level }) => {
  return (
    <div>
      Difficulté: {Array.from({ length: level }).map((_, i) => (
        <span key={i}>🔥</span>
      ))}
    </div>
  );
};

const immg = {
    width: "100%",
    height: "250px",
    objectFit: "cover",
    borderRadius: "12px",
  };

const carde = {
    width: "400px",
    padding: "20px",
    margin: "20px auto",
    borderRadius: "15px",
    background: "white",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    fontFamily: "Arial",
  };
const box = {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "15px",
  };
const btn = {
    padding: "10px 15px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    background: "#d4e03836",
    transition: "0.3s",
    color:"#616156ea",

  };
const btnn = {
    padding: "10px 15px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    background: "#a930303f",
    transition: "0.3s",
    color:"#a93030f6",
  };
const btnnn = {
    padding: "10px 15px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    background: "#2acf533f",
    transition: "0.3s",
    color:"#30a938f6",
  };

const ull = {
    listStyle: "none",
    padding: "0",
    marginTop: "10px",
    textAlign: "left",
    display: "flex",
    gap: "20px",
    justifyContent: "center",
  };

const lii = {
    background: "#f7f7f7",
    padding: "10px",
    marginBottom: "8px",
    borderRadius: "8px",
    boxShadow: "0 2px 5px rgba(3, 2, 2, 0.05)",
    fontSize: "15px",
  };

  const ingredients = props.ingredients || [];

  return (
    <div style={carde}>
  <img src={props.image} alt="" style={immg} />
  <h1>{props.name}</h1>
<p style={{
    padding: "8px 16px",
    borderRadius: "8px",
    background: "#f1f5f9",
    color: "#365eba93",
    fontWeight: 600,
    border: "1px solid #e2e8f0",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    cursor: "pointer",
    transition: "0.2s",
}}>
  {props.category}
</p>
  <p>
  <strong>Ingredients</strong>
  </p>
  <ul style={ull}>
     {ingredients.map((re, index) => (
      <li key={index} style={lii}>
    {re}
  </li>
        ))}
  </ul>
<p>
  <Difficulty level={props.difficulty}/>
      </p>
  <p>
        <strong>{props.description}</strong>
      </p>
  <div style={box}>
  <button style={btn} onClick={() => props.onEdit()}>
          Modifier
  </button>
<button style={btnnn} onClick={props.onDuplicate}>
  Dupliquer
  </button>
  <button style={btnn} onClick={() => props.onsupp()}>
  Supprimer
  </button>
  </div>
    </div>
  );
}

export default RecipeItem;
