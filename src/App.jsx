import Licenses from "./pages/Licenses";
import Login from "./pages/Login";
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/loggedin" element={<Licenses />}></Route>
      </Routes>
    </BrowserRouter>
  );
}
