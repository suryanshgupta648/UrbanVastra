import React from "react";
import { Route,Routes } from 'react-router-dom'


import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import CustomRoutes from "./Routers/CustomRoutes.jsx";

const App = () => {
  return (
    <>
       <ToastContainer position="bottom-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick pauseOnHover />
       <Routes>
          <Route path="/*" element={<CustomRoutes/>} /> 
      </Routes> 
    </>
  );
};

export default App;
