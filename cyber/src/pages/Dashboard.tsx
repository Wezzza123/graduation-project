import DashboardSidebar from "@/components/DashboardSidebar";
import ServiceCard from "@/components/ServiceCard";
import LimitsPanel from "@/components/LimitsPanel";
import RecentURLs from "@/components/RecentURLs";
import { 
  Search, 
  Mail, 
  Lock, 
  Container, 
  Globe, 
  FileSearch 
} from "lucide-react";

const Dashboard = () => {
  const userServices = [
    { label: "URL shallow scanning", icon: Search },
    { label: "URL deep scanning", icon: Globe },
    { label: "Email check", icon: Mail },
    { label: "Password check", icon: Lock },
  ];

  const devServices = [
    { label: "Scan your container", icon: Container },
    { label: "Scan your website", icon: Globe },
    { label: "Scan your file", icon: FileSearch },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      
      <main className="flex-1 tech-pattern">
        <div className="p-8 space-y-6">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground neon-text">Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              Welcome to your cybersecurity command center
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid lg:grid-cols-2 gap-6">
            <ServiceCard title="User Services" services={userServices} />
            <ServiceCard title="Dev Services" services={devServices} />
          </div>

          {/* Limits and Recent URLs */}
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <LimitsPanel />
            </div>
            <div className="lg:col-span-2">
              <RecentURLs />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
