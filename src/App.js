import React from "react";
import { BrowserRouter , Routes, Route} from 'react-router-dom';
import Home from "./client/Home";
import Service from "./client/Service";
import Chest from "./client/Chest";
import Shoulders from "./client/Shoulders";


function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Chest" element={<Chest />} />
        <Route path="/Shoulders" element={<Shoulders />} />
        <Route path="/service" element={<Service />} />
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
