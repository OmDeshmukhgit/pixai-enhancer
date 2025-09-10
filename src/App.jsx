import Home from "./components/Home";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen 
      bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 
      bg-[length:200%_200%] animate-gradient-x 
      py-8 px-4 text-white transition-all duration-500">

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-5xl font-extrabold text-white drop-shadow-lg mb-2">
          PixAI Image Enhancer
        </h1>
        <p className="text-lg text-indigo-100">
          Upload your image and let AI enhance it in seconds!
        </p>
      </div>

      {/* Main Component */}
      <Home />

      {/* Footer */}
      <div className="text-sm text-indigo-100 mt-6">
        © {new Date().getFullYear()} PixAI Image Enhancer Powered by OmDev ✨
      </div>
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />

    </div>
  );
};

export default App;
