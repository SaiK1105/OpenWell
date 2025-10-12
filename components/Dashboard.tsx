import React, { useState } from 'react';
import { Page, User } from '../types';
import { ChatIcon, ResourcesIcon, BookingIcon, AssessmentIcon, ArticleIcon, VideoIcon } from './icons/Icons';

interface DashboardProps {
    setActivePage: (page: Page) => void;
    currentUser: User;
}

const ActionCard: React.FC<{ title: string; description: string; icon: React.ReactNode; onClick: () => void }> = ({ title, description, icon, onClick }) => (
    <button onClick={onClick} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-left w-full h-full flex flex-col">
        <div className="bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400 rounded-full p-3 w-max mb-4">
            {icon}
        </div>
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">{title}</h3>
        <p className="text-slate-600 dark:text-slate-400 flex-grow">{description}</p>
    </button>
);

const QuickHelpCard: React.FC<{ title: string; description: string; icon: React.ReactNode; onClick: () => void }> = ({ title, description, icon, onClick }) => (
    <button onClick={onClick} className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-md hover:shadow-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-300 text-left w-full flex items-center">
        <div className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-lg p-3 mr-4">
            {icon}
        </div>
        <div>
            <h4 className="font-bold text-slate-800 dark:text-slate-200">{title}</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
    </button>
);

const MoodCheckin: React.FC = () => {
    const [selection, setSelection] = useState<string | null>(null);

    const moods = [
        { mood: 'Great', emoji: '😄' },
        { mood: 'Good', emoji: '🙂' },
        { mood: 'Okay', emoji: '😐' },
        { mood: 'Bad', emoji: '😟' },
        { mood: 'Awful', emoji: '😢' },
    ];

    const handleMoodSelect = (mood: string) => {
        setSelection(mood);
        setTimeout(() => setSelection(null), 3000); 
    };

    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
            {selection ? (
                <div className="text-center transition-all duration-300 h-[88px] flex flex-col justify-center">
                    <p className="text-slate-700 dark:text-slate-300 font-semibold">Thanks for sharing!</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Remember to be kind to yourself today.</p>
                </div>
            ) : (
                <>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4 text-center">Quick Mood Check-in</h3>
                    <div className="flex justify-around items-center">
                        {moods.map(({ mood, emoji }) => (
                            <button
                                key={mood}
                                onClick={() => handleMoodSelect(mood)}
                                className="text-center group focus:outline-none focus:ring-2 focus:ring-sky-500 rounded-full"
                                aria-label={`Select mood: ${mood}`}
                            >
                                <div className="text-4xl group-hover:scale-125 transition-transform duration-200">{emoji}</div>
                                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium group-hover:text-sky-600 dark:group-hover:text-sky-400">{mood}</span>
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}


const Dashboard: React.FC<DashboardProps> = ({ setActivePage, currentUser }) => {
  return (
    <div className="animate-fade-in">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-md mb-8">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-2">Welcome, {currentUser.id}</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">Your confidential space for mental wellness. How are you feeling today?</p>
        </div>

        <div className="mb-8">
            <MoodCheckin />
        </div>

        <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4">Feeling Stressed or Anxious?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <QuickHelpCard
                    title="5-Min Breathing Exercise"
                    description="Quickly calm your mind and body."
                    icon={<VideoIcon />}
                    onClick={() => setActivePage('resources')}
                />
                <QuickHelpCard
                    title="Managing Exam Anxiety"
                    description="A guide to stay focused and calm."
                    icon={<ArticleIcon />}
                    onClick={() => setActivePage('resources')}
                />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ActionCard 
                title="Mandatory Assessment"
                description="Take a quick, confidential assessment to understand your current mental well-being."
                icon={<AssessmentIcon />}
                onClick={() => setActivePage('assessments')}
            />
            <ActionCard 
                title="Talk to AI Companion"
                description="Chat with our supportive AI for guidance and a listening ear, anytime you need."
                icon={<ChatIcon />}
                onClick={() => setActivePage('ai-chat')}
            />
            <ActionCard 
                title="Browse Resources"
                description="Explore articles, videos, and audio sessions to learn coping strategies."
                icon={<ResourcesIcon />}
                onClick={() => setActivePage('resources')}
            />
            <ActionCard 
                title="Book a Counselor"
                description="Schedule a confidential session with a professional counselor."
                icon={<BookingIcon />}
                onClick={() => setActivePage('booking')}
            />
        </div>
    </div>
  );
};

export default Dashboard;