import { createContext, useContext, useMemo, useState } from 'react';
import { demoNotifications, demoUser } from '@/data/mockFoundation';
import { INITIAL_RIDES } from '@/data/mockRides';
import { MANAGED_PASSENGERS } from '@/data/mockPassengers';
import { MANAGED_DRIVERS } from '@/data/mockDrivers';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(demoNotifications);
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState(demoUser);
  const [rides, setRides] = useState(INITIAL_RIDES);
  const [passengers, setPassengers] = useState(MANAGED_PASSENGERS);
  const [drivers, setDrivers] = useState(MANAGED_DRIVERS);
  const [driverOnline, setDriverOnline] = useState(true);
  const [activeBooking, setActiveBooking] = useState(null);

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.read).length,
    [notifications]
  );

  const addNotification = (title, description, category = 'system') => {
    setNotifications((prev) => [
      {
        id: `ntf-${Date.now()}`,
        title,
        description,
        time: 'Just now',
        category,
        read: false,
      },
      ...prev,
    ]);
  };

  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const addDemoRide = (ride) => {
    setRides((prev) => [ride, ...prev]);
    setActiveBooking(ride);
    addNotification(
      `Demo Booking Confirmed (${ride.id})`,
      `${ride.vehicle} from ${ride.pickup} to ${ride.destination} · ₹${ride.fare}`,
      'info'
    );
  };

  const updateUserProfile = (patch) => {
    setUser((prev) => ({ ...prev, ...patch }));
  };

  const switchDemoRole = (role) => {
    setUser((prev) => ({
      ...prev,
      role,
    }));
  };

  const updatePassengerStatus = (id, status) => {
    setPassengers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status } : p))
    );
  };

  const updateDriverStatus = (id, status) => {
    setDrivers((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status } : d))
    );
  };

  const value = useMemo(
    () => ({
      sidebarCollapsed,
      setSidebarCollapsed,
      toggleSidebar: () => setSidebarCollapsed((prev) => !prev),
      mobileMenuOpen,
      setMobileMenuOpen,
      notifications,
      unreadCount,
      addNotification,
      markNotificationRead,
      markAllNotificationsRead,
      clearNotifications,
      searchQuery,
      setSearchQuery,
      user,
      updateUserProfile,
      switchDemoRole,
      rides,
      addDemoRide,
      activeBooking,
      setActiveBooking,
      passengers,
      updatePassengerStatus,
      drivers,
      updateDriverStatus,
      driverOnline,
      setDriverOnline,
    }),
    [
      sidebarCollapsed,
      mobileMenuOpen,
      notifications,
      unreadCount,
      searchQuery,
      user,
      rides,
      activeBooking,
      passengers,
      drivers,
      driverOnline,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used inside an AppProvider');
  }
  return context;
}
