import { QueryClientProvider } from "@tanstack/react-query";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/common/ScrollToTop";
import HomePage from "@/pages/home";
import WorkPage from "@/pages/work";
import ProjectPage from "@/pages/project";
import TheCodePage from "@/pages/the-code";
import BuildingPage from "@/pages/building";
import AboutPage from "@/pages/about";
import WorkWithMePage from "@/pages/work-with-me";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/work" component={WorkPage} />
      <Route path="/work/:slug" component={ProjectPage} />
      <Route path="/the-code" component={TheCodePage} />
      <Route path="/building" component={BuildingPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/work-with-me" component={WorkWithMePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-black text-white">
          <Header />
          <main className="flex-grow">
            <Router />
          </main>
          <Footer />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
