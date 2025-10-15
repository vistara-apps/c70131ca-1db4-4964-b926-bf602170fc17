import { ProfileView } from '@/components/ProfileView';
import { Header } from '@/components/Header';

export default function ProfilePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <ProfileView />
      </main>
    </div>
  );
}
