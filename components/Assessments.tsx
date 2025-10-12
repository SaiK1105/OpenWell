// components/Assessments.tsx

import React from 'react';
import { Page } from '../types';
import { AssessmentIcon, ChatIcon } from './icons/Icons';

interface AssessmentsProps {
    setActivePage: (page: Page) => void;
    onStartChat: (prompt: string) => void;
}

const AssessmentCard: React.FC<{
    title: string;
    description: string;
    buttonText: string;
    icon: React.ReactNode;
    onClick: () => void;
    disabled?: boolean;
}> = ({ title, description, buttonText, icon, onClick, disabled = false }) => (
    <div className="bg-white p-6 rounded-xl shadow-md flex flex-col">
        <div className="flex items-start gap-4">
            <div className="bg-sky-100 text-sky-600 rounded-full p-3 w-max">
                {icon}
            </div>
            <div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{title}</h3>
                <p className="text-slate-600 mb-4 flex-grow">{description}</p>
            </div>
        </div>
        <button 
            onClick={onClick} 
            disabled={disabled}
            className="mt-auto w-full bg-sky-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
        >
            {buttonText}
        </button>
    </div>
);


const Assessments: React.FC<AssessmentsProps> = ({ setActivePage, onStartChat }) => {
  return (
    <div className="animate-fade-in space-y-8">
        <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Screening & Guided Assessments</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AssessmentCard
                    title="Mandatory DASS-21 Screening"
                    description="This is a confidential assessment to help you understand your emotional well-being over the last week. It is a required step for all students."
                    buttonText="Start Assessment"
                    icon={<AssessmentIcon />}
                    onClick={() => setActivePage('dass-21-assessment')}
                />
                <AssessmentCard
                    title="AI-Guided Self-Assessments"
                    description="Talk with our AI Companion to explore your feelings through guided conversations based on PHQ-9 (depression) and GAD-7 (anxiety)."
                    buttonText="Chat with AI Companion"
                    icon={<ChatIcon className="w-8 h-8"/>}
                    onClick={() => setActivePage('ai-chat')}
                />
            </div>
        </div>

        <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Explore Other Assessments</h2>
            <div className="p-6 bg-white rounded-xl shadow-md">
                 <p className="text-slate-600">
                    Use our AI Companion to explore insights into areas like stress management, sleep quality, and more.
                 </p>
                 <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <button onClick={() => onStartChat("I'd like to talk about how I'm handling stress.")} className="p-4 bg-slate-100 rounded-lg text-slate-700 font-semibold hover:bg-sky-100 hover:text-sky-700 transition">Stress Test</button>
                    <button onClick={() => onStartChat("Can we talk about my sleep quality?")} className="p-4 bg-slate-100 rounded-lg text-slate-700 font-semibold hover:bg-sky-100 hover:text-sky-700 transition">Sleep Quality</button>
                    <button onClick={() => onStartChat("I want to explore my feelings about social situations.")} className="p-4 bg-slate-100 rounded-lg text-slate-700 font-semibold hover:bg-sky-100 hover:text-sky-700 transition">Social Anxiety</button>
                    <button onClick={() => onStartChat("Can you guide me through a mindfulness exercise?")} className="p-4 bg-slate-100 rounded-lg text-slate-700 font-semibold hover:bg-sky-100 hover:text-sky-700 transition">Mindfulness</button>
                 </div>
            </div>
        </div>
    </div>
  );
};

export default Assessments;