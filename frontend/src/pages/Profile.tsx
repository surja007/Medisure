import { Header } from "@/components/layout/Header";
import { ProfilePage } from "@/components/profile/ProfilePage";

const Profile = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ProfilePage />
    </div>
  );
};

export default Profile;