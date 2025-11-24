import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import PGCard from "@/components/PGCard";
import { Button } from "@/components/ui/button";
import { Shield, Clock, Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const featuredPGs = [
    {
      name: "Sunrise PG for Students",
      location: "Koramangala, Bangalore",
      price: "₹8,500",
      rating: 4.5,
      reviews: 142,
      type: "Boys",
      amenities: ["WiFi", "Meals", "Sharing"],
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
    },
    {
      name: "Green Valley Girls Hostel",
      location: "Bandra West, Mumbai",
      price: "₹12,000",
      rating: 4.7,
      reviews: 98,
      type: "Girls",
      amenities: ["WiFi", "Meals", "Sharing"],
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
    },
    {
      name: "Elite Student Accommodation",
      location: "Connaught Place, Delhi",
      price: "₹10,500",
      rating: 4.3,
      reviews: 76,
      type: "Co-living",
      amenities: ["WiFi", "Meals", "Sharing"],
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <HeroSection />

      <main className="flex-1">
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">
              Why Choose StudentStay?
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="group rounded-2xl bg-card p-8 text-center shadow-card transition-all hover:shadow-card-hover">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary">
                  <Shield className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">Verified Listings</h3>
                <p className="text-muted-foreground">
                  All PG accommodations are verified and inspected for quality and safety standards.
                </p>
              </div>

              <div className="group rounded-2xl bg-card p-8 text-center shadow-card transition-all hover:shadow-card-hover">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-accent">
                  <Clock className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">Instant Booking</h3>
                <p className="text-muted-foreground">
                  Book your PG accommodation instantly with our streamlined booking process.
                </p>
              </div>

              <div className="group rounded-2xl bg-card p-8 text-center shadow-card transition-all hover:shadow-card-hover">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary">
                  <Heart className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">Student-Friendly</h3>
                <p className="text-muted-foreground">
                  Affordable options curated specifically for students with flexible payment plans.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gradient-hero py-16">
          <div className="container mx-auto px-4">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">Featured PG Listings</h2>
              <Link to="/pg-finder">
                <Button variant="ghost" className="gap-2 group">
                  View All
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredPGs.map((pg, index) => (
                <PGCard key={index} {...pg} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Ready to Find Your Perfect Stay?
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Join thousands of students who trust StudentStay for their accommodation needs
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/pg-finder">
                <Button variant="hero" size="xl" className="gap-2">
                  Browse PG Listings
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/pg-registration">
                <Button variant="outline" size="xl">
                  List Your PG
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
