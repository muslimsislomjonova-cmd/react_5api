import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Weather from "./components/Weather";
import Countries from "./components/Countries";
import Movies from "./components/Movies";
import Jokes from "./components/Jokes";
import Users from "./components/Users";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Weather />} />
       <Route path="/news" element={<Countries />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/jokes" element={<Jokes />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;