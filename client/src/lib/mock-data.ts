export const mockMetrics = {
  revenue: 127482,
  revenueGrowth: 12.5,
  users: 24891,
  usersGrowth: 8.2,
  conversions: 3847,
  conversionsGrowth: 15.3,
  growthRate: 22.1,
  growthRateChange: 3.1,
};

export const mockCampaigns = [
  {
    id: "1",
    name: "Summer Sale 2024",
    platform: "Google Ads",
    status: "Active",
    budget: 5000,
    spent: 3247,
    conversions: 127,
    ctr: 3.2,
    createdAt: new Date("2024-01-15"),
    isActive: true,
  },
  {
    id: "2",
    name: "Brand Awareness Q2",
    platform: "Facebook Ads",
    status: "Active",
    budget: 8000,
    spent: 6891,
    conversions: 84,
    ctr: 2.8,
    createdAt: new Date("2024-02-01"),
    isActive: true,
  },
  {
    id: "3",
    name: "B2B Lead Generation",
    platform: "LinkedIn Ads",
    status: "Paused",
    budget: 3500,
    spent: 2156,
    conversions: 45,
    ctr: 4.1,
    createdAt: new Date("2024-01-20"),
    isActive: false,
  },
];

export const mockChartData = {
  revenue: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    data: [65000, 78000, 85000, 92000, 108000, 127482],
  },
  channels: {
    labels: ["Google Ads", "Facebook", "LinkedIn", "Twitter", "Email", "Organic"],
    data: [12500, 8900, 4200, 2800, 6400, 9100],
  },
  conversions: {
    labels: ["Google Ads", "Facebook", "LinkedIn"],
    data: [45, 28, 27],
  },
};
