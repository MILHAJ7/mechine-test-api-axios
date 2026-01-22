import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ListView from "./pages/ListView";
import DetailView from "./pages/DetailView";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/list" element={<ListView />} />
        <Route path="/detail/:id" element={<DetailView />} />
      </Routes>
    </BrowserRouter>
  );
}
