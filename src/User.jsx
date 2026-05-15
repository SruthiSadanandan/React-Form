import React from "react" ;
import Card from "./card/Card";
function Users() {
    const users = [
        { id: 1, name: "Amit", email: "amit@gmail.com" },
        { id: 2, name: "Neha", email: "neha@gmail.com" }
    ];
    return (
        <>
            {users.map((user) => (
                <ul key={user.id}>
                    <li>{user.name}</li>
                    <li>{user.email}</li>
                </ul>
            ))}
            <Card/>
        </>
    );
}
export default Users;