import { useEffect, useState } from "react";

function App() {
  const [show, setShow] = useState({x:0, y:0});
   
  
  useEffect(()=>{
     window.addEventListener("mousemove", (e)=>{
    setShow({x:e.clientX, y:e.clientY})
    console.log(e.clientX);
    
    
   },[])
  })
  return (
    <>
     <p>ClientX: {show.x}</p>
     <p>ClientY: {show.y}</p>
    </>
  );
}

export default App;