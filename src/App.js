import { Routes, Route, useNavigate } from "react-router-dom";
import { useState } from "react";
import RecipeList from "./tp4/RecipeList";
import RecipeForm from "./tp4/RecipeForm";
import img1 from "./image/image1.png";

function App() {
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

  const [editIndex, setEditIndex] = useState(null);
  const [name, setName] = useState("");
  const [cat, setCat] = useState("");
  const [ing, setIngList] = useState([]);
  const [difficulty, setDifficult] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const resetForm = () => {
    setName(""); setCat(""); setIngList([]); setDifficult(""); setDescription(""); setImage(""); setEditIndex(null);
  }

  const AjouterList = (e) => {
    e.preventDefault();
    const newRecipe = { name, category: cat, ingredients: ing, difficulty, description, image };

    if (editIndex !== null) {
      const updated = [...List];
      updated[editIndex] = newRecipe;
      setList(updated);
    } else {
      setList([...List, newRecipe]);
    }

    resetForm();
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
    const r = List[index];
    setList([...List, { ...r }]);
  };

  const SuppRecipe = (index) => {
    setList(List.filter((_, i) => i !== index));
  };

  return (
    <Routes>
      <Route
        path="/"
        element={<RecipeList List={List} onEdit={editRecipe} onDuplicate={duplicateRecipe} onDelete={SuppRecipe} />}
      />
      <Route
        path="/RecipeList"
        element={<RecipeList List={List} onEdit={editRecipe} onDuplicate={duplicateRecipe} onDelete={SuppRecipe} />}
      />
      <Route
        path="/RecipeForm"
        element={
          <RecipeForm
            nom={name} onNom={setName}
            categ={cat} onCateg={setCat}
            integ={ing} onInteg={setIngList}
            diff={difficulty} ondiff={setDifficult}
            desc={description} onDesc={setDescription}
            onImage={setImage} onIngredients={setIngList}
            onAjoute={AjouterList}
            editIndex={editIndex}
            onClose={() => { resetForm(); navigate(-1); }}
          />
        }
      />
    </Routes>
  );
}

export default App;
