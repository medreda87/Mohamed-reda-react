function Aide(){
const box = {
    
    padding: "20px",
    margin: "20px auto",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    fontFamily: "Arial",
    textAlign: "left",
  };

  const title = {
    textAlign: "center",
    marginBottom: "15px",
  };

  const ul = {
    paddingLeft: "20px",
    lineHeight: "1.6",
  };
    return(
        <div style={box}>
            <h1 style={title}>Aide rapide</h1>
            <ul style={ul}>
                <li>
                    cliqué sur la botton <strong>Ajouter un nouvelle recette </strong> pour ajouter un nouvelle recette
                </li>
                <li>
                    pagination némuroté au bas de la page
                </li>
            </ul>
        </div>
    )
}
export default Aide;