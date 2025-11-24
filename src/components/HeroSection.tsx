import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Building2, Search, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Find Your Perfect <span className="text-primary">Home</span>
          </h1>
          <p className="mb-8 text-lg text-muted-foreground md:text-xl">
            Discover comfortable PG accommodations for students across India
          </p>

          <div className="rounded-2xl bg-card p-6 shadow-card-hover">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="relative md:col-span-2">
                <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Enter city, locality or PG name"
                  className="h-14 pl-11 text-base"
                />
              </div>
              <Link to="/pg-finder">
                <Button variant="hero" size="xl" className="w-full gap-2">
                  <Search className="h-5 w-5" />
                  Search PG
                </Button>
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground">Popular:</span>
              {["Mumbai", "Bangalore", "Delhi", "Pune", "Hyderabad"].map((city) => (
                <Link key={city} to={`/pg-finder?city=${city}`}>
                  <button
                    className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    {city}
                  </button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-10 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
