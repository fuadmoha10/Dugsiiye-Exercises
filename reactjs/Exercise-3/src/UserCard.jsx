import React from 'react'

function UserCard({ currentUser, email }) {
    return (
        <>
            <h1>Hello, My Name is {currentUser}</h1>
            <h3> My Email, {email}</h3>
           
        </>
    )
}

export default UserCard;