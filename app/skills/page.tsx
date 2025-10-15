import { SkillEndorsements } from '@/components/SkillEndorsements';
import { Header } from '@/components/Header';

export default function SkillsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <SkillEndorsements />
      </main>
    </div>
  );
}
