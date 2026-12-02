import {
  BarChart3, Briefcase, Building2, DoorOpen, FileText, LayoutDashboard, Mail, Map,
  Presentation, Receipt, Settings, ShoppingCart, Ticket, Users,
} from 'lucide-react';

/** Main navigation (secondary bar on desktop, drawer on mobile). `key` is an i18n key. */
export const MAIN_NAV = [
  { key: 'nav.dashboard', to: '/', icon: LayoutDashboard },
  { key: 'nav.customers', to: '/m/customers', icon: Users },
  { key: 'nav.contracts', to: '/m/contracts', icon: FileText },
  {
    key: 'nav.floor',
    icon: Map,
    children: [
      { key: 'nav.rooms', to: '/m/rooms' },
      { key: 'nav.floorMaps', to: '/m/floor-maps' },
    ],
  },
  { key: 'nav.meetingRooms', to: '/m/meeting-rooms', icon: DoorOpen },
  {
    key: 'nav.invoices',
    icon: Receipt,
    children: [
      { key: 'nav.invoice', to: '/billing' },
      { key: 'nav.oneOff', to: '/m/one-off-debts' },
    ],
  },
  { key: 'nav.operations', to: '/m/operations', icon: Settings },
  { key: 'nav.reports', to: '/m/reports', icon: BarChart3 },
  { key: 'nav.pos', to: '/m/pos', icon: ShoppingCart },
];

export const APP_NAV = [
  { key: 'nav.spaceManagement', to: '/m/space-management', icon: Building2 },
  { key: 'nav.conferenceManagement', to: '/m/conference-management', icon: Presentation },
  { key: 'nav.tickets', to: '/tickets', icon: Ticket },
  { key: 'nav.crm', to: '/m/crm', icon: Briefcase },
  { key: 'nav.massEmail', to: '/m/mass-email', icon: Mail },
];

/** Dashboard page tabs. */
export const PAGE_TABS = [
  { key: 'tab.main', to: '/' },
  { key: 'tab.sales', to: '/sales' },
  { key: 'tab.offers', to: '/offers' },
  { key: 'tab.activities', to: '/activities' },
  { key: 'tab.todo', to: '/todo' },
  { key: 'tab.tickets', to: '/tickets' },
  { key: 'tab.signage', to: '/signage' },
  { key: 'tab.billing', to: '/billing' },
];

/** slug -> i18n key, used by the "coming soon" page for its title. */
export const SLUG_TITLES = Object.fromEntries(
  [...MAIN_NAV, ...APP_NAV]
    .flatMap((i) => (i.children ? i.children : [i]))
    .filter((i) => i.to.startsWith('/m/'))
    .map((i) => [i.to.replace('/m/', ''), i.key]),
);
