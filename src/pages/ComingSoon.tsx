import { Link } from 'react-router-dom';

const ComingSoon = () => (
  <div className="min-h-screen bg-brand-soil pt-20 flex items-center justify-center px-4">
    <div className="text-center max-w-md">
      <p className="brand-signal text-brand-dust mb-3">NTA—NEXT</p>
      <h1 className="brand-display text-3xl font-bold text-brand-ash mb-4">Coming soon</h1>
      <p className="text-brand-loam mb-8 leading-relaxed">
        This division is outside the current MVP. Valorant and Apex Legends are active now.
      </p>
      <Link to="/games" className="ntg-btn-primary px-6 py-3">
        View active divisions
      </Link>
    </div>
  </div>
);

export default ComingSoon;
