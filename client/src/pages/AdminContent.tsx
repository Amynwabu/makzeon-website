import { useState } from "react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

type PublishState = "draft" | "published" | "archived";
type Availability = "available" | "pilot" | "in_development";

const selectClass = "h-9 w-full rounded-md border bg-background px-3 text-sm";

const blankTestimonial = { name: "", role: "", organisation: "", quote: "", context: "", consentToPublish: false, status: "draft" as PublishState, displayOrder: 0 };
const blankProduct = { slug: "", name: "", summary: "", url: "", availability: "in_development" as Availability, status: "draft" as PublishState, waitlistEnabled: true, displayOrder: 0 };

function money(amount: number, currency: string) {
  const code = currency.toUpperCase();
  return new Intl.NumberFormat(code === "NGN" ? "en-NG" : "en-GB", { style: "currency", currency: code }).format(amount / 100);
}

function TestimonialsTab() {
  const utils = trpc.useUtils();
  const list = trpc.site.adminTestimonials.useQuery();
  const save = trpc.site.saveTestimonial.useMutation();
  const remove = trpc.site.deleteTestimonial.useMutation();
  const [form, setForm] = useState<typeof blankTestimonial & { id?: number }>(blankTestimonial);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await save.mutateAsync({
        ...form,
        role: form.role || undefined,
        organisation: form.organisation || undefined,
        context: form.context || undefined,
      });
      toast.success("Testimonial saved");
      setForm(blankTestimonial);
      await utils.site.adminTestimonials.invalidate();
      await utils.site.testimonials.invalidate();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save");
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <Card>
        <CardHeader>
          <CardTitle>{form.id ? "Edit testimonial" : "Add a testimonial"}</CardTitle>
          <CardDescription>Only real quotes from real people. A testimonial can be published only after the person has agreed to it being shown.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={submit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label htmlFor="t-name">Name *</Label><Input id="t-name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div><Label htmlFor="t-role">Role</Label><Input id="t-role" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} /></div>
              <div><Label htmlFor="t-org">Organisation</Label><Input id="t-org" value={form.organisation} onChange={e => setForm({ ...form, organisation: e.target.value })} /></div>
              <div><Label htmlFor="t-context">Programme or event</Label><Input id="t-context" value={form.context} onChange={e => setForm({ ...form, context: e.target.value })} /></div>
            </div>
            <div><Label htmlFor="t-quote">Quote *</Label><Textarea id="t-quote" required rows={4} value={form.quote} onChange={e => setForm({ ...form, quote: e.target.value })} /></div>
            <div className="flex items-center gap-3">
              <Switch id="t-consent" checked={form.consentToPublish} onCheckedChange={v => setForm({ ...form, consentToPublish: v })} />
              <Label htmlFor="t-consent">This person has given written consent to publish this quote with their name</Label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="t-status">Status</Label>
                <select id="t-status" className={selectClass} value={form.status} onChange={e => setForm({ ...form, status: e.target.value as PublishState })}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div><Label htmlFor="t-order">Display order</Label><Input id="t-order" type="number" min={0} value={form.displayOrder} onChange={e => setForm({ ...form, displayOrder: Number(e.target.value) || 0 })} /></div>
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={save.isPending}>{save.isPending ? "Saving…" : "Save"}</Button>
              {form.id && <Button type="button" variant="outline" onClick={() => setForm(blankTestimonial)}>Cancel</Button>}
            </div>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>All testimonials</CardTitle></CardHeader>
        <CardContent>
          {(list.data?.length ?? 0) === 0 ? (
            <p className="text-sm text-muted-foreground">None yet. The homepage hides the testimonials section until one is published.</p>
          ) : (
            <div className="space-y-3">
              {list.data!.map(t => (
                <div key={t.id} className="rounded-lg border p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium">{t.name}</p>
                    <div className="flex gap-1">
                      <Badge variant={t.status === "published" ? "default" : "secondary"}>{t.status}</Badge>
                      {!t.consentToPublish && <Badge variant="outline">no consent</Badge>}
                    </div>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{t.quote}</p>
                  <div className="mt-2 flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => setForm({ id: t.id, name: t.name, role: t.role ?? "", organisation: t.organisation ?? "", quote: t.quote, context: t.context ?? "", consentToPublish: t.consentToPublish, status: t.status, displayOrder: t.displayOrder })}>Edit</Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={async () => {
                        if (!window.confirm(`Delete the testimonial from ${t.name}? This cannot be undone.`)) return;
                        await remove.mutateAsync({ id: t.id });
                        await utils.site.adminTestimonials.invalidate();
                        await utils.site.testimonials.invalidate();
                      }}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ProductsTab() {
  const utils = trpc.useUtils();
  const list = trpc.site.adminProducts.useQuery();
  const save = trpc.site.saveProduct.useMutation();
  const [form, setForm] = useState<typeof blankProduct & { id?: number }>(blankProduct);
  const [waitlistFor, setWaitlistFor] = useState<number | null>(null);
  const waitlist = trpc.site.adminWaitlist.useQuery({ productId: waitlistFor ?? 0 }, { enabled: waitlistFor !== null });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await save.mutateAsync(form);
      toast.success("Product saved");
      setForm(blankProduct);
      await utils.site.adminProducts.invalidate();
      await utils.site.products.invalidate();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save");
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <Card>
        <CardHeader>
          <CardTitle>{form.id ? `Edit ${form.name}` : "Add a product"}</CardTitle>
          <CardDescription>Availability is shown on the website as Available, Pilot or In development.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={submit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label htmlFor="p-name">Name *</Label><Input id="p-name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div><Label htmlFor="p-slug">Slug *</Label><Input id="p-slug" required value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} placeholder="careerpath-x" /></div>
            </div>
            <div><Label htmlFor="p-summary">Summary *</Label><Textarea id="p-summary" required rows={3} value={form.summary} onChange={e => setForm({ ...form, summary: e.target.value })} /></div>
            <div><Label htmlFor="p-url">Website (optional)</Label><Input id="p-url" type="url" value={form.url} onChange={e => setForm({ ...form, url: e.target.value })} /></div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <Label htmlFor="p-availability">Availability</Label>
                <select id="p-availability" className={selectClass} value={form.availability} onChange={e => setForm({ ...form, availability: e.target.value as Availability })}>
                  <option value="available">Available</option>
                  <option value="pilot">Pilot</option>
                  <option value="in_development">In development</option>
                </select>
              </div>
              <div>
                <Label htmlFor="p-status">Status</Label>
                <select id="p-status" className={selectClass} value={form.status} onChange={e => setForm({ ...form, status: e.target.value as PublishState })}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div><Label htmlFor="p-order">Order</Label><Input id="p-order" type="number" min={0} value={form.displayOrder} onChange={e => setForm({ ...form, displayOrder: Number(e.target.value) || 0 })} /></div>
            </div>
            <div className="flex items-center gap-3">
              <Switch id="p-waitlist" checked={form.waitlistEnabled} onCheckedChange={v => setForm({ ...form, waitlistEnabled: v })} />
              <Label htmlFor="p-waitlist">Show a waitlist form while not yet available</Label>
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={save.isPending}>{save.isPending ? "Saving…" : "Save"}</Button>
              {form.id && <Button type="button" variant="outline" onClick={() => setForm(blankProduct)}>Cancel</Button>}
            </div>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Products</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {list.data?.map(p => (
            <div key={p.id} className="rounded-lg border p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="font-medium">{p.name}</p>
                <div className="flex gap-1"><Badge variant="outline">{p.availability.replace("_", " ")}</Badge><Badge variant={p.status === "published" ? "default" : "secondary"}>{p.status}</Badge></div>
              </div>
              <div className="mt-2 flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setForm({ id: p.id, slug: p.slug, name: p.name, summary: p.summary, url: p.url ?? "", availability: p.availability, status: p.status, waitlistEnabled: p.waitlistEnabled, displayOrder: p.displayOrder })}>Edit</Button>
                <Button size="sm" variant="ghost" onClick={() => setWaitlistFor(waitlistFor === p.id ? null : p.id)}>{waitlistFor === p.id ? "Hide waitlist" : "Waitlist"}</Button>
              </div>
              {waitlistFor === p.id && (
                <div className="mt-3 text-sm">
                  {(waitlist.data?.length ?? 0) === 0 ? <p className="text-muted-foreground">No sign-ups yet.</p> : (
                    <ul className="space-y-1">{waitlist.data!.map(w => <li key={w.id}>{w.email} <span className="text-muted-foreground">· {new Date(w.createdAt).toLocaleDateString("en-GB")}</span></li>)}</ul>
                  )}
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function BookingsTab() {
  const [status, setStatus] = useState<"" | "pending" | "paid" | "failed" | "cancelled">("");
  const list = trpc.site.adminBookings.useQuery(status ? { status } : undefined);
  const utils = trpc.useUtils();
  const markPaid = trpc.site.markBookingPaid.useMutation({
    onSuccess: async (result) => {
      toast.success(result.status === "already_paid" ? "This booking was already paid." : "Marked as paid. The confirmation email has been sent.");
      await utils.site.adminBookings.invalidate();
    },
    onError: (error) => toast.error(error.message),
  });
  const providerLabel: Record<string, string> = { stripe: "Stripe", paystack: "Paystack", paypal: "PayPal", bank_transfer: "Bank transfer" };
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><CardTitle>Masterclass bookings</CardTitle><CardDescription>Recorded when checkout starts; marked paid only after Stripe or Paystack confirms.</CardDescription></div>
          <select aria-label="Filter by status" className={`${selectClass} w-40`} value={status} onChange={e => setStatus(e.target.value as typeof status)}>
            <option value="">All</option><option value="paid">Paid</option><option value="pending">Pending</option><option value="failed">Failed</option><option value="cancelled">Cancelled</option>
          </select>
        </div>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <Table>
          <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Customer</TableHead><TableHead>Masterclass</TableHead><TableHead>Seats</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead><TableHead>Email sent</TableHead><TableHead></TableHead></TableRow></TableHeader>
          <TableBody>
            {(list.data ?? []).map(b => (
              <TableRow key={b.id}>
                <TableCell>{new Date(b.createdAt).toLocaleString("en-GB")}</TableCell>
                <TableCell>{b.name}<div className="text-xs text-muted-foreground">{b.email}</div></TableCell>
                <TableCell>{b.masterclassTitle}<div className="text-xs text-muted-foreground">{b.reference}</div></TableCell>
                <TableCell>{b.seats}</TableCell>
                <TableCell>{money(b.amount, b.currency)} <span className="text-xs text-muted-foreground">({providerLabel[b.provider] ?? b.provider})</span></TableCell>
                <TableCell>
                  <Badge variant={b.status === "paid" ? "default" : "secondary"}>{b.status}</Badge>
                  {b.provider === "bank_transfer" && b.status === "pending" && b.transferReportedAt && (
                    <div className="mt-1 text-xs text-amber-600">Customer says sent {new Date(b.transferReportedAt).toLocaleDateString("en-GB")}</div>
                  )}
                </TableCell>
                <TableCell>{b.confirmationEmailSentAt ? "Yes" : "—"}</TableCell>
                <TableCell>
                  {b.provider === "bank_transfer" && b.status === "pending" && (
                    <Button
                      size="sm"
                      disabled={markPaid.isPending}
                      onClick={() => {
                        if (window.confirm(`Only confirm once ${money(b.amount, b.currency)} with reference ${b.reference} is in the bank account. Mark as paid and email ${b.email}?`)) {
                          markPaid.mutate({ reference: b.reference });
                        }
                      }}
                    >
                      Mark as paid
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {(list.data?.length ?? 0) === 0 && <p className="py-6 text-center text-sm text-muted-foreground">No bookings with this status.</p>}
      </CardContent>
    </Card>
  );
}

export default function AdminContent() {
  const { user } = useAuth();
  if (user && user.role !== "admin") {
    return (
      <div className="min-h-screen"><Navbar /><main className="container pt-28"><p>This page is for MakZeon administrators.</p></main></div>
    );
  }
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container pt-28 pb-16">
        <h1 className="text-3xl font-bold mb-2">Website content</h1>
        <p className="text-muted-foreground mb-8">Testimonials, products and masterclass bookings.</p>
        <Tabs defaultValue="testimonials">
          <TabsList>
            <TabsTrigger value="testimonials">Testimonials</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
          </TabsList>
          <TabsContent value="testimonials" className="mt-6"><TestimonialsTab /></TabsContent>
          <TabsContent value="products" className="mt-6"><ProductsTab /></TabsContent>
          <TabsContent value="bookings" className="mt-6"><BookingsTab /></TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
