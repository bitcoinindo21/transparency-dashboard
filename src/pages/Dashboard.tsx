import { useDashboardData, useCommunityGrowthData } from '@/hooks/useDashboardData';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, TrendingUp, Users, Camera } from 'lucide-react';
import { StatCard } from '@/components/StatCard';
import { IndonesiaMap } from '@/components/IndonesiaMap';
import { config } from '@/config';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Community images
import communityWomen from '@/assets/community-women.png';
import communityBeach from '@/assets/community-beach.png';
import communityBontang from '@/assets/community-bontang.png';
import { 
  GraduationCap, 
  BookOpen, 
  Heart, 
  Github, 
  Store, 
  Globe,
  FolderKanban,
  Calendar,
  Briefcase,
  Building2,
  Presentation,
  Book,
  Cpu,
  School,
  Mic
} from 'lucide-react';

export default function Dashboard() {
  const { data, loading, error } = useDashboardData();
  const { data: communityData, loading: communityLoading } = useCommunityGrowthData();

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-destructive">Error loading data: {error}</p>
      </div>
    );
  }

  // Key Metrics (first section) - 5 KPIs
  const keyMetrics = data ? [
    { title: 'Total Meetups', value: data.totalMeetups, icon: <Calendar className="h-5 w-5" /> },
    { title: 'Total Workshops', value: data.totalWorkshops, icon: <Presentation className="h-5 w-5" /> },
    { title: 'People Reached', value: data.peopleReached, icon: <Globe className="h-5 w-5" /> },
    { title: 'Lives Saved', value: data.livesSaved, icon: <Heart className="h-5 w-5" /> },
    { title: 'GitHub Projects', value: data.githubProjects, icon: <Github className="h-5 w-5" /> },
  ] : [];

  // MFB KPIs (second section - purple) - 5 KPIs
  const mfbStats = data ? [
    { title: 'MFB Cohorts', value: data.mfbCohorts, icon: <Users className="h-5 w-5" />, variant: 'purple' as const },
    { title: 'MFB Graduates', value: data.mfbGraduates, icon: <GraduationCap className="h-5 w-5" />, variant: 'purple' as const },
    { title: 'Trained Educators', value: data.mfbTrainedEducators, icon: <BookOpen className="h-5 w-5" />, variant: 'purple' as const },
    { title: 'MFB Alumni Events', value: data.mfbAlumniEvents, icon: <Calendar className="h-5 w-5" />, variant: 'purple' as const },
    { title: 'Graduate Businesses', value: data.graduateBusinesses, icon: <Briefcase className="h-5 w-5" />, variant: 'purple' as const },
  ] : [];

  // More Metrics (third section) - 7 KPIs
  const moreMetrics = data ? [
    { title: 'Books Printed', value: data.booksPrinted, icon: <Book className="h-5 w-5" /> },
    { title: 'Total Merchants', value: data.totalMerchants, icon: <Store className="h-5 w-5" /> },
    { title: 'Bitcoin Jobs Created', value: data.bitcoinJobs, icon: <Briefcase className="h-5 w-5" /> },
    { title: 'Community-Empowered Projects', value: data.projectsCreated, icon: <FolderKanban className="h-5 w-5" /> },
    { title: 'Community Hashrate', value: data.communityHashrate, icon: <Cpu className="h-5 w-5" /> },
    { title: 'School Cooperations', value: data.schoolCooperations, icon: <School className="h-5 w-5" /> },
    { title: 'Hosted Conferences', value: data.hostedConferences, icon: <Mic className="h-5 w-5" /> },
  ] : [];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-muted-foreground">{config.community.tagline}</p>
      </div>

      {/* Community in Action Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Camera className="h-5 w-5 text-primary" />
          <h2 className="font-display text-xl font-semibold text-foreground">
            {config.community.name}{config.community.secondaryName ? ` & ${config.community.secondaryName}` : ''}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative group overflow-hidden rounded-xl border border-border/50 hover:border-primary/30 transition-all">
            <img 
              src={communityWomen} 
              alt="Island Girls Stack Sats community event" 
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="relative group overflow-hidden rounded-xl border border-border/50 hover:border-primary/30 transition-all">
            <img 
              src={communityBeach} 
              alt="Bitcoin beach meetup in Bali" 
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="relative group overflow-hidden rounded-xl border border-border/50 hover:border-primary/30 transition-all">
            <img 
              src={communityBontang} 
              alt="Bitcoin Indonesia Bontang chapter" 
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </section>

      {/* Key Metrics - First Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h2 className="font-display text-xl font-semibold text-foreground">Key Metrics</h2>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Card key={i} className="bg-card border-border/50"><CardContent className="p-6"><Skeleton className="h-8 w-16" /></CardContent></Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {keyMetrics.map((stat, i) => (
              <StatCard key={stat.title} {...stat} delay={i * 50} />
            ))}
          </div>
        )}
      </section>

      {/* MFB KPIs - Second Section (Purple) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-[hsl(270,70%,55%)]" />
          <h2 className="font-display text-xl font-semibold text-foreground">My First Bitcoin</h2>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Card key={i} className="bg-card border-border/50"><CardContent className="p-6"><Skeleton className="h-8 w-16" /></CardContent></Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {mfbStats.map((stat, i) => (
              <StatCard key={stat.title} {...stat} delay={i * 50} />
            ))}
          </div>
        )}
      </section>

      {/* More Metrics - Third Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Building2 className="h-5 w-5 text-primary" />
          <h2 className="font-display text-xl font-semibold text-foreground">More Metrics</h2>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {Array.from({ length: 7 }).map((_, i) => (
              <Card key={i} className="bg-card border-border/50"><CardContent className="p-6"><Skeleton className="h-8 w-16" /></CardContent></Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {moreMetrics.map((stat, i) => (
              <StatCard key={stat.title} {...stat} delay={i * 50} />
            ))}
          </div>
        )}
      </section>

      {/* Community Growth & Map Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Community Growth Chart */}
        <Card className="bg-card border-border/50">
          <CardHeader className="border-b border-border/50">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Users className="h-4 w-4" />
              Active Community Members
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="h-[300px]">
              {communityLoading ? (
                <Skeleton className="w-full h-full" />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={communityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey="month" 
                      stroke="hsl(var(--muted-foreground))" 
                      fontSize={12} 
                    />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        background: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))' 
                      }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="members" 
                      stroke="hsl(32, 95%, 50%)" 
                      strokeWidth={3} 
                      dot={{ fill: 'hsl(32, 95%, 50%)', strokeWidth: 2 }} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
            <p className="text-center text-2xl font-bold mt-2">
              {data?.activeCommunityMembers || (communityData.length > 0 ? communityData[communityData.length - 1]?.members : 0)}
            </p>
            <p className="text-center text-sm text-muted-foreground">Current Active Members</p>
          </CardContent>
        </Card>

        {/* Map */}
        <Card className="bg-card border-border/50 overflow-hidden relative">
          <CardHeader className="border-b border-border/50">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {config.community.regionLabel} Presence
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 relative">
            <IndonesiaMap />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
