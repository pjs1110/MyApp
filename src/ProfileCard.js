import React, { useState } from "react";
import "./ProfileCard.css";

function ProfileCard(props) {
  const [likeCount, setLikeCount] = useState(0);
  const handleLike = () => setLikeCount(c => c + 1);

  return (
    <div className="profile-card">
      <h2 className="name">{props.name}</h2>
      <p className="meta">학번: {props.studentId} / 전공: {props.major}</p>
      <p className="message">안녕하세요! 잘 부탁드립니다.</p>
      <button className="like-btn" onClick={handleLike}>
        좋아요 <span className="count">{likeCount}</span>
      </button>
    </div>
  );
}
export default ProfileCard;
