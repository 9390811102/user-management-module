import { useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Kushal", email: "k@gmail.com", phone: "9999999999" },
    { id: 2, name: "Rahul", email: "r@gmail.com", phone: "8888888888" },
    { id: 3, name: "Amit", email: "amit@gmail.com", phone: "7777777777" },
    { id: 4, name: "Priya", email: "priya@gmail.com", phone: "6666666666" },
    { id: 5, name: "Sneha", email: "sneha@gmail.com", phone: "5555555555" },
    { id: 6, name: "Arjun", email: "arjun@gmail.com", phone: "4444444444" },
    { id: 7, name: "Neha", email: "neha@gmail.com", phone: "3333333333" },
    { id: 8, name: "Vikram", email: "vikram@gmail.com", phone: "2222222222" },
    { id: 9, name: "Pooja", email: "pooja@gmail.com", phone: "1111111111" },
    { id: 10, name: "Ravi", email: "ravi@gmail.com", phone: "0000000000" },
  ]);

  const [selectedUser, setSelectedUser] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  const handleUpdate = () => {
    if (!formData.name || !formData.phone)
      return alert("Name and Phone required");
    if (!formData.email.includes("@")) return alert("Invalid email");

    if (editUser?.id) {
      const updatedUsers = users.map((user) =>
        user.id === editUser.id ? { ...user, ...formData } : user,
      );
      setUsers(updatedUsers);
    } else {
      const newUser = {
        id: Date.now(),
        ...formData,
      };
      setUsers([...users, newUser]);
    }

    setEditUser(null);
    setFormData({ name: "", email: "", phone: "" });
  };

  return (
    <div className="container">
      <h1>User Management</h1>

      <button
        onClick={() => {
          setEditUser({});
          setFormData({ name: "", email: "", phone: "" });
        }}
      >
        Add User
      </button>

      <table border="1">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={user.id}>
              <td>{index + 1}</td>
              <td>{user.name}</td>
              <td>{user.phone}</td>

              <td>
                <div className="action-buttons">
                  <button onClick={() => setSelectedUser(user)}>View</button>
                  <button
                    onClick={() => {
                      setEditUser(user);
                      setFormData(user);
                    }}
                  >
                    Edit
                  </button>
                  <button onClick={() => handleDelete(user.id)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedUser && (
        <div className="form-group">
          <h3>User Details</h3>
          <p>Name: {selectedUser.name}</p>
          <p>Email: {selectedUser.email}</p>
          <p>Phone: {selectedUser.phone}</p>
          <button onClick={() => setSelectedUser(null)}>Close</button>
        </div>
      )}

      {editUser && (
        <div className="form-group">
          <h3>{editUser?.id ? "Edit User" : "Add User"}</h3>

          <div className="form-group">
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
          </div>

          <button onClick={handleUpdate}>Save</button>
          <button onClick={() => setEditUser(null)}>Cancel</button>
        </div>
      )}
    </div>
  );
}

export default App;
