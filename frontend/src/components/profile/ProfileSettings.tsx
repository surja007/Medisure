import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { 
  Bell, 
  Mail, 
  Shield, 
  Eye, 
  Globe, 
  Smartphone,
  AlertTriangle,
  Trash2
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { toast } from "sonner";

interface NotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  medicineRequests: boolean;
  donationUpdates: boolean;
  weeklyDigest: boolean;
  marketingEmails: boolean;
}

interface PrivacySettings {
  profileVisibility: 'public' | 'private' | 'verified-only';
  showDonationHistory: boolean;
  showLocation: boolean;
  allowDirectContact: boolean;
}

export const ProfileSettings = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
    pushNotifications: true,
    medicineRequests: true,
    donationUpdates: true,
    weeklyDigest: false,
    marketingEmails: false
  });
  
  const [privacy, setPrivacy] = useState<PrivacySettings>({
    profileVisibility: 'verified-only',
    showDonationHistory: true,
    showLocation: true,
    allowDirectContact: true
  });

  const handleNotificationChange = (key: keyof NotificationSettings, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  const handlePrivacyChange = (key: keyof PrivacySettings, value: boolean | string) => {
    setPrivacy(prev => ({ ...prev, [key]: value }));
  };

  const saveSettings = async () => {
    try {
      setLoading(true);
      await api.patch('/auth/settings', {
        notifications,
        privacy
      });
      toast.success('Settings saved successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const deleteAccount = async () => {
    if (!confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      return;
    }

    try {
      setLoading(true);
      await api.delete('/auth/account');
      toast.success('Account deleted successfully');
      // Redirect to home page
      window.location.href = '/';
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notification Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Email Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Receive notifications via email
              </p>
            </div>
            <Switch
              checked={notifications.emailNotifications}
              onCheckedChange={(checked) => handleNotificationChange('emailNotifications', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Push Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Receive push notifications in browser
              </p>
            </div>
            <Switch
              checked={notifications.pushNotifications}
              onCheckedChange={(checked) => handleNotificationChange('pushNotifications', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Medicine Requests</Label>
              <p className="text-sm text-muted-foreground">
                {user?.role === 'donor' 
                  ? 'Get notified when NGOs request medicines you can provide'
                  : 'Get notified about responses to your medicine requests'
                }
              </p>
            </div>
            <Switch
              checked={notifications.medicineRequests}
              onCheckedChange={(checked) => handleNotificationChange('medicineRequests', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Donation Updates</Label>
              <p className="text-sm text-muted-foreground">
                Get updates about your donations and requests
              </p>
            </div>
            <Switch
              checked={notifications.donationUpdates}
              onCheckedChange={(checked) => handleNotificationChange('donationUpdates', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Weekly Digest</Label>
              <p className="text-sm text-muted-foreground">
                Receive a weekly summary of platform activity
              </p>
            </div>
            <Switch
              checked={notifications.weeklyDigest}
              onCheckedChange={(checked) => handleNotificationChange('weeklyDigest', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Privacy Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Privacy & Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Show Donation History</Label>
              <p className="text-sm text-muted-foreground">
                Allow others to see your donation/request history
              </p>
            </div>
            <Switch
              checked={privacy.showDonationHistory}
              onCheckedChange={(checked) => handlePrivacyChange('showDonationHistory', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Show Location</Label>
              <p className="text-sm text-muted-foreground">
                Display your city/area in your profile
              </p>
            </div>
            <Switch
              checked={privacy.showLocation}
              onCheckedChange={(checked) => handlePrivacyChange('showLocation', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Allow Direct Contact</Label>
              <p className="text-sm text-muted-foreground">
                Allow other users to contact you directly
              </p>
            </div>
            <Switch
              checked={privacy.allowDirectContact}
              onCheckedChange={(checked) => handlePrivacyChange('allowDirectContact', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Account Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Account Management
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Data Export</Label>
            <p className="text-sm text-muted-foreground mb-2">
              Download a copy of all your data including donations, requests, and profile information
            </p>
            <Button variant="outline" size="sm">
              <Globe className="w-4 h-4 mr-2" />
              Export My Data
            </Button>
          </div>

          <Separator />

          <div className="space-y-2">
            <Label className="text-destructive">Delete Account</Label>
            <p className="text-sm text-muted-foreground mb-2">
              Permanently delete your account and all associated data. This action cannot be undone.
            </p>
            <Button 
              variant="destructive" 
              size="sm"
              onClick={deleteAccount}
              disabled={loading}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={saveSettings} disabled={loading}>
          {loading ? 'Saving...' : 'Save Settings'}
        </Button>
      </div>
    </div>
  );
};