import { Link } from 'react-router-dom';

const ComingSoon = () => (
  <div className="min-h-screen bg-zinc-950 pt-20 flex items-center justify-center px-4">
    <div className="text-center max-w-md">
      <h1 className="text-3xl font-bold text-zinc-50 mb-4">Coming soon</h1>
      <p className="text-zinc-400 mb-8 leading-relaxed">
        This division is outside the current MVP. Valorant and Apex Legends are active now.
      </p>
      <Link to="/games" className="ntg-btn-primary px-6 py-3">
        View active divisions
      </Link>
    </div>
  </div>
);

export default ComingSoon;
