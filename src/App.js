// import logo from './logo.svg';
// import './App.css';
// import Article from './coponent/props';
// import Myinput from './coponent/muinput';
// import ExampleSTATE from './coponent/state/state';
// import ConteurClass from './TP3CLASS/conteur';
import RecipeList from './tp4/RecipeList';
// // import Kolxi from './TP3CLASS/kolxi';
// import Kolxi from './revesion/kolxi';
import RecipeForm from './tp4/RecipeForm';

function App() {
  const reda=[
    {name:"mohamed reda",age:"18",college:'ntic'},
    {name:"ayoub",age:"19",college:'ayacha'},
    {name:"sayah",age:"19",college:'gezenaya'}
  ]
  return (
    <div>
<RecipeList/>
    </div>
   
  );
  
}


export default App;
