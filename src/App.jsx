import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Journey from "./pages/Journey";
import Fireflies from "./components/Firefiles";
import Trail from "./components/Trail";
import Portal from "./components/Portal";
import ClickBurst from "./components/ClickBurst";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <div className="sky min-h-screen bg-ink text-paper isolate">
        <Trail />
        <ClickBurst />
        <Portal />
        <Fireflies />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/projects" element={<Navigate to="/work" replace />} />
          <Route path="/about" element={<Navigate to="/journey" replace />} />
          <Route path="/contact" element={<Navigate to="/journey" replace />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;