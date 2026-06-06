import React, { useState } from "react";

function ProfileUploader() {
  const [image, setImage] = useState(null);

  const handleImage = (e) => {
    setImage(URL.createObjectURL(e.target.files[0]));
  };

  return (
    <div>
      <h2>Upload Profile Image</h2>

      <input type="file" onChange={handleImage} />

      {image && (
        <img
          src={image}
          alt="Profile"
          width="200"
        />
      )}
    </div>
  );
}

export default ProfileUploader;