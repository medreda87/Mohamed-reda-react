export default function Article(props){
    return(
        <div  style={{
            border:"1px solid green",
            width:'30%',
            marginTop:'10px',
          }}>
            <h1>{props.name}</h1>
            <h3>{props.age}</h3>
            <h4>{props.college}</h4>
        </div>
    );
}