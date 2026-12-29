import { useState } from "react"

const LoginFrom = ({logIn}) => {
    const [username, setUsername]=useState('')
    const [password, setPassword]=useState("")

    const handleSubmit=(e)=>{
     e.preventDefault();

     if (username && password) {
        logIn(username, password)
     }

     

    }  
    return (
        <>
            <form onSubmit={handleSubmit}>

                <div>
                    <label>Username:</label>
                    <input
                        type="text" placeholder="Enter your username." onChange={(e)=>setUsername(e.target.value)} />
                </div>
                <div>
                    <label>Password</label>
                    <input
                        type="number" placeholder="Enter your password." onChange={(e)=>setPassword(e.target.value)} />
                </div>
                <button>Login</button>
            </form>
        </>
    )
}

export default LoginFrom