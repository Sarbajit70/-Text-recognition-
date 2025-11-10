const Footeer=()=>
{
    return(<div>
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
    </div>)
}
export default Footeer
