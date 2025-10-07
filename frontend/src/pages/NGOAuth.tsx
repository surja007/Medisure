import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Loader2, Building, User, ArrowLeft, Shield, Search, Users } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import doctorAuth from "@/assets/doctor-auth.jpg";

export default function NGOAuth() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const navigate = useNavigate();
  const { user, signIn, signUp } = useAuth();

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!organizationName.trim()) {
        toast.error("Organization name is required");
        return;
      }

      const { error } = await signUp(email, password, organizationName, "ngo");

      if (error) throw error;

      toast.success("NGO account created successfully! Welcome to Medico!");
    } catch (error: any) {
      toast.error(error.message || error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await signIn(email, password);

      if (error) throw error;

      toast.success("Welcome back!");
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${doctorAuth})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/85 via-background/90 to-secondary/85"></div>
      
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      {/* Back Button */}
      <div className="absolute top-6 left-6 z-20">
        <Button variant="outline" size="sm" onClick={() => navigate("/auth")} className="backdrop-blur-sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
      </div>
      
      <div className="flex w-full max-w-6xl gap-8 relative z-10 animate-fade-in">
        {/* App Information Panel */}
        <div className="hidden lg:flex flex-col justify-center w-1/2 space-y-8 pr-8">
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-secondary rounded-full blur-lg opacity-50"></div>
                <div className="relative bg-gradient-to-r from-accent to-secondary p-4 rounded-full shadow-lg">
                  <Building className="h-10 w-10 text-white" />
                </div>
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                Medico
              </h1>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold text-foreground">
                NGO & Hospital Portal
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Access donated medicines for your community. Connect with generous donors 
                and ensure life-saving medications reach those who need them most.
              </p>
            </div>

            <div className="space-y-6 mt-8">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Search className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground">Find Medicines</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Search and request medicines based on your community's needs with location-based filtering.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Shield className="h-5 w-5 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Verified Platform</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  All medicines are donated by verified users with proper documentation and quality assurance.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Serve Your Community</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Help bridge the healthcare gap by accessing donated medicines for underserved communities.
                </p>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-accent/5 to-secondary/5 rounded-2xl border border-border/50">
              <div className="flex items-center gap-3 mb-3">
                <Building className="h-5 w-5 text-accent animate-pulse" />
                <span className="text-sm font-medium text-foreground">Trusted by NGOs</span>
              </div>
              <p className="text-sm text-muted-foreground">
                "Join hundreds of verified NGOs and hospitals who are already using our platform 
                to access donated medicines and serve their communities better."
              </p>
            </div>
          </div>
        </div>

        {/* Auth Form */}
        <div className="w-full lg:w-1/2 max-w-md mx-auto lg:mx-0">
          <Card className="backdrop-blur-sm bg-card/80 border border-border/50 shadow-2xl shadow-accent/10 animate-scale-in">
            <Tabs defaultValue="signin" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-muted/50 backdrop-blur-sm">
                <TabsTrigger 
                  value="signin" 
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-accent data-[state=active]:to-secondary data-[state=active]:text-white transition-all duration-300"
                >
                  Sign In
                </TabsTrigger>
                <TabsTrigger 
                  value="signup"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-accent data-[state=active]:to-secondary data-[state=active]:text-white transition-all duration-300"
                >
                  Register
                </TabsTrigger>
              </TabsList>

              <TabsContent value="signin" className="animate-fade-in">
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-2xl font-bold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                    Welcome Back
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Sign in to access donated medicines for your organization
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <form onSubmit={handleSignIn} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="signin-email" className="text-sm font-medium">Email Address</Label>
                      <div className="relative group">
                        <Input
                          id="signin-email"
                          type="email"
                          placeholder="Enter your email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="pl-10 transition-all duration-300 focus:ring-2 focus:ring-accent/20 focus:border-accent group-hover:border-accent/50"
                        />
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signin-password" className="text-sm font-medium">Password</Label>
                      <div className="relative group">
                        <Input
                          id="signin-password"
                          type="password"
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          className="pl-10 transition-all duration-300 focus:ring-2 focus:ring-accent/20 focus:border-accent group-hover:border-accent/50"
                        />
                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors">
                          🔒
                        </div>
                      </div>
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-accent to-secondary hover:from-accent/90 hover:to-secondary/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]" 
                      disabled={loading}
                      size="lg"
                    >
                      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {!loading && <Building className="mr-2 h-4 w-4" />}
                      Sign In
                    </Button>
                  </form>
                </CardContent>
              </TabsContent>

              <TabsContent value="signup" className="animate-fade-in">
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-2xl font-bold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                    Register Your Organization
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Create an account to access donated medicines
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <form onSubmit={handleSignUp} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="signup-org" className="text-sm font-medium">Organization Name</Label>
                      <div className="relative group">
                        <Input
                          id="signup-org"
                          type="text"
                          placeholder="Enter your organization name"
                          value={organizationName}
                          onChange={(e) => setOrganizationName(e.target.value)}
                          required
                          className="pl-10 transition-all duration-300 focus:ring-2 focus:ring-accent/20 focus:border-accent group-hover:border-accent/50"
                        />
                        <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-email" className="text-sm font-medium">Official Email Address</Label>
                      <div className="relative group">
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder="Enter organization email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="pl-10 transition-all duration-300 focus:ring-2 focus:ring-accent/20 focus:border-accent group-hover:border-accent/50"
                        />
                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors">
                          📧
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-password" className="text-sm font-medium">Password</Label>
                      <div className="relative group">
                        <Input
                          id="signup-password"
                          type="password"
                          placeholder="Create a secure password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          minLength={6}
                          className="pl-10 transition-all duration-300 focus:ring-2 focus:ring-accent/20 focus:border-accent group-hover:border-accent/50"
                        />
                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors">
                          🔒
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-accent/5 rounded-lg border border-accent/20">
                      <div className="flex items-start gap-3">
                        <Shield className="h-5 w-5 text-accent mt-0.5" />
                        <div className="space-y-1">
                          <h4 className="text-sm font-medium text-foreground">Verification Required</h4>
                          <p className="text-xs text-muted-foreground">
                            Your organization will be verified before you can access medicines. 
                            Please ensure you provide accurate information.
                          </p>
                        </div>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-accent to-secondary hover:from-accent/90 hover:to-secondary/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]" 
                      disabled={loading}
                      size="lg"
                    >
                      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {!loading && <Building className="mr-2 h-4 w-4" />}
                      Register Organization
                    </Button>
                  </form>
                </CardContent>
              </TabsContent>
            </Tabs>
          </Card>

          {/* Footer */}
          <div className="text-center mt-6 text-sm text-muted-foreground">
            <p>Are you a medicine donor? <Link to="/donor-auth" className="text-primary hover:underline">Register here</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}