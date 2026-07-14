import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { DashboardData, MapLocation, CommunityGrowthData, MFBData, MonthlyKPIData } from '@/types/dashboard';
import { getCityCoordinates } from '@/data/cityCoordinates';
import { config, hasLiveData } from '@/config';

// Data lives in a published Google Sheet. We reference its tabs by gid; these
// gids are preserved when you "Make a copy" of the template sheet, so you only
// ever change the publish id (in src/config.ts / VITE_SHEET_PUBLISH_ID).
const SPREADSHEET_BASE = `https://docs.google.com/spreadsheets/d/e/${config.data.sheetPublishId}/pub`;

// GIDs for each tab in the template sheet.
const GIDS = {
  Dashboard: '1644284125',
  MFB: '2001254259',
  MFBMap: '1071020258',
  Monthly_KPIs: '417233909',
  Reporting: '611482067',
  Community: '1932472458',
  Map: '508289211',
};

// Helper to build URL with gid. Throws when no sheet is configured so callers
// fall through to the built-in demo data.
const getSheetUrl = (tabName: keyof typeof GIDS) => {
  if (!hasLiveData) throw new Error('demo-mode');
  return `${SPREADSHEET_BASE}?gid=${GIDS[tabName]}&single=true&output=csv`;
};

// Demo numbers shown when no Google Sheet is connected yet, so the dashboard
// looks alive out of the box (and for screenshots). Replace by connecting your
// own sheet — see the README.
const DEMO_DASHBOARD_DATA: DashboardData = {
  totalMeetups: 600,
  totalWorkshops: 12,
  peopleReached: '4.2M',
  livesSaved: 3,
  githubProjects: 25,
  mfbCohorts: 6,
  mfbGraduates: 300,
  mfbTrainedEducators: 6,
  mfbAlumniEvents: 1,
  graduateBusinesses: 8,
  booksPrinted: 1200,
  totalMerchants: 15,
  bitcoinJobs: 9,
  projectsCreated: 5,
  communityHashrate: '1.2 PH/s',
  schoolCooperations: 4,
  hostedConferences: 2,
  activeCommunityMembers: 3581,
};

// Fallback static data for when spreadsheet tabs aren't published
const FALLBACK_MAP_DATA: MapLocation[] = [
  { id: 'bali-1', name: 'Bali', area: 'Ubud', coordinates: [115.2625, -8.5069], type: 'mfb', description: 'My First Bitcoin Location' },
  { id: 'bali-2', name: 'Bali', area: 'Canggu', coordinates: [115.1304, -8.6478], type: 'meetup', description: 'Monthly Meetup' },
  { id: 'bali-3', name: 'Bali', area: 'Sanur', coordinates: [115.2638, -8.7086], type: 'mfb', description: 'My First Bitcoin Location' },
  { id: 'jakarta-1', name: 'Jakarta', area: 'Central Jakarta', coordinates: [106.8456, -6.2088], type: 'meetup', description: 'Monthly Meetup' },
  { id: 'bandung-1', name: 'Bandung', area: 'Dago', coordinates: [107.6191, -6.9175], type: 'meetup', description: 'Monthly Meetup' },
  { id: 'surabaya-1', name: 'Surabaya', area: 'City Center', coordinates: [112.7508, -7.2575], type: 'meetup', description: 'Monthly Meetup' },
  { id: 'yogyakarta-1', name: 'Yogyakarta', area: 'Malioboro', coordinates: [110.3647, -7.7956], type: 'mfb', description: 'My First Bitcoin Location' },
];

const FALLBACK_MFB_MAP_DATA: MapLocation[] = [
  { id: 'mfb-bali', name: 'Bali', area: 'Ubud', coordinates: [115.2625, -8.5069], type: 'cohort', description: 'MFB Cohort' },
  { id: 'mfb-jakarta', name: 'Jakarta', area: 'Central', coordinates: [106.8456, -6.2088], type: 'cohort', description: 'MFB Cohort' },
  { id: 'mfb-bandung', name: 'Bandung', area: 'Dago', coordinates: [107.6191, -6.9175], type: 'cohort', description: 'MFB Cohort' },
  { id: 'mfb-surabaya', name: 'Surabaya', area: 'City Center', coordinates: [112.7508, -7.2575], type: 'cohort', description: 'MFB Cohort' },
  { id: 'mfb-online', name: 'Online', area: 'Virtual', coordinates: [117.0, -2.0], type: 'cohort', description: 'Online Cohort' },
];

const FALLBACK_COMMUNITY_DATA: CommunityGrowthData[] = [
  { month: 'Nov', year: 2024, members: 4 },
  { month: 'Dec', year: 2024, members: 150 },
  { month: 'Jan', year: 2025, members: 580 },
  { month: 'Feb', year: 2025, members: 1200 },
  { month: 'Mar', year: 2025, members: 1850 },
  { month: 'Apr', year: 2025, members: 2300 },
  { month: 'May', year: 2025, members: 2700 },
  { month: 'Jun', year: 2025, members: 2950 },
  { month: 'Jul', year: 2025, members: 3150 },
  { month: 'Aug', year: 2025, members: 3300 },
  { month: 'Sep', year: 2025, members: 3420 },
  { month: 'Oct', year: 2025, members: 3500 },
  { month: 'Nov', year: 2025, members: 3550 },
  { month: 'Dec', year: 2025, members: 3581 },
];

const FALLBACK_MFB_DATA: MFBData = {
  rankingMFBNode: 1,
  mfbCohorts: 6,
  mfbGraduates: 300,
  mfbTrainedEducators: 6,
  mfbAlumniEvents: 1,
  graduateBusinesses: 5,
  mfbUnconferences: 2,
  mfbWorkshops: 12,
  targetGraduates2026: 1000,
  targetCohorts2026: 24,
  targetUnconferences2026: 4,
};

export function useDashboardData() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!hasLiveData) {
        setData(DEMO_DASHBOARD_DATA);
        setLoading(false);
        return;
      }
      try {
        const response = await fetch(getSheetUrl('Dashboard'));
        const csvText = await response.text();
        
        Papa.parse(csvText, {
          header: false,
          complete: (results) => {
            if (results.data && results.data.length >= 3) {
              const labels = results.data[1] as string[];
              const values = results.data[2] as string[];
              
              const dataMap: Record<string, string> = {};
              labels.forEach((label, index) => {
                if (label && values[index]) {
                  dataMap[label.trim()] = values[index];
                }
              });
              
              setData({
                totalMeetups: parseInt(dataMap['Total Meetups'] || '0'),
                totalWorkshops: parseInt(dataMap['Total Workshops/Community Events'] || '0'),
                peopleReached: dataMap['People reached'] || '0',
                livesSaved: parseInt(dataMap['Lives Saved'] || '0'),
                githubProjects: parseInt(dataMap['Github Projects opensourced'] || '0'),
                mfbCohorts: parseInt(dataMap['MFB Cohorts'] || '0'),
                mfbGraduates: parseInt(dataMap['MFB Graduates'] || '0'),
                mfbTrainedEducators: parseInt(dataMap['MFB Trained Educators'] || '0'),
                mfbAlumniEvents: parseInt(dataMap['MFB Alumni Events'] || '0'),
                graduateBusinesses: parseInt(dataMap['Graduate Businesses/Projects'] || '0'),
                booksPrinted: parseInt(dataMap['Books printed total'] || '0'),
                totalMerchants: parseInt(dataMap['Total Merchants'] || '0'),
                bitcoinJobs: parseInt(dataMap['Bitcoin Jobs created'] || '0'),
                projectsCreated: parseInt(dataMap['Projects created out of BI'] || '0'),
                communityHashrate: dataMap['Community Hashrate'] || '0',
                schoolCooperations: parseInt(dataMap['School/University Cooperations'] || '0'),
                hostedConferences: parseInt(dataMap['Hosted Conferences'] || '0'),
                activeCommunityMembers: parseInt(dataMap['Active Community Members'] || '0'),
              });
            }
            setLoading(false);
          },
          error: (err: Error) => {
            setError(err.message);
            setLoading(false);
          }
        });
      } catch (err) {
        setData(DEMO_DASHBOARD_DATA);
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
}

export function useMapData() {
  const [locations, setLocations] = useState<MapLocation[]>([]);
  const [legendTypes, setLegendTypes] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(getSheetUrl('Map'));
        if (!response.ok) throw new Error('Failed to fetch');
        const csvText = await response.text();
        
        // Check if the response is valid CSV with expected headers
        if (!csvText.includes('City') || !csvText.includes('Typ')) {
          throw new Error('Invalid data format');
        }
        
        Papa.parse(csvText, {
          header: true,
          complete: (results) => {
            if (results.data && results.data.length > 0) {
              const uniqueTypes = new Set<string>();
              
              const parsedLocations: MapLocation[] = results.data
                .filter((row: any) => {
                  const city = row['City'];
                  return city && getCityCoordinates(city);
                })
                .map((row: any, index: number) => {
                  const city = row['City'] || '';
                  const coords = getCityCoordinates(city) || [0, 0];
                  const typ = row['Typ'] || 'Other';
                  
                  uniqueTypes.add(typ);
                  
                  return {
                    id: `location-${index}-${city}-${typ}`,
                    name: city,
                    country: row['Country'] || 'Indonesia',
                    area: row['Area'] || '',
                    coordinates: coords as [number, number],
                    type: typ,
                    description: typ
                  };
                });
              
              setLocations(parsedLocations.length > 0 ? parsedLocations : FALLBACK_MAP_DATA);
              setLegendTypes(Array.from(uniqueTypes));
            } else {
              setLocations(FALLBACK_MAP_DATA);
              setLegendTypes(['My First Bitcoin', 'Monthly Meetup']);
            }
            setLoading(false);
          },
          error: () => {
            console.log('Using fallback map data');
            setLocations(FALLBACK_MAP_DATA);
            setLegendTypes(['My First Bitcoin', 'Monthly Meetup']);
            setLoading(false);
          }
        });
      } catch (err) {
        console.log('Using fallback map data due to fetch error');
        setLocations(FALLBACK_MAP_DATA);
        setLegendTypes(['My First Bitcoin', 'Monthly Meetup']);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { locations, legendTypes, loading, error };
}

export function useMFBMapData() {
  const [locations, setLocations] = useState<MapLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(getSheetUrl('MFBMap' as keyof typeof GIDS));
        if (!response.ok) throw new Error('Failed to fetch');
        const csvText = await response.text();
        
        if (!csvText.includes('City') || !csvText.includes('Latitude')) {
          throw new Error('Invalid data format');
        }
        
        Papa.parse(csvText, {
          header: true,
          complete: (results) => {
            if (results.data && results.data.length > 0) {
              const parsedLocations: MapLocation[] = results.data
                .filter((row: any) => row['City'] && row['Latitude'] && row['Longitude'])
                .map((row: any, index: number) => ({
                  id: `mfb-location-${index}-${row['City']}`,
                  name: row['City'] || '',
                  country: row['Country'] || '',
                  area: row['Area'] || '',
                  coordinates: [
                    parseFloat(row['Longitude'] || '0'),
                    parseFloat(row['Latitude'] || '0')
                  ] as [number, number],
                  type: 'cohort' as const,
                  description: row['Type'] || 'MFB Cohort'
                }));
              setLocations(parsedLocations.length > 0 ? parsedLocations : FALLBACK_MFB_MAP_DATA);
            } else {
              setLocations(FALLBACK_MFB_MAP_DATA);
            }
            setLoading(false);
          },
          error: () => {
            console.log('Using fallback MFB map data');
            setLocations(FALLBACK_MFB_MAP_DATA);
            setLoading(false);
          }
        });
      } catch (err) {
        console.log('Using fallback MFB map data due to fetch error');
        setLocations(FALLBACK_MFB_MAP_DATA);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { locations, loading, error };
}

export function useCommunityGrowthData() {
  const [data, setData] = useState<CommunityGrowthData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(getSheetUrl('Community' as keyof typeof GIDS));
        if (!response.ok) throw new Error('Failed to fetch');
        const csvText = await response.text();
        
        if (!csvText.includes('Month') || !csvText.includes('Members')) {
          throw new Error('Invalid data format');
        }
        
        Papa.parse(csvText, {
          header: true,
          complete: (results) => {
            if (results.data && results.data.length > 0) {
              const parsedData: CommunityGrowthData[] = results.data
                .filter((row: any) => row['Month'] && row['Members'])
                .map((row: any) => ({
                  month: row['Month'] || '',
                  year: parseInt(row['Year'] || '2024'),
                  members: parseInt(row['Members'] || '0')
                }));
              setData(parsedData.length > 0 ? parsedData : FALLBACK_COMMUNITY_DATA);
            } else {
              setData(FALLBACK_COMMUNITY_DATA);
            }
            setLoading(false);
          },
          error: () => {
            console.log('Using fallback community data');
            setData(FALLBACK_COMMUNITY_DATA);
            setLoading(false);
          }
        });
      } catch (err) {
        console.log('Using fallback community data due to fetch error');
        setData(FALLBACK_COMMUNITY_DATA);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
}

export function useMFBData() {
  const [data, setData] = useState<MFBData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(getSheetUrl('MFB' as keyof typeof GIDS));
        if (!response.ok) throw new Error('Failed to fetch');
        const csvText = await response.text();
        
        if (!csvText.includes('MFB Cohorts')) {
          throw new Error('Invalid data format');
        }
        
        Papa.parse(csvText, {
          header: true,
          complete: (results) => {
            if (results.data && results.data.length > 0) {
              const row = results.data[0] as Record<string, string>;
              setData({
                rankingMFBNode: parseInt(row['Ranking biggest MFB Node worldwide'] || '1'),
                mfbCohorts: parseInt(row['MFB Cohorts'] || '0'),
                mfbGraduates: parseInt(row['MFB Graduates'] || '0'),
                mfbTrainedEducators: parseInt(row['MFB Trained Educators'] || '0'),
                mfbAlumniEvents: parseInt(row['MFB Alumni Events'] || '0'),
                graduateBusinesses: parseInt(row['Graduate Businesses/Projects'] || '0'),
                mfbUnconferences: parseInt(row['MFB Unconferences'] || '0'),
                mfbWorkshops: parseInt(row['MFB Workshops'] || '0'),
                targetGraduates2026: parseInt(row['Target total Graduates 2026'] || '0'),
                targetCohorts2026: parseInt(row['Target total Cohorts 2026'] || '0'),
                targetUnconferences2026: parseInt(row['Target Unconferences 2026'] || '0'),
              });
            } else {
              setData(FALLBACK_MFB_DATA);
            }
            setLoading(false);
          },
          error: () => {
            console.log('Using fallback MFB data');
            setData(FALLBACK_MFB_DATA);
            setLoading(false);
          }
        });
      } catch (err) {
        console.log('Using fallback MFB data due to fetch error');
        setData(FALLBACK_MFB_DATA);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
}

export function useMonthlyKPIs() {
  const [data, setData] = useState<MonthlyKPIData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(getSheetUrl('Monthly_KPIs' as keyof typeof GIDS));
        if (!response.ok) throw new Error('Failed to fetch');
        const csvText = await response.text();
        
        Papa.parse(csvText, {
          header: true,
          complete: (results) => {
            if (results.data && results.data.length > 0) {
              // Month names for parsing dates
              const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                                  'July', 'August', 'September', 'October', 'November', 'December'];
              
              const parsedData: MonthlyKPIData[] = results.data
                .filter((row: any) => row['Date'])
                .map((row: any) => {
                  // Parse date from "2025-01-01" format
                  const dateStr = row['Date'] || '';
                  const dateParts = dateStr.split('-');
                  const year = parseInt(dateParts[0]) || 2025;
                  const monthIndex = parseInt(dateParts[1]) - 1 || 0;
                  const monthName = monthNames[monthIndex] || 'January';
                  
                  // Build KPIs object from spreadsheet columns
                  const kpis: Record<string, string | number> = {};
                  
                  // Map spreadsheet columns to KPIs
                  if (row['Telegram Community']) kpis['Telegram Community'] = row['Telegram Community'];
                  if (row['Website Visits']) kpis['Website Visits'] = row['Website Visits'];
                  if (row['Social Media Follower']) kpis['Social Media Followers'] = row['Social Media Follower'];
                  if (row['Meetups (shown in a Map)']) kpis['Meetups'] = row['Meetups (shown in a Map)'];
                  if (row['Workshops/Community Events']) kpis['Workshops/Events'] = row['Workshops/Community Events'];
                  if (row['MFB Chapters Tought']) kpis['MFB Chapters Taught'] = row['MFB Chapters Tought'];
                  if (row['BH Visitors']) kpis['Bitcoin House Visitors'] = row['BH Visitors'];
                  if (row['Books Printed']) kpis['Books Printed'] = row['Books Printed'];
                  if (row['Social Media Posts']) kpis['Social Media Posts'] = row['Social Media Posts'];
                  if (row['Community Hashrate']) kpis['Community Hashrate'] = row['Community Hashrate'];
                  
                  return {
                    month: monthName,
                    year: year,
                    documentUrl: row['Link'] || row['Link to Doc'] || row['Document URL'] || '',
                    isLatest: false, // will be set after sorting
                    kpis,
                    highlights: [
                      {
                        title: row['Highlight 1 of the Month'] || '',
                        description: row['Highlight 1 of the Month Description'] || '',
                        icon: 'rocket'
                      },
                      {
                        title: row['Highlight 2 of the Month'] || '',
                        description: row['Highlight 2 of the Month Description'] || '',
                        icon: 'users'
                      },
                      {
                        title: row['Highlight 3 of the Month'] || '',
                        description: row['Highlight 3 of the Month Description'] || '',
                        icon: 'store'
                      }
                    ].filter(h => h.title)
                  };
                });
              // Sort by date descending (newest first) and mark latest
              const monthOrder = ['January','February','March','April','May','June','July','August','September','October','November','December'];
              parsedData.sort((a, b) => {
                if (a.year !== b.year) return b.year - a.year;
                return monthOrder.indexOf(b.month) - monthOrder.indexOf(a.month);
              });
              if (parsedData.length > 0) {
                parsedData[0].isLatest = true;
              }
              setData(parsedData);
            }
            setLoading(false);
          },
          error: (err: Error) => {
            setError(err.message);
            setLoading(false);
          }
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch monthly KPIs');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
}