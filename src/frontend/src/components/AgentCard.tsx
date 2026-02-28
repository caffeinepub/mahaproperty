import { Button } from "@/components/ui/button";
import { Mail, MessageCircle, Phone } from "lucide-react";

interface AgentCardProps {
  propertyTitle?: string;
}

export default function AgentCard({ propertyTitle }: AgentCardProps) {
  return (
    <div className="bg-white rounded-xl border border-border shadow-card p-5">
      <div className="flex items-center gap-4 mb-4">
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200"
          alt="Rajesh Sharma"
          className="w-14 h-14 rounded-full object-cover border-2 border-gold"
        />
        <div>
          <h4 className="font-heading font-bold text-foreground">
            Rajesh Sharma
          </h4>
          <p className="text-sm text-muted-foreground">
            Senior Property Advisor
          </p>
          <div className="flex items-center gap-1 mt-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <span key={s} className="text-gold text-xs">
                ★
              </span>
            ))}
            <span className="text-xs text-muted-foreground ml-1">
              (48 reviews)
            </span>
          </div>
        </div>
      </div>

      {propertyTitle && (
        <p className="text-sm text-muted-foreground mb-4 bg-muted rounded-lg p-3">
          I can help you with{" "}
          <strong className="text-foreground">{propertyTitle}</strong>. Feel
          free to reach out!
        </p>
      )}

      <div className="space-y-2">
        <a
          href="tel:+919876543210"
          className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg border border-border hover:bg-muted transition-colors text-sm"
        >
          <Phone className="w-4 h-4 text-gold shrink-0" />
          <span className="font-medium">+91-9876543210</span>
        </a>
        <a
          href="mailto:rajesh@mahaproperty.com"
          className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg border border-border hover:bg-muted transition-colors text-sm"
        >
          <Mail className="w-4 h-4 text-gold shrink-0" />
          <span className="font-medium truncate">rajesh@mahaproperty.com</span>
        </a>
        <Button
          className="w-full bg-green-600 hover:bg-green-700 text-white gap-2"
          onClick={() => window.open("https://wa.me/919876543210", "_blank")}
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp Chat
        </Button>
      </div>
    </div>
  );
}
