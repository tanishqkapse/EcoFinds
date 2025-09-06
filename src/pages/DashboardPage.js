// src/pages/DashboardPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { logoutUser, updateUserProfile } from '../firebase';

const DashboardPage = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  
  // State for the edit form
  const [newName, setNewName] = useState('');

  useEffect(() => {
    // Pre-fill the form with the user's current display name when the component loads
    if (currentUser?.displayName) {
      setNewName(currentUser.displayName);
    }
  }, [currentUser]); // This effect runs when currentUser changes

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate('/login'); // Redirect to login page after logout
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    if (newName.trim() === '') {
        alert("Name cannot be empty.");
        return;
    }
    
    try {
      await updateUserProfile(currentUser.uid, { displayName: newName });
      alert("Profile updated successfully! The change will be visible on next login.");
      // For a smoother UX in a full app, you would update the context state here.
      // For a hackathon, a simple alert or even a page reload is often sufficient.
    } catch (error) {
      console.error("Failed to update profile", error);
      alert("Error updating profile.");
    }
  };

  // If there is no user, you can show a loading message or redirect
  if (!currentUser) {
    return <div>Loading user data...</div>;
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <h2>Welcome, {currentUser.displayName || currentUser.email}!</h2>
      <p>Your User ID is: {currentUser.uid}</p>
      
      <hr />

      <h3>Edit Your Profile</h3>
      <form onSubmit={handleProfileUpdate}>
        <input 
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New display name"
        />
        <button type="submit">Update Name</button>
      </form>
      
      <hr />
      
      <button onClick={handleLogout}>Log Out</button>
    </div>
  );
};

export default DashboardPage;