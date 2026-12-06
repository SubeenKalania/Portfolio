import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Journey from "./pages/Journey";
import Fireflies from "./components/Firefiles";
import Trail from "./components/Trail";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-ink text-paper isolate">
        <Trail></Trail>
        <Fireflies></Fireflies>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/journey" element={<Journey />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;