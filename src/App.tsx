import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import LegalPage from "./pages/LegalPage";
import DynamicRouter from "./pages/DynamicRouter";
import BestAIToolsSmallBusiness from "./pages/BestAIToolsSmallBusiness";
import NotFound from "./pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: Infinity,
    },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        {/* Core Pages */}
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        
        {/* Legal Pages */}
        <Route path="/privacy-policy"><LegalPage type="privacy-policy" /></Route>
        <Route path="/terms-of-use"><LegalPage type="terms-of-use" /></Route>
        <Route path="/affiliate-disclosure"><LegalPage type="affiliate-disclosure" /></Route>
        <Route path="/editorial-policy"><LegalPage type="editorial-policy" /></Route>
        <Route path="/how-we-test"><LegalPage type="how-we-test" /></Route>

        {/* SEO Landing Pages */}
        <Route path="/best-ai-tools-for-small-business" component={BestAIToolsSmallBusiness} />

        {/* Dynamic Route Handler for Reviews, Comparisons, Guides, Best Lists, Hubs */}
        <Route path="/:slug" component={DynamicRouter} />
        
        {/* Fallback */}
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
