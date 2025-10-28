import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Faqs from "./pages/Faqs";
function App() {

  return (
    <Router>
      <main className="bg-linear-to-r from-\[\#191919\] to-\[\#19191900\]">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/faqs" element={<Faqs />} />
        </Routes>
        <Footer/>
      </main>
    </Router>

  )
}

export default App
