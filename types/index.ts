export interface Customer {
  id: string;
  name: string;
  email: string;
  location: string;
  orders: number;
  spent: string;
  avatar?: string;
}

export interface SummaryCard {
  title: string;
  value: string;
  change: number;
  icon: string;
  iconBg: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  location?: string;
  attendees?: string[];
  description?: string;
  color: string;
  routine?: string;
}
