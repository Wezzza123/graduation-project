import { NavLink } from "./NavLink"; 
import { 
  LayoutDashboard, 
  Key, 
  Wallet, 
  Info, 
  Users, 
  Settings, 
  MessageSquare 
} from "lucide-react";
import { Avatar, AvatatImage , AvatarFallbck  } from "@/components/ui/avatar";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: Key, label: "API Access", path: "/api-access" },
  { icon: Wallet, label: "Wallets", path: "/wallets" },
  { icon: Info, label: "About us", path: "/about" },
  { icon: Users, label: "Accounts", path: "/accounts" },
  { icon: Settings, label: "Settings", path: "/settings" },
  { icon: MessageSquare, label: "Contact us", path: "/contact" },
];

const DashboardSidebar = () => {
  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col">
      {/* Profile Section */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <Avatar className="w-12 h-12 ring-2 ring-primary/20">
            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" />
            <AvatarFallback className="bg-gradient-primary text-primary-foreground">JD</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-foreground truncate">John Doe</p>
            <p className="text-sm text-muted-foreground truncate">john@example.com</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl text-muted-foreground hover:bg-secondary/50 transition-all"
            activeClassName="bg-gradient-primary text-primary-foreground neon-glow font-medium"
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default DashboardSidebar;
