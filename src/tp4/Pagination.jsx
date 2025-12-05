import { useState } from "react";
import RecipeItem from "./RecipeItem";
function Pagination({recip,onEdit,onDuplicate,onDelete }) {
const [currentPage, setCurrentPage] = useState(1);
const itemsPerPage = 2;
const btn = {
padding: "10px 15px",
borderRadius: "8px",
border: "none",
cursor: "pointer",
fontWeight: "bold",
background: "#6a50e044",
transition: "0.3s",
marginRight: "10px",

};
if (!recip || recip.length === 0) {
    return <p>Aucune recette trouvée.</p>;
  }

const lastItem = currentPage * itemsPerPage;
const firstItem = lastItem - itemsPerPage;
const currentItems = recip.slice(firstItem, lastItem);
const totalPages = Math.ceil(recip.length / itemsPerPage);

return (
    <div>
    <div style={{ display: "flex", gap: "20px" }}>
    {currentItems.map((item, i) => {
    const reda = firstItem + i;
return (
<RecipeItem
key={reda}
name={item.name}
category={item.category}
ingredients={item.ingredients}
difficulty={item.difficulty}
description={item.description}
image={item.image}
    onEdit={() =>onEdit(reda)}
onDuplicate={() => onDuplicate(reda)}
onsupp={() => onDelete(reda)}
/>
          );
        })}
      </div>

      <div style={{ marginTop: "10px" }}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button 
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            disabled={currentPage === i + 1}
            style={btn}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
export default Pagination
