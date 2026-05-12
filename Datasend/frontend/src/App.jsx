import React from "react";
import Myform from "./componenets/Myform";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Update from "./componenets/Update";

const App = () => {
  return (
    <div>
      <Myform />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Myform />} />
          <Route path="/update/:id" element={<Update />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
