import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { useActor } from "../hooks/useActor";

interface InquiryFormProps {
  propertyId: bigint;
  propertyTitle?: string;
}

export default function InquiryForm({
  propertyId,
  propertyTitle,
}: InquiryFormProps) {
  const { actor } = useActor();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    preferredDate: "",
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
      await actor.submitInquiry(
        propertyId,
        form.name,
        form.phone,
        form.email,
        form.message ||
          `I am interested in this property${propertyTitle ? ` - ${propertyTitle}` : ""}. Please contact me.`,
        form.preferredDate,
      );
      setIsSuccess(true);
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-white rounded-xl border border-border shadow-card p-6">
        <div className="text-center py-6">
          <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-7 h-7 text-green-600" />
          </div>
          <h3 className="font-heading font-bold text-lg text-foreground mb-2">
            Inquiry Submitted!
          </h3>
          <p className="text-muted-foreground text-sm">
            Thank you! Our agent Rajesh Sharma will contact you within 24 hours.
          </p>
          <button
            type="button"
            onClick={() => {
              setIsSuccess(false);
              setForm({
                name: "",
                phone: "",
                email: "",
                message: "",
                preferredDate: "",
              });
            }}
            className="mt-4 text-sm text-navy hover:text-gold transition-colors underline"
          >
            Submit another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-border shadow-card p-5">
      <h3 className="font-heading font-bold text-foreground mb-1">
        Book a Visit
      </h3>
      <p className="text-sm text-muted-foreground mb-5">
        Fill in your details and we'll get back to you shortly.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="inq-name" className="text-sm font-medium">
            Full Name *
          </Label>
          <Input
            id="inq-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            required
            className="mt-1.5 border-border"
          />
        </div>

        <div>
          <Label htmlFor="inq-phone" className="text-sm font-medium">
            Phone Number *
          </Label>
          <Input
            id="inq-phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 XXXXX XXXXX"
            required
            className="mt-1.5 border-border"
          />
        </div>

        <div>
          <Label htmlFor="inq-email" className="text-sm font-medium">
            Email Address
          </Label>
          <Input
            id="inq-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className="mt-1.5 border-border"
          />
        </div>

        <div>
          <Label htmlFor="inq-date" className="text-sm font-medium">
            <Calendar className="inline w-3.5 h-3.5 mr-1" />
            Preferred Visit Date
          </Label>
          <Input
            id="inq-date"
            name="preferredDate"
            type="date"
            value={form.preferredDate}
            onChange={handleChange}
            min={new Date().toISOString().split("T")[0]}
            className="mt-1.5 border-border"
          />
        </div>

        <div>
          <Label htmlFor="inq-message" className="text-sm font-medium">
            Message
          </Label>
          <Textarea
            id="inq-message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="I'm interested in this property..."
            rows={3}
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
          disabled={isSubmitting}
          className="w-full bg-navy hover:bg-navy-dark text-white font-semibold h-11"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Submitting...
            </>
          ) : (
            "Send Inquiry"
          )}
        </Button>
      </form>
    </div>
  );
}
