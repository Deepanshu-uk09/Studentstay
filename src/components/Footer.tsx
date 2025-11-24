import { Building2, Facebook, Twitter, Instagram, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary">
                <Building2 className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">StudentStay</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted platform for finding PG accommodations and booking road transport across India.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/pg-finder" className="text-muted-foreground hover:text-primary transition-colors">
                  Find PG
                </Link>
              </li>
              <li>
                <Link to="/transport" className="text-muted-foreground hover:text-primary transition-colors">
                  Book Transport
                </Link>
              </li>
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-foreground">Popular Cities</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/pg-finder" className="text-muted-foreground hover:text-primary transition-colors">
                  PG in Mumbai
                </Link>
              </li>
              <li>
                <Link to="/pg-finder" className="text-muted-foreground hover:text-primary transition-colors">
                  PG in Bangalore
                </Link>
              </li>
              <li>
                <Link to="/pg-finder" className="text-muted-foreground hover:text-primary transition-colors">
                  PG in Delhi
                </Link>
              </li>
              <li>
                <Link to="/pg-finder" className="text-muted-foreground hover:text-primary transition-colors">
                  PG in Pune
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-foreground">Connect With Us</h4>
            <div className="mb-4 flex gap-3">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              Email: support@studentstay.com<br />
              Phone: +91 1800-123-4567
            </p>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 StudentStay. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
