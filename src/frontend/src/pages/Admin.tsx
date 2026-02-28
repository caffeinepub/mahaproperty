import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Building2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  MessageSquare,
  Pencil,
  Phone,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import type { ContactSubmission, Inquiry, Property } from "../backend.d";
import AdminPropertyForm from "../components/AdminPropertyForm";
import { useActor } from "../hooks/useActor";
import { formatPrice } from "../utils/formatPrice";
import {
  getStatusColor,
  getStatusLabel,
  getTypeLabel,
} from "../utils/propertyHelpers";

const SESSION_KEY = "maha_admin_auth";

function formatDate(ts: bigint) {
  const ms = Number(ts) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem(SESSION_KEY) === "true",
  );
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editProperty, setEditProperty] = useState<Property | null>(null);
  const [deleteId, setDeleteId] = useState<bigint | null>(null);

  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  const { data: properties = [], isLoading: propsLoading } = useQuery<
    Property[]
  >({
    queryKey: ["properties"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProperties();
    },
    enabled: !!actor && !isFetching && isAuthenticated,
  });

  const { data: inquiries = [] } = useQuery<Inquiry[]>({
    queryKey: ["inquiries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllInquiries();
    },
    enabled: !!actor && !isFetching && isAuthenticated,
  });

  const { data: contacts = [] } = useQuery<ContactSubmission[]>({
    queryKey: ["contacts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllContactSubmissions();
    },
    enabled: !!actor && !isFetching && isAuthenticated,
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("No actor");
      await actor.deleteProperty(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
      setDeleteId(null);
    },
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setIsAuthLoading(true);
    setAuthError(false);
    try {
      const ok = await actor.verifyAdminPassword(password);
      if (ok) {
        sessionStorage.setItem(SESSION_KEY, "true");
        setIsAuthenticated(true);
      } else {
        setAuthError(true);
      }
    } catch {
      setAuthError(true);
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setIsAuthenticated(false);
    setPassword("");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-section pt-16 flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl border border-border shadow-navy p-8">
            <div className="text-center mb-8">
              <div className="w-14 h-14 bg-navy rounded-xl flex items-center justify-center mx-auto mb-4">
                <Lock className="w-7 h-7 text-gold" />
              </div>
              <h1 className="font-heading text-2xl font-bold text-foreground">
                Admin Access
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                Enter your password to continue
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="admin-password">Password</Label>
                <div className="relative mt-1.5">
                  <Input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className={`pr-10 border-border ${authError ? "border-destructive" : ""}`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {authError && (
                  <p className="text-destructive text-xs mt-1">
                    Incorrect password. Please try again.
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isAuthLoading || !actor}
                className="w-full bg-navy hover:bg-navy-dark text-white font-semibold h-11"
              >
                {isAuthLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />{" "}
                    Verifying...
                  </>
                ) : (
                  "Login to Admin"
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-section pt-16">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-2xl md:text-3xl font-bold text-navy">
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Manage properties, inquiries, and contacts.
            </p>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="border-border text-muted-foreground hover:text-destructive"
            size="sm"
          >
            Logout
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl border border-border p-5 shadow-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-navy/10 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-navy" />
              </div>
              <div>
                <p className="text-2xl font-heading font-bold text-foreground">
                  {properties.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  Total Properties
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-border p-5 shadow-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-gold-dark" />
              </div>
              <div>
                <p className="text-2xl font-heading font-bold text-foreground">
                  {inquiries.length}
                </p>
                <p className="text-xs text-muted-foreground">Total Inquiries</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-border p-5 shadow-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-heading font-bold text-foreground">
                  {contacts.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  Contact Messages
                </p>
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="properties">
          <TabsList className="mb-6 bg-white border border-border">
            <TabsTrigger
              value="properties"
              className="data-[state=active]:bg-navy data-[state=active]:text-white"
            >
              Properties
            </TabsTrigger>
            <TabsTrigger
              value="inquiries"
              className="data-[state=active]:bg-navy data-[state=active]:text-white"
            >
              Inquiries
            </TabsTrigger>
            <TabsTrigger
              value="contacts"
              className="data-[state=active]:bg-navy data-[state=active]:text-white"
            >
              Contact Messages
            </TabsTrigger>
          </TabsList>

          {/* Properties Tab */}
          <TabsContent value="properties">
            <div className="bg-white rounded-xl border border-border shadow-card">
              <div className="flex items-center justify-between p-5 border-b border-border">
                <h2 className="font-heading font-bold text-foreground">
                  All Properties
                </h2>
                <Button
                  onClick={() => {
                    setEditProperty(null);
                    setIsFormOpen(true);
                  }}
                  className="bg-navy hover:bg-navy-dark text-white gap-2"
                  size="sm"
                >
                  <Plus className="w-4 h-4" />
                  Add Property
                </Button>
              </div>

              {propsLoading ? (
                <div className="p-12 flex items-center justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>City</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Featured</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {properties.map((property) => (
                        <TableRow
                          key={property.id.toString()}
                          className="admin-row"
                        >
                          <TableCell className="font-medium max-w-[180px] truncate">
                            {property.title}
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm">
                            {property.city}
                          </TableCell>
                          <TableCell className="text-sm">
                            {getTypeLabel(property.propertyType)}
                          </TableCell>
                          <TableCell className="font-semibold text-sm text-gold-dark">
                            {formatPrice(property.price)}
                          </TableCell>
                          <TableCell>
                            <span
                              className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${getStatusColor(property.status)}`}
                            >
                              {getStatusLabel(property.status)}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                property.featured ? "default" : "secondary"
                              }
                              className={
                                property.featured
                                  ? "bg-gold text-navy-dark"
                                  : ""
                              }
                            >
                              {property.featured ? "Yes" : "No"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                  setEditProperty(property);
                                  setIsFormOpen(true);
                                }}
                                className="h-8 w-8 hover:text-navy"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setDeleteId(property.id)}
                                className="h-8 w-8 hover:text-destructive"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Inquiries Tab */}
          <TabsContent value="inquiries">
            <div className="bg-white rounded-xl border border-border shadow-card overflow-hidden">
              <div className="p-5 border-b border-border">
                <h2 className="font-heading font-bold text-foreground">
                  Property Inquiries
                </h2>
              </div>
              {inquiries.length === 0 ? (
                <div className="p-12 text-center text-muted-foreground">
                  <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-40" />
                  <p>No inquiries yet.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Property ID</TableHead>
                        <TableHead>Preferred Date</TableHead>
                        <TableHead>Message</TableHead>
                        <TableHead>Submitted</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {inquiries.map((inq) => (
                        <TableRow key={inq.id.toString()}>
                          <TableCell className="font-medium">
                            {inq.name}
                          </TableCell>
                          <TableCell className="text-sm">{inq.phone}</TableCell>
                          <TableCell className="text-sm">{inq.email}</TableCell>
                          <TableCell className="text-sm">
                            {inq.propertyId.toString()}
                          </TableCell>
                          <TableCell className="text-sm">
                            {inq.preferredDate || "—"}
                          </TableCell>
                          <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                            {inq.message}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {formatDate(inq.createdAt)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Contacts Tab */}
          <TabsContent value="contacts">
            <div className="bg-white rounded-xl border border-border shadow-card overflow-hidden">
              <div className="p-5 border-b border-border">
                <h2 className="font-heading font-bold text-foreground">
                  Contact Submissions
                </h2>
              </div>
              {contacts.length === 0 ? (
                <div className="p-12 text-center text-muted-foreground">
                  <Phone className="w-10 h-10 mx-auto mb-3 opacity-40" />
                  <p>No contact messages yet.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Message</TableHead>
                        <TableHead>Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {contacts.map((c) => (
                        <TableRow key={c.id.toString()}>
                          <TableCell className="font-medium">
                            {c.name}
                          </TableCell>
                          <TableCell className="text-sm">{c.email}</TableCell>
                          <TableCell className="text-sm">{c.phone}</TableCell>
                          <TableCell className="text-sm">{c.subject}</TableCell>
                          <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                            {c.message}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {formatDate(c.createdAt)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Property Form Modal */}
      {isFormOpen && (
        <AdminPropertyForm
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setEditProperty(null);
          }}
          editProperty={editProperty}
        />
      )}

      {/* Delete Confirmation */}
      <AlertDialog
        open={deleteId !== null}
        onOpenChange={() => setDeleteId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Property</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this property? This action cannot
              be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                deleteId !== null && deleteMutation.mutate(deleteId)
              }
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
            >
              {deleteMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Deleting...
                </>
              ) : (
                "Delete"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
