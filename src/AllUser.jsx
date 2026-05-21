import { useState } from "react";

import usersData from "./users";

import SingleUser from "./SingleUser";

function AllUser() {

  const [users, setUsers] = useState([]);

  // Add All Users
  const addAllUsers = () => {

    setUsers(usersData);

  };


  const deleteAllUsers = () => {

    setUsers([]);

  };


  const deleteUser = (id) => {

    const updatedUsers =
      users.filter(
        (user) => user.id !== id
      );

    setUsers(updatedUsers);

  };

  return (

    <div style={{ padding: "20px" }}>

      <h1>User Management System</h1>

      {

        users.length === 0 ?

          (

            <button onClick={addAllUsers}>
              Add All Users
            </button>

          )

          :

          (

            <button onClick={deleteAllUsers}>
              Delete All Users
            </button>

          )

      }

      {

        users.length > 0 && (

          <table
            border="1"
            cellPadding="10"
            style={{
              marginTop: "20px",
              borderCollapse: "collapse"
            }}
          >

            <thead>

              <tr>

                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {

                users.map((user) => (

                  <SingleUser
                    key={user.id}
                    user={user}
                    deleteUser={deleteUser}
                  />

                ))

              }

            </tbody>

          </table>

        )

      }

    </div>

  );
}

export default AllUser;