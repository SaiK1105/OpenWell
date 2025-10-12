import React from 'react';
import { Page } from '../types';
import { HomeIcon, ChatIcon, ResourcesIcon, BookingIcon, ForumIcon, SIHIcon, ClipboardListIcon, LogoutIcon, UsersIcon } from './icons/Icons';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage, onLogout }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <HomeIcon /> },
    { id: 'assessments', label: 'Assessments', icon: <ClipboardListIcon /> },
    { id: 'ai-chat', label: 'AI Companion', icon: <ChatIcon /> },
    { id: 'resources', label: 'Resources', icon: <ResourcesIcon /> },
    { id: 'booking', label: 'Book a Counselor', icon: <BookingIcon /> },
    { id: 'forum', label: 'Peer Forum', icon: <ForumIcon /> },
    { id: 'manage-counselors', label: 'Manage Counselors', icon: <UsersIcon /> },
  ];

  return (
    <nav className="hidden md:flex flex-col w-64 bg-white dark:bg-slate-900 shadow-lg transition-colors">
      <div className="flex items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800">
        <SIHIcon className="h-10 w-10 mr-2 text-sky-600 dark:text-sky-500"/>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Open<span className="text-sky-600 dark:text-sky-500">WELL</span></h1>
      </div>
      <ul className="flex-1 px-4 py-6">
        {navItems.map((item) => (
          <li key={item.id} className="mb-2">
            <button
              onClick={() => setCurrentPage(item.id as Page)}
              className={`w-full flex items-center p-3 rounded-lg transition-colors duration-200 ${
                currentPage === item.id
                  ? 'bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300 font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <span className="mr-4">{item.icon}</span>
              {item.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="px-4 py-4 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={onLogout}
          className="w-full flex items-center p-3 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-700 dark:hover:text-red-400 transition-colors duration-200"
        >
          <span className="mr-4"><LogoutIcon /></span>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;