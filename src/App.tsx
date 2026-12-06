import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Layout from "./routes/Layout";
import Error404 from "./pages/Error404";
import Explore from "./pages/Explore";
import Saved from "./pages/Saved";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Career from "./pages/Career";

function App() {

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/career" element={<Career />} />
        <Route path="/notFound" element={<Error404 />} />
      </Route>
    </Routes>
  );
}

export default App;
