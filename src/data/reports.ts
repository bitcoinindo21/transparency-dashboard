import { MonthlyReport } from "@/types/dashboard";

export const monthlyReports: MonthlyReport[] = [
  {
    month: "November",
    year: 2024,
    documentUrl: "",
    isLatest: true,
    highlights: [
      {
        icon: "rocket",
        title: "New MFB Cohorts Launched",
        description: "Launched 2 new MFB cohorts in Jakarta, expanding our educational reach."
      },
      {
        icon: "users",
        title: "Massive Outreach",
        description: "Reached 4.2 million people through awareness campaigns and media."
      },
      {
        icon: "store",
        title: "Merchant Growth",
        description: "Onboarded 15 new merchants accepting Bitcoin across Indonesia."
      }
    ],
    kpiData: {
      "MFB Cohorts": 6,
      "MFB Graduates": 6,
      "Trained Educators": 6,
      "Lives Saved": 3,
      "GitHub Projects": 25,
      "Total Merchants": 15,
      "People Reached": "4.2M",
      "Projects Created": 5
    }
  },
  {
    month: "October",
    year: 2024,
    documentUrl: "",
    isLatest: false,
    highlights: [
      {
        icon: "graduation-cap",
        title: "Educator Training Complete",
        description: "Completed educator training program with new certified instructors."
      },
      {
        icon: "map-pin",
        title: "Expansion to Surabaya",
        description: "Expanded operations to the Surabaya region in East Java."
      },
      {
        icon: "github",
        title: "Open Source Contributions",
        description: "Published 5 new GitHub projects to support the community."
      }
    ],
    kpiData: {
      "MFB Cohorts": 5,
      "MFB Graduates": 5,
      "Trained Educators": 5,
      "Lives Saved": 2,
      "GitHub Projects": 22,
      "Total Merchants": 12,
      "People Reached": "3.8M",
      "Projects Created": 4
    }
  }
];
