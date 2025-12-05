import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Facebook, Mail, Apple } from "lucide-react";
import logo from "@/assets/cyber-brief-logo.png";

const SignUp = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (agreeTerms) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex tech-pattern">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-3xl p-8 shadow-card">
            <h1 className="text-3xl font-bold mb-2 text-foreground">
              Create an Account 👋
            </h1>
            <p className="text-muted-foreground mb-8">
              Join our cybersecurity platform
            </p>
            
            <form onSubmit={handleSignUp} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-sm font-medium text-muted-foreground">
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="h-12 bg-secondary border-border rounded-2xl"
                  required
                />
              </div>
              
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
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 bg-secondary border-border rounded-2xl"
                  required
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="terms" 
                  checked={agreeTerms}
                  onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
                  className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <label
                  htmlFor="terms"
                  className="text-sm text-muted-foreground cursor-pointer"
                >
                  I agree to terms & conditions
                </label>
              </div>
              
              <Button 
                type="submit"
                disabled={!agreeTerms}
                className="w-full h-12 bg-gradient-primary text-primary-foreground hover:opacity-90 rounded-2xl font-semibold transition-all neon-glow disabled:opacity-50"
              >
                Register Account
              </Button>
            </form>
            
            <div className="mt-6 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-card text-muted-foreground">or</span>
              </div>
            </div>
            
            <div className="mt-6 grid grid-cols-3 gap-3">
              <Button variant="outline" className="h-12 rounded-2xl border-border hover:bg-secondary">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="outline" className="h-12 rounded-2xl border-border hover:bg-secondary">
                <Mail className="w-5 h-5" />
              </Button>
              <Button variant="outline" className="h-12 rounded-2xl border-border hover:bg-secondary">
                <Apple className="w-5 h-5" />
              </Button>
            </div>
            
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="text-primary hover:text-primary-glow font-semibold">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Branding */}
      <div className="hidden lg:flex flex-1 items-center justify-center p-8 bg-gradient-to-br from-card to-secondary">
        <div className="text-center space-y-8">
          <img 
            src={logo} 
            alt="Cyber Brief Logo" 
            className="w-56 h-56 mx-auto drop-shadow-2xl neon-glow"
          />
          <h2 className="text-6xl font-bold text-foreground tracking-tight neon-text">
            CYBER BRIEF
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto leading-relaxed">
            Advanced threat detection and security analysis for modern enterprises
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
