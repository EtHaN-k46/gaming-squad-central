import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404: route not found:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-brand-soil pt-20 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="brand-signal text-6xl font-bold text-brand-ember mb-4">404</p>
        <h1 className="brand-display text-2xl font-bold text-brand-ash mb-3">Page not found</h1>
        <p className="text-brand-loam mb-8 leading-relaxed">
          That route does not exist. Head back to the homepage or open the ops preview.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="ntg-btn-primary px-6 py-3">
            Home
          </Link>
          <Link to="/demo" className="ntg-btn-ghost px-6 py-3">
            Ops preview
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
