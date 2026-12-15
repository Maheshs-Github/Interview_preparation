import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import BasicCounter from "./components/BasicCounter";
import { Link, Route, Routes } from "react-router";
import BasicCrud from "./components/BasicCrud";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <div className="flex justify-center items-center text-3xl flex-col font-semibold p-16 gap-4">
              <h1>React PlayGround</h1>
              <Link to="/counter" className="text-blue-500 underline block">
                For Counter
              </Link>
              <Link to="/crud" className="text-blue-500 underline">
                For CRUD
              </Link>
            </div>
          }
        />
        <Route path="/counter" element={<BasicCounter />} />
        <Route path="/crud" element={<BasicCrud />} />
      </Routes>
    </>
  );
}

export default App;
