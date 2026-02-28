import {
  Award,
  Building2,
  CheckCircle,
  Clock,
  Eye,
  MapPin,
  Target,
  Users,
} from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";

const TEAM = [
  {
    name: "Rajesh Sharma",
    role: "Founder & CEO",
    bio: "15+ years in Maharashtra real estate. Former CREDAI member with deep ties across Mumbai and Pune markets.",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
    initials: "RS",
  },
  {
    name: "Priya Patil",
    role: "Head of Residential Sales",
    bio: "Expert in luxury residential properties across South Mumbai and Pune's premium neighborhoods.",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300",
    initials: "PP",
  },
  {
    name: "Amit Desai",
    role: "Commercial Properties Head",
    bio: "10+ years specializing in commercial and IT park office spaces in Pune, Thane, and Navi Mumbai.",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300",
    initials: "AD",
  },
  {
    name: "Sunita Joshi",
    role: "Agricultural Land Specialist",
    bio: "Deep expertise in agricultural and farmland properties across Nashik, Ahmednagar, and Konkan region.",
    photo: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300",
    initials: "SJ",
  },
];

const STATS = [
  { value: "500+", label: "Properties Listed", icon: Building2 },
  { value: "1000+", label: "Happy Clients", icon: Users },
  { value: "15+", label: "Years Experience", icon: Clock },
  { value: "50+", label: "Expert Agents", icon: Award },
];

const REGIONS = [
  {
    city: "Mumbai",
    highlights: [
      "South Mumbai luxury apartments",
      "Bandra & Andheri corridors",
      "Navi Mumbai growth zones",
    ],
    color: "bg-blue-50 border-blue-200",
    textColor: "text-blue-700",
  },
  {
    city: "Pune",
    highlights: [
      "IT corridor in Hinjewadi",
      "Premium villas in Kothrud",
      "Commercial spaces in Viman Nagar",
    ],
    color: "bg-green-50 border-green-200",
    textColor: "text-green-700",
  },
  {
    city: "Nashik",
    highlights: [
      "Affordable residential plots",
      "Agricultural farmlands",
      "Emerging residential hubs",
    ],
    color: "bg-orange-50 border-orange-200",
    textColor: "text-orange-700",
  },
  {
    city: "Thane",
    highlights: [
      "Ghodbunder Road developments",
      "Upcoming smart city projects",
      "Mid-range residential apartments",
    ],
    color: "bg-purple-50 border-purple-200",
    textColor: "text-purple-700",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-section pt-16">
      {/* Hero */}
      <section className="bg-navy py-16 text-white">
        <div className="container mx-auto px-4">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <div className="max-w-3xl">
            <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
              About Us
            </p>
            <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mb-5">
              Serving Maharashtra's Property Market Since 2009
            </h1>
            <p className="text-white/75 text-lg leading-relaxed">
              MahaProperty was born out of a simple vision: to make property
              buying, selling, and renting in Maharashtra transparent,
              efficient, and trustworthy.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-14 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
                Our Story
              </p>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-navy mb-5">
                From a Small Office in Bandra to Maharashtra's Most Trusted Real
                Estate Platform
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2009 by Rajesh Sharma, MahaProperty started as a
                  boutique agency in Bandra West, Mumbai, with a team of just 5
                  agents. Our guiding principle was simple: every client
                  deserves honest advice, verified listings, and expert
                  guidance.
                </p>
                <p>
                  Over 15 years, we've grown into Maharashtra's most
                  comprehensive real estate platform, serving clients across
                  Mumbai, Pune, Nashik, Thane, and 20+ other cities. We've
                  facilitated over 1,000 successful property transactions — from
                  affordable studio apartments to multi-crore luxury penthouses.
                </p>
                <p>
                  Today, MahaProperty combines the warmth and integrity of a
                  family business with the efficiency and reach of a modern
                  digital platform. Our 50+ certified agents bring decades of
                  local expertise, helping you navigate Maharashtra's dynamic
                  property market with confidence.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800"
                alt="Mumbai skyline"
                className="rounded-2xl shadow-navy w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-5 -left-5 bg-gold rounded-xl p-5 shadow-gold">
                <p className="text-3xl font-heading font-bold text-navy-dark">
                  15+
                </p>
                <p className="text-navy font-semibold text-sm">
                  Years of Excellence
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-navy">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <stat.icon className="w-5 h-5 text-gold/80" />
                  <span className="font-heading text-3xl font-bold text-gold">
                    {stat.value}
                  </span>
                </div>
                <p className="text-white/70 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-14 bg-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-navy mb-3">
              Our Mission & Vision
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Guided by purpose, driven by values.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="bg-white rounded-xl border border-border p-8 shadow-card">
              <div className="w-12 h-12 bg-navy rounded-xl flex items-center justify-center mb-5">
                <Target className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                Our Mission
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To empower every Maharashtra resident with access to verified,
                transparent property listings and expert guidance — making the
                dream of homeownership accessible and stress-free.
              </p>
            </div>
            <div className="bg-navy rounded-xl p-8 shadow-navy">
              <div className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center mb-5">
                <Eye className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-3">
                Our Vision
              </h3>
              <p className="text-white/75 leading-relaxed">
                To become India's most trusted regional real estate platform,
                setting the gold standard for property discovery, agent
                integrity, and client satisfaction across Maharashtra.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-14 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
              The Team
            </p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-navy mb-3">
              Meet Our Expert Agents
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our certified agents bring decades of combined experience in
              Maharashtra's real estate market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-foreground text-base mb-0.5">
                    {member.name}
                  </h3>
                  <p className="text-gold text-xs font-semibold mb-3">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Expertise */}
      <section className="py-14 bg-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
              Local Knowledge
            </p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-navy mb-3">
              Deep Expertise Across Maharashtra
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We know every corner of Maharashtra's property market — from
              Mumbai's premium neighbourhoods to Nashik's emerging farmlands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {REGIONS.map((region) => (
              <div
                key={region.city}
                className={`rounded-xl border p-5 ${region.color}`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className={`w-4 h-4 ${region.textColor}`} />
                  <h3
                    className={`font-heading font-bold text-base ${region.textColor}`}
                  >
                    {region.city}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {region.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-sm text-foreground"
                    >
                      <CheckCircle
                        className={`w-3.5 h-3.5 mt-0.5 ${region.textColor} shrink-0`}
                      />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
