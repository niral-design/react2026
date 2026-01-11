import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Switch from "./Switch";
import Calorie from "./Calorie";
import { HugeiconsIcon } from "@hugeicons/react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app-container">
      <Switch />
      <Calorie />
    </div>
  );
}

export default App;
