import { useState } from "react"

function App() {

  const [user, setUser] = useState(null);
  const [inputText, setInputText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const searchData = async () => {
    if (!inputText) return;

    setUser(null);
    setError("")

    setLoading(true);

     try {
         const response = await fetch(`https://api.github.com/users/${inputText}`);
         
         if (!response.ok) {
          throw new Error("Github User Not Found.")
         };

         const data = await response.json();
         console.log(data);
         setUser(data);
         setInputText("");

         setLoading(false)
         
     } catch (error) {
      console.error(error.message);
      setError(error.message)
      
     }finally{
         setLoading(false)
     }
     
    
  };

  return (
    <div>
      <h1>Github User Find</h1>
       <input type="text" value={inputText} onChange={(e)=> setInputText(e.target.value)} placeholder="Enter Github username."/>
       <button onClick={searchData}>search</button>
       {loading && <h2>Loading....</h2>}
        {error && <p style={{color: "red", fontSize: "20px"}}>{error}</p>}
       {user && 
          <div>
          <h2>My name's: {user.name}</h2>
           <img style={{width: '200px', borderRadius: "50%"}} src={user.avatar_url} alt="Github Profile" />
           <h3>`public_repos: <strong>{user.public_repos || "N/A"}</strong></h3>
           <h3>public_gists: <strong>{user.public_gists}</strong></h3>
          </div>
        
       }
    </div>
  )
}

export default App
