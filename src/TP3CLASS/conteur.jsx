import { useState } from "react";
import React, { Component } from "react";
class ConteurClass extends Component{
    constructor(props){
        super(props);
            this.state={conteur:0}
        
    }

incrementer =()=>{
    this.setState({conteur:this.state.conteur+2})
}
decrementer =()=>{
    this.setState({conteur:this.state.conteur-2});
}
inisialise =()=>{
    this.setState({conteur:0});
}
incrementerOne =()=>{
    this.setState({conteur:this.state.conteur+1})
}
incrementerTo =()=>{
    this.setState({conteur:this.state.conteur+2})
}
incrementerTree =()=>{
    this.setState({conteur:this.state.conteur+3})
}
incrementerFour =()=>{
    this.setState({conteur:this.state.conteur+4})
}
decrementerOne =()=>{
    this.setState({conteur:this.state.conteur-1})
}
decrementerTo =()=>{
    this.setState({conteur:this.state.conteur-2})
}
decrementerTree =()=>{
    this.setState({conteur:this.state.conteur-3})
}
decrementerFour =()=>{
    this.setState({conteur:this.state.conteur-4})
}
reda={ padding: "10px 15px", borderRadius: "10px", background: "rgba(71, 224, 51, 0.8)", color: "black", border: "2px solid rgba(255, 255, 255, 0.18)", backdropFilter: "blur(10px)", boxShadow: "0 0 10px rgba(227, 228, 237, 0.37)", outline: "none", fontSize: "16px", cursor: "pointer", marginTop:"15px", marginLeft:"20px" }
af = {
  textAlign: "center",
  margin: "40px auto",
  width: "fit-content",
  padding: "20px 30px",
  border: "2px solid #333",
  borderRadius: "15px",
  boxShadow: "0 0 10px rgba(0,0,0,0.2)",
  background: "linear-gradient(135deg, #494a6973, #5b5d6d7a)",
  marginTop:'150px'
};
  dd = {
    marginTop: "20px"
  };render() {
    return(
        <div style={this.af}>
        <h1>{this.state.conteur}</h1>
        <div style={this.dd}>
        <button onClick={this.incrementer} style={this.reda}>incrementer</button>
        <button onClick={this.decrementer} style={this.reda}>decrementer</button>
        <button onClick={this.inisialise} style={this.reda}>inisialise</button>
        </div>
        <div style={this.dd}>
        <h3>incremente</h3>
        <button onClick={this.incrementerOne} style={this.reda}>1</button>
        <button onClick={this.incrementerTo} style={this.reda}>2</button>
        <button onClick={this.incrementerTree} style={this.reda}>3</button>
        <button onClick={this.incrementerFour} style={this.reda}>4</button>
        </div>
        <div style={this.dd}>
        <h3>decrementer</h3>
        <button onClick={this.decrementerOne} style={this.reda}>1</button>
        <button onClick={this.decrementerTo} style={this.reda}>2</button>
        <button onClick={this.decrementerTree} style={this.reda}>3</button>
        <button onClick={this.decrementerFour} style={this.reda}>4</button>
        </div>
        </div>
    )
}}
export default ConteurClass;
