import { useState } from "react";

function RecipeForm(props) {
const [inputs, setInputs] = useState([]);
const addInput = () => {
setInputs([...inputs, ""]);
};
const afellad = (index, value) => {
const newInputs = [...inputs];
newInputs[index] = value;
setInputs(newInputs);
props.onIngredients([props.integ, ...newInputs].filter(Boolean));
};
const reda = {
position: "fixed",
top: 0,
left: 0,
width: "100vw",
height: "100vh",
backgroundColor: "rgba(0,0,0,0.5)",
display: "flex",
justifyContent: "center",
alignItems: "center",
zIndex: 1000,
};
const formm = {
width: "500px",
padding: "25px",
background: "white",
borderRadius: "12px",
boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
fontFamily: "Arial",
maxHeight: "90vh",
overflowY: "auto",
};
const btn = {
padding: "10px 15px",
borderRadius: "8px",
border: "none",
cursor: "pointer",
fontWeight: "bold",
background: "#f0f0f0",
transition: "0.3s",
marginRight: "10px",
};
const labe = {
fontWeight: "bold",
marginBottom: "5px",
display: "block",
};

const inpu = {
width: "100%",
padding: "10px",
borderRadius: "8px",
border: "1px solid #ccc",
marginBottom: "15px",
fontSize: "15px",
};

const re = { display: "flex", gap: "20px" };

return ( <div style={reda} onClick={props.onClose}>
<form
style={formm}
onClick={(e) => e.stopPropagation()} 
onSubmit={(e) => {
e.preventDefault();
const allIngredients = [props.integ, ...inputs].filter(Boolean);
props.onIngredients(allIngredients);
props.onAjoute(e);
}}
>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}> <h2>Nouvelle recette</h2> 
<button type="button" style={btn} onClick={props.onClose}>
Fermer </button> </div>

    <label style={labe}>Nom</label>
    <input
      style={inpu}
      type="text"
      placeholder="name"
      value={props.nom}
      onChange={(e) => props.onNom(e.target.value)}
      required
    />

    <label style={labe}>Catégorie</label>
    <select style={inpu} value={props.categ} onChange={(e) => props.onCateg(e.target.value)}>
      <option value="entrée">Entrée</option>
      <option value="plat">Plat</option>
      <option value="dessert">Dessert</option>
      <option value="boisson">Boisson</option>
    </select>

    <div style={re}>
      <input
        type="text"
        placeholder="Ingrédient 1"
        style={inpu}
        value={props.integ}
        onChange={(e) => props.onInteg(e.target.value)}
      />
    </div>

    {inputs.map((rr, index) => (
      <div key={index} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
        <input type="text" value={rr} onChange={(e) => afellad(index, e.target.value)} style={inpu}  />
        <button
          type="button"
          style={btn}
          onClick={() => {
            const newInputs = [...inputs];
            newInputs.splice(index, 1);
            setInputs(newInputs);
            props.onIngredients([props.integ, ...newInputs].filter(Boolean));
          }}
        >
          Supp
        </button>
      </div>
    ))}

    <button type="button" style={btn} onClick={addInput}>
      + Ajouter ingrédient
    </button>

    <label style={labe}>Difficulté</label>
    <input type="number" style={inpu} value={props.diff} onChange={(e) => props.ondiff(e.target.value)} />

    <label style={labe}>Description</label>
    <textarea style={inpu} value={props.desc} onChange={(e) => props.onDesc(e.target.value)} />

    <label style={labe}>Image</label>
    <input type="file" style={inpu} onChange={(e) => props.onImage(URL.createObjectURL(e.target.files[0]))} />

    <div style={{ marginTop: "10px", display: "flex", justifyContent: "flex-end" }}>
      <button type="submit" style={btn}>
        Enregistrer
      </button>
      <input type="reset" value="Annulé"  style={btn}           
      />
    </div>
  </form>
</div>


);
}

export default RecipeForm;
