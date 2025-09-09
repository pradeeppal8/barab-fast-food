// import logo from './logo.svg';
import './App.css';
import { Route, Routes } from "react-router-dom";
import Header from './Components/Header';
import Footer from './Components/Footer';
import "../src/scss/styles.scss";
import "bootstrap/dist/css/bootstrap.css";
// import "@coreui/coreui-pro/dist/css/coreui.min.css";
import Home from '../src/Pages/Home';
import About from './Pages/About';


function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
