import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Building2, MapPin, Phone, Mail, Upload } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { registerPG } from "@/lib/api";
import { useSearchParams } from "react-router-dom";

const pgRegistrationSchema = z.object({
  pgName: z.string().min(3, "PG name must be at least 3 characters"),
  ownerName: z.string().min(2, "Owner name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  city: z.string().min(2, "City is required"),
  locality: z.string().min(2, "Locality is required"),
  address: z.string().min(10, "Address must be at least 10 characters"),
  pgType: z.enum(["Boys", "Girls", "Co-living"], {
    required_error: "Please select a PG type",
  }),
  price: z.string().min(1, "Price is required"),
  capacity: z.string().min(1, "Capacity is required"),
  availableRooms: z.string().min(1, "Available rooms is required"),
  amenities: z.array(z.string()).min(1, "Select at least one amenity"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  rules: z.string().optional(),
});

type PGRegistrationFormValues = z.infer<typeof pgRegistrationSchema>;

const PGRegistration = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchParams] = useSearchParams();
  
  // Check for referral parameters
  useEffect(() => {
    const referral = searchParams.get('ref');
    const source = searchParams.get('source');
    
    if (referral || source) {
      // You can track referrals here if needed
      console.log('Registration from referral:', { referral, source });
    }
  }, [searchParams]);

  const form = useForm<PGRegistrationFormValues>({
    resolver: zodResolver(pgRegistrationSchema),
    defaultValues: {
      pgName: "",
      ownerName: "",
      email: "",
      phone: "",
      city: "",
      locality: "",
      address: "",
      pgType: undefined,
      price: "",
      capacity: "",
      availableRooms: "",
      amenities: [],
      description: "",
      rules: "",
    },
  });

  const amenitiesOptions = [
    "WiFi",
    "Meals",
    "Laundry",
    "Power Backup",
    "Security",
    "Parking",
    "Gym",
    "AC",
    "Geyser",
    "Housekeeping",
    "TV",
    "Refrigerator",
  ];

  const onSubmit = async (data: PGRegistrationFormValues) => {
    setIsSubmitting(true);
    try {
      const result = await registerPG(data);
      
      toast({
        title: "Registration Successful!",
        description: "Your PG has been registered successfully. We'll review and publish it soon.",
      });

      // Reset form after successful submission
      form.reset();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      toast({
        title: "Registration Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        <div className="border-b bg-card py-8">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary">
                  <Building2 className="h-8 w-8 text-primary-foreground" />
                </div>
              </div>
              <h1 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">
                Register Your PG
              </h1>
              <p className="text-muted-foreground">
                List your PG accommodation and reach thousands of students looking for a place to stay
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="mx-auto max-w-3xl">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {/* PG Information Section */}
                <div className="rounded-lg border bg-card p-6 shadow-sm">
                  <h2 className="mb-6 text-xl font-semibold text-foreground">PG Information</h2>
                  
                  <div className="space-y-6">
                    <FormField
                      control={form.control}
                      name="pgName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>PG Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Sunrise PG for Students" {...field} />
                          </FormControl>
                          <FormDescription>Enter the name of your PG accommodation</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="pgType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>PG Type *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select PG type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Boys">Boys</SelectItem>
                              <SelectItem value="Girls">Girls</SelectItem>
                              <SelectItem value="Co-living">Co-living</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormDescription>Select the type of accommodation</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description *</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe your PG, facilities, nearby places, etc."
                              className="min-h-[100px]"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>Provide a detailed description of your PG</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Location Section */}
                <div className="rounded-lg border bg-card p-6 shadow-sm">
                  <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold text-foreground">
                    <MapPin className="h-5 w-5" />
                    Location Details
                  </h2>
                  
                  <div className="grid gap-6 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City *</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Bangalore" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="locality"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Locality *</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Koramangala" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="mt-6">
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Address *</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Enter complete address with landmark"
                              className="min-h-[80px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Pricing & Capacity Section */}
                <div className="rounded-lg border bg-card p-6 shadow-sm">
                  <h2 className="mb-6 text-xl font-semibold text-foreground">Pricing & Capacity</h2>
                  
                  <div className="grid gap-6 md:grid-cols-3">
                    <FormField
                      control={form.control}
                      name="price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Monthly Rent (₹) *</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g., 8500" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="capacity"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Total Capacity *</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g., 50" {...field} />
                          </FormControl>
                          <FormDescription>Total number of beds</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="availableRooms"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Available Rooms *</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g., 5" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Amenities Section */}
                <div className="rounded-lg border bg-card p-6 shadow-sm">
                  <h2 className="mb-6 text-xl font-semibold text-foreground">Amenities *</h2>
                  
                  <FormField
                    control={form.control}
                    name="amenities"
                    render={() => (
                      <FormItem>
                        <div className="grid gap-4 md:grid-cols-3">
                          {amenitiesOptions.map((amenity) => (
                            <FormField
                              key={amenity}
                              control={form.control}
                              name="amenities"
                              render={({ field }) => {
                                return (
                                  <FormItem
                                    key={amenity}
                                    className="flex flex-row items-start space-x-3 space-y-0"
                                  >
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(amenity)}
                                        onCheckedChange={(checked) => {
                                          return checked
                                            ? field.onChange([...field.value, amenity])
                                            : field.onChange(
                                                field.value?.filter((value) => value !== amenity)
                                              );
                                        }}
                                      />
                                    </FormControl>
                                    <FormLabel className="font-normal">{amenity}</FormLabel>
                                  </FormItem>
                                );
                              }}
                            />
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Contact Information Section */}
                <div className="rounded-lg border bg-card p-6 shadow-sm">
                  <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold text-foreground">
                    <Phone className="h-5 w-5" />
                    Contact Information
                  </h2>
                  
                  <div className="space-y-6">
                    <FormField
                      control={form.control}
                      name="ownerName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Owner/Manager Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your full name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid gap-6 md:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Mail className="h-4 w-4" />
                              Email Address *
                            </FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your@email.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Phone className="h-4 w-4" />
                              Phone Number *
                            </FormLabel>
                            <FormControl>
                              <Input type="tel" placeholder="+91 9876543210" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>

                {/* Rules & Policies Section */}
                <div className="rounded-lg border bg-card p-6 shadow-sm">
                  <h2 className="mb-6 text-xl font-semibold text-foreground">Rules & Policies</h2>
                  
                  <FormField
                    control={form.control}
                    name="rules"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>House Rules (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="e.g., No smoking, No pets, Visiting hours: 6 PM - 9 PM, etc."
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>List any specific rules or policies for your PG</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Image Upload Section */}
                <div className="rounded-lg border bg-card p-6 shadow-sm">
                  <h2 className="mb-6 text-xl font-semibold text-foreground">PG Images</h2>
                  
                  <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 p-8">
                    <Upload className="mb-4 h-12 w-12 text-muted-foreground" />
                    <p className="mb-2 text-sm font-medium text-foreground">Upload PG Images</p>
                    <p className="mb-4 text-xs text-muted-foreground">
                      Upload high-quality images of rooms, common areas, and facilities
                    </p>
                    <Button type="button" variant="outline" size="sm">
                      Choose Files
                    </Button>
                    <p className="mt-2 text-xs text-muted-foreground">
                      PNG, JPG up to 5MB each (Max 10 images)
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex gap-4">
                  <Button
                    type="submit"
                    size="lg"
                    className="flex-1"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Register PG"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => form.reset()}
                    disabled={isSubmitting}
                  >
                    Reset Form
                  </Button>
                </div>

                <p className="text-center text-sm text-muted-foreground">
                  By submitting this form, you agree to our terms and conditions. 
                  Your listing will be reviewed and published within 24-48 hours.
                </p>
              </form>
            </Form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PGRegistration;

