import React, { useState } from "react";

const ExtractImage = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  // Handle file selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
    }
  };
+++++++++++++++++++++++++++
  // Handle form submission
  const handleUpload = async () => {
    if (!selectedImage) {
      alert("Please select an image first!");
      return;
    }

    // Example for sending to the backend
    const formData = new FormData();
    formData.append("file", selectedImage);

    try {
      const response = await fetch("http://127.0.0.1:5000/upload", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      alert("Recognition Result: " + result.message);
    } catch (error) {
      console.error("Error uploading the image:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Upload Image for Recognition</h1>
      <div className="w-96 p-6 bg-white shadow-md rounded-lg">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="block w-full mb-4"
        />
        {selectedImage && (
          <div className="mb-4">
            <img
              src={selectedImage}
              alt="Selected"
              className="w-full h-64 object-cover rounded"
            />
          </div>
        )}
        <button
          onClick={handleUpload}
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
        >
          Upload and Recognize
        </button>
      </div>
    </div>
  );
};

export default ExtractImage;
