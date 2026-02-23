import useUsers from "./Hooks/useUser";

export default function App() {
  const { users, isLoading, error } = useUsers();

  return (
    <div style={{ padding: 40 }}>
      <h1>Axios Instance Demo</h1>
      <h3>User List:</h3>

      {isLoading ? (
        <p>Loading users...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>Error: {error}</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              {user.name} ({user.email})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}