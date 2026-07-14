import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  Heart, 
  Github, 
  Store, 
  Globe,
  FolderKanban 
} from 'lucide-react';
import { StatCard } from './StatCard';
import { DashboardData } from '@/types/dashboard';

interface KPIGridProps {
  data: DashboardData;
}

export function KPIGrid({ data }: KPIGridProps) {
  const stats = [
    {
      title: 'MFB Cohorts',
      value: data.mfbCohorts,
      icon: <Users className="h-5 w-5" />,
      description: 'Active training cohorts'
    },
    {
      title: 'MFB Graduates',
      value: data.mfbGraduates,
      icon: <GraduationCap className="h-5 w-5" />,
      description: 'Successfully completed training'
    },
    {
      title: 'Trained Educators',
      value: data.mfbTrainedEducators,
      icon: <BookOpen className="h-5 w-5" />,
      description: 'Certified Bitcoin educators'
    },
    {
      title: 'Lives Saved',
      value: data.livesSaved,
      icon: <Heart className="h-5 w-5" />,
      description: 'Through financial sovereignty'
    },
    {
      title: 'GitHub Projects',
      value: data.githubProjects,
      icon: <Github className="h-5 w-5" />,
      description: 'Open source contributions'
    },
    {
      title: 'Total Merchants',
      value: data.totalMerchants,
      icon: <Store className="h-5 w-5" />,
      description: 'Bitcoin-accepting businesses'
    },
    {
      title: 'People Reached',
      value: data.peopleReached,
      icon: <Globe className="h-5 w-5" />,
      description: 'Total awareness impact'
    },
    {
      title: 'Projects Created',
      value: data.projectsCreated,
      icon: <FolderKanban className="h-5 w-5" />,
      description: 'Community-driven projects'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <StatCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          icon={stat.icon}
          description={stat.description}
          delay={index * 50}
        />
      ))}
    </div>
  );
}
