import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';;
import Layout from "./components/Layout"; 
import { ThemeProvider } from "./components/ThemeContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Biography from "./pages/Biography";
import Gallery from "./pages/Gallery";
import Works from "./pages/Works";
import Awards from "./pages/Awards";
import Timeline from "./pages/Timeline";
import Contributions from "./pages/Contributions";

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="biography" element={<Biography />} />
            <Route path="awards" element={<Awards />} />
            <Route path="works" element={<Works />} />
            <Route path="timeline" element={<Timeline />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="about" element={<About />} />
            <Route path="contributions" element={<Contributions />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;