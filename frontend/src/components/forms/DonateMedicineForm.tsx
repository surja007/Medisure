import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Camera, MapPin, Package } from "lucide-react";

interface DonateMedicineFormProps {
  onSubmit?: (data: any) => void;
  onCancel?: () => void;
}

export const DonateMedicineForm = ({ onSubmit, onCancel }: DonateMedicineFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    quantity: '',
    expiryDate: '',
    description: '',
    location: {
      address: '',
      lat: 0,
      lng: 0
    },
    pickupInstructions: '',
    images: [] as File[]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // For now, use default coordinates (can be enhanced with geocoding later)
    const submissionData = {
      ...formData,
      location: {
        ...formData.location,
        lat: formData.location.lat || 28.6139, // Default to Delhi coordinates
        lng: formData.location.lng || 77.2090
      }
    };
    
    onSubmit?.(submissionData);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...files].slice(0, 3) // Max 3 photos
    }));
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Package className="w-6 h-6 text-primary" />
          <span>Donate Medicine</span>
        </CardTitle>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          {/* Medicine Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Medicine Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Medicine Name *</Label>
                <Input 
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Paracetamol"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pain-relief">Pain Relief</SelectItem>
                    <SelectItem value="antibiotics">Antibiotics</SelectItem>
                    <SelectItem value="vitamins">Vitamins & Supplements</SelectItem>
                    <SelectItem value="cold-flu">Cold & Flu</SelectItem>
                    <SelectItem value="digestive">Digestive Health</SelectItem>
                    <SelectItem value="chronic">Chronic Conditions</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity *</Label>
                <Input 
                  id="quantity"
                  value={formData.quantity}
                  onChange={(e) => setFormData(prev => ({ ...prev, quantity: e.target.value }))}
                  placeholder="e.g., 20 tablets, 100ml"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="expiryDate">Expiry Date *</Label>
                <Input 
                  id="expiryDate"
                  type="date"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, expiryDate: e.target.value }))}
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>
          </div>

          {/* Photos */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Photos</h3>
            <div className="space-y-2">
              <Label htmlFor="photos">Upload Photos (Max 3)</Label>
              <div className="flex items-center space-x-4">
                <Input 
                  id="photos"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => document.getElementById('photos')?.click()}
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Add Photos
                </Button>
                <span className="text-sm text-muted-foreground">
                  {formData.images.length}/3 photos selected
                </span>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Pickup Location</h3>
            <div className="space-y-2">
              <Label htmlFor="location">Address *</Label>
              <div className="flex space-x-2">
                <Input 
                  id="location"
                  value={formData.location.address}
                  onChange={(e) => setFormData(prev => ({ 
                    ...prev, 
                    location: { ...prev.location, address: e.target.value }
                  }))}
                  placeholder="Enter pickup address"
                  required
                  className="flex-1"
                />
                <Button type="button" variant="outline" size="icon">
                  <MapPin className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Medicine Description (Optional)</Label>
            <Textarea 
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Any additional information about the medicine condition, storage, etc..."
              rows={2}
            />
          </div>

          {/* Pickup Instructions */}
          <div className="space-y-2">
            <Label htmlFor="pickupInstructions">Pickup Instructions (Optional)</Label>
            <Textarea 
              id="pickupInstructions"
              value={formData.pickupInstructions}
              onChange={(e) => setFormData(prev => ({ ...prev, pickupInstructions: e.target.value }))}
              placeholder="Special instructions for pickup (e.g., contact before arrival, gate code, etc.)"
              rows={2}
            />
          </div>
        </CardContent>

        <CardFooter className="space-x-4">
          <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" className="flex-1 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90">
            Donate Medicine
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};