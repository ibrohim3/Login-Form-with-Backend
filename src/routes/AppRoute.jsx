import { Router, Routes, Route } from "react-router-dom";
import Login from "../pages/auth/login/Login";
import Home from "../pages/Home/Home";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
