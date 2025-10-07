import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Filter, Clock, Package, CheckCircle, Loader2, Plus, MessageSquare } from "lucide-react";
import { MedicineCard } from "@/components/medicine/MedicineCard";
import { MedicineMap } from "@/components/map/MedicineMap";
import { RequestMedicineForm } from "@/components/forms/RequestMedicineForm";
import { ProfileWidget } from "@/components/profile/ProfileWidget";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

export const NGODashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [selectedMedicine, setSelectedMedicine] = useState<string | null>(null);
  const [medicines, setMedicines] = useState<any[]>([]);
  const [myRequests, setMyRequests] = useState<any[]>([]);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    available: 0,
    requested: 0,
    received: 0,
    totalSaved: '₹0'
  });
  const { user } = useAuth();

  useEffect(() => {
    fetchMedicines();
    fetchStats();
    fetchMyRequests();
  }, []);

  const fetchMedicines = async () => {
    try {
      setLoading(true);
      const response = await api.get('/medicine');
      setMedicines(response.data || []);
    } catch (error) {
      console.error('Error fetching medicines:', error);
      toast.error('Failed to load medicines');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await api.get('/user/stats');
      setStats(response.data || stats);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchMyRequests = async () => {
    try {
      const response = await api.get('/medicine/my-requests');
      setMyRequests(response.data || []);
    } catch (error) {
      console.error('Error fetching requests:', error);
    }
  };

  const mapData = medicines.map(m => ({
    id: m._id,
    name: m.name,
    lat: m.location?.coordinates?.[1] || 0,
    lng: m.location?.coordinates?.[0] || 0,
    status: m.status,
    urgency: m.urgency || 'medium',
    expiryDays: Math.ceil((new Date(m.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
  }));

  const handleRequestMedicine = async (medicineId: string) => {
    try {
      await api.post('/medicine/request', { medicineId });
      toast.success('Medicine request sent successfully!');
      fetchMedicines(); // Refresh the list
      fetchStats(); // Refresh stats
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to request medicine');
    }
  };

  const handleViewDetails = (medicineId: string) => {
    setSelectedMedicine(medicineId);
    console.log('Viewing details for:', medicineId);
  };

  const handleCreateRequest = async (requestData: any) => {
    try {
      await api.post('/medicine/request-general', requestData);
      toast.success('Medicine request sent successfully! Donors in your area will be notified.');
      setShowRequestForm(false);
      fetchMyRequests(); // Refresh requests
      fetchStats(); // Refresh stats
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to send request');
    }
  };

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-secondary text-white rounded-lg p-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold mb-2">Welcome, {user?.name || 'NGO User'}</h1>
            <p className="text-white/80 mb-4">Find medicines for your community needs</p>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="bg-white/20 text-white border-white/30">
                {user?.role === 'ngo' ? 'Verified NGO' : 'User'}
              </Badge>
            </div>
          </div>
          <Button 
            onClick={() => setShowRequestForm(true)}
            className="bg-white/20 hover:bg-white/30 text-white border border-white/30"
          >
            <Plus className="w-4 h-4 mr-2" />
            Request Medicine
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-secondary">{stats.available}</div>
            <div className="text-sm text-muted-foreground">Available</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-accent">{stats.requested}</div>
            <div className="text-sm text-muted-foreground">Requested</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{stats.received}</div>
            <div className="text-sm text-muted-foreground">Received</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-secondary">{stats.totalSaved}</div>
            <div className="text-sm text-muted-foreground">Value Saved</div>
          </CardContent>
        </Card>
      </div>

      {/* Profile Widget */}
      <ProfileWidget />

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search medicines..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
              
              <Button 
                variant={viewMode === 'list' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setViewMode('list')}
              >
                List
              </Button>
              
              <Button 
                variant={viewMode === 'map' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setViewMode('map')}
              >
                <MapPin className="w-4 h-4 mr-2" />
                Map
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Medicine View */}
      {viewMode === 'map' ? (
        <Card>
          <CardHeader>
            <CardTitle>Available Medicines Near You</CardTitle>
          </CardHeader>
          <CardContent>
            <MedicineMap
              medicines={mapData}
              center={[28.6139, 77.2090]}
              onMarkerClick={setSelectedMedicine}
              className="h-96 w-full rounded-lg overflow-hidden"
            />
          </CardContent>
        </Card>
      ) : (
        <Tabs defaultValue="available">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="available">Available</TabsTrigger>
            <TabsTrigger value="requested">My Requests</TabsTrigger>
            <TabsTrigger value="received">Received</TabsTrigger>
          </TabsList>
          
          <TabsContent value="available" className="mt-4">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-8 h-8 animate-spin" />
                <span className="ml-2">Loading medicines...</span>
              </div>
            ) : medicines.length === 0 ? (
              <div className="text-center py-8">
                <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Medicines Available</h3>
                <p className="text-muted-foreground">Check back later for new donations</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {medicines.map((medicine) => (
                  <MedicineCard
                    key={medicine._id}
                    medicine={{
                      id: medicine._id,
                      name: medicine.name,
                      brand: medicine.brand,
                      form: medicine.form,
                      quantity: medicine.quantity,
                      expiryDate: medicine.expiryDate,
                      description: medicine.description,
                      photos: medicine.photos || [],
                      location: {
                        lat: medicine.location?.coordinates?.[1] || 0,
                        lng: medicine.location?.coordinates?.[0] || 0,
                        address: medicine.location?.address || 'Location not specified'
                      },
                      donor: {
                        name: medicine.donorName || 'Anonymous',
                        verified: true
                      },
                      status: medicine.status,
                      urgency: medicine.urgency || 'medium'
                    }}
                    userRole="ngo"
                    onRequest={handleRequestMedicine}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="requested" className="mt-4">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">My Medicine Requests</h3>
                <Button onClick={() => setShowRequestForm(true)} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  New Request
                </Button>
              </div>
              
              {myRequests.length === 0 ? (
                <div className="text-center py-8">
                  <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Requests Yet</h3>
                  <p className="text-muted-foreground mb-4">Create a request to let donors know what medicines you need</p>
                  <Button onClick={() => setShowRequestForm(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Your First Request
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {myRequests.map((request) => (
                    <Card key={request._id} className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">{request.medicineName}</h4>
                            <Badge 
                              variant={request.urgency === 'high' ? 'destructive' : 
                                     request.urgency === 'medium' ? 'default' : 'secondary'}
                            >
                              {request.urgency} priority
                            </Badge>
                            <Badge 
                              variant={request.status === 'pending' ? 'secondary' : 
                                     request.status === 'active' ? 'default' : 
                                     request.status === 'fulfilled' ? 'outline' : 'destructive'}
                            >
                              {request.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Quantity: {request.quantity} | Category: {request.category}
                          </p>
                          <p className="text-sm">{request.description}</p>
                          <p className="text-xs text-muted-foreground">
                            Created: {new Date(request.createdAt).toLocaleDateString()}
                            {request.deadline && ` | Needed by: ${new Date(request.deadline).toLocaleDateString()}`}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">
                            📍 {request.location?.address}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Search radius: {request.location?.radius}km
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="received" className="mt-4">
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Received Medicines</h3>
              <p className="text-muted-foreground">You have received 12 medicine donations</p>
            </div>
          </TabsContent>
        </Tabs>
      )}

      {/* Request Medicine Form Modal */}
      {showRequestForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <RequestMedicineForm
              onSubmit={handleCreateRequest}
              onCancel={() => setShowRequestForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};