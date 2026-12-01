import { useApi } from "../api/useApi";

interface User {
  id: number;
  name: string;
  email: string;
}

function Dashboard() {
  const { data, loading, error } = useApi<User>("/users");

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Dashboard</h1>

      {data.map((user) => (
        <div key={user.id}>
          {user.name} ({user.email})
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
