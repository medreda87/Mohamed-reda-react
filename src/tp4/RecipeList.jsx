// RecipeList.js
import { useNavigate } from "react-router-dom";
import img1 from "../image/image1.png";
import RecipeFilter from "./RecipeFilter";
import Pagination from "./Pagination";
import Aide from "./Aide";
import { useState } from "react";

function RecipeList() {
  const navigate = useNavigate();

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

  const [name, setName] = useState("");
  const [cat, setCat] = useState("");
  const [difficulty, setDifficult] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [ing, setIngList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = List.filter(
    (r) => (filter === "All" || r.category === filter) &&
           r.name.toLowerCase().includes(search.toLowerCase())
  );

  const AjouterOuModifier = (e) => {
    e.preventDefault();
    const newRecipe = { name, category: cat, ingredients: ing, difficulty, description, image };
    
    if (editIndex !== null) {
      // Modifier recette
      const updated = [...List];
      updated[editIndex] = newRecipe;
      setList(updated);
      setEditIndex(null);
    } else {
      // Ajouter nouvelle recette
      setList([...List, newRecipe]);
    }

    // reset form
    setName(""); setCat(""); setIngList([]); setDifficult(""); setDescription(""); setImage("");
    navigate("/RecipeList");
  };

  const editRecipe = (index) => {
    const r = List[index];
    setEditIndex(index);
    setName(r.name);
    setCat(r.category);
    setIngList(r.ingredients);
    setDifficult(r.difficulty);
    setDescription(r.description);
    setImage(r.image);
    navigate("/RecipeForm");
  };

  const duplicateRecipe = (index) => {
    setList([...List, { ...List[index] }]);
  };

  const deleteRecipe = (index) => {
    setList(List.filter((_, i) => i !== index));
  };

  const buttonStyle = {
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
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #b7c0cb8f 0%, #7d89946e 50%, #002e69 100%)",
      padding: "20px",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{display:"flex", justifyContent:"center", gap:"10px", marginBottom:"20px"}}>
        <h1 style={{ color:"#386FA3" }}>🍕 Creative Recette Builder</h1>
        <RecipeFilter search={search} oncl={setSearch} reda={List} onSelect={setFilter} />
        <button style={buttonStyle} onClick={() => navigate("/RecipeForm")}>Créer une nouvelle recette</button>
      </div>

      <div style={{display:"flex", gap:"20px", justifyContent:"center"}}>
        <div>
          <Pagination 
            recip={filtered} 
            onEdit={editRecipe} 
            onDuplicate={duplicateRecipe} 
            onDelete={deleteRecipe} 
          />
        </div>
        <div><Aide/></div>
      </div>
    </div>
  );
}

export default RecipeList;
