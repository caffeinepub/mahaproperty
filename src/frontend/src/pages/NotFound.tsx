import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Building2, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-section pt-16 flex items-center justify-center">
      <div className="container mx-auto px-4">
        <div className="max-w-lg mx-auto text-center py-20">
          {/* Large 404 */}
          <div className="relative mb-8">
            <span className="font-heading text-[10rem] font-bold text-navy/10 leading-none select-none">
              404
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-navy rounded-2xl flex items-center justify-center shadow-navy">
                <Building2 className="w-10 h-10 text-gold" />
              </div>
            </div>
          </div>

          <h1 className="font-heading text-2xl md:text-3xl font-bold text-navy mb-3">
            Page Not Found
          </h1>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Looks like this property doesn't exist or has been moved. Let's find
            you something better.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/">
              <Button className="bg-navy hover:bg-navy-dark text-white gap-2">
                <Home className="w-4 h-4" />
                Back to Home
              </Button>
            </Link>
            <Link
              to="/listings"
              search={{ type: "", budget: "", location: "" }}
            >
              <Button
                variant="outline"
                className="border-navy text-navy hover:bg-navy hover:text-white gap-2"
              >
                <Search className="w-4 h-4" />
                Browse Listings
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
