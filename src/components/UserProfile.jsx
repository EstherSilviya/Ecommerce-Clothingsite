import React, { useState } from "react";
import "./UserProfile.css";

function UserProfile({ setPage }) {
  const [isEditing, setIsEditing] = useState(false);

  const [user, setUser] = useState({
    name: "Esther Silviya",
    email: "esther@gmail.com",
    phone: "+91 98765 43210",
    address: "Madurai, Tamil Nadu, India",
    avatar:
      "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    orders: 2,
    wishlist: 5,
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <img src={user.avatar} alt="User" className="profile-avatar" />

        {isEditing ? (
          <>
            <input
              className="profile-input"
              name="name"
              value={user.name}
              onChange={handleChange}
            />
            <input
              className="profile-input"
              name="email"
              value={user.email}
              onChange={handleChange}
            />
            <input
              className="profile-input"
              name="phone"
              value={user.phone}
              onChange={handleChange}
            />
            <textarea
              className="profile-input"
              name="address"
              value={user.address}
              onChange={handleChange}
            />
          </>
        ) : (
          <>
            <h2>{user.name}</h2>
            <p className="email">{user.email}</p>

            <div className="profile-info">
              <p><b>Phone:</b> {user.phone}</p>
              <p><b>Address:</b> {user.address}</p>
            </div>
          </>
        )}

        <div className="profile-stats">
          <div
            className="profile-stat clickable"
            onClick={() => setPage("orders")}
          >
            <h3>{user.orders}</h3>
            <span>Orders</span>
          </div>

          <div className="profile-stat">
            <h3>{user.wishlist}</h3>
            <span>Wishlist</span>
          </div>
        </div>

        <div className="profile-actions">
          {isEditing ? (
            <button className="edit-btn" onClick={() => setIsEditing(false)}>
              Save
            </button>
          ) : (
            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              Edit Profile
            </button>
          )}

          <button className="logout-btn">Logout</button>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
