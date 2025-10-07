import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plus, Package, Clock, CheckCircle, Heart, Loader2, MessageSquare, MapPin } from "lucide-react";
import { DonateMedicineForm } from "@/components/forms/DonateMedicineForm";
import { ProfileWidget } from "@/components/profile/ProfileWidget";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

interface Donation {
  id: string;
  medicineName: string;
  quantity: string;
  status: 'available' | 'requested' | 'accepted' | 'completed';
  expiryDate: string;
  createdAt: string;
  requests: number;
}

export const DonorDashboard = () => {
  const [showDonateForm, setShowDonateForm] = useState(false);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchMyDonations();
    fetchRequests();
  }, []);

  const fetchMyDonations = async () => {
    try {
      setLoading(true);
      const response = await api.get('/medicine/my-donations');
      const donationsData = response.data.map((medicine: any) => ({
        id: medicine._id,
        medicineName: medicine.name,
        quantity: medicine.quantity,
        status: medicine.status,
        expiryDate: medicine.expiryDate,
        createdAt: medicine.createdAt,
        requests: medicine.requestCount || 0
      }));
      setDonations(donationsData);
    } catch (error) {
      console.error('Error fetching donations:', error);
      toast.error('Failed to load your donations');
    } finally {
      setLoading(false);
    }
  };

  const fetchRequests = async () => {
    try {
      const response = await api.get('/medicine/requests');
      setRequests(response.data || []);
    } catch (error) {
      console.error('Error fetching requests:', error);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available': return <Package className="w-4 h-4" />;
      case 'requested': return <Clock className="w-4 h-4" />;
      case 'accepted': return <Heart className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      default: return <Package className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-secondary text-secondary-foreground';
      case 'requested': return 'bg-accent text-accent-foreground';
      case 'accepted': return 'bg-primary text-primary-foreground';
      case 'completed': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const stats = {
    total: donations.length,
    active: donations.filter(d => ['available', 'requested', 'accepted'].includes(d.status)).length,
    completed: donations.filter(d => d.status === 'completed').length,
    totalRequests: donations.reduce((sum, d) => sum + d.requests, 0)
  };

  if (showDonateForm) {
    return (
      <div className="container mx-auto px-4 py-6">
        <DonateMedicineForm
          onSubmit={async (data) => {
            try {
              await api.post('/medicine', data);
              toast.success('Medicine donated successfully!');
              setShowDonateForm(false);
              fetchMyDonations(); // Refresh the donations list
            } catch (error: any) {
              toast.error(error.response?.data?.message || 'Failed to donate medicine');
            }
          }}
          onCancel={() => setShowDonateForm(false)}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-hero text-white rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-2">Welcome back, {user?.name || 'Donor'}!</h1>
        <p className="text-white/80 mb-4">Thank you for making a difference in your community</p>
        <Button variant="secondary" onClick={() => setShowDonateForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Donate Medicine
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{stats.total}</div>
            <div className="text-sm text-muted-foreground">Total Donations</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-secondary">{stats.active}</div>
            <div className="text-sm text-muted-foreground">Active</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-accent">{stats.completed}</div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{stats.totalRequests}</div>
            <div className="text-sm text-muted-foreground">Total Requests</div>
          </CardContent>
        </Card>
      </div>

      {/* Profile Widget */}
      <ProfileWidget />

      {/* Donations List */}
      <Card>
        <CardHeader>
          <CardTitle>My Donations</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All Donations</TabsTrigger>
              <TabsTrigger value="requests">Requests</TabsTrigger>
              <TabsTrigger value="available">Available</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="mt-4">
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin" />
                  <span className="ml-2">Loading your donations...</span>
                </div>
              ) : donations.length === 0 ? (
                <div className="text-center py-8">
                  <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Donations Yet</h3>
                  <p className="text-muted-foreground mb-4">Start making a difference by donating your unused medicines</p>
                  <Button onClick={() => setShowDonateForm(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Donate Your First Medicine
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {donations.map((donation) => (
                    <div key={donation.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(donation.status)}
                          <div>
                            <h3 className="font-semibold">{donation.medicineName}</h3>
                            <p className="text-sm text-muted-foreground">{donation.quantity}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm font-medium">Expires: {new Date(donation.expiryDate).toLocaleDateString()}</p>
                          <p className="text-xs text-muted-foreground">{donation.requests} requests</p>
                        </div>
                        <Badge className={getStatusColor(donation.status)}>
                          {donation.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="requests" className="mt-4">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Medicine Requests from NGOs</h3>
                  <Badge variant="outline">{requests.length} active requests</Badge>
                </div>
                
                {requests.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Active Requests</h3>
                    <p className="text-muted-foreground">NGOs haven't requested any medicines yet</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {requests.map((request) => (
                      <Card key={request._id} className="p-4 hover:shadow-md transition-shadow">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <h4 className="font-semibold text-lg">{request.medicineName}</h4>
                                <Badge 
                                  variant={request.urgency === 'high' ? 'destructive' : 
                                         request.urgency === 'medium' ? 'default' : 'secondary'}
                                >
                                  {request.urgency} priority
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                Requested by: {request.requesterName}
                              </p>
                              <p className="text-sm">
                                <strong>Quantity needed:</strong> {request.quantity}
                              </p>
                              <p className="text-sm">
                                <strong>Category:</strong> {request.category}
                              </p>
                            </div>
                            <div className="text-right text-sm text-muted-foreground">
                              <p className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {request.location?.address}
                              </p>
                              <p>Search radius: {request.location?.radius}km</p>
                              <p className="mt-1">
                                {new Date(request.createdAt).toLocaleDateString()}
                              </p>
                              {request.deadline && (
                                <p className="text-orange-600">
                                  Needed by: {new Date(request.deadline).toLocaleDateString()}
                                </p>
                              )}
                            </div>
                          </div>
                          
                          <div className="border-t pt-3">
                            <p className="text-sm mb-3">
                              <strong>Details:</strong> {request.description}
                            </p>
                            <div className="flex justify-between items-center">
                              <p className="text-sm text-muted-foreground">
                                <strong>Contact:</strong> {request.contactInfo}
                              </p>
                              <Button size="sm" className="bg-gradient-to-r from-primary to-accent">
                                <Heart className="w-4 h-4 mr-2" />
                                I Can Help
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="available" className="mt-4">
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin" />
                  <span className="ml-2">Loading available donations...</span>
                </div>
              ) : donations.filter(d => d.status === 'available').length === 0 ? (
                <div className="text-center py-8">
                  <Package className="w-12 h-12 text-secondary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Available Donations</h3>
                  <p className="text-muted-foreground mb-4">Your donations are either requested or completed</p>
                  <Button onClick={() => setShowDonateForm(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Donation
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {donations.filter(d => d.status === 'available').map((donation) => (
                    <div key={donation.id} className="flex items-center justify-between p-4 border rounded-lg bg-secondary/10">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(donation.status)}
                          <div>
                            <h3 className="font-semibold">{donation.medicineName}</h3>
                            <p className="text-sm text-muted-foreground">{donation.quantity}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm font-medium">Expires: {new Date(donation.expiryDate).toLocaleDateString()}</p>
                          <p className="text-xs text-muted-foreground">{donation.requests} requests</p>
                        </div>
                        <Badge className={getStatusColor(donation.status)}>
                          {donation.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="pending" className="mt-4">
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin" />
                  <span className="ml-2">Loading pending donations...</span>
                </div>
              ) : donations.filter(d => ['requested', 'accepted'].includes(d.status)).length === 0 ? (
                <div className="text-center py-8">
                  <Clock className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Pending Donations</h3>
                  <p className="text-muted-foreground">No donations are currently being processed</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {donations.filter(d => ['requested', 'accepted'].includes(d.status)).map((donation) => (
                    <div key={donation.id} className="flex items-center justify-between p-4 border rounded-lg bg-accent/10">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(donation.status)}
                          <div>
                            <h3 className="font-semibold">{donation.medicineName}</h3>
                            <p className="text-sm text-muted-foreground">{donation.quantity}</p>
                            <p className="text-xs text-muted-foreground">
                              {donation.status === 'requested' ? 'Awaiting your approval' : 'Approved - awaiting pickup'}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm font-medium">Expires: {new Date(donation.expiryDate).toLocaleDateString()}</p>
                          <p className="text-xs text-muted-foreground">{donation.requests} requests</p>
                        </div>
                        <Badge className={getStatusColor(donation.status)}>
                          {donation.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="completed" className="mt-4">
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin" />
                  <span className="ml-2">Loading completed donations...</span>
                </div>
              ) : donations.filter(d => d.status === 'completed').length === 0 ? (
                <div className="text-center py-8">
                  <CheckCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Completed Donations</h3>
                  <p className="text-muted-foreground">Your completed donations will appear here</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {donations.filter(d => d.status === 'completed').map((donation) => (
                    <div key={donation.id} className="flex items-center justify-between p-4 border rounded-lg bg-muted/20">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(donation.status)}
                          <div>
                            <h3 className="font-semibold text-muted-foreground">{donation.medicineName}</h3>
                            <p className="text-sm text-muted-foreground">{donation.quantity}</p>
                            <p className="text-xs text-green-600">✓ Successfully donated</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Completed: {new Date(donation.createdAt).toLocaleDateString()}</p>
                          <p className="text-xs text-muted-foreground">{donation.requests} total requests</p>
                        </div>
                        <Badge className={getStatusColor(donation.status)}>
                          {donation.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};