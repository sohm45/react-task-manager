import {useState, useEffect} from "react";

function UserList(){
    const [users,setUsers] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState("");

    useEffect(() => {
        async function fetchUser() {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                const data = await response.json();
                setUsers(data);
                setLoading(false);
            }catch(error){
                setError(error.message);
                setLoading(false);
            }
        }
        fetchUser();
    },[]);

    if(loading) 
        return <h2>Loading...</h2>;
    if(error)
        return <h2>{error}</h2>;
      return (
    <div>
      <h2>Users</h2>
      {users.map(user =>(
        <div key={user.id}>
            <p> {user.name} </p>
            <p> {user.email} </p>
        </div>
      ))}
    </div>
  );
}

export default UserList;
