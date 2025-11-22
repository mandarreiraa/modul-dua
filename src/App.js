import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";            
import CalculatorPage from "./component/calculator";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/calculator" element={<CalculatorPage />} />
    </Routes>
  );
}

export default App;
