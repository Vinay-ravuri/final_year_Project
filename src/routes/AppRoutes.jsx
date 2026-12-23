import { Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/layouts/AppLayout';
import { LandingPage } from '@/pages/LandingPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { MainDashboardPage } from '@/pages/admin/MainDashboardPage';
import { AdminAnalyticsPage } from '@/pages/admin/AdminAnalyticsPage';
import { PassengerManagementPage } from '@/pages/admin/PassengerManagementPage';
import { DriverManagementPage } from '@/pages/admin/DriverManagementPage';
import { RideManagementPage } from '@/pages/admin/RideManagementPage';
import { ReportsPage } from '@/pages/admin/ReportsPage';
import { DesignSystemPage } from '@/pages/admin/DesignSystemPage';
import { PassengerBookingPage } from '@/pages/passenger/PassengerBookingPage';
import { PassengerHistoryPage } from '@/pages/passenger/PassengerHistoryPage';
import { DriverDashboardPage } from '@/pages/driver/DriverDashboardPage';
import { DriverTrackingPage } from '@/pages/driver/DriverTrackingPage';
import { DemandPredictionPage } from '@/pages/analytics/DemandPredictionPage';
import { DynamicPricingPage } from '@/pages/analytics/DynamicPricingPage';
import { DriverMatchingPage } from '@/pages/analytics/DriverMatchingPage';
import { MLModelAnalyticsPage } from '@/pages/analytics/MLModelAnalyticsPage';
import { NotificationsPage } from '@/pages/NotificationsPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { SettingsPage } from '@/pages/SettingsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function AppRoutes() {
  return (
    <Routes>
      {/* Public cinematic landing page */}
      <Route path="/" element={<LandingPage />} />

      {/* Split-screen demo authentication */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Authenticated application shell */}
      <Route element={<AppLayout />}>
        {/* Overview */}
        <Route path="/dashboard" element={<MainDashboardPage />} />
        <Route path="/admin/reports" element={<ReportsPage />} />

        {/* Passenger module */}
        <Route path="/passenger/book" element={<PassengerBookingPage />} />
        <Route path="/passenger/history" element={<PassengerHistoryPage />} />

        {/* Driver module */}
        <Route path="/driver/dashboard" element={<DriverDashboardPage />} />
        <Route path="/driver/tracking" element={<DriverTrackingPage />} />

        {/* AI Intelligence Center */}
        <Route path="/analytics/demand" element={<DemandPredictionPage />} />
        <Route path="/analytics/pricing" element={<DynamicPricingPage />} />
        <Route path="/analytics/matching" element={<DriverMatchingPage />} />
        <Route path="/analytics/models" element={<MLModelAnalyticsPage />} />

        {/* Admin Operations */}
        <Route path="/admin/analytics" element={<AdminAnalyticsPage />} />
        <Route path="/admin/passengers" element={<PassengerManagementPage />} />
        <Route path="/admin/drivers" element={<DriverManagementPage />} />
        <Route path="/admin/rides" element={<RideManagementPage />} />

        {/* Workspace & Supporting Pages */}
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/design-system" element={<DesignSystemPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
