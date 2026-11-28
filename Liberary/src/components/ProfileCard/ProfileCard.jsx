import React, { useState } from "react";

export const ProfileCard = ({
  name = "Deepak Chauhan",
  role = "MERN Stack Developer",
  bio = "Passionate developer building modern web applications.",
  avatar = "https://i.pravatar.cc/150?img=12",
  stats = { followers: 1200, following: 300, projects: 15 },
  primaryColor = "#6366F1",
  onFollow = () => {},
}) => {
  const [hover, setHover] = useState(false);
  const [following, setFollowing] = useState(false);

  const handleFollow = () => {
    setFollowing(!following);
    onFollow();
  };

  const cardStyle = {
    width: "320px",
    borderRadius: "16px",
    padding: "20px",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    color: "#fff",
    boxShadow: hover
      ? "0 20px 40px rgba(0,0,0,0.6)"
      : "0 10px 25px rgba(0,0,0,0.4)",
    transform: hover ? "translateY(-8px)" : "translateY(0)",
    transition: "all 0.3s ease",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
  };

  const avatarStyle = {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    border: `3px solid ${primaryColor}`,
    marginBottom: "12px",
  };

  const nameStyle = {
    fontSize: "20px",
    fontWeight: "600",
  };

  const roleStyle = {
    fontSize: "14px",
    opacity: 0.7,
    marginBottom: "10px",
  };

  const bioStyle = {
    fontSize: "13px",
    opacity: 0.8,
    marginBottom: "16px",
  };

  const statsContainer = {
    display: "flex",
    justifyContent: "space-around",
    marginBottom: "16px",
  };

  const statBox = {
    textAlign: "center",
  };

  const buttonStyle = {
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    background: following ? "#374151" : primaryColor,
    color: "#fff",
    cursor: "pointer",
    transition: "0.2s",
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img src={avatar} alt="avatar" style={avatarStyle} />

      <div style={nameStyle}>{name}</div>
      <div style={roleStyle}>{role}</div>
      <div style={bioStyle}>{bio}</div>

      <div style={statsContainer}>
        <div style={statBox}>
          <div>{stats.followers}</div>
          <small>Followers</small>
        </div>
        <div style={statBox}>
          <div>{stats.following}</div>
          <small>Following</small>
        </div>
        <div style={statBox}>
          <div>{stats.projects}</div>
          <small>Projects</small>
        </div>
      </div>

      <button style={buttonStyle} onClick={handleFollow}>
        {following ? "Following" : "Follow"}
      </button>
    </div>
  );
};

export default ProfileCard;