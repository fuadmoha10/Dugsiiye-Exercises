import { useEffect, useState } from "react"

function App() {
  const [name, setName] =useState("");
  const [title, setTitle] =useState("hello");

  useEffect(()=>{
  if (name === "") {
      document.title = "Welcome!"
  }else{
    document.title = `${title} ${name} `
  }
  
  
  },[name,title])
   

  
   return (
    <>
    <div>
      
        <h1>Enter your name:</h1>
        <input type="text"  value={name} onChange={(e) => setName(e.target.value)}/>
        <h1>Choose a Greating</h1>
         <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}/>
    
     
      
    </div>
    </>
  )
}

export default App
