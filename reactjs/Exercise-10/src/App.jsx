import { useState } from "react";
import UserList from "./UserList";

const App = () => {

  const userList = [
    {id: 1, name: "Omar todd", email: "omartod102@gmail.com"},
    {id: 2, name: "Fahad", email: "fahad120@gmail.com"},
    {id: 3, name: "Abdifatah Mohamed", email: "abdifatahmohamed1000@gmail.com"},
    {id: 4, name: "Mohamud Osman", email: "mohamudosman957@gmail.com"},
  ]

  const [user, setUser] = useState(userList)
  return (
   <UserList user={user} setUser={setUser}/>
  )
}

export default App