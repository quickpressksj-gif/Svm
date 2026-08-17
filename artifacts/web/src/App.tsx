import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import NotFound from '@/pages/not-found';
import Home from '@/pages/home';
import About from '@/pages/about';
import Programs from '@/pages/programs';
import Faculty from '@/pages/faculty';
import Gallery from '@/pages/gallery';
import Downloads from '@/pages/downloads';
import Contact from '@/pages/contact';
import Guardian from '@/pages/guardian';
import ManagerPen from '@/pages/manager-pen';
import PrincipalMessage from '@/pages/principal-message';
import TeachingFaculty from '@/pages/teaching-faculty';
import OfficeFaculty from '@/pages/office-faculty';
import GroupD from '@/pages/group-d';
import AdminPage from '@/pages/admin';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/guardian" component={Guardian} />
      <Route path="/manager-pen" component={ManagerPen} />
      <Route path="/principal-message" component={PrincipalMessage} />
      <Route path="/programs" component={Programs} />
      <Route path="/faculty" component={Faculty} />
      <Route path="/teaching-faculty" component={TeachingFaculty} />
      <Route path="/office-faculty" component={OfficeFaculty} />
      <Route path="/group-d" component={GroupD} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/downloads" component={Downloads} />
      <Route path="/contact" component={Contact} />
      <Route path="/admin" component={AdminPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
