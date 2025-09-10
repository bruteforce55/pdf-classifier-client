import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UploadPage from "./pages/UploadPage";
import DownloadPage from "./pages/DownloadPage";
import ToggleNav from "./components/ToggleNav"; // if you move it to a separate file

function App() {
  return (
    <Router>
      <nav className="p-4 flex justify-center">
        <ToggleNav />
      </nav>

      <Routes>
        <Route path="/" element={<UploadPage />} />
        <Route path="/downloads" element={<DownloadPage />} />
      </Routes>
    </Router>
  );
}

export default App;
