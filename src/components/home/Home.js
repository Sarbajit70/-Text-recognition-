import React from "react";




const HomePage = () => {
  return (
    <div className="relative h-screen w-full">
      {/* Full-Image Background */}
      <img
        src="https://planet-ai.com/wp-content/uploads/2024/08/2024.08.06_HTR.jpg" // Replace with your image URL
        alt="Homepage Background"
        className="absolute top-0 left-0 h-full w-full object-cover"
      />
      
      {/* Overlay Content */}
      <div className="relative z-10 flex h-full items-center justify-center bg-black bg-opacity-50">
        <h1 className="text-4xl font-bold text-white md:text-6xl text-center">
       
        </h1>
      </div>
  

{/* 
      </section> */} 


<section id="home" className="bg-green-200 py-20">
  <div className="flex items-center justify-center min-h-screen p-6">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 bg-white shadow-lg rounded-lg overflow-hidden">
      {/* Left Section */}
      <div className="p-8 space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
          Convert Handwritten and Printed Documents into Digital Text
        </h1>
       
        <button className="px-6 py-3 bg-blue-600 text-white text-lg rounded-lg shadow-md hover:bg-blue-700 transition">
          Learn More
        </button>
      </div>

      {/* Right Section */}
      <div className="relative flex items-center justify-center bg-gray-100 rounded-lg">
        <video
          className="w-full h-64 md:h-80 object-cover rounded-lg"
          src="https://s3.eu-central-1.amazonaws.com/readcoop.cis.public-assets.prod/transkribus-recognition.mp4"
          autoPlay
          loop
          muted
        />
      </div>
    </div>
  </div>
</section>

{/* <section id="features" className="bg-gray-100 py-16">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
      Features of Handwritten Text Recognition
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      


  
      <div className="bg-white rounded-lg shadow-md p-6 text-center">
        <img src="https://assets.entrepreneur.com/content/3x2/2000/1632117135-370211-PBZD42-64.jpg?format=pjeg&auto=webp&crop=16:9&width=675&height=380" alt="Multi-Language Support" className="w-full h-40 object-cover rounded-lg mb-4" />
        <h3 className="text-xl font-bold text-gray-800">Multi-Language Support</h3>
        <p className="text-gray-600">Recognizes handwritten text in multiple languages, ensuring global accessibility.</p>
      </div>

    
      <div className="bg-white rounded-lg shadow-md p-6 text-center">
        <img src="https://files.oaiusercontent.com/file-Vxk1X78iSVy33zVo8QhNnj?se=2025-01-20T12%3A27%3A29Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3Dcb2c9fe9-f707-42ab-ac29-9a55b92467ae.webp&sig=DHxHtIk1GoLgWst%2B4q00gdwq1eADZTE%2BI2NLy4Kvp20%3D" alt="High Accuracy" className="w-full h-40 object-cover rounded-lg mb-4" />
        <h3 className="text-xl font-bold text-gray-800">High Accuracy</h3>
        <p className="text-gray-600">Delivers precise transcription with minimal errors, even on challenging scripts.</p>
      </div>

    
      <div className="bg-white rounded-lg shadow-md p-6 text-center">
        <img src="https://files.oaiusercontent.com/file-3CmR16Ahsrf4cNkLoWuKGG?se=2025-01-20T12%3A28%3A38Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3D72fb31fe-102a-475f-b5f3-8db2ead8c61e.webp&sig=nbifHYbmzd2ddqBsFA7utvzYz5I3Ug4jhPMM87gQST0%3D" alt="Batch Processing" className="w-full h-40 object-cover rounded-lg mb-4" />
        <h3 className="text-xl font-bold text-gray-800">Batch Processing</h3>
        <p className="text-gray-600">Processes multiple handwritten documents simultaneously, saving time and effort.</p>
      </div>

      
      

      
      <div className="bg-white rounded-lg shadow-md p-6 text-center">
        <img src="https://img.freepik.com/premium-vector/output-text-editable-text-effect-pink-color_333472-166.jpg" alt="Editable Outputs" className="w-full h-40 object-cover rounded-lg mb-4" />
        <h3 className="text-xl font-bold text-gray-800">Editable Outputs</h3>
        <p className="text-gray-600">Converts handwriting into editable digital text formats for enhanced usability.</p>
      </div>

      

    </div>
  </div>
</section> */}


<section id="features" className="bg-gray-100 py-16">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
      Features of Handwritten Text Recognition
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {/* Feature 1 */}
      <div className="bg-white rounded-lg shadow-md p-6 text-center transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
        <img
          src="https://assets.entrepreneur.com/content/3x2/2000/1632117135-370211-PBZD42-64.jpg?format=pjeg&auto=webp&crop=16:9&width=675&height=380"
          alt="Multi-Language Support"
          className="w-full h-40 object-cover rounded-lg mb-4"
        />
        <h3 className="text-xl font-bold text-gray-800">Multi-Language Support</h3>
        <p className="text-gray-600">
          Recognizes handwritten text in multiple languages, ensuring global accessibility.
        </p>
      </div>

      {/* Feature 2 */}
      <div className="bg-white rounded-lg shadow-md p-6 text-center transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
        <img
          src="https://files.oaiusercontent.com/file-Vxk1X78iSVy33zVo8QhNnj?se=2025-01-20T12%3A27%3A29Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3Dcb2c9fe9-f707-42ab-ac29-9a55b92467ae.webp&sig=DHxHtIk1GoLgWst%2B4q00gdwq1eADZTE%2BI2NLy4Kvp20%3D"
          alt="High Accuracy"
          className="w-full h-40 object-cover rounded-lg mb-4"
        />
        <h3 className="text-xl font-bold text-gray-800">High Accuracy</h3>
        <p className="text-gray-600">
          Delivers precise transcription with minimal errors, even on challenging scripts.
        </p>
      </div>

      {/* Feature 3 */}
      <div className="bg-white rounded-lg shadow-md p-6 text-center transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
        <img
          src="https://files.oaiusercontent.com/file-3CmR16Ahsrf4cNkLoWuKGG?se=2025-01-20T12%3A28%3A38Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3D72fb31fe-102a-475f-b5f3-8db2ead8c61e.webp&sig=nbifHYbmzd2ddqBsFA7utvzYz5I3Ug4jhPMM87gQST0%3D"
          alt="Batch Processing"
          className="w-full h-40 object-cover rounded-lg mb-4"
        />
        <h3 className="text-xl font-bold text-gray-800">Batch Processing</h3>
        <p className="text-gray-600">
          Processes multiple handwritten documents simultaneously, saving time and effort.
        </p>
      </div>

      {/* Feature 4 */}
      <div className="bg-white rounded-lg shadow-md p-6 text-center transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
        <img
          src="https://img.freepik.com/premium-vector/output-text-editable-text-effect-pink-color_333472-166.jpg"
          alt="Editable Outputs"
          className="w-full h-40 object-cover rounded-lg mb-4"
        />
        <h3 className="text-xl font-bold text-gray-800">Editable Outputs</h3>
        <p className="text-gray-600">
          Converts handwriting into editable digital text formats for enhanced usability.
        </p>
      </div>
    </div>
  </div>
</section>


<section id="steps" className="bg-gray-50 py-16">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">How Handwritten Text Recognition Works</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      {/* Step 1 */}
      <div className="text-center">
        <img src="https://previews.123rf.com/images/faysalfarhan/faysalfarhan1604/faysalfarhan160401216/55443104-upload-document-icon-green-square-button.jpg" alt="Step 1 - Upload Document" className="w-20 h-20 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-gray-800">1. Upload Document</h3>
        <p className="text-gray-600">Upload handwritten or printed documents in various formats.</p>
      </div>

      {/* Step 2 */}
      <div className="text-center">
        <img src="https://cdn.vectorstock.com/i/1000v/33/59/pre-processing-blue-gradient-concept-icon-vector-50763359.jpg" alt="Step 2 - Preprocessing" className="w-20 h-20 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-gray-800">2. Preprocessing</h3>
        <p className="text-gray-600">Enhance image quality for better recognition accuracy.</p>
      </div>

      {/* Step 3 */}
      <div className="text-center">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3huXnnY-1ZoBytoVzbKAHUA4rXbwRFMNYIA&s" alt="Step 3 - Recognition" className="w-20 h-20 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-gray-800">3. AI Recognition</h3>
        <p className="text-gray-600">AI extracts handwritten text and converts it into digital format.</p>
      </div>

      {/* Step 4 */}
      <div className="text-center">
        <img src="https://as2.ftcdn.net/jpg/04/92/14/09/1000_F_492140933_T3Y9L5DJEh9PepA7O581TRMSt2Dvqggz.webp" alt="Step 4 - Review Output" className="w-20 h-20 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-gray-800">4. Review Output</h3>
        <p className="text-gray-600">Verify and edit the recognized text for accuracy.</p>
      </div>

      {/* Step 5 */}
      <div className="text-center">
        <img src="https://png.pngtree.com/element_our/20190528/ourmid/pngtree-cartoon-export-icon-download-image_1162819.jpg" alt="Step 5 - Save & Export" className="w-20 h-20 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-gray-800">5. Save & Export</h3>
        <p className="text-gray-600">Save the text in editable formats or share it instantly.</p>
      </div>
    </div>
  </div>
</section>


<footer className="bg-gray-800 text-gray-300 py-10">
  <div className="container mx-auto px-4">
    {/* Footer Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* About Section */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4">About Us</h3>
        <p className="text-sm">
          Our Handwritten Text Recognition platform uses advanced AI to digitize handwritten and printed documents, making them accessible, editable, and shareable.
        </p>
      </div>

      {/* Quick Links Section */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
        <ul className="space-y-2">
          <li><a href="#home" className="hover:text-green-400">Home</a></li>
          <li><a href="#features" className="hover:text-green-400">Features</a></li>
          <li><a href="#steps" className="hover:text-green-400">How It Works</a></li>
          <li><a href="#contact" className="hover:text-green-400">Contact Us</a></li>
        </ul>
      </div>

      {/* Contact Section */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4">Contact Us</h3>
        <p className="text-sm">Email: support@textrecognizer.com</p>
        <p className="text-sm">Phone: +1-800-555-1234</p>
        <div className="flex space-x-4 mt-4">
          <a href="#" className="text-gray-300 hover:text-green-400">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#" className="text-gray-300 hover:text-green-400">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#" className="text-gray-300 hover:text-green-400">
            <i className="fab fa-linkedin-in"></i>
          </a>
        </div>
      </div>
    </div>

    {/* Footer Bottom */}
    <div className="mt-8 border-t border-gray-600 pt-4 text-center">
      <p className="text-sm">
        © 2025 Handwritten Text Recognizer. All Rights Reserved.
      </p>
    </div>
  </div>
</footer>








    </div>
    
    )
    
};















export default HomePage;

  