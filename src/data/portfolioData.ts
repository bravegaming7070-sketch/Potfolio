export type ExperienceCategory =
  | 'all'
  | 'executive'
  | 'general_manager'
  | 'staff_manager'
  | 'community';

export interface ExperienceItem {
  id: string;
  server: string;
  role: string;
  category: Exclude<ExperienceCategory, 'all'>;
  tierLabel: string;
  isOrigin?: boolean;
  note?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  highlightTag: string;
  iconName:
    | 'key-outline'
    | 'gift-outline'
    | 'trophy-outline'
    | 'chatbubbles-outline'
    | 'bulb-outline'
    | 'settings-outline';
}

export interface StatHighlight {
  id: string;
  targetNumber: number;
  suffix: string;
  label: string;
  sublabel: string;
  accent: 'blue' | 'emerald' | 'sky' | 'orange';
}

export const AVATAR_SOURCE = require('../../assets/avatar.png');

export const PROFILE = {
  handle: 'IDKIsKewl',
  age: 16,
  country: 'Pakistan',
  timezone: 'GMT +5',
  timezoneNote: 'EU & NA Adjusted Schedule',
  specialty: 'Community Management',
  roles: [
    'Community Manager',
    'Executive',
    'Staff Manager',
    'General Manager',
    'Minecraft Network Lead',
  ] as const,
  minecraftYears: '3 Years',
  managementYears: '2 Years',
  vouchesCount: 58,
  vouchPlatforms: 'OwnersUnited & OwnersAlliance',
  devouchesCount: 0,
  discordUsername: 'idkkiscool',
  discordId: '1498349756919840799',
  email: 'idkiscool067@gmail.com',
  pricingRange: '€50–75 / month',
  pricingSummary: 'Scaled to server size & workload — usually €50–75/month.',
  paymentMethod: 'Crypto',
};

export const HERO_STATS: StatHighlight[] = [
  {
    id: 'vouches',
    targetNumber: 58,
    suffix: '+',
    label: 'Verified Vouches',
    sublabel: 'OwnersUnited & OwnersAlliance',
    accent: 'blue',
  },
  {
    id: 'devouches',
    targetNumber: 0,
    suffix: '',
    label: 'De-vouches',
    sublabel: '100% Clean Record',
    accent: 'emerald',
  },
  {
    id: 'servers',
    targetNumber: 16,
    suffix: '+',
    label: 'Servers Managed',
    sublabel: 'Executive to Community',
    accent: 'sky',
  },
  {
    id: 'mc-exp',
    targetNumber: 3,
    suffix: ' Yrs',
    label: 'Minecraft Community',
    sublabel: '2 Years Community Management',
    accent: 'orange',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'keyalls',
    title: 'Daily / Weekly Keyalls',
    description: 'Scheduled keyall drops that boost daily player activity.',
    highlightTag: 'Retention',
    iconName: 'key-outline',
  },
  {
    id: 'giveaways',
    title: 'Weekly / Monthly Giveaways',
    description: 'Organized giveaways to drive Discord and server growth.',
    highlightTag: 'Growth',
    iconName: 'gift-outline',
  },
  {
    id: 'events',
    title: 'Weekly / Monthly Events',
    description: 'Fun community events and competitions that retain players.',
    highlightTag: 'Engagement',
    iconName: 'trophy-outline',
  },
  {
    id: 'activity',
    title: 'Keeping Community Active',
    description: 'Proactive chat engagement and welcoming player culture.',
    highlightTag: 'Active Chat',
    iconName: 'chatbubbles-outline',
  },
  {
    id: 'ideas',
    title: 'Sharing Thoughts & Ideas',
    description: 'Fresh ideas for gameplay balance, updates, and seasons.',
    highlightTag: 'Strategy',
    iconName: 'bulb-outline',
  },
  {
    id: 'config',
    title: 'Basic Dev & Configuration',
    description: 'Plugin configs, permissions, and Discord setup support.',
    highlightTag: 'Config',
    iconName: 'settings-outline',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'boxmc',
    server: 'BoxMC',
    role: 'Executive / Community Manager',
    category: 'executive',
    tierLabel: 'Executive',
  },
  {
    id: 'maplesmp',
    server: 'MapleSMP',
    role: 'Executive / Community Manager',
    category: 'executive',
    tierLabel: 'Executive',
  },
  {
    id: 'hypersteal',
    server: 'HyperSteal',
    role: 'Community Manager',
    category: 'community',
    tierLabel: 'Community',
  },
  {
    id: 'tikblock',
    server: 'TikBlock',
    role: 'Executive / Community & Staff Manager',
    category: 'executive',
    tierLabel: 'Executive & Staff Manager',
  },
  {
    id: 'minefloat',
    server: 'MineFloat',
    role: 'Executive / Community Manager',
    category: 'executive',
    tierLabel: 'Executive',
  },
  {
    id: 'crystalrealms',
    server: 'CrystalRealms.GG',
    role: 'Executive / Community Manager',
    category: 'executive',
    tierLabel: 'Executive',
  },
  {
    id: 'bluesmp',
    server: 'BlueSMP',
    role: 'Executive / Community Manager',
    category: 'executive',
    tierLabel: 'Executive',
  },
  {
    id: 'iditismp',
    server: 'IditiSMP',
    role: 'Community Manager',
    category: 'community',
    tierLabel: 'Community',
  },
  {
    id: 'jellysmp',
    server: 'JellySMP',
    role: 'Community Manager',
    category: 'community',
    tierLabel: 'Community',
  },
  {
    id: 'pixiesmp',
    server: 'PixieSMP',
    role: 'Executive / Community & General Manager',
    category: 'executive',
    tierLabel: 'Executive & General Manager',
  },
  {
    id: 'junglemc',
    server: 'JungleMC',
    role: 'General Manager',
    category: 'general_manager',
    tierLabel: 'General Manager',
  },
  {
    id: 'villagersmp',
    server: 'VillagerSMP',
    role: 'General Manager / Community Manager',
    category: 'general_manager',
    tierLabel: 'General & Community Manager',
  },
  {
    id: 'flexmc',
    server: 'FlexMC',
    role: 'Community Manager',
    category: 'community',
    tierLabel: 'Community',
  },
  {
    id: 'blockymc',
    server: 'BlockyMC',
    role: 'Community Manager',
    category: 'community',
    tierLabel: 'Community',
  },
  {
    id: 'mineflake',
    server: 'MineFlake',
    role: 'Staff Manager',
    category: 'staff_manager',
    tierLabel: 'Staff Manager',
  },
  {
    id: 'minepvp',
    server: 'MinePvP',
    role: 'Community Manager Assistant',
    category: 'community',
    tierLabel: 'Origin',
    isOrigin: true,
    note: 'Started my management journey there :)',
  },
];

export const EXPERIENCE_FILTERS: { key: ExperienceCategory; label: string }[] = [
  { key: 'all', label: 'All Servers (16)' },
  { key: 'executive', label: 'Executive (7)' },
  { key: 'general_manager', label: 'General Manager (2)' },
  { key: 'staff_manager', label: 'Staff Manager (1)' },
  { key: 'community', label: 'Community Management (6)' },
];

export const NAV_ITEMS = [
  { id: 'about', label: 'About Me' },
  { id: 'services', label: 'What I Offer' },
  { id: 'experience', label: 'Experience' },
  { id: 'payment', label: 'Payment' },
  { id: 'contact', label: 'Contact Me' },
] as const;

export type SectionId = (typeof NAV_ITEMS)[number]['id'];
