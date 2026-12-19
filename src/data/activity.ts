export type ActivityKind = 'card' | 'sent' | 'received' | 'request' | 'income';

export type ActivityItem = {
  id: string;
  title: string;
  subtitle: string;
  kind: ActivityKind;
  /** Signed cents: money in is positive, money out is negative. */
  amount: number;
  day: string;
  time: string;
  icon?: 'coffee' | 'navigation' | 'shopping-cart' | 'music' | 'briefcase' | 'film';
  contactId?: string;
  status?: 'pending';
};

export const balanceCents = 241860;

export const activity: ActivityItem[] = [
  { id: 'a1', title: 'Blue Bottle Coffee', subtitle: 'Coffee', kind: 'card', amount: -675, day: 'Today', time: '8:42 AM', icon: 'coffee' },
  { id: 'a2', title: 'Maya Chen', subtitle: 'Thai dinner', kind: 'received', amount: 3250, day: 'Today', time: '7:15 AM', contactId: 'maya' },
  { id: 'a3', title: 'Lyft', subtitle: 'Transport', kind: 'card', amount: -1840, day: 'Yesterday', time: '11:58 PM', icon: 'navigation' },
  { id: 'a4', title: 'Sam Okafor', subtitle: 'Climbing gym · Requested', kind: 'request', amount: 2200, day: 'Yesterday', time: '6:30 PM', contactId: 'sam', status: 'pending' },
  { id: 'a5', title: 'Jordan Ellis', subtitle: 'Concert tickets', kind: 'sent', amount: -8500, day: 'Yesterday', time: '2:04 PM', contactId: 'jordan' },
  { id: 'a6', title: 'Whole Foods Market', subtitle: 'Groceries', kind: 'card', amount: -6412, day: 'Mon, Dec 14', time: '6:47 PM', icon: 'shopping-cart' },
  { id: 'a7', title: 'Spotify', subtitle: 'Subscription', kind: 'card', amount: -1199, day: 'Mon, Dec 14', time: '9:00 AM', icon: 'music' },
  { id: 'a8', title: 'Leah Park', subtitle: 'Ski cabin deposit', kind: 'sent', amount: -15000, day: 'Sun, Dec 13', time: '4:12 PM', contactId: 'leah' },
  { id: 'a9', title: 'Northwind Labs', subtitle: 'Salary', kind: 'income', amount: 315000, day: 'Fri, Dec 11', time: '6:00 AM', icon: 'briefcase' },
  { id: 'a10', title: 'Alamo Drafthouse', subtitle: 'Entertainment', kind: 'card', amount: -3600, day: 'Thu, Dec 10', time: '8:20 PM', icon: 'film' },
];
