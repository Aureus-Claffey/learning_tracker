import { Link } from "react-router-dom";
export function NavBar() {
    return (
        <nav className="navBarContainer">
            <Link to="/previousLearning" className="nav-item">Previous Learning</Link>
            <Link to="/" className="nav-item">Homepage</Link>
            <Link to="/currentLearning" className="nav-item">Current Learning</Link>
            <Link to="/futureProjects" className="nav-item">Future Projects</Link>
            <Link to="/completedProjects" className="nav-item">Completed Projects</Link>
        </nav>
    );
} 