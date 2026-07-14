import { ReactNode } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  description?: string;
  variant?: 'default' | 'purple' | 'green' | 'blue' | 'gold';
  delay?: number;
}

export function StatCard({ title, value, icon, description, variant = 'default', delay = 0 }: StatCardProps) {
  const variantStyles = {
    default: {
      iconBg: 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground',
      hover: 'hover:border-primary/30 hover:card-glow',
      valueHover: 'group-hover:text-gradient-bitcoin'
    },
    purple: {
      iconBg: 'bg-[hsl(270,70%,55%)]/10 text-[hsl(270,70%,55%)] group-hover:bg-[hsl(270,70%,55%)] group-hover:text-white',
      hover: 'hover:border-[hsl(270,70%,55%)]/30 hover:shadow-[0_4px_24px_-4px_hsl(270,70%,55%,0.15)]',
      valueHover: 'group-hover:text-gradient-mfb'
    },
    green: {
      iconBg: 'bg-[hsl(142,76%,36%)]/10 text-[hsl(142,76%,36%)] group-hover:bg-[hsl(142,76%,36%)] group-hover:text-white',
      hover: 'hover:border-[hsl(142,76%,36%)]/30 hover:shadow-[0_4px_24px_-4px_hsl(142,76%,36%,0.15)]',
      valueHover: ''
    },
    blue: {
      iconBg: 'bg-[hsl(230,99%,60%)]/10 text-[hsl(230,99%,60%)] group-hover:bg-[hsl(230,99%,60%)] group-hover:text-white',
      hover: 'hover:border-[hsl(230,99%,60%)]/30 hover:shadow-[0_4px_24px_-4px_hsl(230,99%,60%,0.15)]',
      valueHover: ''
    },
    gold: {
      iconBg: 'bg-[hsl(45,93%,47%)]/15 text-[hsl(45,93%,47%)] group-hover:bg-gradient-to-br group-hover:from-[hsl(45,93%,55%)] group-hover:to-[hsl(35,93%,40%)] group-hover:text-white',
      hover: 'hover:border-[hsl(45,93%,47%)]/40 hover:shadow-[0_4px_24px_-4px_hsl(45,93%,47%,0.3)] ring-1 ring-[hsl(45,93%,47%)]/20',
      valueHover: 'group-hover:text-[hsl(45,93%,47%)]'
    }
  };

  const styles = variantStyles[variant];

  return (
    <Card 
      className={cn(
        "bg-card border-border/50 transition-all duration-300 group",
        styles.hover
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className={cn(
              "stat-value text-3xl text-foreground transition-all",
              styles.valueHover
            )}>
              {value}
            </p>
            {description && (
              <p className="text-xs text-muted-foreground">{description}</p>
            )}
          </div>
          <div className={cn(
            "p-3 rounded-xl transition-all duration-300",
            styles.iconBg
          )}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
