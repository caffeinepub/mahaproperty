import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import { useState } from "react";
import Breadcrumbs from "../components/Breadcrumbs";
import { useActor } from "../hooks/useActor";

const OFFICE_INFO = [
  {
    icon: MapPin,
    label: "Address",
    value: "MahaProperty Office, Bandra West, Mumbai - 400050",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91-22-1234-5678",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@mahaproperty.com",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon-Sat: 9:00 AM – 7:00 PM",
  },
];

const SUBJECTS = [
  "Property Enquiry",
  "Site Visit Request",
  "Sell My Property",
  "Rental Assistance",
  "Investment Advice",
  "Feedback",
  "Other",
];

export default function Contact() {
  const { actor } = useActor();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setIsSubmitting(true);
    setError(null);
    try {
      await actor.submitContact(
        form.name,
        form.email,
        form.phone,
        form.subject,
        form.message,
      );
      setIsSuccess(true);
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-section pt-16">
      {/* Header */}
      <section className="bg-navy py-14 text-white">
        <div className="container mx-auto px-4">
          <Breadcrumbs items={[{ label: "Contact" }]} />
          <div className="max-w-2xl">
            <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
              Get in Touch
            </p>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
              We're Here to Help
            </h1>
            <p className="text-white/75">
              Have a question about a property? Looking to sell or rent? Our
              team of expert agents is ready to assist you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl border border-border shadow-card p-8">
                <h2 className="font-heading font-bold text-xl text-foreground mb-6">
                  Send us a Message
                </h2>

                {isSuccess ? (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="font-heading font-bold text-xl text-foreground mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-muted-foreground mb-5">
                      Thank you for reaching out. Our team will get back to you
                      within 24 hours.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsSuccess(false);
                        setForm({
                          name: "",
                          email: "",
                          phone: "",
                          subject: "",
                          message: "",
                        });
                      }}
                      className="border-navy text-navy hover:bg-navy hover:text-white"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          placeholder="Your full name"
                          className="mt-1.5 border-border"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          placeholder="your@email.com"
                          className="mt-1.5 border-border"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 XXXXX XXXXX"
                          className="mt-1.5 border-border"
                        />
                      </div>
                      <div>
                        <Label>Subject *</Label>
                        <Select
                          value={form.subject}
                          onValueChange={(v) =>
                            setForm((p) => ({ ...p, subject: v }))
                          }
                          required
                        >
                          <SelectTrigger className="mt-1.5 border-border">
                            <SelectValue placeholder="Select subject" />
                          </SelectTrigger>
                          <SelectContent>
                            {SUBJECTS.map((s) => (
                              <SelectItem key={s} value={s}>
                                {s}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="How can we help you?"
                        className="mt-1.5 border-border resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-destructive text-sm bg-destructive/10 p-3 rounded-lg">
                        {error}
                      </p>
                    )}

                    <Button
                      type="submit"
                      disabled={isSubmitting || !form.subject}
                      size="lg"
                      className="bg-navy hover:bg-navy-dark text-white font-semibold px-8"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />{" "}
                          Sending...
                        </>
                      ) : (
                        "Send Message"
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>

            {/* Office Info */}
            <div className="space-y-5">
              {/* Contact Details */}
              <div className="bg-white rounded-xl border border-border shadow-card p-6">
                <h3 className="font-heading font-bold text-lg text-foreground mb-5">
                  Office Information
                </h3>
                <div className="space-y-4">
                  {OFFICE_INFO.map((info) => (
                    <div key={info.label} className="flex items-start gap-4">
                      <div className="w-9 h-9 bg-navy/10 rounded-lg flex items-center justify-center shrink-0">
                        <info.icon className="w-4 h-4 text-navy" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-0.5">
                          {info.label}
                        </p>
                        <p className="text-sm text-foreground font-medium">
                          {info.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-xl border border-border shadow-card p-6">
                <h3 className="font-heading font-bold text-base text-foreground mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-3">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 bg-pink-500 text-white rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 bg-blue-700 text-white rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 bg-slate-800 text-white rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                    aria-label="Twitter/X"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-white rounded-xl border border-border shadow-card overflow-hidden">
                <div className="h-48">
                  <iframe
                    title="MahaProperty Office Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.0!2d72.8362!3d19.0596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9b888ae67fd%3A0xa7bfc6e25f6c5aac!2sBandra%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin"
                    className="w-full h-full"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="p-3">
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gold" />
                    Bandra West, Mumbai - 400050
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
