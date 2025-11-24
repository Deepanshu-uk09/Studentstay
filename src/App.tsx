import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import PublicRoute from "@/components/PublicRoute";
import SignupModal from "@/components/SignupModal";
import Index from "./pages/Index";
import PGFinder from "./pages/PGFinder";
import PGRegistration from "./pages/PGRegistration";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <SignupModal />
          <Routes>
            {/* Public routes - accessible without authentication */}
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              }
            />
            <Route
              path="/register"
              element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              }
            />
            
            {/* All routes accessible, but signup modal appears after 10 seconds */}
            <Route path="/" element={<Index />} />
            <Route path="/pg-finder" element={<PGFinder />} />
            <Route path="/pg-registration" element={<PGRegistration />} />
            {/* Shareable PG registration URLs */}
            <Route path="/register-pg" element={<PGRegistration />} />
            <Route path="/list-pg" element={<PGRegistration />} />
            <Route path="/pg/register" element={<PGRegistration />} />
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
