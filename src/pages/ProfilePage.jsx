import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Shield, User } from 'lucide-react';
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  PageHeader,
} from '@/components/common';
import { useAppContext } from '@/context/AppContext';

export function ProfilePage() {
  const { user, updateUserProfile } = useAppContext();
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    city: user.city,
    role: user.role,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (event) => {
    event.preventDefault();
    updateUserProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="User Profile"
        subtitle="Manage your local demo account details and display preferences."
        breadcrumbs={[{ label: 'Workspace', to: '/dashboard' }, { label: 'Profile' }]}
        badge={<Badge tone="cyan">Demo Profile</Badge>}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-4">
          <CardContent className="flex flex-col items-center text-center py-8 px-6">
            <Avatar name={user.name} size="lg" className="h-16 w-16 text-lg" />
            <h2 className="mt-4 font-display text-lg font-extrabold" style={{ color: 'var(--text-primary)' }}>
              {user.name}
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {user.email}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <Badge tone="primary">{user.role}</Badge>
              <Badge tone="teal">{user.city}</Badge>
            </div>
            <p className="mt-5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
              Changes persist in React state for the current session only.
            </p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-8">
          <CardHeader>
            <div>
              <CardTitle>Edit Profile Details</CardTitle>
              <CardDescription>Updates reflect instantly in the top navigation bar</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                leftIcon={<User className="h-4 w-4" />}
              />
              <Input
                label="Email Address"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                leftIcon={<Mail className="h-4 w-4" />}
              />
              <Input
                label="Primary City"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                leftIcon={<MapPin className="h-4 w-4" />}
              />
              <Input
                label="Workspace Role"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                leftIcon={<Shield className="h-4 w-4" />}
              />

              <div className="sm:col-span-2 flex items-center justify-between pt-2">
                {saved ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-500">
                    <CheckCircle2 className="h-4 w-4" /> Profile updated (demo)
                  </span>
                ) : (
                  <span />
                )}
                <Button type="submit">Save Changes</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
