import { Bell, CheckCheck, Sparkles, Trash2 } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  PageHeader,
} from '@/components/common';
import { useAppContext } from '@/context/AppContext';

export function NotificationsPage() {
  const {
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications,
  } = useAppContext();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications Center"
        subtitle="Booking updates, driver alerts, and platform status advisories."
        breadcrumbs={[{ label: 'Workspace', to: '/dashboard' }, { label: 'Notifications' }]}
        badge={<Badge tone={unreadCount > 0 ? 'primary' : 'neutral'}>{unreadCount} Unread</Badge>}
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={markAllNotificationsRead}
              disabled={unreadCount === 0}
              leftIcon={<CheckCheck className="h-4 w-4" />}
            >
              Mark All Read
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearNotifications}
              disabled={notifications.length === 0}
              leftIcon={<Trash2 className="h-4 w-4" />}
            >
              Clear All
            </Button>
          </div>
        }
      />

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
            <CardTitle>Activity Feed ({notifications.length})</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {notifications.length === 0 ? (
            <div className="p-8">
              <EmptyState
                title="No notifications"
                description="All alerts have been cleared. New demo bookings or accepted rides will appear here."
              />
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  onClick={() => markNotificationRead(item.id)}
                  className="flex items-start justify-between gap-4 px-5 py-4 transition-colors hover:bg-[var(--bg-surface-subtle)]/50 cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor:
                          item.category === 'ai'
                            ? 'var(--accent-secondary-soft)'
                            : 'var(--accent-primary-soft)',
                        color:
                          item.category === 'ai'
                            ? 'var(--accent-secondary)'
                            : 'var(--accent-primary)',
                      }}
                    >
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                          {item.title}
                        </p>
                        {!item.read && (
                          <Badge tone="primary" size="xs" dot>
                            New
                          </Badge>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {item.description}
                      </p>
                      <p className="mt-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {item.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
