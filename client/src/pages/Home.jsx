import { Link } from 'react-router-dom';
export default function Home() {
    return (
        <div className="text-center py-10">
            <h1 className="text-4xl font-bold mb-4">Welcome to Recipe Recommender</h1>
            <p className="mb-6">Enter your pantry ingredients to discover recipes.</p>
            <Link to="/search" className="px-6 py-3 bg-green-600 text-white rounded">
                Start Searching
            </Link>
        </div>
    );
}
