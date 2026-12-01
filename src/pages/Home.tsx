import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
  const { token } = useAuth();

  return (
    <div>
      <h1>Module 11 Full Stack App</h1>
      <p>
        This app logs in through a REST API and keeps the token so the
        dashboard stays protected.
      </p>

      {token ? (
        <Link to="/dashboard">Go to Dashboard</Link>
      ) : (
        <Link to="/login">Log in to continue</Link>
      )}
    </div>
  );
}

export default Home;
