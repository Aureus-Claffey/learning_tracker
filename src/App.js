import './App.css';
import { Header } from './Header';
import { Body } from './Body';
import { NavBar } from './NavBar';
import PreviousLearning from "./PreviousLearning";
import CurrentLearning from "./CurrentLearning";
import FutureProjects from "./FutureProjects";
import CompletedProjects from "./CompletedProjects";
import Home from "./Home";
import { Routes, Route } from "react-router-dom";


function App() {
  return (
    <>
      <Header />
      <NavBar />
      <Routes>
        <Route path="/previousLearning" element={<PreviousLearning />} />
        <Route path="/currentLearning" element={<CurrentLearning />} />
        <Route path="/futureProjects" element={<FutureProjects />} />
        <Route path="/completedProjects" element={<CompletedProjects />} />
        <Route path="/" element={<Home />} />
      </Routes>

    </>
  );
}

export default App;
