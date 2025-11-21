function MoodDisplay(props){
    return(
        <div style={props.style}>
            <h1 >
            Aujourd'huit, je me sens {props.value}!
            </h1>
        </div>

    )

}
export default MoodDisplay;