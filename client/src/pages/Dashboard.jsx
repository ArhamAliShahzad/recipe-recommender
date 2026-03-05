import { useAuth } from '../utils/auth';
export default function Dashboard() {
  const { user } = useAuth();
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <p>Welcome, {user?.email}</p>
      <p className="mt-2 text-gray-600">Pantry and favorites features to come soon.</p>
    </div>
  );
}
