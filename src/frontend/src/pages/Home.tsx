import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Building2,
  Clock,
  MapPin,
  Shield,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import PropertyCard from "../components/PropertyCard";
import SearchBar from "../components/SearchBar";
import { useProperties } from "../context/PropertyContext";

const TESTIMONIALS = [
  {
    name: "Suresh Mehta",
    role: "IT Professional, Pune",
    text: "MahaProperty helped us find our dream villa in Wakad, Pune. The team was extremely professional and guided us through the entire process seamlessly.",
    rating: 5,
    avatar: "SM",
  },
  {
    name: "Kavita Nair",
    role: "Business Owner, Mumbai",
    text: "I found an excellent commercial space in Bandra through MahaProperty. Their knowledge of the Maharashtra market is unmatched. Highly recommended!",
    rating: 5,
    avatar: "KN",
  },
  {
    name: "Amol Thakkar",
    role: "Retired Officer, Nashik",
    text: "After years of searching, MahaProperty found us a beautiful row house in Nashik within our budget. Their verified listings saved us a lot of time.",
    rating: 5,
    avatar: "AT",
  },
];

const WHY_CHOOSE = [
  {
    icon: MapPin,
    title: "Local Expertise",
    desc: "15+ years of deep knowledge across Maharashtra — Mumbai, Pune, Nashik, and Thane.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Shield,
    title: "Verified Listings",
    desc: "Every property is physically verified by our team before listing. Zero fraud guarantee.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Users,
    title: "Expert Agents",
    desc: "50+ certified agents with deep local connections to help you make the right move.",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: Zap,
    title: "Fast Deals",
    desc: "Average deal closure in 14 days — our streamlined process saves you time and money.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
];

const STATS = [
  { value: "500+", label: "Properties Listed", icon: Building2 },
  { value: "1000+", label: "Happy Clients", icon: Users },
  { value: "15+", label: "Years Experience", icon: Clock },
  { value: "50+", label: "Expert Agents", icon: Award },
];

function PropertyCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-border overflow-hidden">
      <Skeleton className="aspect-[4/3] w-full" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-4 w-3/5" />
        <Skeleton className="h-4 w-2/5" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}

export default function Home() {
  const { properties, isLoading } = useProperties();

  const featuredProperties = properties.filter((p) => p.featured).slice(0, 6);
  const displayProperties =
    featuredProperties.length > 0 ? featuredProperties : properties.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center pt-16"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-6 border border-white/20">
              <TrendingUp className="w-4 h-4 text-gold" />
              Maharashtra's #1 Real Estate Platform
            </div>

            {/* Headline */}
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Find Your <span className="text-gold">Dream Property</span>
              <br />
              in Maharashtra
            </h1>

            <p className="text-white/80 text-lg md:text-xl mb-10 max-w-xl leading-relaxed">
              Explore 500+ verified listings across Mumbai, Pune, Nashik &
              Thane. Residential, Commercial, or Agricultural — we have it all.
            </p>

            {/* Search Bar */}
            <div className="animate-fade-in">
              <SearchBar />
            </div>

            {/* Quick stats below search */}
            <div className="flex flex-wrap gap-6 mt-8 text-white/75 text-sm">
              <span className="flex items-center gap-1.5">
                <span className="text-gold font-bold">500+</span> Properties
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-gold font-bold">1000+</span> Happy Clients
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-gold font-bold">15+</span> Years
                Experience
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 bg-section">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
                Handpicked for You
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy">
                Featured Properties
              </h2>
            </div>
            <Link
              to="/listings"
              search={{ type: "", budget: "", location: "" }}
              className="hidden md:flex items-center gap-2 text-navy font-medium hover:text-gold transition-colors"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => (
                <PropertyCardSkeleton key={k} />
              ))}
            </div>
          ) : displayProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayProperties.map((property) => (
                <PropertyCard
                  key={property.id.toString()}
                  property={property}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-muted-foreground">
              <Building2 className="w-12 h-12 mx-auto mb-4 text-muted-foreground/40" />
              <p>Properties loading...</p>
            </div>
          )}

          <div className="mt-8 text-center md:hidden">
            <Link
              to="/listings"
              search={{ type: "", budget: "", location: "" }}
            >
              <Button
                variant="outline"
                className="border-navy text-navy hover:bg-navy hover:text-white"
              >
                View All Properties
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
              Why Us
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy mb-4">
              Why Choose MahaProperty?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We combine local expertise with modern technology to make your
              property journey smooth and rewarding.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-6 border border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 text-center"
              >
                <div
                  className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center mx-auto mb-5`}
                >
                  <item.icon className={`w-7 h-7 ${item.color}`} />
                </div>
                <h3 className="font-heading font-bold text-foreground text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-navy">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <stat.icon className="w-5 h-5 text-gold/80" />
                  <span className="font-heading text-3xl md:text-4xl font-bold text-gold">
                    {stat.value}
                  </span>
                </div>
                <p className="text-white/70 text-sm font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
              Client Stories
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy mb-4">
              What Our Clients Say
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Thousands of families have found their dream homes through
              MahaProperty.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-xl p-6 border border-border shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }, (_, i) => String(i)).map(
                    (k) => (
                      <Star key={k} className="w-4 h-4 text-gold fill-gold" />
                    ),
                  )}
                </div>
                {/* Quote */}
                <p className="text-foreground text-sm leading-relaxed mb-5 italic">
                  "{t.text}"
                </p>
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-navy rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-navy relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Find Your Dream Property?
          </h2>
          <p className="text-white/75 text-lg mb-8 max-w-xl mx-auto">
            Browse our extensive collection of verified properties across
            Maharashtra. Your perfect home awaits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/listings"
              search={{ type: "", budget: "", location: "" }}
            >
              <Button
                size="lg"
                className="bg-gold hover:bg-gold-dark text-navy-dark font-bold px-8 shadow-gold"
              >
                Browse All Listings
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-navy font-semibold px-8"
              >
                Contact an Agent
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
