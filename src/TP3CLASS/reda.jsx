function  MoodSelector(props){
  const dd = {
    display: "flex",
    margin: "10px",
  };
    return(
        <div style={dd}> 
            <button style={props.style} onClick={props.onClick}>{props.label}</button>
        </div>
    )
}
export default MoodSelector;