import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, User, Building, MapPin, Shield, Clock, Globe } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import doctorAuth from "@/assets/doctor-auth.jpg";

export default function Auth() {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${doctorAuth})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/85 via-background/90 to-accent/85"></div>
      
      {/* Additional blur effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-primary/30 to-transparent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-accent/30 to-transparent rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>
      
      <div className="flex w-full max-w-6xl gap-8 relative z-10 animate-fade-in">
        {/* App Information Panel */}
        <div className="hidden lg:flex flex-col justify-center w-1/2 space-y-8 pr-8">
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-lg opacity-50"></div>
                <div className="relative bg-gradient-to-r from-primary to-accent p-4 rounded-full shadow-lg">
                  <Heart className="h-10 w-10 text-white" />
                </div>
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Medico
              </h1>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold text-foreground">
                Bridging Healthcare Gaps
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Connect unused medicines with those who need them most. Our platform helps donors share surplus medications 
                with verified NGOs and hospitals, reducing waste while saving lives.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Location-Based</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Find donors and recipients in your local area for efficient medicine distribution.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Shield className="h-5 w-5 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Verified NGOs</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  All receiving organizations are verified to ensure medicines reach those in genuine need.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Clock className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground">Real-Time Updates</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Track your donations and receive updates on how your medicines are helping others.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Globe className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Global Impact</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Join a community making healthcare accessible worldwide, one donation at a time.
                </p>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl border border-border/50">
              <div className="flex items-center gap-3 mb-3">
                <Heart className="h-5 w-5 text-primary animate-pulse" />
                <span className="text-sm font-medium text-foreground">Making a Difference</span>
              </div>
              <p className="text-sm text-muted-foreground">
                "Every unused medicine has the potential to save a life. Join thousands of compassionate 
                individuals making healthcare more accessible for everyone."
              </p>
            </div>
          </div>
        </div>

        {/* Registration Options */}
        <div className="w-full lg:w-1/2 max-w-md mx-auto lg:mx-0 space-y-6">
          {/* Mobile Logo and header - visible only on mobile */}
          <div className="text-center mb-8 lg:hidden">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-lg opacity-50"></div>
                <div className="relative bg-gradient-to-r from-primary to-accent p-3 rounded-full shadow-lg">
                  <Heart className="h-8 w-8 text-white" />
                </div>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Medico
              </h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Choose how you want to make a difference
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mt-4"></div>
          </div>

          {/* Welcome Card */}
          <Card className="backdrop-blur-sm bg-card/80 border border-border/50 shadow-2xl shadow-primary/10 animate-scale-in">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Join Our Community
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Choose your role to get started with making healthcare accessible
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Donor Registration Card */}
          <Card className="backdrop-blur-sm bg-card/80 border border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] cursor-pointer group"
                onClick={() => navigate("/donor-auth")}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity"></div>
                  <div className="relative bg-gradient-to-r from-primary to-accent p-3 rounded-full shadow-lg">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    I'm a Medicine Donor
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Share your unused medicines with those in need
                  </p>
                </div>
                <div className="text-primary group-hover:translate-x-1 transition-transform">
                  →
                </div>
              </div>
            </CardContent>
          </Card>

          {/* NGO Registration Card */}
          <Card className="backdrop-blur-sm bg-card/80 border border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] cursor-pointer group"
                onClick={() => navigate("/ngo-auth")}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-accent to-secondary rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity"></div>
                  <div className="relative bg-gradient-to-r from-accent to-secondary p-3 rounded-full shadow-lg">
                    <Building className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                    I'm an NGO/Hospital
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Access donated medicines for your community
                  </p>
                </div>
                <div className="text-accent group-hover:translate-x-1 transition-transform">
                  →
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center mt-8 text-sm text-muted-foreground">
            <p>By joining, you agree to help make healthcare more accessible</p>
            <div className="flex items-center justify-center gap-1 mt-2">
              <Heart className="h-3 w-3 text-primary animate-pulse" />
              <span>Made with love for the community</span>
              <Heart className="h-3 w-3 text-primary animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}