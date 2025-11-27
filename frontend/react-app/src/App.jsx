import { useState } from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom";
import './App.css';
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import BoardList from "./pages/BoardList";
import BoardDetail from './pages/BoardDetail';
function App() {

  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path="/login" element={<Login />}/>
      <Route path="/signup" element={<Signup />}/>
      <Route path="/" element={<BoardList />} />
      <Route path="/board/:id" element={<BoardDetail />} />

     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App;
