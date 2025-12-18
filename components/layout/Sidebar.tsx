// components/layout/Sidebar.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    MdOutlineSettings,
    MdOutlineDashboard,
    MdOutlineRequestQuote,
    MdOutlineInsertChart,
    MdOutlineGroups,
    MdCloudUpload,
    MdStorage
} from "react-icons/md";

import {
    ChevronLeftIcon,
    ChevronRightIcon
} from '@heroicons/react/24/outline';
import ICELogo from '@/features/ui/ice-logo';

export default function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);

    const menuItems = [
        { name: 'Dashboard', href: '/dashboard', icon: MdOutlineDashboard },
        // {
        //     name: 'Search',
        //     href: '/search',
        //     icon: MdOutlineSearch,
        // },
        { name: 'Quotes', href: '/quotes', icon: MdOutlineRequestQuote },
        // { name: 'Drawing', href: '/drawing', icon: MdOutlineDraw },
        // { name: 'Manage', href: '/manager', icon: MdOutlineWorkHistory },
        { name: 'Report', href: '/report', icon: MdOutlineInsertChart },
        { name: 'User Management', href: '/user-management', icon: MdOutlineGroups },
        { name: 'Master Data', href: '/master-data', icon: MdCloudUpload},
        { name: 'Cost Materials Database', href: '/master-data', icon:  MdStorage},
        { name: 'Settings', href: '/settings', icon: MdOutlineSettings },
    ];

    return (
        <div className={`flex bg-gray-800 text-white transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
            <div className="flex flex-col flex-1">
                {/* Collapse Button */}
                <div className="flex justify-end p-4">
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="p-2 rounded-lg hover:bg-gray-700 focus:outline-none"
                    >
                        {collapsed ? (
                            <ChevronRightIcon className="h-5 w-5" />
                        ) : (
                            <ChevronLeftIcon className="h-5 w-5" />
                        )}
                    </button>
                </div>

                {collapsed ? (
                    <div className="flex items-center justify-center h-20">
                        <ICELogo collapsed={collapsed} />
                    </div>
                ) : (
                    <Link
                        className="mb-2 flex h-20 items-end justify-start rounded-md bg-blue-800 p-4 md:h-40"
                        href="/"
                    >
                        <div className="w-32 text-white md:w-40">
                            <ICELogo collapsed={collapsed} />
                        </div>
                    </Link>
                )}

                {/* Menu Items */}
                <nav className="flex-1 px-3">
                    <ul className="space-y-2">
                        {menuItems.map((item) => (
                            <li key={item.name}>
                                <Link
                                    href={item.href}
                                    className={`flex items-center p-3 rounded-lg hover:bg-gray-700 transition-colors ${collapsed ? 'justify-center' : ''
                                        }`}
                                    onClick={() => setCollapsed(true)}
                                >
                                    <item.icon className="h-6 w-6 flex-shrink-0" />
                                    {!collapsed && (
                                        <span className="ml-3">{item.name}</span>
                                    )}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </div>
    );
}