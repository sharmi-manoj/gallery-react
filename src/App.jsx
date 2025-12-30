import "./App.css"

function App(props){


  return(
      
   
      <div className="card">
        <div className="image-container">
          <img src={props.image} alt={props.title} />

        </div>
        <h4>{props.title}</h4>
        <p>{props.desc}</p>
      </div>
    
    
  )
}
  
export default App