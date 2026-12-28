const UserList = ({user, setUser}) => {

    function deleteUser(id) {
        const updated = user.filter(item => item.id !== id);
        setUser(updated)
    }
  return (
    <>
     {user.length > 0 ? (
        <div>
         <table border={2} >
            <thead >
              <tr>
                  <th>ID:</th>
                <th>Name:</th>
                <th>Email:</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
                {user.map(user =>(

                <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td><button onClick={()=> deleteUser(user.id)}>Delete</button></td>
                </tr>
                ))}
            </tbody>
         </table>
           
        </div>
     ): <p>User Not Found.</p>}
    </>
  )
}

export default UserList;

