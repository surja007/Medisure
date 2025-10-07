import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, User, Edit } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { api } from "@/lib/api";

interface ProfileStats {
  totalDonations?: number;
  totalRequests?: number;
  completedDonations?: number;
  helpedPeople?: number;
  totalValue?: string;
}

export const ProfileWidget = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<ProfileStats>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/auth/profile');
      setStats(response.data.stats || {});
    } catch (error) {
      console.error('Error fetching profile stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <Card className="w-full">
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={user.avatar} />
            <AvatarFallback className="text-lg">
              {user.name?.charAt(0)?.toUpperCase() || 'U'}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-lg">{user.name}</h3>
              <Badge variant={user.verified ? "default" : "secondary"} className="text-xs">
                {user.verified ? (
                  <>
                    <Shield className="w-3 h-3 mr-1" />
                    Verified
                  </>
                ) : (
                  'Unverified'
                )}
              </Badge>
            </div>
            
            <p className="text-sm text-muted-foreground mb-2">
              {user.role === 'ngo' ? 'NGO Organization' : 'Medicine Donor'}
            </p>
            
            {!loading && (
              <div className="flex gap-4 text-xs text-muted-foreground">
                {user.role === 'donor' ? (
                  <>
                    <span>{stats.totalDonations || 0} donations</span>
                    <span>{stats.helpedPeople || 0} helped</span>
                  </>
                ) : (
                  <>
                    <span>{stats.totalRequests || 0} requests</span>
                    <span>{stats.helpedPeople || 0} served</span>
                  </>
                )}
              </div>
            )}
          </div>
          
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => navigate('/profile')}
            className="flex items-center gap-2"
          >
            <User className="w-4 h-4" />
            View Profile
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};