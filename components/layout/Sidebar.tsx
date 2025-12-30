'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  FileText,
  Settings,
  LogOut 
} from 'lucide-react';

interface SidebarProps {
  userRole: 'ADMIN' | 'B2B' | 'B2C';
}

export default function Sidebar({ userRole }: SidebarProps) {
  const pathname = usePathname();

  const adminLinks = [
    { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/admin/products', icon: Package, label: 'Products' },
    { href: '/admin/orders', icon: ShoppingCart, label: 'Orders' },
    { href: '/admin/users', icon: Users, label: 'Users' },
    { href: '/admin/quotes', icon: FileText, label: 'Quotes' },
    { href: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  const b2bLinks = [
    { href: '/b2b/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/b2b/orders', icon: ShoppingCart, label: 'My Orders' },
    { href: '/b2b/quotes', icon: FileText, label: 'Quotes' },
    { href: '/products', icon: Package, label: 'Browse Products' },
    { href: '/b2b/settings', icon: Settings, label: 'Settings' },
  ];

  const links = userRole === 'ADMIN' ? adminLinks : b2bLinks;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <div className="p-6">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
          {userRole === 'ADMIN' ? 'Admin Panel' : 'B2B Portal'}
        </h2>
        <nav className="space-y-1">
          {links.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <button className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition w-full">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
