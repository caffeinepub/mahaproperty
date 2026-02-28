import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import type { Property } from "../backend.d";
import type {
  PropertyCategory,
  PropertyStatus,
  PropertyType,
} from "../backend.d";
import { useActor } from "../hooks/useActor";

interface AdminPropertyFormProps {
  isOpen: boolean;
  onClose: () => void;
  editProperty?: Property | null;
}

interface FormData {
  title: string;
  propertyType: string;
  category: string;
  price: string;
  location: string;
  city: string;
  sqft: string;
  bhk: string;
  bathrooms: string;
  parking: boolean;
  description: string;
  amenities: string;
  imageUrls: string;
  featured: boolean;
  status: string;
}

const defaultForm: FormData = {
  title: "",
  propertyType: "residential",
  category: "apartment",
  price: "",
  location: "",
  city: "",
  sqft: "",
  bhk: "0",
  bathrooms: "1",
  parking: false,
  description: "",
  amenities: "",
  imageUrls: "",
  featured: false,
  status: "available",
};

export default function AdminPropertyForm({
  isOpen,
  onClose,
  editProperty,
}: AdminPropertyFormProps) {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState<FormData>(() => {
    if (editProperty) {
      return {
        title: editProperty.title,
        propertyType: editProperty.propertyType,
        category: editProperty.category,
        price: editProperty.price.toString(),
        location: editProperty.location,
        city: editProperty.city,
        sqft: editProperty.sqft.toString(),
        bhk: editProperty.bhk.toString(),
        bathrooms: editProperty.bathrooms.toString(),
        parking: editProperty.parking,
        description: editProperty.description,
        amenities: editProperty.amenities.join(", "),
        imageUrls: editProperty.imageUrls.join("\n"),
        featured: editProperty.featured,
        status: editProperty.status,
      };
    }
    return defaultForm;
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setForm((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setIsSubmitting(true);
    setError(null);

    try {
      const amenitiesArr = form.amenities
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean);
      const imageUrlsArr = form.imageUrls
        .split("\n")
        .map((u) => u.trim())
        .filter(Boolean);

      if (editProperty) {
        await actor.updateProperty(
          editProperty.id,
          form.title,
          form.propertyType as PropertyType,
          form.category as PropertyCategory,
          BigInt(form.price),
          form.location,
          form.city,
          Number.parseFloat(form.sqft),
          BigInt(form.bhk),
          BigInt(form.bathrooms),
          form.parking,
          form.description,
          amenitiesArr,
          imageUrlsArr,
          form.featured,
          form.status as PropertyStatus,
        );
      } else {
        await actor.createProperty(
          form.title,
          form.propertyType as PropertyType,
          form.category as PropertyCategory,
          BigInt(form.price),
          form.location,
          form.city,
          Number.parseFloat(form.sqft),
          BigInt(form.bhk),
          BigInt(form.bathrooms),
          form.parking,
          form.description,
          amenitiesArr,
          imageUrlsArr,
          form.featured,
          form.status as PropertyStatus,
        );
      }

      queryClient.invalidateQueries({ queryKey: ["properties"] });
      onClose();
    } catch (err) {
      setError("Failed to save property. Please check all fields.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading">
            {editProperty ? "Edit Property" : "Add New Property"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                className="mt-1"
              />
            </div>

            <div>
              <Label>Property Type *</Label>
              <Select
                value={form.propertyType}
                onValueChange={(v) =>
                  setForm((p) => ({ ...p, propertyType: v }))
                }
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="residential">Residential</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                  <SelectItem value="agricultural">Agricultural</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Category *</Label>
              <Select
                value={form.category}
                onValueChange={(v) => setForm((p) => ({ ...p, category: v }))}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="penthouse">Penthouse</SelectItem>
                  <SelectItem value="land">Land</SelectItem>
                  <SelectItem value="studio">Studio</SelectItem>
                  <SelectItem value="office">Office</SelectItem>
                  <SelectItem value="rowHouse">Row House</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="price">Price (in Lakhs) *</Label>
              <Input
                id="price"
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                required
                min="1"
                className="mt-1"
                placeholder="e.g. 250 for ₹2.5 Cr"
              />
            </div>

            <div>
              <Label htmlFor="sqft">Area (sqft) *</Label>
              <Input
                id="sqft"
                name="sqft"
                type="number"
                value={form.sqft}
                onChange={handleChange}
                required
                min="1"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                name="location"
                value={form.location}
                onChange={handleChange}
                required
                className="mt-1"
                placeholder="e.g. Bandra West"
              />
            </div>

            <div>
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                name="city"
                value={form.city}
                onChange={handleChange}
                required
                className="mt-1"
                placeholder="e.g. Mumbai"
              />
            </div>

            <div>
              <Label htmlFor="bhk">BHK</Label>
              <Input
                id="bhk"
                name="bhk"
                type="number"
                value={form.bhk}
                onChange={handleChange}
                min="0"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="bathrooms">Bathrooms *</Label>
              <Input
                id="bathrooms"
                name="bathrooms"
                type="number"
                value={form.bathrooms}
                onChange={handleChange}
                required
                min="1"
                className="mt-1"
              />
            </div>

            <div>
              <Label>Status *</Label>
              <Select
                value={form.status}
                onValueChange={(v) => setForm((p) => ({ ...p, status: v }))}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="sold">Sold</SelectItem>
                  <SelectItem value="rented">Rented</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-4 pt-6">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="parking"
                  checked={form.parking}
                  onCheckedChange={(checked) =>
                    setForm((p) => ({ ...p, parking: !!checked }))
                  }
                />
                <Label htmlFor="parking" className="cursor-pointer">
                  Parking
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="featured"
                  checked={form.featured}
                  onCheckedChange={(checked) =>
                    setForm((p) => ({ ...p, featured: !!checked }))
                  }
                />
                <Label htmlFor="featured" className="cursor-pointer">
                  Featured
                </Label>
              </div>
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows={4}
                className="mt-1 resize-none"
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="amenities">Amenities (comma-separated)</Label>
              <Input
                id="amenities"
                name="amenities"
                value={form.amenities}
                onChange={handleChange}
                className="mt-1"
                placeholder="Gym, Pool, Security, Parking"
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="imageUrls">Image URLs (one per line)</Label>
              <Textarea
                id="imageUrls"
                name="imageUrls"
                value={form.imageUrls}
                onChange={handleChange}
                rows={3}
                className="mt-1 resize-none"
                placeholder="https://..."
              />
            </div>
          </div>

          {error && (
            <p className="text-destructive text-sm bg-destructive/10 p-3 rounded-lg">
              {error}
            </p>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-navy hover:bg-navy-dark text-white"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...
                </>
              ) : editProperty ? (
                "Update Property"
              ) : (
                "Add Property"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
