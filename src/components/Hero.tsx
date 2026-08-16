import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

const WOLF_LOGO = '/lovable-uploads/898091c3-03df-496f-a7ac-074c3d409d84.png';

const Hero = () => {
  const { user } = useAuth();

  return (
    <section className="relative min-h-[100dvh] flex items-center pt-20 lg:pt-24 pb-12 overflow-hidden">
      <div className="container mx-auto px-4 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-7xl mx-auto">
          <div className="text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-50 leading-[1.1] mb-5">
              {user ? (
                <>Welcome back to Nitara Gaming</>
              ) : (
                <>Competitive gaming, built for South Africa</>
              )}
            </h1>

            <p className="text-lg text-zinc-400 leading-relaxed max-w-[65ch] mb-8">
              {user
                ? 'Your ops hub for schedules, rosters, and attendance across Valorant and Apex.'
                : 'Join a South African esports org focused on Valorant and Apex. Train, compete, and grow with a real team.'}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center justify-center bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-lg text-base font-semibold transition-all duration-200 hover:-translate-y-px active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/games"
                    className="inline-flex items-center justify-center border border-zinc-700 hover:border-zinc-500 text-zinc-50 px-6 py-3 rounded-lg text-base font-semibold transition-all duration-200 hover:bg-zinc-900 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                  >
                    Browse Games
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/auth"
                    className="inline-flex items-center justify-center bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-lg text-base font-semibold transition-all duration-200 hover:-translate-y-px active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                  >
                    Get Started
                  </Link>
                  <Link
                    to="/about"
                    className="inline-flex items-center justify-center border border-zinc-700 hover:border-zinc-500 text-zinc-50 px-6 py-3 rounded-lg text-base font-semibold transition-all duration-200 hover:bg-zinc-900 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                  >
                    About Us
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:justify-end ntg-hero-glow">
            <img
              src={WOLF_LOGO}
              alt="Nitara Gaming wolf logo"
              className="relative z-10 w-full max-w-md lg:max-w-lg h-auto object-contain"
              width={480}
              height={480}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
