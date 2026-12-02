// All demo data lives here so it is easy to swap for a real API later.

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const revenueSeries = [
  { month: 'Jan', sales: 4200, profit: 1800 },
  { month: 'Feb', sales: 5100, profit: 2200 },
  { month: 'Mar', sales: 4800, profit: 1900 },
  { month: 'Apr', sales: 6300, profit: 2900 },
  { month: 'May', sales: 7200, profit: 3400 },
  { month: 'Jun', sales: 6900, profit: 3100 },
  { month: 'Jul', sales: 8100, profit: 3900 },
  { month: 'Aug', sales: 7600, profit: 3500 },
  { month: 'Sep', sales: 8800, profit: 4300 },
  { month: 'Oct', sales: 9400, profit: 4700 },
  { month: 'Nov', sales: 9100, profit: 4400 },
  { month: 'Dec', sales: 9980, profit: 5200 },
];

export const channelSeries = [
  { channel: 'Direct', value: 12 },
  { channel: 'Email', value: 19 },
  { channel: 'Social', value: 8 },
  { channel: 'Referral', value: 14 },
  { channel: 'Ads', value: 6 },
  { channel: 'Partners', value: 10 },
];

export const ordersSpark = [12, 18, 15, 24, 22, 31, 28, 36, 40, 38, 47, 52].map((v, i) => ({ i, v }));

export const seedClients = [
  { id: 1, name: 'Mark Jacob', company: 'ABC Fintech LTD', start: '2019-01-01', status: 'closed', amount: 1000 },
  { id: 2, name: 'Otto Thornton', company: 'ACME Pvt LTD', start: '2019-01-01', status: 'open', amount: 3000 },
  { id: 3, name: 'Iris Yilmaz', company: 'Collboy Tech LTD', start: '2019-02-14', status: 'open', amount: 2000 },
  { id: 4, name: 'Lidia Livescu', company: 'My Fintech LTD', start: '2019-03-09', status: 'closed', amount: 5000 },
  { id: 5, name: 'Samir Haddad', company: 'Nile Logistics', start: '2019-04-22', status: 'open', amount: 4200 },
];

export const projects = [
  { id: 1, name: 'AEC Company', client: 'Web App', type: 'development' },
  { id: 2, name: 'Mobile App for social', client: 'iSocial App', type: 'uiux' },
  { id: 3, name: 'Website', client: 'MediTab', type: 'marketing' },
  { id: 4, name: 'AdWords campaign', client: 'True Line', type: 'seo' },
];

export const seedTasks = [
  { id: 1, title: 'Create the UI design for mobile', due: 'today', done: false },
  { id: 2, title: 'Check the new API standards', due: 'tomorrow', done: false },
  { id: 3, title: 'Review the new mockup ABC', due: 'week', done: false },
  { id: 4, title: 'Test fetching the APIs', due: 'later', done: true },
];

export const STAGES = ['won', 'p90', 'p70', 'p50', 'contact'];

export const seedDeals = [
  { id: 1, title: 'Hassan business', company: 'Hassan Trading', amount: 300000, stage: 'won', date: '2026-11-21', note: 'Edited by Sarah Moil: added new contact person Sam Davidson.' },
  { id: 2, title: 'Nordic Retail rollout', company: 'Nordic Retail AB', amount: 500000, stage: 'p90', date: '2026-11-24', note: 'Contract draft sent.' },
  { id: 3, title: 'Cloud migration', company: 'Skyline Group', amount: 600000, stage: 'p70', date: '2026-11-26', note: 'Waiting for security review.' },
  { id: 4, title: 'POS hardware', company: 'FreshMart', amount: 300000, stage: 'p50', date: '2026-11-27', note: 'Edited by Andre Jim: customer renamed to Investment International.' },
  { id: 5, title: 'Support retainer', company: 'Lumen Studio', amount: 300000, stage: 'contact', date: '2026-11-28', note: '' },
  { id: 6, title: 'Training package', company: 'Acme Academy', amount: 120000, stage: 'p90', date: '2026-11-29', note: '' },
  { id: 7, title: 'Office fit-out', company: 'BlueDesk', amount: 210000, stage: 'p50', date: '2026-11-30', note: '' },
];

export const seedInvoices = [
  { id: 'INV-1042', client: 'ABC Fintech LTD', amount: 1800, due: '2026-12-10', status: 'pending' },
  { id: 'INV-1041', client: 'ACME Pvt LTD', amount: 3000, due: '2026-11-28', status: 'overdue' },
  { id: 'INV-1040', client: 'Collboy Tech LTD', amount: 2000, due: '2026-11-15', status: 'paid' },
  { id: 'INV-1039', client: 'My Fintech LTD', amount: 5000, due: '2026-11-02', status: 'paid' },
  { id: 'INV-1038', client: 'Nile Logistics', amount: 4200, due: '2026-12-20', status: 'pending' },
];

export const seedNotifications = [
  { id: 1, name: 'Cristina Brid', text: 'Hi, how are you? How about your next meeting?', time: '5m', read: false },
  { id: 2, name: 'Omar Khalil', text: 'Invoice INV-1041 is now overdue.', time: '1h', read: false },
  { id: 3, name: 'Sarah Moil', text: 'Edited the Hassan business deal.', time: '3h', read: false },
  { id: 4, name: 'Andre Jim', text: 'Uploaded the new floor plan.', time: '1d', read: true },
];

export const contacts = [
  { id: 1, name: 'Arwa Gouda', group: 'friends', online: true },
  { id: 2, name: 'Layla Nasser', group: 'friends', online: false },
  { id: 3, name: 'Yousef Amin', group: 'friends', online: true },
  { id: 4, name: 'Hana Mostafa', group: 'friends', online: false },
  { id: 5, name: 'Karim Saleh', group: 'other', online: false },
  { id: 6, name: 'Dina Farouk', group: 'other', online: true },
  { id: 7, name: 'Tamer Idris', group: 'other', online: false },
];

export const seedOffers = [
  { id: 'OF-301', title: 'Annual support plan', client: 'Nordic Retail AB', value: 48000, status: 'active', expires: '2026-12-31' },
  { id: 'OF-302', title: 'Cloud migration', client: 'Skyline Group', value: 120000, status: 'active', expires: '2027-01-15' },
  { id: 'OF-298', title: 'Brand refresh', client: 'Lumen Studio', value: 22000, status: 'expired', expires: '2026-10-30' },
  { id: 'OF-297', title: 'Website rebuild', client: 'MediTab', value: 36000, status: 'expired', expires: '2026-09-18' },
  { id: 'OF-305', title: 'POS rollout', client: 'FreshMart', value: 64000, status: 'draft', expires: '2027-02-01' },
];

export const activities = [
  { id: 1, who: 'Sarah Moil', action: 'closed the deal', target: 'Hassan business', time: '10 min ago', tone: 'success' },
  { id: 2, who: 'Andre Jim', action: 'renamed a customer on', target: 'POS hardware', time: '1 hour ago', tone: 'info' },
  { id: 3, who: 'Omar Khalil', action: 'sent invoice', target: 'INV-1042', time: '3 hours ago', tone: 'info' },
  { id: 4, who: 'Layla Nasser', action: 'opened ticket', target: '#T-2210', time: 'Yesterday', tone: 'warning' },
  { id: 5, who: 'Yousef Amin', action: 'updated the floor map for', target: 'Level 3', time: 'Yesterday', tone: 'info' },
  { id: 6, who: 'Dina Farouk', action: 'archived offer', target: 'OF-297', time: '2 days ago', tone: 'danger' },
];

export const seedTickets = [
  { id: 'T-2210', subject: 'Cannot export monthly report', requester: 'Layla Nasser', priority: 'high', status: 'open' },
  { id: 'T-2209', subject: 'Meeting room 4 projector offline', requester: 'Karim Saleh', priority: 'medium', status: 'open' },
  { id: 'T-2204', subject: 'Invoice PDF shows wrong VAT', requester: 'Dina Farouk', priority: 'high', status: 'progress' },
  { id: 'T-2198', subject: 'Add new user to CRM', requester: 'Tamer Idris', priority: 'low', status: 'progress' },
  { id: 'T-2190', subject: 'Reset password', requester: 'Hana Mostafa', priority: 'low', status: 'resolved' },
];

export const seedScreens = [
  { id: 1, name: 'Lobby display', location: 'Ground floor', online: true },
  { id: 2, name: 'Cafeteria menu', location: 'Level 1', online: true },
  { id: 3, name: 'Meeting room 2', location: 'Level 2', online: false },
  { id: 4, name: 'Reception welcome', location: 'Ground floor', online: true },
  { id: 5, name: 'Elevator lobby', location: 'Level 3', online: false },
  { id: 6, name: 'Event hall', location: 'Level 4', online: true },
];
