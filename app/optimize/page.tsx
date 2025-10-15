import { OptimizeResume } from '@/components/OptimizeResume';
import { Header } from '@/components/Header';

export default function OptimizePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <OptimizeResume />
      </main>
    </div>
  );
}
