import { DashboardLayout } from '@/components/DashboardLayout';
import { useMFBData, useMFBMapData } from '@/hooks/useDashboardData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCard } from '@/components/StatCard';
import { MFBMap } from '@/components/MFBMap';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  Target,
  MapPin,
  Award,
  Presentation,
  Calendar,
  Briefcase,
  Trophy
} from 'lucide-react';

export default function MyFirstBitcoin() {
  const { data, loading, error } = useMFBData();
  const { locations } = useMFBMapData();

  if (error) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full">
          <p className="text-destructive">Error loading data: {error}</p>
        </div>
      </DashboardLayout>
    );
  }

  // World ranking - special gold card
  const rankingCard = data ? {
    title: 'Ranking Biggest MFB Node Worldwide',
    value: `#${data.rankingMFBNode}`,
    icon: <Trophy className="h-5 w-5" />,
    description: 'Based on total cohorts completed'
  } : null;

  // 7 MFB KPIs - purple theme, 4 per row
  const mfbStats = data ? [
    {
      title: 'MFB Cohorts',
      value: data.mfbCohorts,
      icon: <Users className="h-5 w-5" />,
      description: 'Total cohorts completed'
    },
    {
      title: 'MFB Graduates',
      value: data.mfbGraduates,
      icon: <GraduationCap className="h-5 w-5" />,
      description: 'Successfully completed program'
    },
    {
      title: 'Trained Educators',
      value: data.mfbTrainedEducators,
      icon: <BookOpen className="h-5 w-5" />,
      description: 'Certified through official training'
    },
    {
      title: 'MFB Alumni Events',
      value: data.mfbAlumniEvents,
      icon: <Calendar className="h-5 w-5" />,
      description: 'Total number of events hosted'
    },
    {
      title: 'Graduate Businesses',
      value: data.graduateBusinesses,
      icon: <Briefcase className="h-5 w-5" />,
      description: 'Bitcoin businesses founded by graduates'
    },
    {
      title: 'MFB Unconferences',
      value: data.mfbUnconferences,
      icon: <Presentation className="h-5 w-5" />,
      description: 'Total number of events hosted'
    },
    {
      title: 'MFB Workshops',
      value: data.mfbWorkshops,
      icon: <BookOpen className="h-5 w-5" />,
      description: 'One-day introductory workshops completed'
    }
  ] : [];

  // 3 Targets for 2026 - green theme
  const targetStats = data ? [
    {
      title: 'Target Graduates',
      value: data.targetGraduates2026 || 0,
      icon: <Target className="h-5 w-5" />,
      description: 'Expected number of graduated'
    },
    {
      title: 'Target Cohorts',
      value: data.targetCohorts2026 || 0,
      icon: <Award className="h-5 w-5" />,
      description: 'Total cohorts planned'
    },
    {
      title: 'Target Unconferences',
      value: data.targetUnconferences2026 || 0,
      icon: <Presentation className="h-5 w-5" />,
      description: 'Number of Unconferences planned'
    }
  ] : [];

  // Get unique location names for subtitle
  const locationNames = [...new Set(locations.map(l => l.name))].join(', ');

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-bold text-foreground">
            My First Bitcoin
          </h1>
          <p className="text-muted-foreground">
            Bitcoin education program metrics and cohort locations across Indonesia.
          </p>
        </div>

        {/* MFB KPIs - 4 per row, purple theme */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-[hsl(270,70%,55%)]" />
            <h2 className="font-display text-xl font-semibold text-foreground">MFB Metrics</h2>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Card key={i} className="bg-card border-border/50">
                  <CardContent className="p-6">
                    <Skeleton className="h-4 w-24 mb-2" />
                    <Skeleton className="h-8 w-16 mb-2" />
                    <Skeleton className="h-3 w-32" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Gold ranking card - first position */}
              {rankingCard && (
                <StatCard
                  title={rankingCard.title}
                  value={rankingCard.value}
                  icon={rankingCard.icon}
                  description={rankingCard.description}
                  variant="gold"
                  delay={0}
                />
              )}
              {mfbStats.map((stat, index) => (
                <StatCard
                  key={stat.title}
                  title={stat.title}
                  value={stat.value}
                  icon={stat.icon}
                  description={stat.description}
                  variant="purple"
                  delay={(index + 1) * 50}
                />
              ))}
            </div>
          )}
        </section>

        {/* 2026 Targets - Green theme */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-[hsl(142,76%,36%)]" />
            <h2 className="font-display text-xl font-semibold text-foreground">2026 Targets</h2>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="bg-card border-border/50">
                  <CardContent className="p-6">
                    <Skeleton className="h-4 w-24 mb-2" />
                    <Skeleton className="h-8 w-16 mb-2" />
                    <Skeleton className="h-3 w-32" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {targetStats.map((stat, index) => (
                <StatCard
                  key={stat.title}
                  title={stat.title}
                  value={stat.value}
                  icon={stat.icon}
                  description={stat.description}
                  variant="green"
                  delay={index * 50}
                />
              ))}
            </div>
          )}
        </section>

        {/* MFB Cohort Locations Map */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-[hsl(270,70%,55%)]" />
            <h2 className="font-display text-xl font-semibold text-foreground">MFB Cohort Locations</h2>
          </div>
          
          <Card className="bg-card border-border/50 overflow-hidden relative">
            <CardHeader className="border-b border-border/50">
              <CardTitle className="text-base font-medium">
                {locationNames || 'Loading locations...'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 relative">
              <MFBMap />
            </CardContent>
          </Card>
        </section>
      </div>
    </DashboardLayout>
  );
}
