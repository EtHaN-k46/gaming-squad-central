
import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { SeasonProvider } from "./contexts/SeasonContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LoadingScreen from "./components/layout/LoadingScreen";
import DemoLayout from "./components/demo/DemoLayout";
import ApexLegends from "./pages/ApexLegends";
import Valorant from "./pages/Valorant";
import Auth from "./pages/Auth";
import Calendar from "./pages/Calendar";
import Profile from "./pages/Profile";
import Players from "./pages/Players";
import Games from "./pages/Games";
import Dashboard from "./pages/Dashboard";
import Attendance from "./pages/Attendance";
import ComingSoon from "./pages/ComingSoon";
import DemoOverview from "./pages/demo/DemoOverview";
import DemoSchedulePage from "./pages/demo/DemoSchedulePage";
import DemoRostersPage from "./pages/demo/DemoRostersPage";
import DemoAttendancePage from "./pages/demo/DemoAttendancePage";
import DemoVettingPage from "./pages/demo/DemoVettingPage";
import NotFound from "./pages/NotFound";

const Index = lazy(() => import("./pages/Index"));
const About = lazy(() => import("./pages/About"));

const queryClient = new QueryClient();

const AppRoutes = () => {
  const location = useLocation();
  const isDemo = location.pathname.startsWith("/demo");

  return (
    <div className="min-h-screen bg-brand-soil flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <Suspense fallback={<LoadingScreen label="Loading home..." />}>
                <Index />
              </Suspense>
            }
          />
          <Route path="/games" element={<Games />} />
          <Route path="/apex-legends" element={<ApexLegends />} />
          <Route path="/valorant" element={<Valorant />} />
          <Route path="/call-of-duty" element={<ComingSoon />} />
          <Route path="/call-of-duty-mobile" element={<ComingSoon />} />
          <Route path="/siege-x" element={<ComingSoon />} />
          <Route
            path="/about"
            element={
              <Suspense fallback={<LoadingScreen label="Loading about..." />}>
                <About />
              </Suspense>
            }
          />
          <Route path="/demo" element={<DemoLayout />}>
            <Route index element={<DemoOverview />} />
            <Route path="schedule" element={<DemoSchedulePage />} />
            <Route path="rosters" element={<DemoRostersPage />} />
            <Route path="attendance" element={<DemoAttendancePage />} />
            <Route path="vetting" element={<DemoVettingPage />} />
          </Route>
          <Route path="/auth" element={<Auth />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute access="auth">
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute access="vetted">
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/calendar"
            element={
              <ProtectedRoute access="vetted">
                <Calendar />
              </ProtectedRoute>
            }
          />
          <Route
            path="/players"
            element={
              <ProtectedRoute access="vetted">
                <Players />
              </ProtectedRoute>
            }
          />
          <Route
            path="/attendance"
            element={
              <ProtectedRoute access="vetted">
                <Attendance />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isDemo && <Footer />}
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <SeasonProvider>
        <AuthProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </AuthProvider>
      </SeasonProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
