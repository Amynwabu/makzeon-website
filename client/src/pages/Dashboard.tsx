import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Award, BookOpen, Calendar, CreditCard, GraduationCap, Loader2, Play, Ticket } from "lucide-react";

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });
const dateTimeFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

function money(amountMinor: number, currency: string) {
  const code = currency.toUpperCase();
  return new Intl.NumberFormat(code === "NGN" ? "en-NG" : "en-GB", { style: "currency", currency: code }).format(amountMinor / 100);
}

function fmtDate(value: string | Date | null | undefined, withTime = false) {
  if (!value) return "Date to be confirmed";
  const d = new Date(value);
  return Number.isNaN(+d) ? "Date to be confirmed" : (withTime ? dateTimeFmt : dateFmt).format(d);
}

function EmptyState({ text, href, cta }: { text: string; href: string; cta: string }) {
  return (
    <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
      <p className="mb-3">{text}</p>
      <Button asChild variant="outline" size="sm">
        <Link href={href}>{cta}</Link>
      </Button>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const { data, isLoading, error } = trpc.dashboard.summary.useQuery(undefined, { enabled: Boolean(user) });
  const userName = user?.name?.split(" ")[0] || "there";

  const enrolments = data?.enrolments ?? [];
  const inProgress = enrolments.filter(e => !e.completedAt);
  const next = inProgress[0] ?? null;
  const now = Date.now();
  const upcomingEvents = (data?.events ?? []).filter(e => e.status !== "cancelled" && (!e.startsAt || +new Date(e.startsAt) >= now));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-[72px] bg-[#07100B]">
        <div className="container py-8">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2 text-white">Welcome back, {userName}</h1>
            <p className="text-slate-400">Your courses, events, bookings and certificates in one place.</p>
          </div>

          {isLoading ? (
            <div className="flex items-center gap-2 text-muted-foreground" role="status">
              <Loader2 className="animate-spin" size={18} /> Loading your learning…
            </div>
          ) : error ? (
            <Card>
              <CardContent className="pt-6 text-sm text-muted-foreground">
                We couldn't load your learning right now. Please refresh the page, or contact info@makzeon.com if this continues.
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { label: "Courses enrolled", value: enrolments.length, icon: BookOpen },
                  { label: "Courses completed", value: enrolments.length - inProgress.length, icon: GraduationCap },
                  { label: "Upcoming events", value: upcomingEvents.length + (data?.bookings.length ?? 0), icon: Calendar },
                  { label: "Certificates", value: data?.certificates.length ?? 0, icon: Award },
                ].map(stat => (
                  <Card key={stat.label}>
                    <CardContent className="pt-6 text-center">
                      <stat.icon className="mx-auto mb-2 text-primary" size={22} aria-hidden />
                      <div className="text-3xl font-bold mb-1">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BookOpen className="text-primary" size={22} /> My courses</CardTitle>
                    <CardDescription>{next ? "Continue where you left off" : "Courses you enrol in appear here"}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {enrolments.length === 0 ? (
                      <EmptyState text="You haven't enrolled in a course yet." href="/learn" cta="Browse courses" />
                    ) : (
                      enrolments.map(e => (
                        <div key={e.courseId} className="rounded-lg border bg-white p-4">
                          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                            <div>
                              <h3 className="font-semibold">{e.title}</h3>
                              <p className="text-xs text-muted-foreground capitalize">
                                {e.level}
                                {e.totalModules ? ` · ${e.completedModules} of ${e.totalModules} modules` : ""}
                                {e.completedAt ? ` · Completed ${fmtDate(e.completedAt)}` : ""}
                              </p>
                            </div>
                            <Button asChild size="sm" variant={e.completedAt ? "outline" : "default"}>
                              <Link href={`/learn/${e.courseId}/player`}>
                                <Play className="mr-1" size={14} /> {e.completedAt ? "Review" : e.progress > 0 ? "Continue" : "Start"}
                              </Link>
                            </Button>
                          </div>
                          <Progress value={e.progress} className="h-2" aria-label={`${e.title} progress`} />
                          <p className="mt-1 text-xs text-muted-foreground">{e.progress}% complete</p>
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg"><Calendar className="text-primary" size={20} /> Upcoming events</CardTitle>
                    <CardDescription>Webinars and masterclasses you've booked</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {upcomingEvents.length === 0 && (data?.bookings.length ?? 0) === 0 ? (
                      <EmptyState text="No upcoming events booked." href="/training" cta="See training & events" />
                    ) : (
                      <>
                        {upcomingEvents.map(ev => (
                          <Link key={ev.slug} href={`/webinars/${ev.slug}`} className="block rounded-lg bg-muted p-3 hover:bg-muted/70">
                            <p className="text-sm font-medium">{ev.title}</p>
                            <p className="text-xs text-muted-foreground">{fmtDate(ev.startsAt, true)} · {ev.status === "waitlisted" ? "Waitlisted" : "Registered"}</p>
                          </Link>
                        ))}
                        {data?.bookings.map(b => (
                          <div key={b.reference} className="rounded-lg bg-muted p-3">
                            <p className="text-sm font-medium flex items-center gap-1"><Ticket size={14} aria-hidden /> {b.title}</p>
                            <p className="text-xs text-muted-foreground">{b.seats} seat{b.seats === 1 ? "" : "s"} · Ref {b.reference}</p>
                          </div>
                        ))}
                      </>
                    )}
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg"><Award className="text-primary" size={20} /> Certificates</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {(data?.certificates.length ?? 0) === 0 ? (
                      <p className="text-sm text-muted-foreground">Complete a course to earn its certificate.</p>
                    ) : (
                      data!.certificates.map(c => (
                        <div key={c.certificateId} className="flex items-center justify-between gap-3 rounded-lg bg-muted p-3">
                          <div>
                            <p className="text-sm font-medium">{c.courseName}</p>
                            <p className="text-xs text-muted-foreground">Issued {fmtDate(c.completionDate)} · ID {c.certificateId}</p>
                          </div>
                          {c.pdfUrl && (
                            <Button asChild size="sm" variant="outline">
                              <a href={c.pdfUrl} target="_blank" rel="noreferrer">Download</a>
                            </Button>
                          )}
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg"><CreditCard className="text-primary" size={20} /> Payment history</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {(data?.payments.length ?? 0) === 0 ? (
                      <p className="text-sm text-muted-foreground">No payments yet.</p>
                    ) : (
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left text-xs text-muted-foreground">
                            <th className="pb-2 font-medium">Item</th>
                            <th className="pb-2 font-medium">Date</th>
                            <th className="pb-2 font-medium text-right">Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data!.payments.map(p => (
                            <tr key={p.reference} className="border-t">
                              <td className="py-2">
                                {p.title}
                                {p.status !== "paid" && <span className="ml-2 text-xs capitalize text-muted-foreground">({p.status.replace("_", " ")})</span>}
                              </td>
                              <td className="py-2 text-muted-foreground">{fmtDate(p.date)}</td>
                              <td className="py-2 text-right">{money(p.amount, p.currency)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
