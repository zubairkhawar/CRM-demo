import { Customer, SummaryCard, CalendarEvent } from '@/types';

export const customers: Customer[] = [
  {
    id: '1',
    name: 'Estiaq Noor',
    email: 'estiaq@example.com',
    location: '123 Main St, USA',
    orders: 12,
    spent: '$1,250',
    avatar: 'https://ui-avatars.com/api/?name=Estiaq+Noor&background=4F46E5&color=fff'
  },
  {
    id: '2',
    name: 'John Doe',
    email: 'john@example.com',
    location: '456 Oak Ave, Canada',
    orders: 8,
    spent: '$890',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=10B981&color=fff'
  },
  {
    id: '3',
    name: 'Jane Smith',
    email: 'jane@example.com',
    location: '789 Pine Rd, UK',
    orders: 15,
    spent: '$2,100',
    avatar: 'https://ui-avatars.com/api/?name=Jane+Smith&background=F59E0B&color=fff'
  },
  {
    id: '4',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    location: '321 Elm St, Australia',
    orders: 6,
    spent: '$650',
    avatar: 'https://ui-avatars.com/api/?name=Mike+Johnson&background=EF4444&color=fff'
  },
  {
    id: '5',
    name: 'Sarah Williams',
    email: 'sarah@example.com',
    location: '654 Maple Dr, Germany',
    orders: 20,
    spent: '$3,200',
    avatar: 'https://ui-avatars.com/api/?name=Sarah+Williams&background=8B5CF6&color=fff'
  },
];

export const summaryCards: SummaryCard[] = [
  {
    title: 'Total Tasks',
    value: '142',
    change: 8,
    icon: 'clipboard',
    iconBg: 'bg-blue-500'
  },
  {
    title: 'Upcoming Events',
    value: '12',
    change: 3,
    icon: 'wallet',
    iconBg: 'bg-purple-500'
  },
  {
    title: 'Open Matters',
    value: '28',
    change: 5,
    icon: 'wallet',
    iconBg: 'bg-green-500'
  },
  {
    title: 'Outstanding Bills',
    value: '$21,750',
    change: -12,
    icon: 'wallet',
    iconBg: 'bg-orange-500'
  }
];

export const calendarEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Standup Meeting',
    start: new Date(2020, 6, 20, 9, 30),
    end: new Date(2020, 6, 20, 10, 0),
    location: 'Sylhet',
    attendees: ['Marvin McKinney', 'Darlene Robertson'],
    description: 'This is a daily standup meet...',
    color: 'bg-orange-500',
    routine: '00001 Routine: Daily Brief'
  },
  {
    id: '2',
    title: 'Standup Meeting',
    start: new Date(2020, 6, 21, 9, 30),
    end: new Date(2020, 6, 21, 10, 0),
    location: 'Sylhet',
    attendees: ['Darlene Robertson'],
    description: 'This is a daily standup meet...',
    color: 'bg-purple-500',
    routine: '00001 Routine: Daily Brief'
  },
  {
    id: '3',
    title: 'Standup Meeting',
    start: new Date(2020, 6, 22, 9, 30),
    end: new Date(2020, 6, 22, 10, 0),
    location: 'Sylhet',
    attendees: ['Darlene Robertson'],
    description: 'This is a daily standup meet...',
    color: 'bg-purple-500',
    routine: '00001 Routine: Daily Brief'
  },
  {
    id: '4',
    title: 'Standup Meeting',
    start: new Date(2020, 6, 22, 13, 0),
    end: new Date(2020, 6, 22, 14, 30),
    location: 'Sylhet',
    attendees: ['Darlene Robertson'],
    description: 'This is a daily standup meet...',
    color: 'bg-purple-500',
    routine: '00001 Routine: Daily Brief'
  },
  {
    id: '5',
    title: 'Design Meeting',
    start: new Date(2020, 6, 22, 13, 0),
    end: new Date(2020, 6, 22, 14, 30),
    location: 'Sylhet',
    attendees: ['Darlene Robertson'],
    description: '',
    color: 'bg-blue-500',
    routine: ''
  },
  {
    id: '6',
    title: 'Development Task',
    start: new Date(2020, 6, 22, 15, 0),
    end: new Date(2020, 6, 22, 16, 0),
    location: 'Sylhet',
    attendees: [],
    description: '',
    color: 'bg-green-500',
    routine: ''
  },
  {
    id: '7',
    title: 'Brief Kyaani',
    start: new Date(2020, 6, 22, 17, 0),
    end: new Date(2020, 6, 22, 18, 0),
    location: 'Sylhet',
    attendees: [],
    description: '',
    color: 'bg-yellow-500',
    routine: ''
  },
  {
    id: '8',
    title: 'Feedback',
    start: new Date(2020, 6, 22, 18, 30),
    end: new Date(2020, 6, 22, 20, 0),
    location: 'Sylhet',
    attendees: [],
    description: '',
    color: 'bg-pink-500',
    routine: ''
  },
];
