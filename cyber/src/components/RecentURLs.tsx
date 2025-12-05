import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const recentURLs = [
  { url: "https://suspicious-site-example.com/phishing", alerts: 10 },
  { url: "https://malware-detected-domain.net/download", alerts: 8 },
  { url: "https://potential-threat-website.org/login", alerts: 15 },
  { url: "https://unsafe-download-portal.com/files", alerts: 12 },
  { url: "https://scam-alert-detected.info/verify", alerts: 20 },
  { url: "https://security-risk-identified.net/payment", alerts: 7 },
  { url: "https://dangerous-content-warning.com/access", alerts: 11 },
  { url: "https://threat-analysis-failed.org/data", alerts: 9 },
];

const RecentURLs = () => {
  return (
    <div className="bg-card rounded-3xl p-6 shadow-card border border-border">
      <h3 className="text-xl font-bold mb-4 text-foreground">Recent Checked URLs</h3>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {recentURLs.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-secondary/30 rounded-2xl border border-border hover:bg-secondary/50 transition-all group"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <ExternalLink className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <span className="text-sm text-foreground truncate">{item.url}</span>
            </div>
            <Badge 
              variant="destructive" 
              className="ml-3 flex-shrink-0 bg-destructive/20 text-destructive border-destructive/30 hover:bg-destructive/30"
            >
              {item.alerts}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentURLs;
