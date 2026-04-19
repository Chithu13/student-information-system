import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddStudent from "./AddStudent";
import ViewStudent from "./ViewStudent";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AddStudent />} />
        <Route path="/view" element={<ViewStudent />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;