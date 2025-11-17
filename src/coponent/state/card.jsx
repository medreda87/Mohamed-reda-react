export default function Card(props){
  const card = {
    width: "300px",
    height: "400px",
    border: "2px solid green",
    margin: "10px",
    textAlign: "center",
    padding: "10px",
  };
  const styleImg = {
    width: "200px",
    height: "200px",
    objectFit: "cover",
    borderRadius: "10px"
  };
    return(
        <div style={card}>
            <img src={props.image} alt="" style={styleImg}/>
            <h2>{props.titre}</h2>
            <h3>{props.prix}</h3>
        </div>
    )
}