import UserCard from "./UserCard";
function App() {


  return (
    <>
      <UserCard currentUser={"Fuad"} email={"fuad104@gmail.com"}/>

      <h1>----------------------------------</h1>

      <UserCard currentUser={"Omar"} email={"omar103@gmail.com"}  />

      <h1>----------------------------------</h1>

      <UserCard currentUser={"Hamuuda"} email={"hamuuda102@gmail.com"} />
    </>

  )
}

export default App
