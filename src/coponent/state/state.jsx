import { use, useState } from "react";
import img from './image/img.png'
import img1 from './image/img1.png'
import img2 from './image/img2.png'
import img3 from './image/img3.png'
import Card from "./card";
export default function ExampleSTATE(){

const [titre,setTitre]=useState('')
const [prix,setPrix]=useState('')
const [image,setImage]=useState('')
const [choix,setChoix]=useState('All')
const [sort,setSort]=useState('')
const [search,setSerche]=useState('')
const [btn, setBtn] = useState(false);


const [reda,setReda]=useState([
    {titre:"NETTOYEUR PARFUMEUR SOL LAVANDE 5L",prix:"20",image:img},
    {titre:"NNETTOYANT POUR VITRES MIGLASS 5L",prix:"63",image:img1},
    {titre:"DESODORISANT D'ATMOSPHÈRE GÉRMICIDE AQUAFRESH 5KG",prix:"100",image:img2},
    {titre:"DESODORISANT D'ATMOSPHÈRE GÉRMICIDE",prix:"69",image:img3},
]);

// kifax filtrer pr nom
const resultat = reda.filter(e =>choix==='All'? true:e.titre === choix );
// kifax tri par prix
if(sort=='prix') resultat.sort((a,b)=>a.prix-b.prix)
// hadi de recherche
const serchee=resultat.filter(pro=>pro.titre.toLowerCase().includes(search.toLowerCase()))
//  hadi de form li 3melnaha fe button
const formm=(e)=>{
    e.preventDefault();
    if(!titre || !prix || !image){
        alert("tout les champ sont obligatoire");
        return;
    }
    if(Number(prix)<0){
        alert('dakhalna 3lik bellah wax kayn prix 9al mn 0');
        return
    }
    const noveau={
        titre:titre,
        prix:prix,
        image:image
    }
    setReda([...reda, noveau]);

        setTitre("");
        setPrix("");
        setImage("");
    
}

const tt={
    display:'flex',
    flexWrap:'wrap',
    gap: '100px'}

return(
    <div>
        <form action="">
<select onChange={(e)=>setChoix(e.target.value)}>
    <option value="All">All</option>
    {reda.map((re,index)=>(
        <option key={index} value={re.titre}>
            {re.titre}
        </option>
    ))}
</select>
<select name="" id="" onChange={(e)=>setSort(e.target.value)}>
    <option value="All">All</option>
    <option value="prix">year</option>
</select>
<input type="search" onChange={(e)=>setSerche(e.target.value)} />

<button type="button" onClick={() => setBtn(!btn)}>  {btn ? "Cacher le formulaire" : "Afficher le formulaire"}
</button>
 {btn && (
<div >
        <input type="text" value={titre} onChange={(e)=>setTitre(e.target.value)} />
        <input type="number" value={prix} onChange={(e)=>setPrix(e.target.value)} />
        <input type="file"  onChange={(e)=>setImage(URL.createObjectURL(e.target.files[0]))} />
        <button onClick={formm}>Ajouter</button>
</div>)}
    </form>
    <div style={tt}>
        {serchee.map((re,index)=>(
            <div key={index}>
                <Card titre={re.titre} prix={re.prix} image={re.image}/>
            </div>
        ))}
    </div>

    </div>
)
}