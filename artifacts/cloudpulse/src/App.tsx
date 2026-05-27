import { Layout } from "@/components/layout/Layout";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import NotFound from "@/pages/not-found";

import Overview from "@/pages/Overview";
import Telemetry from "@/pages/Telemetry";
import Anomalies from "@/pages/Anomalies";
import RcaAnalysis from "@/pages/RcaAnalysis";
import AskCloudPulse from "@/pages/AskCloudPulse";
import CarbonIntelligence from "@/pages/CarbonIntelligence";
import CostAndCarbon from "@/pages/CostAndCarbon";
import Remediation from "@/pages/Remediation";
import AuditLog from "@/pages/AuditLog";
import SettingsPage from "@/pages/SettingsPage";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Overview} />
        <Route path="/telemetry" component={Telemetry} />
        <Route path="/anomalies" component={Anomalies} />
        <Route path="/rca/:anomalyId" component={RcaAnalysis} />
        <Route path="/rca" component={RcaAnalysis} />
        <Route path="/ask" component={AskCloudPulse} />
        <Route path="/carbon" component={CarbonIntelligence} />
        <Route path="/costs" component={CostAndCarbon} />
        <Route path="/remediation" component={Remediation} />
        <Route path="/audit" component={AuditLog} />
        <Route path="/settings" component={SettingsPage} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
