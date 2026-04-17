import { useEffect } from "react";
import "./App.css";
import Agents from "./Agents";

function App() {
    useEffect(() => {
        document.documentElement.classList.add("dark");
    }, []);
    return <Agents />;
}

export default App;
