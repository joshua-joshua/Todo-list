import { Route } from "react-router-dom";
import { Routes } from "react-router-dom";
import Signup from "./pages/signup/signup";
import Login from "./pages/login/login";

function App(){
  return

  <Routes>
    <Route path="/login" element={<Login/>} />
    <Route path="/signup" element={<Signup/>} />
  </Routes>
}