import { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { LoginDialog } from '@/components/LoginDialog';
import { useParams, useNavigate } from 'react-router-dom';
import { useMonthlyKPIs } from '@/hooks/useDashboardData';
import { Card, CardContent } from '@/components/ui/card';
import { StatCard } from '@/components/StatCard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  CalendarDays, 
  FileText, 
  ExternalLink, 
  TrendingUp, 
  Star,
  Rocket,
  Users,
  Store,
  MapPin,
  Heart,
  Globe,
  MessageCircle,
  BarChart3,
  Share2,
  Calendar,
  BookOpen,
  Home,
  Printer,
  Hash,
  Lock,
  Loader2
} from 'lucide-react';


// Icon mapping for highlights
const iconMap: Record<string, React.ReactNode> = {
  rocket: <Rocket className="h-5 w-5" />,
  users: <Users className="h-5 w-5" />,
  store: <Store className="h-5 w-5" />,
  'map-pin': <MapPin className="h-5 w-5" />,
  heart: <Heart className="h-5 w-5" />,
  globe: <Globe className="h-5 w-5" />,
};

// KPI Icon mapping for the new KPIs
const kpiIconMap: Record<string, React.ReactNode> = {
  "Telegram Community": <MessageCircle className="h-5 w-5" />,
  "Website Visits": <BarChart3 className="h-5 w-5" />,
  "Social Media Followers": <Share2 className="h-5 w-5" />,
  "Meetups": <Calendar className="h-5 w-5" />,
  "Workshops/Events": <Users className="h-5 w-5" />,
  "MFB Chapters Taught": <BookOpen className="h-5 w-5" />,
  "Bitcoin House Visitors": <Home className="h-5 w-5" />,
  "Books Printed": <Printer className="h-5 w-5" />,
  "Social Media Posts": <Globe className="h-5 w-5" />,
  "Community Hashrate": <Hash className="h-5 w-5" />,
};

export default function MonthlyReportPage() {
  const { isAuthenticated } = useAuth();
  const [loginOpen, setLoginOpen] = useState(false);
  const { year, month } = useParams<{ year: string; month: string }>();
  const navigate = useNavigate();
  
  const { data: monthlyReports, loading } = useMonthlyKPIs();
  
  // Default to the latest report if no params
  const latestReport = monthlyReports.find(r => r.isLatest) || monthlyReports[0];
  const selectedYear = year || latestReport?.year?.toString() || '2025';
  const selectedMonth = month || latestReport?.month?.toLowerCase() || 'december';
  
  const report = monthlyReports.find(
    (r) => r.year.toString() === selectedYear && r.month.toLowerCase() === selectedMonth
  ) || latestReport;

  const isLatest = report?.isLatest;

  const handleMonthChange = (value: string) => {
    const [m, y] = value.split('-');
    navigate(`/monthly-report/${y}/${m.toLowerCase()}`);
  };

  const kpiData = report?.kpis || {};

  // Convert kpiData object to array for rendering
  const stats = Object.entries(kpiData).map(([key, value]) => ({
    title: key,
    value: value,
    icon: kpiIconMap[key] || <TrendingUp className="h-5 w-5" />,
    variant: 'blue' as const
  }));

  // Construct embed URL for the Google Doc
  const embedUrl = report?.documentUrl 
    ? report.documentUrl.replace('/edit?usp=sharing', '/preview').replace('/edit', '/preview')
    : '';

  // Loading state
  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-[hsl(var(--report-blue))]" />
        </div>
      </DashboardLayout>
    );
  }

  // Render locked state if not authenticated
  if (!isAuthenticated) {
    return (
      <DashboardLayout>
        <div className="relative">
          {/* Blurred content behind */}
          <div className="filter blur-sm pointer-events-none select-none opacity-50">
            <div className="space-y-8">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-[hsl(230,99%,60%)]/10 text-[hsl(230,99%,60%)]">
                      <CalendarDays className="h-6 w-6" />
                    </div>
                    <div>
                      <h1 className="font-display text-3xl font-bold text-foreground">
                        Monthly Report
                      </h1>
                      <p className="text-muted-foreground">
                        Monthly performance metrics and documentation
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Placeholder cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="bg-card border-border/50 h-32" />
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <Card key={i} className="bg-card border-border/50 h-24" />
                ))}
              </div>
            </div>
          </div>

          {/* Login overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-background/30 backdrop-blur-sm rounded-xl">
            <Card className="w-full max-w-md mx-4 border-[hsl(var(--report-blue))]/30">
              <CardContent className="pt-6 text-center space-y-4">
                <div className="mx-auto w-16 h-16 rounded-full bg-[hsl(var(--report-blue))]/10 flex items-center justify-center">
                  <Lock className="h-8 w-8 text-[hsl(var(--report-blue))]" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">Monthly Report Access</h2>
                <p className="text-muted-foreground">
                  This section is only available to grant givers and partners.
                  Please login to view the monthly reports.
                </p>
                <button
                  onClick={() => setLoginOpen(true)}
                  className="w-full py-3 px-4 rounded-lg bg-[hsl(var(--report-blue))] text-white font-medium hover:bg-[hsl(var(--report-blue-glow))] transition-colors"
                >
                  Login to Access
                </button>
              </CardContent>
            </Card>
          </div>

          <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
        </div>
      </DashboardLayout>
    );
  }

  if (!report) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground">No reports available.</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[hsl(230,99%,60%)]/10 text-[hsl(230,99%,60%)]">
                <CalendarDays className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="font-display text-3xl font-bold text-foreground">
                    {report.month} {report.year} Report
                  </h1>
                  {isLatest && (
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[hsl(142,76%,36%)]/10 border border-[hsl(142,76%,36%)]/30">
                      <span className="w-2 h-2 rounded-full bg-[hsl(142,76%,36%)] animate-pulse-green" />
                      <span className="text-xs font-medium text-[hsl(142,76%,36%)]">Latest Report</span>
                    </div>
                  )}
                </div>
                <p className="text-muted-foreground">
                  Monthly performance metrics and documentation
                </p>
              </div>
            </div>
          </div>
          
          {/* Month Selector */}
          <Select 
            value={`${report.month}-${report.year}`} 
            onValueChange={handleMonthChange}
          >
            <SelectTrigger className="w-[180px] border-[hsl(230,99%,60%)]/30 focus:ring-[hsl(230,99%,60%)]">
              <SelectValue placeholder="Select month" />
            </SelectTrigger>
            <SelectContent>
              {monthlyReports.map((r) => (
                <SelectItem key={`${r.month}-${r.year}`} value={`${r.month}-${r.year}`}>
                  <span className="flex items-center gap-2">
                    {r.month} {r.year}
                    {r.isLatest && (
                      <span className="w-2 h-2 rounded-full bg-[hsl(142,76%,36%)] animate-pulse-green" />
                    )}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Highlights Section */}
        {report.highlights && report.highlights.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-[hsl(230,99%,60%)]" />
              <h2 className="font-display text-xl font-semibold text-foreground">
                Highlights of the Month
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {report.highlights.map((highlight, index) => (
                <Card 
                  key={index} 
                  className="bg-card border-border/50 hover:border-[hsl(230,99%,60%)]/30 transition-all card-glow-blue"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-[hsl(230,99%,60%)]/10 text-[hsl(230,99%,60%)]">
                        {iconMap[highlight.icon] || <Star className="h-5 w-5" />}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">{highlight.title}</h3>
                        <p className="text-sm text-muted-foreground">{highlight.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* KPI Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-[hsl(230,99%,60%)]" />
            <h2 className="font-display text-xl font-semibold text-foreground">
              Key Metrics
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {stats.map((stat, index) => (
              <StatCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                icon={stat.icon}
                variant={stat.variant}
                delay={index * 50}
              />
            ))}
          </div>
        </section>

        {/* Embedded Report Document */}
        {embedUrl && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-[hsl(230,99%,60%)]" />
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Report Details
                </h2>
              </div>
              <a
                href={report.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[hsl(230,99%,60%)] hover:text-[hsl(230,99%,70%)] transition-colors"
              >
                <span>Open in Google Docs</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <Card className="bg-card border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <iframe
                  src={embedUrl}
                  className="w-full h-[800px] border-0"
                  title={`${report.month} ${report.year} Report`}
                />
              </CardContent>
            </Card>
          </section>
        )}
      </div>
    </DashboardLayout>
  );
}