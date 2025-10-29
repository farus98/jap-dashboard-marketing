'use client';

import AuthGuard from '@/components/templates/auth/AuthGuard';
import {useSidebar} from '@/context/SidebarContext';
import AppHeader from '@/components/templates/layout/menu/AppHeader';
import SideNavMenu from '@/components/templates/layout/menu/SidebarNav';
import Backdrop from '@/components/templates/layout/Backdrop';
import React from 'react';

export default function AdminLayout({children}: {children: React.ReactNode}) {
  const {isExpanded, isHovered, isMobileOpen} = useSidebar();

  // Dynamic class for main content margin based on sidebar state
  const mainContentMargin = isMobileOpen
    ? 'ml-0'
    : isExpanded || isHovered
    ? 'lg:ml-[220px]'
    : 'lg:ml-[50px]';

  return (
    <>
      <AuthGuard />
      <div className="min-h-screen xl:flex">
        {/* Sidebar and Backdrop */}
        <SideNavMenu />
        <Backdrop />
        {/* Main Content Area */}
        <div
          className={`flex-1 transition-all  duration-300 ease-in-out ${mainContentMargin}`}
        >
          {/* Header */}
          <AppHeader />
          {/* Page Content */}
          <div className="p-4 mx-auto max-w-screen-2xl md:p-6">{children}</div>
        </div>
      </div>
    </>
  );
}
