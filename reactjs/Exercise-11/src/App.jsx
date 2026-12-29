import { useState } from "react"
import LoginFrom from "./LoginFrom";
import Welcome from "./Welcome";


const App = () => {
const [username, setUsername]=useState("");
const [pass, setPass]=useState(0);
const [isLogin, setIslogin]=useState(false);
    
   
const logIn = (user, password)=>{
  setUsername(user)
  setPass(password)
  setIslogin(true)
}

const logOut = () =>{
  setUsername("")
  setIslogin(false)
}
  return (
    <>
   
   {isLogin ?<Welcome logOut={logOut} pass={pass} username={username}/> : <LoginFrom logIn={logIn}/> }

    </>
  )
}

export default App;
