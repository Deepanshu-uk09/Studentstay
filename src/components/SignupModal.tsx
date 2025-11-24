import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X, UserPlus, LogIn } from "lucide-react";

const SignupModal = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);

  // Don't show modal on login/register pages
  const isAuthPage = location.pathname === "/login" || location.pathname === "/register";

  useEffect(() => {
    // Don't show modal if user is authenticated or on auth pages
    if (isAuthenticated || isAuthPage) {
      setIsOpen(false);
      return;
    }

    // Start countdown timer
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsOpen(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isAuthenticated, isAuthPage]);

  // Close modal if user becomes authenticated
  useEffect(() => {
    if (isAuthenticated) {
      setIsOpen(false);
    }
  }, [isAuthenticated]);

  const handleSignUp = () => {
    setIsOpen(false);
    navigate("/register");
  };

  const handleSignIn = () => {
    setIsOpen(false);
    navigate("/login");
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  // Don't render if authenticated or on auth pages
  if (isAuthenticated || isAuthPage) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      // Only allow closing if user clicks the close button or signs up
      if (!open && isOpen) {
        // User is trying to close - allow it but they can continue browsing
        setIsOpen(false);
      }
    }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary">
            <UserPlus className="h-8 w-8 text-primary-foreground" />
          </div>
          <DialogTitle className="text-center text-2xl">Join StudentStay</DialogTitle>
          <DialogDescription className="text-center">
            Create a free account to continue browsing and find your perfect PG accommodation
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <div className="mb-4 rounded-lg bg-muted p-4">
            <h3 className="mb-2 font-semibold">What you'll get:</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                Browse thousands of verified PG listings
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                Save your favorite accommodations
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                Contact PG owners directly
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                Get personalized recommendations
              </li>
            </ul>
          </div>
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-row">
          <Button variant="outline" onClick={handleClose} className="w-full sm:w-auto">
            Continue Browsing
          </Button>
          <Button variant="ghost" onClick={handleSignIn} className="w-full sm:w-auto">
            <LogIn className="mr-2 h-4 w-4" />
            Sign In
          </Button>
          <Button onClick={handleSignUp} className="w-full sm:w-auto" variant="accent">
            <UserPlus className="mr-2 h-4 w-4" />
            Sign Up Free
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SignupModal;

