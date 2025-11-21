import MoodSelector from "./reda";
import MoodDisplay from "./cc";
import { useState } from "react";
import MoodHistory from "./MoodHistory";
function Kolxi(){
const [moods,setMoods] =useState([ 
{ label: "😊 Heureux", value: "Heureux", color: "#ffeb3b" }, 
{ label: "😴 Fatigué", value: "Fatigué", color: "#81d4fa" }, 
{ label: "😡 Stressé", value: "Stressé", color: "#ef9a9a" }, 
{ label: "😎 Motivé", value: "Motivé", color: "#a5d6a7" }, 
]); 

  const container = {
    display: "flex",         
    gap: "10px",             
    alignItems: "center",
    justifyContent: "center",
    marginTop: "20px"
  };
  const rr={
    textAlign:"center",
  }
  const tt={
    width:"100%",
    height:"800px",
    background:"rgba(156, 146, 146, 0.32)"
  }
const [motive,setMotive]=useState({color: "",value:"Aucun humeur😶" })
const [history, setHistory] = useState([]);

  const ff= (cc) => {
    setMotive(cc);
    setHistory([...history,cc]); 
  };
  const gg=()=>{
    setHistory([]);
  }
return(
    <div style={tt}>
    <h1 style={rr}>MoodBoard 🎨</h1>



    <div style={container}>
    {
    moods.map((re,index)=>(
                    <MoodSelector
          key={index}
          label={re.label}
          style={{ background:re.color,padding: "10px 15px", borderRadius: "10px", color: "black", border: "2px solid rgba(255, 255, 255, 0.18)", backdropFilter: "blur(10px)", boxShadow: "0 0 10px rgba(227, 228, 237, 0.37)", outline: "none", fontSize: "16px", cursor: "pointer", marginTop:"15px", marginLeft:"20px"
        
        }}
        onClick={() => ff({ color: re.color, value: re.value })}
        />
        ))
    }
    </div>
<button onClick={() => setMotive({ color: "",value: "Aucun humeur😶" })}style={{background:"#d187dbb6",padding: "10px 15px", borderRadius: "10px", color: "black", border: "2px solid rgba(255, 255, 255, 0.18)", backdropFilter: "blur(10px)", boxShadow: "0 0 10px rgba(227, 228, 237, 0.37)", outline: "none", fontSize: "16px", cursor: "pointer", marginTop:"15px", marginLeft:"20px"
        
}}>baraka a weliidi </button>

<button onClick={gg} style={{background:"#ef9a9a",padding: "10px 15px", borderRadius: "10px", color: "black", border: "2px solid rgba(255, 255, 255, 0.18)", backdropFilter: "blur(10px)", boxShadow: "0 0 10px rgba(227, 228, 237, 0.37)", outline: "none", fontSize: "16px", cursor: "pointer", marginTop:"15px", marginLeft:"20px"
        
}}>messah aweliidii </button>

<MoodDisplay value={motive.value}
style={{background:motive.color,padding: "10px 15px", borderRadius: "10px", color: "black", border: "2px solid rgba(255, 255, 255, 0.18)", backdropFilter: "blur(10px)", boxShadow: "0 0 10px rgba(227, 228, 237, 0.37)", outline: "none", fontSize: "16px", cursor: "pointer", marginTop:"15px", marginLeft:"20px"
        
}}/>

<MoodHistory history={history} />
    </div>
)

}
export default Kolxi;