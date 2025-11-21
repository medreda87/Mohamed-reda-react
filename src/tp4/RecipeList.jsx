// import RecipeItem from "./RecipeItem";
import img1 from "../image/image1.png";
import RecipeForm from "./RecipeForm";
import { useState } from "react";
import RecipeFilter from "./RecipeFilter";
import Pagination from "./Pagination";
import Aide from "./Aide";
function RecipeList() {
  const [List, setList] = useState([
    {
      name: "Salade César",
      category: "Entrée",
      ingredients: ["Laitue", "Poulet", "Parmesan", "Croutons"],
      difficulty: 2,
      description: "Une salade fraîche et croquante.",
      image: img1,
    },
  ]);

  const [redaa, setReda] = useState(false);
  const [name, setName] = useState("");
  const [cat, setCat] = useState("");
  const [int, setInt] = useState([]);
  const [difficulty, setDifficult] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [rech, setRech] = useState("");
  const [fit, setFilt] = useState("All");
  const [editIndex, setEditIndex] = useState(null);
  const [ing, setIngList] = useState([]);


  const vvv = List.filter((li) => fit === "All" || li.category === fit);
  const ree = vvv.filter((li) =>
    li.name.toLowerCase().includes(rech.toLowerCase())
  );


  const AjouterList = (e) => {
    e.preventDefault();
    if(Number(difficulty)<0 ||Number(difficulty>5)){
        alert("madarxi nerdem had tp bla 3iratt hhh")
    }
    const newRecipe = {
      name,
      category: cat,
      ingredients: ing,
      difficulty,
      description,
      image,
    };

    if (editIndex !== null) {
      const updatedList = [...List];
      updatedList[editIndex] = newRecipe;
      setList(updatedList);
      setEditIndex(null);
    } else {
      setList([...List, newRecipe]);
    }

    setReda(false);
    setName("");
    setCat("");
    setInt([]);
    setDifficult("");
    setDescription("");
    setImage("");
    setIngList([]);
  };


  const editRecipe = (index) => {
    const recipe = List[index];

    setEditIndex(index);
    setName(recipe.name);
    setCat(recipe.category);
    setInt(recipe.ingredients);
    setDifficult(recipe.difficulty);
    setDescription(recipe.description);
    setImage(recipe.image);
    setIngList(recipe.ingredients);

    setReda(true);
  };
  const duplicateRecipe = (index) => {
  const recipe = List[index];
  const newRecipe = {...recipe,};
  setList([...List, newRecipe]);
};

const SuppRecipe=(index)=>{
  const newList = List.filter((_, i) => i !== index);
  setList(newList);
}
  const redaf = {
    padding: "10px 15px",
    borderRadius: "10px",
    background: "rgba(56, 111, 163, 0.65)",
    color: "black",
    border: "2px solid rgba(255, 255, 255, 0.67)",
    boxShadow: "0 0 10px rgba(31, 32, 44, 0.7)",
    outline: "none",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "15px",
    marginLeft: "10px",
  };

  return (
    <div  style={{
  minHeight: "100vh",
  background: "linear-gradient(135deg, #b7c0cb8f 0%, #7d89946e 50%, #002e69 100%)",
  padding: "20px",
  boxSizing: "border-box",
  fontFamily: "Arial, sans-serif",}}
>

    <div style={{display:"flex",justifyContent:"center"}}>
        <div>
<h1 style={{ textAlign: "center", color: "#386FA3", marginBottom: "20px" }}>
   🍕 Creative Recette Builder
</h1>        </div>
      <div>
        <RecipeFilter search={rech} oncl={setRech} reda={List} onSelect={setFilt} />
      </div>
    <div>
        <button style={redaf} onClick={() => setReda(!redaa)}>
        {redaa ? "Fermer" : "Créer une nouvelle recette"}
      </button>
</div>
</div>
<div style={{display:"flex",gap:"20px",justifyContent:"center"}}>
<div>

{/* 
      {ree.map((li, index) => (
        <RecipeItem
          key={index}
          name={li.name}
          category={li.category}
          ingredients={li.ingredients}
          difficulty={li.difficulty}
          description={li.description}
          image={li.image}
          formm={redaa}
          onform={setReda}
          onEdit={() => editRecipe(index)}
          onDuplicate={() => duplicateRecipe(index)}
          onsupp={(() => SuppRecipe(index))}
        />
      ))} */}

      {redaa && (
        <RecipeForm
          formm={redaa}
          onform={setReda}
          nom={name}
          onNom={setName}
          categ={cat}
          onCateg={setCat}
          integ={int}
          onInteg={setInt}
          diff={difficulty}
          ondiff={setDifficult}
          desc={description}
          onDesc={setDescription}
          onImage={setImage}
          onAjoute={AjouterList}
          onIngredients={setIngList}
        onClose={() => setReda(false)}
        />
      )}
<Pagination 
  recip={ree}
  onEdit={editRecipe}
  onDuplicate={duplicateRecipe}
  onDelete={SuppRecipe}
/>  
</div>
<div>
    <Aide/>

</div>
</div>
</div>
  );
}

export default RecipeList;
