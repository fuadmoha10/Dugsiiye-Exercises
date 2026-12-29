const Welcome = ({username, logOut,pass}) => {
  return (
    <div>
        <h1>Welcome, {username}!</h1>
        <h1>Welcome,Your password is {pass}!</h1>
        <button onClick={logOut}>Logout</button>
    </div>
  )
}

export default Welcome;