import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Create from "./pages/Create";
import ViewAll from "./pages/ViewAll";
import Single from "./pages/Single";
import Edit from "./pages/Edit";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create" element={<Create />} />
      <Route path="/patients" element={<ViewAll />} />
      <Route path="/patient/:id" element={<Single />} />
      <Route path="/edit/:id" element={<Edit />} />
    </Routes>
  );
}