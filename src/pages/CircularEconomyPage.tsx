import { DashboardLayout } from '@/components/DashboardLayout';
import { ShoppingBag } from 'lucide-react';

export default function CircularEconomyPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
        <div className="p-4 rounded-2xl bg-red-500/10 text-red-500 mb-6">
          <ShoppingBag className="h-12 w-12" />
        </div>
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          Circular Economy
        </h1>
        <p className="text-muted-foreground text-lg mb-6">Coming Soon</p>
        <div className="w-24 h-1 rounded-full bg-red-500/30" />
      </div>
    </DashboardLayout>
  );
}
