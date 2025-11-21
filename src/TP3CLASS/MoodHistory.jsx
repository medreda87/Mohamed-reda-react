function MoodHistory(props) {  
  return (
    <div>
      <h1>Historique</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {props.history.map((mood, index) => (
          <li
            key={index}
            style={{
              background: mood.color,
              margin: "5px 0",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            {mood.value}
          </li>
        ))}
      </ul>
    </div>
  );
}


export default MoodHistory;