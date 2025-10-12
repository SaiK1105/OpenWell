import React from 'react';
import { Page, Theme } from '../types';
import { UserIcon, SunIcon, MoonIcon } from './icons/Icons';

interface HeaderProps {
    currentPage: Page;
    setCurrentPage: (page: Page) => void;
    theme: Theme;
    onToggleTheme: () => void;
}

const pageTitles: Record<Page, string> = {
    dashboard: 'Dashboard',
    'ai-chat': 'AI Companion Chat',
    resources: 'Resource Hub',
    booking: 'Book a Session with a Counselor',
    forum: 'Peer Support Forum',
    profile: 'User Profile',
    assessments: 'Mental Wellness Assessments',
    'counselor-profile': 'Counselor Profile',
    'dass-21-assessment': 'DASS-21 Assessment',
    'dass-21-result': 'Assessment Results',
    'manage-counselors': 'Manage Counselors',
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage, theme, onToggleTheme }) => {
    return (
        <header className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-200">{pageTitles[currentPage]}</h1>
            <div className="flex items-center gap-2">
                <button
                    onClick={onToggleTheme}
                    className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                    aria-label="Toggle theme"
                >
                    {theme === 'light' ? <MoonIcon /> : <SunIcon />}
                </button>
                <button 
                    onClick={() => setCurrentPage('profile')}
                    className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                    aria-label="Open user profile"
                >
                    <UserIcon />
                </button>
            </div>
        </header>
    );
};

export default Header;