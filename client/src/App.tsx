import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Redirect, Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import MzLayout from "./components/makzeon/MzLayout";
import Login from "./pages/auth/Login";
import AuthCallback from "./pages/auth/AuthCallback";
import MzServices from "./pages/makzeon/Services";
import MzTraining from "./pages/makzeon/Training";
import MzWorkshops from "./pages/makzeon/Workshops";
import MzPay from "./pages/makzeon/Pay";
import MzPaySuccess from "./pages/makzeon/PaySuccess";
import MzPayTransfer from "./pages/makzeon/PayTransfer";
import MasterclassSeries from "./pages/makzeon/MasterclassSeries";
import Resources from "./pages/Resources";
import Blog from "./pages/Blog";
import AIGuides from "./pages/AIGuides";
import CaseStudies from "./pages/CaseStudies";
import Webinars from "./pages/Webinars";
import WorkflowsPage from "./pages/Workflows";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Masterclass from "./pages/Masterclass";
import Challenge from "./pages/Challenge";
import Community from "./pages/Community";
import Newsletter from "./pages/Newsletter";
import NewsletterArticle from "./pages/NewsletterArticle";
import NewsletterArchive from "./pages/NewsletterArchive";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Cookies from "./pages/Cookies";
import Dashboard from "./pages/Dashboard";
import Learn from "./pages/Learn";
import LearningPath from "./pages/LearningPath";
import LearningPlayer from "./pages/LearningPlayer";
import CourseDetail from "./pages/CourseDetail";
import BlogPost from "./pages/BlogPost";
import Profile from "./pages/Profile";
import Onboarding from "./pages/Onboarding";
import Consult from "./pages/Consult";
import Transform from "./pages/Transform";
import Research from "./pages/Research";
import Templates from "./pages/Templates";
import WebinarRegistration from "./pages/WebinarRegistration";
import NewsletterPreferences from "./pages/NewsletterPreferences";
import AdminEmails from "./pages/AdminEmails";
import AdminEmailAnalytics from "./pages/AdminEmailAnalytics";
import AdminWebinarRegistrations from "./pages/AdminWebinarRegistrations";
import AdminContent from "./pages/AdminContent";
import ThankYou from "./pages/ThankYou";
import WebinarAiEmployee from "./pages/WebinarAiEmployee";
import WebinarRegistered from "./pages/WebinarRegistered";
import WebinarPrivacy from "./pages/WebinarPrivacy";
import WebinarUnsubscribe from "./pages/WebinarUnsubscribe";
import Checkout from "./pages/Checkout";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentCancelled from "./pages/PaymentCancelled";
import ProtectedRoute from "./components/ProtectedRoute";
import { WebSocketProvider } from "./contexts/WebSocketContext";

function Router() {
  return (
    <Switch>
      {/* Core */}
      <Route path={"/"} component={Home} />
      <Route path={"/login"} component={Login} />
      <Route path={"/auth/callback"} component={AuthCallback} />
      <Route path={"/about"} component={About} />
      <Route path={"/services"}>{() => <MzLayout><MzServices /></MzLayout>}</Route>
      <Route path={"/training"}>{() => <MzLayout><MzTraining /></MzLayout>}</Route>
      <Route path={"/workshops"}>{() => <MzLayout><MzWorkshops /></MzLayout>}</Route>
      <Route path={"/pay"}>{() => <MzLayout><MzPay /></MzLayout>}</Route>
      <Route path={"/pay/success"}>{() => <MzLayout><MzPaySuccess /></MzLayout>}</Route>
      <Route path={"/pay/transfer"}>{() => <MzLayout><MzPayTransfer /></MzLayout>}</Route>
      <Route path={"/contact"} component={Contact} />

      {/* Resources & Content */}
      <Route path={"/resources"} component={Resources} />
      <Route path={"/resources/blog"} component={Blog} />
      <Route path={"/resources/ai-guides"} component={AIGuides} />
      <Route path={"/resources/case-studies"} component={CaseStudies} />
      <Route path={"/resources/webinars"} component={Webinars} />
      <Route path={"/resources/workflows"} component={WorkflowsPage} />
      <Route path={"/resources/research"} component={Research} />
      <Route path={"/resources/templates"} component={Templates} />
      <Route path={"/blog/:slug"} component={BlogPost} />

      {/* Programs & Learning */}
      {/* Consolidated pages: old URLs redirect (Netlify also sends a 301) */}
      <Route path={"/programs"}>{() => <Redirect to="/training" replace />}</Route>
      <Route path={"/masterclass"}>{() => <MzLayout><MasterclassSeries /></MzLayout>}</Route>
      <Route path={"/masterclass/from-idea-to-income"} component={Masterclass} />
      <Route path={"/masterclasses"}>{() => <Redirect to="/training#masterclasses" replace />}</Route>
      <Route path={"/challenge"} component={Challenge} />
      <Route path={"/enterprise"}>{() => <Redirect to="/training#teams" replace />}</Route>
      <Route path={"/learn"} component={Learn} />
      <Route path={"/learn/:pathId"} component={LearningPath} />
      <Route path={"/learn/:courseId/player"} component={LearningPlayer} />
      <Route path={"/courses/:id"} component={CourseDetail} />
      <Route path={"/checkout"}><ProtectedRoute><Checkout /></ProtectedRoute></Route>
      <Route path={"/payment/success"}><ProtectedRoute><PaymentSuccess /></ProtectedRoute></Route>
      <Route path={"/payment/cancelled"} component={PaymentCancelled} />

      {/* Community & Events */}
      <Route path={"/community"} component={Community} />
      <Route path={"/events"}>{() => <Redirect to="/training#events" replace />}</Route>

      {/* Consulting & AI Tools */}
      <Route path={"/consult"} component={Consult} />
      <Route path={"/transform"} component={Transform} />

      {/* Newsletter */}
      <Route path={"/newsletter"} component={Newsletter} />
      <Route path={"/newsletter/archive"} component={NewsletterArchive} />
      <Route path={"/newsletter/preferences"} component={NewsletterPreferences} />
      <Route path={"/newsletter/:slug"} component={NewsletterArticle} />

      {/* Webinars */}
      <Route path={"/webinar/ai-employee"} component={WebinarAiEmployee} />
      <Route path={"/webinar/ai-employee/registered"} component={WebinarRegistered} />
      <Route path={"/webinar/ai-employee/privacy"} component={WebinarPrivacy} />
      <Route path={"/webinar/ai-employee/unsubscribe"} component={WebinarUnsubscribe} />
      <Route path={"/webinars/:slug/registered"} component={WebinarRegistered} />
      <Route path={"/webinars/:slug/privacy"} component={WebinarPrivacy} />
      <Route path={"/webinars/:slug/unsubscribe"} component={WebinarUnsubscribe} />
      <Route path={"/webinars/:slug"} component={WebinarAiEmployee} />
      <Route path={"/resources/webinars/:id/register"} component={WebinarRegistration} />

      {/* User */}
      <Route path={"/dashboard"}>
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      </Route>
      <Route path={"/profile"}>
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      </Route>
      <Route path={"/onboarding"}>
        <ProtectedRoute>
          <Onboarding />
        </ProtectedRoute>
      </Route>

      {/* Admin */}
      <Route path={"/admin/emails"}>
        <ProtectedRoute>
          <AdminEmails />
        </ProtectedRoute>
      </Route>
      <Route path={"/admin/email-analytics"}>
        <ProtectedRoute>
          <AdminEmailAnalytics />
        </ProtectedRoute>
      </Route>
      <Route path={"/thank-you"} component={ThankYou} />
      <Route path={"/admin/content"}>
        <ProtectedRoute>
          <AdminContent />
        </ProtectedRoute>
      </Route>
      <Route path={"/admin/webinar-registrations"}>
        <ProtectedRoute>
          <AdminWebinarRegistrations />
        </ProtectedRoute>
      </Route>

      {/* Legal */}
      <Route path={"/privacy"} component={Privacy} />
      <Route path={"/terms"} component={Terms} />
      <Route path={"/cookies"} component={Cookies} />

      {/* Fallback */}
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <WebSocketProvider>
            <Router />
          </WebSocketProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
