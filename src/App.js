import React from "react";
import { BrowserRouter , Routes, Route} from 'react-router-dom';
import Home from "./client/Home";
import Chest from "./client/Chest";
import Shoulders from "./client/Shoulders";
import Abs from "./client/Abs";
import Legs from "./client/Legs";


function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Chest" element={<Chest />} />
        <Route path="/Abs" element={<Abs />} />
        <Route path="/Legs" element={<Legs />} />
        <Route path="/Shoulders" element={<Shoulders />} />

      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
