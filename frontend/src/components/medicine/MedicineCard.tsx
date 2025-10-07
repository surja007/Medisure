import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Package, User } from "lucide-react";

interface Medicine {
  id: string;
  name: string;
  brand?: string;
  form: 'tablet' | 'syrup' | 'injection' | 'cream' | 'capsule' | 'other';
  quantity: string;
  expiryDate: string;
  description: string;
  photos: string[];
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  donor: {
    name: string;
    verified: boolean;
  };
  status: 'available' | 'requested' | 'accepted' | 'completed';
  urgency?: 'low' | 'medium' | 'high';
}

interface MedicineCardProps {
  medicine: Medicine;
  userRole?: 'donor' | 'ngo' | 'admin';
  onRequest?: (medicineId: string) => void;
  onViewDetails?: (medicineId: string) => void;
}

export const MedicineCard = ({ medicine, userRole, onRequest, onViewDetails }: MedicineCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-secondary text-secondary-foreground';
      case 'requested': return 'bg-accent text-accent-foreground';
      case 'accepted': return 'bg-primary text-primary-foreground';
      case 'completed': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getUrgencyColor = (urgency?: string) => {
    switch (urgency) {
      case 'high': return 'bg-destructive text-destructive-foreground';
      case 'medium': return 'bg-accent text-accent-foreground';
      case 'low': return 'bg-secondary text-secondary-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getDaysUntilExpiry = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilExpiry = getDaysUntilExpiry(medicine.expiryDate);

  return (
    <Card className="hover:shadow-medium transition-all duration-200 bg-gradient-card">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold text-foreground">
              {medicine.name}
            </CardTitle>
            {medicine.brand && (
              <p className="text-sm text-muted-foreground mt-1">{medicine.brand}</p>
            )}
          </div>
          <div className="flex flex-col space-y-1 items-end">
            <Badge className={getStatusColor(medicine.status)}>
              {medicine.status}
            </Badge>
            {medicine.urgency && (
              <Badge variant="outline" className={getUrgencyColor(medicine.urgency)}>
                {medicine.urgency} priority
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Medicine Image */}
        {medicine.photos[0] && (
          <div className="w-full h-32 bg-muted rounded-lg overflow-hidden">
            <img 
              src={medicine.photos[0]} 
              alt={medicine.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Medicine Details */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center space-x-2">
            <Package className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">Form:</span>
            <span className="font-medium">{medicine.form}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-muted-foreground">Quantity:</span>
            <span className="font-medium">{medicine.quantity}</span>
          </div>
        </div>

        {/* Expiry Date */}
        <div className="flex items-center space-x-2 text-sm">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">Expires:</span>
          <span className={`font-medium ${daysUntilExpiry <= 30 ? 'text-destructive' : 'text-foreground'}`}>
            {medicine.expiryDate} ({daysUntilExpiry} days)
          </span>
        </div>

        {/* Location */}
        <div className="flex items-center space-x-2 text-sm">
          <MapPin className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">Location:</span>
          <span className="font-medium truncate">{medicine.location.address}</span>
        </div>

        {/* Donor */}
        <div className="flex items-center space-x-2 text-sm">
          <User className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">Donor:</span>
          <span className="font-medium">{medicine.donor.name}</span>
          {medicine.donor.verified && (
            <Badge variant="outline" className="text-xs bg-secondary-light">
              Verified
            </Badge>
          )}
        </div>

        {/* Description */}
        {medicine.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {medicine.description}
          </p>
        )}
      </CardContent>

      <CardFooter className="pt-3 space-x-2">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => onViewDetails?.(medicine.id)}
          className="flex-1"
        >
          View Details
        </Button>
        
        {userRole === 'ngo' && medicine.status === 'available' && (
          <Button 
            variant="request" 
            size="sm"
            onClick={() => onRequest?.(medicine.id)}
            className="flex-1"
          >
            Request Medicine
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};