import React from "react";
import ProfileCard from "./ProfileCard";

export default function App() {
  return (
    <div style={{minHeight:"100vh",display:"grid",placeItems:"center",background:"#f9fafb"}}>
      <ProfileCard name="박진식" studentId="2022108142" major="인공지능전공" />
    </div>
  );
}
