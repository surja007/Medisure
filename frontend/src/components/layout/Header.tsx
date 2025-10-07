import { Button } from "@/components/ui/button";
import { Heart, Search, User, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { NotificationBell } from "@/components/notifications/NotificationDropdown";

export const Header = () => {
  const { signOut, user } = useAuth();
  const navigate = useNavigate();
  return (
    <header className="bg-background border-b border-border shadow-soft sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-hero p-2 rounded-lg">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">MediShare</h1>
              <p className="text-xs text-muted-foreground">Community Medicine Platform</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <NotificationBell />
            
            <Button variant="ghost" size="icon">
              <Search className="w-5 h-5" />
            </Button>

            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate('/profile')}
              title="Profile"
            >
              <User className="w-5 h-5" />
            </Button>

            <Button variant="outline" onClick={signOut} size="sm">
              <LogOut className="w-4 h-4 mr-1" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};