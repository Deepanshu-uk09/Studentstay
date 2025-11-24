import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Users, Wifi, Utensils, Star } from "lucide-react";

interface PGCardProps {
  name: string;
  location: string;
  price: string;
  rating: number;
  reviews: number;
  type: string;
  amenities: string[];
  image: string;
}

const PGCard = ({ name, location, price, rating, reviews, type, amenities, image }: PGCardProps) => {
  return (
    <Card className="group overflow-hidden shadow-card transition-all hover:shadow-card-hover hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <Badge className="absolute right-3 top-3 bg-card/90 text-card-foreground backdrop-blur">
          {type}
        </Badge>
      </div>
      
      <CardContent className="p-4">
        <div className="mb-2 flex items-start justify-between">
          <h3 className="text-lg font-semibold text-foreground">{name}</h3>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span className="text-sm font-medium">{rating}</span>
            <span className="text-xs text-muted-foreground">({reviews})</span>
          </div>
        </div>
        
        <div className="mb-3 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{location}</span>
        </div>

        <div className="mb-3 flex flex-wrap gap-2">
          {amenities.slice(0, 3).map((amenity, idx) => (
            <div key={idx} className="flex items-center gap-1 text-xs text-muted-foreground">
              {amenity === "WiFi" && <Wifi className="h-3 w-3" />}
              {amenity === "Meals" && <Utensils className="h-3 w-3" />}
              {amenity === "Sharing" && <Users className="h-3 w-3" />}
              <span>{amenity}</span>
            </div>
          ))}
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-primary">{price}</span>
          <span className="text-sm text-muted-foreground">/month</span>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button variant="default" className="w-full">
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PGCard;
