/**
 * UK Shot Blasting Services — App Router
 * Design: Dark Authority with Warm Accents
 */

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import Home from "./pages/Home";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import OurWork from "./pages/OurWork";
import About from "./pages/About";
import OurProcess from "./pages/OurProcess";
import FAQs from "./pages/FAQs";
import GetAQuote from "./pages/GetAQuote";
import PrivacyPolicy from "./pages/PrivacyPolicy";

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/services" component={Services} />
          <Route path="/services/:slug" component={ServiceDetail} />
          <Route path="/our-work" component={OurWork} />
          <Route path="/about" component={About} />
          <Route path="/our-process" component={OurProcess} />
          <Route path="/faqs" component={FAQs} />
          <Route path="/get-a-quote" component={GetAQuote} />
          <Route path="/privacy-policy" component={PrivacyPolicy} />
          <Route path="/404" component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
