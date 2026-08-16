import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404: route not found:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-zinc-950 pt-20 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="font-mono text-6xl font-bold text-red-600 mb-4">404</p>
        <h1 className="text-2xl font-bold text-zinc-50 mb-3">Page not found</h1>
        <p className="text-zinc-400 mb-8 leading-relaxed">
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
