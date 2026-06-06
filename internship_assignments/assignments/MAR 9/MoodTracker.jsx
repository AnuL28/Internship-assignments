import React, { useState } from "react";

function MoodApp() {
  const [mood, setMood] = useState("");

  const moodData = {
    happy: {
      emoji: "😊",
      text: "You are feeling happy!",
      color: "#ffe066"
    },
    sad: {
      emoji: "😢",
      text: "You are feeling sad.",
      color: "#74c0fc"
    },
    angry: {
      emoji: "😠",
      text: "You are feeling angry!",
      color: "#ff6b6b"
    },
    excited: {
      emoji: "🤩",
      text: "You are excited!",
      color: "#b197fc"
    }
  };

  const currentMood = moodData[mood];

  return (
    <div
      style={{
        textAlign: "center",
        height: "100vh",
        paddingTop: "50px",
        backgroundColor: currentMood ? currentMood.color : "#f1f3f5",
        transition: "0.3s"
      }}
    >
      <h1>Mood Selector</h1>

      <div>
        <button onClick={() => setMood("happy")}>Happy</button>
        <button onClick={() => setMood("sad")}>Sad</button>
        <button onClick={() => setMood("angry")}>Angry</button>
        <button onClick={() => setMood("excited")}>Excited</button>
      </div>

      {currentMood && (
        <div style={{ marginTop: "30px" }}>
          <h2>{currentMood.emoji}</h2>
          <p>{currentMood.text}</p>
        </div>
      )}
    </div>
  );
}

export default MoodApp;