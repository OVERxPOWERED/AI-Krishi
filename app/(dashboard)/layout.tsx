'use client';

import BottomNav from '@/app/components/ui/BottomNav';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="app-shell">
      <div className="app-content">
        {children}
      </div>
      <BottomNav />
    </div>
  );
}
