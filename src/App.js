import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Department from "./components/Department";
import NotFound from "./components/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/department/:deptName" element={<Department />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;

