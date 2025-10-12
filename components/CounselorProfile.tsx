import React from 'react';
import { Counselor } from '../types';
import { BackIcon } from './icons/Icons';

interface CounselorProfileProps {
  counselor: Counselor;
  onBack: () => void;
  onBookSession: (counselor: Counselor) => void;
}

const CounselorProfile: React.FC<CounselorProfileProps> = ({ counselor, onBack, onBookSession }) => {
  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
        <div className="mb-4">
            <button 
                onClick={onBack}
                className="flex items-center gap-2 text-slate-600 font-semibold hover:text-sky-600 transition-colors"
            >
                <BackIcon />
                Back to All Counselors
            </button>
        </div>

      <div className="bg-white p-8 rounded-xl shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1 flex flex-col items-center text-center">
                <img 
                src={counselor.imageUrl} 
                alt={counselor.name} 
                className="w-40 h-40 rounded-full border-4 border-sky-200 object-cover mb-4"
                />
                <h2 className="text-2xl font-bold text-slate-800">{counselor.name}</h2>
                <p className="text-sky-600 font-semibold mt-1">{counselor.specialty}</p>

                <button 
                    onClick={() => onBookSession(counselor)}
                    className="mt-6 w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-sky-700 transition-colors"
                >
                    Book a Session
                </button>
            </div>
            <div className="md:col-span-2">
                <div className="mb-6">
                    <h3 className="text-lg font-bold text-slate-700 mb-2 border-b pb-2">About</h3>
                    <p className="text-slate-600 leading-relaxed">{counselor.bio}</p>
                </div>

                <div className="mb-6">
                    <h3 className="text-lg font-bold text-slate-700 mb-3 border-b pb-2">Qualifications</h3>
                    <ul className="list-disc list-inside space-y-2 text-slate-600">
                        {counselor.qualifications.map((q, index) => <li key={index}>{q}</li>)}
                    </ul>
                </div>
                
                <div>
                    <h3 className="text-lg font-bold text-slate-700 mb-3 border-b pb-2">Languages</h3>
                    <div className="flex flex-wrap gap-2">
                        {counselor.languages.map((lang, index) => (
                            <span key={index} className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm font-medium">
                                {lang}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CounselorProfile;