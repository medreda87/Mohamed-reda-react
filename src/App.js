import logo from './logo.svg';
import './App.css';
import Article from './coponent/props';
import Myinput from './coponent/muinput';
import ExampleSTATE from './coponent/state/state';
function App() {
  const reda=[
    {name:"mohamed reda",age:"18",college:'ntic'},
    {name:"ayoub",age:"19",college:'ayacha'},
    {name:"sayah",age:"19",college:'gezenaya'}
  ]
  return (
    // <div>
    // <div className="App">
    //   {reda.map((re,index)=>(
    //     <div key={index} >
    //       <Article name={re.name} age={re.age} college={re.college}/>
    //     </div>
    //   ))}
    // </div>
    // <Myinput/>
    // </div>
    <div>
      <ExampleSTATE/>
    </div>
  );
  
}


export default App;
