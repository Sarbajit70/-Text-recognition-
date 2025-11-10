import { Route, Routes } from "react-router-dom";
import About from './Pages/About';
import Contact from './components/Contact';
import ExtractImage from './components/ExtractImage';
import Features from './components/Features';
import Home from './components/home/Home';
import Login from './components/Login';
import User_Profile from './components/User_Profile';
import Navbar from "./components/Navbar";
import SignUpPage from "./components/SignUpPage";
function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/Features" element={<Features/>} />
        <Route path="/About" element={<About/>} />
        <Route path="/ExtractImage" element={<ExtractImage/>} />
        <Route path="/User_Profile" element={<User_Profile/>} />
        <Route path="/Contact" element={<Contact/>} />
        <Route path="/Login" element={<Login/>} />
        <Route path="/SignUp" element={<SignUpPage/>} />
      </Routes>
    
    </div>
  );
}

export default App;
