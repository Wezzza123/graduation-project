import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import logo from "@/assets/cyber-brief-logo.png";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo login - navigate to dashboard
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 tech-pattern">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-3xl p-8 shadow-card">
            <h1 className="text-4xl font-bold mb-8 text-foreground">Login</h1>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-muted-foreground">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-secondary border-border rounded-2xl"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-muted-foreground">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 bg-secondary border-border rounded-2xl"
                  required
                />
              </div>
              
              <div className="text-right">
                <Link to="/forgot-password" className="text-sm text-primary hover:text-primary-glow transition-colors">
                  Forgot password?
                </Link>
              </div>
              
              <Button 
                type="submit"
                className="w-full h-12 bg-foreground text-background hover:bg-foreground/90 rounded-2xl font-semibold transition-all"
              >
                Login
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Right Side - Branding */}
      <div className="flex-1 bg-foreground flex flex-col items-center justify-center p-8">
        <div className="text-center space-y-8">
          <img 
            src={logo} 
            alt="Cyber Brief Logo" 
            className="w-48 h-48 mx-auto drop-shadow-2xl"
          />
          <h2 className="text-5xl font-bold text-background tracking-tight">
            CYBER BRIEF
          </h2>
          <p className="text-background/70 text-lg max-w-md mx-auto">
            Advanced cybersecurity platform for comprehensive threat analysis
          </p>
          <Button 
            onClick={() => navigate("/signup")}
            className="bg-background text-foreground hover:bg-background/90 rounded-2xl h-12 px-8 font-semibold transition-all"
          >
            Sign up
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Login;
