import { Header } from "@/components/layout/Header";
import { DonorDashboard } from "@/components/dashboard/DonorDashboard";
import { NGODashboard } from "@/components/dashboard/NGODashboard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Users, Package, Shield } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import doctorsHero from "@/assets/doctors-hero.jpg";
import doctorCare from "@/assets/doctor-care.jpg";

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Route authenticated users to their appropriate dashboard
  if (user?.role === 'donor') {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <DonorDashboard />
      </div>
    );
  }

  if (user?.role === 'ngo') {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <NGODashboard />
      </div>
    );
  }

  // Landing page for guests
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative text-white py-20 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${doctorsHero})` }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-overlay" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex justify-center mb-6 animate-bounce-in">
            <div className="bg-white/20 p-4 rounded-full animate-pulse-glow">
              <Heart className="w-12 h-12" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-up">
            Share Medicine,<br />Save Lives
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto animate-fade-up [animation-delay:200ms]">
            Connect with your community to share unused medicines with verified NGOs and hospitals. 
            Reduce waste while helping those in need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up [animation-delay:400ms]">
            <Button 
              variant="secondary" 
              size="lg" 
              onClick={() => navigate('/donor-auth')}
              className="text-lg px-8 py-4"
            >
              <Package className="w-5 h-5 mr-2" />
              I Want to Donate
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              onClick={() => navigate('/ngo-auth')}
              className="text-lg px-8 py-4 bg-white/10 text-white border-white/30 hover:bg-white/20"
            >
              <Users className="w-5 h-5 mr-2" />
              I'm an NGO/Hospital
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How MediShare Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A simple, safe, and effective way to share medicines in your community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center shadow-medium hover:shadow-strong transition-all duration-300 animate-fade-up hover:scale-105">
              <CardHeader>
                <div className="bg-gradient-primary p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center animate-float">
                  <Package className="w-8 h-8 text-white" />
                </div>
                <CardTitle>Donate Medicines</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Upload details and photos of unused, unexpired medicines with pickup location
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-medium hover:shadow-strong transition-all duration-300 animate-fade-up [animation-delay:200ms] hover:scale-105">
              <CardHeader>
                <div className="bg-gradient-secondary p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center animate-float [animation-delay:1s]">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <CardTitle>Connect with NGOs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Verified NGOs and hospitals can browse and request medicines they need
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-medium hover:shadow-strong transition-all duration-300 animate-fade-up [animation-delay:400ms] hover:scale-105">
              <CardHeader>
                <div className="bg-gradient-hero p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center animate-float [animation-delay:2s]">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <CardTitle>Make a Difference</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Help reduce medicine waste while ensuring those in need get access to healthcare
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
          style={{ backgroundImage: `url(${doctorCare})` }}
        />
        <div className="absolute inset-0 bg-muted/95" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="bg-gradient-primary p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Safety First</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We prioritize safety with strict guidelines for medicine sharing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-secondary p-3 rounded-lg w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                <span className="text-secondary-foreground font-bold">✓</span>
              </div>
              <h3 className="font-semibold mb-2">Unopened Only</h3>
              <p className="text-sm text-muted-foreground">Only sealed, unopened medicines accepted</p>
            </div>

            <div className="text-center">
              <div className="bg-secondary p-3 rounded-lg w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                <span className="text-secondary-foreground font-bold">✓</span>
              </div>
              <h3 className="font-semibold mb-2">Verified NGOs</h3>
              <p className="text-sm text-muted-foreground">All NGOs undergo verification process</p>
            </div>

            <div className="text-center">
              <div className="bg-secondary p-3 rounded-lg w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                <span className="text-secondary-foreground font-bold">✓</span>
              </div>
              <h3 className="font-semibold mb-2">Expiry Monitoring</h3>
              <p className="text-sm text-muted-foreground">Automatic alerts for medicines nearing expiry</p>
            </div>

            <div className="text-center">
              <div className="bg-secondary p-3 rounded-lg w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                <span className="text-secondary-foreground font-bold">✓</span>
              </div>
              <h3 className="font-semibold mb-2">Clear Guidelines</h3>
              <p className="text-sm text-muted-foreground">Comprehensive safety and legal guidelines</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Make a Difference?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join our community of donors and organizations working together to improve healthcare access
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => navigate('/donor-auth')}
              className="text-lg px-8 py-4 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
            >
              Start Donating
            </Button>
            <Button 
              variant="outline"
              size="lg" 
              onClick={() => navigate('/ngo-auth')}
              className="text-lg px-8 py-4"
            >
              Join as NGO
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
