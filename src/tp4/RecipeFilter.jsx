function RecipeFilter(props){
    const reda={ padding: "10px 15px",
        borderRadius: "10px",
        background: "rgba(255, 255, 255, 0.1)",
        color: "black",
        border: "2px solid rgba(255, 255, 255, 0.67)",
        backdropFilter: "blur(50px)",
        boxShadow: "0 0 10px rgba(31, 32, 44, 0.7)",
        outline: "none", fontSize: "16px", 
        cursor: "pointer", marginTop:"15px",
        marginLeft:"300px" }
            const redag={ padding: "10px 15px",
        borderRadius: "10px",
        background: "rgba(255, 255, 255, 0.1)",
        color: "black",
        border: "2px solid rgba(255, 255, 255, 0.67)",
        backdropFilter: "blur(50px)",
        boxShadow: "0 0 10px rgba(31, 32, 44, 0.7)",
        outline: "none", fontSize: "16px", 
        cursor: "pointer", marginTop:"15px",
        marginLeft:"10px" }
    return(
        <div>
        <input type="search" style={reda} placeholder='recherche' value={props.search} onChange={(e)=>props.oncl(e.target.value)} />
        <select name="" id="" onChange={(e)=>props.onSelect(e.target.value)} style={redag}>
            <option value="All">All</option> 
            {
                props.reda.map((li,index)=>(
                    <option value={li.category}>{li.category}</option>
                ))
            }
        </select>
        </div>
    )
}
export default RecipeFilter;