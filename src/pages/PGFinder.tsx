import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PGCard from "@/components/PGCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { getPGListings, type PGListing } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

const PGFinder = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  const { data: pgListings = [], isLoading, error } = useQuery<PGListing[]>({
    queryKey: ["pgListings", cityFilter, typeFilter, searchQuery],
    queryFn: () => getPGListings({
      city: cityFilter || undefined,
      type: typeFilter || undefined,
      search: searchQuery || undefined,
    }),
  });

  // Transform API data to match PGCard props
  const transformedPGs = pgListings.map((pg) => ({
    name: pg.pg_name,
    location: pg.location,
    price: pg.price,
    rating: pg.rating || 0,
    reviews: pg.reviews || 0,
    type: pg.type,
    amenities: pg.amenities || [],
    image: pg.image_url || "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
  }));

  const handleSearch = () => {
    // Search is handled by the query key, so we just need to trigger a refetch
    // The query will automatically refetch when searchQuery changes
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        <div className="border-b bg-card py-6">
          <div className="container mx-auto px-4">
            <h1 className="mb-4 text-3xl font-bold text-foreground">Find Your Perfect PG</h1>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by city, locality or PG name"
                  className="h-12 pl-11"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearch();
                    }
                  }}
                />
              </div>
              <Button variant="outline" className="gap-2">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </Button>
              <Button variant="default" onClick={handleSearch}>Search</Button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-muted-foreground">
              {isLoading ? (
                "Loading..."
              ) : error ? (
                "Error loading listings"
              ) : (
                <>
                  Showing <span className="font-semibold text-foreground">{transformedPGs.length}</span> results
                </>
              )}
            </p>
            <Link to="/pg-registration">
              <Button variant="accent" className="gap-2">
                <Plus className="h-4 w-4" />
                List Your PG
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading PG listings...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-destructive">Failed to load PG listings. Please try again later.</p>
            </div>
          ) : transformedPGs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No PG listings found.</p>
              <Link to="/pg-registration">
                <Button variant="outline">Be the first to list your PG</Button>
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {transformedPGs.map((pg, index) => (
                <PGCard key={index} {...pg} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PGFinder;
