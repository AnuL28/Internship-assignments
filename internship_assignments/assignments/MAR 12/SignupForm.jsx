import React, { useState } from "react";

function SignupForm() {
  const [email, setEmail] = useState("");

  const validate = () => {
    if (email.includes("@")) {
      alert("Valid Email");
    } else {
      alert("Invalid Email");
    }
  };

  return (
    <div>
      <h2>Signup Form</h2>

      <input
        type="email"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={validate}>Submit</button>
    </div>
  );
}

export default SignupForm;