import {
  Bell,
  Car,
  Compass,
  Cpu,
  FileBarChart2,
  History,
  LayoutDashboard,
  MapPin,
  Navigation,
  Route,
  Settings,
  ShieldCheck,
  TrendingUp,
  User,
  Users,
  Zap,
} from 'lucide-react';

export const NAVIGATION_GROUPS = [
  {
    id: 'overview',
    label: 'Overview',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { label: 'Reports', path: '/admin/reports', icon: FileBarChart2 },
    ],
  },
  {
    id: 'passenger',
    label: 'Passenger',
    items: [
      { label: 'Book a Ride', path: '/passenger/book', icon: MapPin },
      { label: 'Ride History', path: '/passenger/history', icon: History },
    ],
  },
  {
    id: 'driver',
    label: 'Driver',
    items: [
      { label: 'Driver Console', path: '/driver/dashboard', icon: Car },
      { label: 'Live Tracking', path: '/driver/tracking', icon: Navigation, badge: 'Sim' },
    ],
  },
  {
    id: 'intelligence',
    label: 'AI Intelligence',
    items: [
      { label: 'Demand Prediction', path: '/analytics/demand', icon: TrendingUp, badge: 'AI' },
      { label: 'Dynamic Pricing', path: '/analytics/pricing', icon: Zap },
      { label: 'Driver Matching', path: '/analytics/matching', icon: Users },
      { label: 'ML Model Analytics', path: '/analytics/models', icon: Cpu },
    ],
  },
  {
    id: 'admin',
    label: 'Admin Operations',
    items: [
      { label: 'Admin Analytics', path: '/admin/analytics', icon: ShieldCheck },
      { label: 'Passengers', path: '/admin/passengers', icon: User },
      { label: 'Drivers', path: '/admin/drivers', icon: Car },
      { label: 'Rides', path: '/admin/rides', icon: Route },
    ],
  },
  {
    id: 'system',
    label: 'Workspace',
    items: [
      { label: 'Notifications', path: '/notifications', icon: Bell },
      { label: 'Profile', path: '/profile', icon: User },
      { label: 'Settings', path: '/settings', icon: Settings },
      { label: 'Design System', path: '/design-system', icon: Compass },
    ],
  },
];

export const ROUTE_META = {
  '/dashboard': { title: 'Dashboard', section: 'Overview' },
  '/admin/reports': { title: 'Reports & Exports', section: 'Overview' },
  '/passenger/book': { title: 'Book a Ride', section: 'Passenger' },
  '/passenger/history': { title: 'Ride History', section: 'Passenger' },
  '/driver/dashboard': { title: 'Driver Console', section: 'Driver' },
  '/driver/tracking': { title: 'Live Tracking (Sim)', section: 'Driver' },
  '/analytics/demand': { title: 'Demand Prediction', section: 'AI Intelligence' },
  '/analytics/pricing': { title: 'Dynamic Pricing', section: 'AI Intelligence' },
  '/analytics/matching': { title: 'Driver Matching', section: 'AI Intelligence' },
  '/analytics/models': { title: 'ML Model Analytics', section: 'AI Intelligence' },
  '/admin/analytics': { title: 'Admin Analytics', section: 'Admin Operations' },
  '/admin/passengers': { title: 'Passenger Management', section: 'Admin Operations' },
  '/admin/drivers': { title: 'Driver Management', section: 'Admin Operations' },
  '/admin/rides': { title: 'Ride Management', section: 'Admin Operations' },
  '/notifications': { title: 'Notifications', section: 'Workspace' },
  '/profile': { title: 'User Profile', section: 'Workspace' },
  '/settings': { title: 'Settings', section: 'Workspace' },
  '/design-system': { title: 'Design System', section: 'Workspace' },
};
