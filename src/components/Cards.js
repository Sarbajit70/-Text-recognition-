import React from "react";
import CardGrid from "./CardGrid";

const Cards = () => {
  const features = [
    {
      id: 1,
      title: "Advanced AI Technology",
      description:
        "Utilizes cutting-edge AI to accurately recognize and digitize handwritten text.",
      icon: "/path-to-your-image/ai-icon.png", // Replace with the actual image path
    },
    {
      id: 2,
      title: "Multi-Language Support",
      description:
        "Recognizes handwritten text in multiple languages, ensuring global accessibility.",
      icon: "/path-to-your-image/language-icon.png",
    },
    {
      id: 3,
      title: "High Accuracy",
      description:
        "Delivers precise transcription with minimal errors, even on challenging scripts.",
      icon: "/path-to-your-image/accuracy-icon.png",
    },
    {
      id: 4,
      title: "Batch Processing",
      description:
        "Processes multiple handwritten documents simultaneously, saving time and effort.",
      icon: "/path-to-your-image/batch-icon.png",
    },
    {
      id: 5,
      title: "Integration Ready",
      description:
        "Easily integrates with existing systems and workflows for seamless functionality.",
      icon: "/path-to-your-image/integration-icon.png",
    },
    {
      id: 6,
      title: "Editable Outputs",
      description:
        "Converts handwriting into editable digital text formats for enhanced usability.",
      icon: "/path-to-your-image/editable-icon.png",
    },
    {
      id: 7,
      title: "Cloud Storage",
      description:
        "Securely stores digitized documents in the cloud for easy access and sharing.",
      icon: "/path-to-your-image/cloud-icon.png",
    },
    {
      id: 8,
      title: "Customizable Models",
      description:
        "Adapts to specific handwriting styles with customizable AI training models.",
      icon: "/path-to-your-image/customizable-icon.png",
    },
  ];

  return (
    <div className="bg-gray-100 py-10">
      <h1 className="text-center text-2xl font-bold mb-8">
        Features of Our Handwritten Recognition System
      </h1>
      <CardGrid features={features} />
    </div>
  );
};

export default Cards;
