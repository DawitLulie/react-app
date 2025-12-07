import React, { useState, useCallback } from "react";

const allUsers = ["Alice", "Bob", "Charlie", "David", "Eden"];

// Shuffle helper
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Search box component
function Search({ onChange }) {
  return (
    <input
      placeholder="Search users..."
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: "10px",
        marginLeft: "12px",
        borderRadius: "8px",
        border: "1px solid #ccc",
        fontSize: "15px",
        outline: "none",
        width: "180px",
      }}
    />
  );
}

export default function App() {
  const [users, setUsers] = useState(allUsers);

  const handleSearch = useCallback((text) => {
    const filteredUsers = allUsers.filter((user) =>
      user.toLowerCase().includes(text.toLowerCase())
    );
    setUsers(filteredUsers);
  }, []);

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "450px",
        margin: "40px auto",
        background: "white",
        borderRadius: "16px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.12)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>User Search</h2>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "20px",
          justifyContent: "center",
        }}
      >
        {/* FIXED SHUFFLE BUTTON */}
        <button
          onClick={() => setUsers(shuffle(users))}
          style={{
            padding: "10px 16px",
            background: "#4f46e5",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "15px",
            transition: "0.2s",
          }}
        >
          Shuffle
        </button>

        <Search onChange={handleSearch} />
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {users.map((user) => (
          <li
            key={user}
            style={{
              padding: "12px",
              background: "#f1f5f9",
              borderRadius: "8px",
              marginBottom: "10px",
              fontSize: "16px",
              textAlign: "center",
              boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
            }}
          >
            {user}
          </li>
        ))}
      </ul>
    </div>
  );
}
