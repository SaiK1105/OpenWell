import React, { useState } from 'react';
import { Counselor } from '../types';
import { SearchIcon } from './icons/Icons';

const CounselorCard: React.FC<{ 
    counselor: Counselor, 
    onViewProfile: (counselor: Counselor) => void,
    onBookSession: (counselor: Counselor) => void,
}> = ({ counselor, onViewProfile, onBookSession }) => (
    <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <img src={counselor.imageUrl} alt={counselor.name} className="w-24 h-24 rounded-full mb-4 border-4 border-slate-100" />
        <h3 className="text-lg font-bold text-slate-800">{counselor.name}</h3>
        <p className="text-slate-500 text-sm mb-4 flex-grow">{counselor.specialty}</p>
        <div className="mt-auto w-full pt-4 border-t grid grid-cols-1 gap-2">
            <button 
                onClick={() => onViewProfile(counselor)}
                className="w-full bg-slate-100 text-slate-800 font-bold py-2 px-4 rounded-lg hover:bg-slate-200 transition-colors"
            >
                View Profile
            </button>
            <button 
                onClick={() => onBookSession(counselor)}
                className="w-full bg-sky-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-700 transition-colors"
            >
                Book Session
            </button>
        </div>
    </div>
);

interface BookingProps {
    counselors: Counselor[];
    onSelectCounselor: (counselor: Counselor) => void;
    onBookSession: (counselor: Counselor) => void;
}

const Booking: React.FC<BookingProps> = ({ counselors, onSelectCounselor, onBookSession }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCounselors = counselors.filter(counselor =>
        counselor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        counselor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="animate-fade-in">
        <div className="mb-6">
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <SearchIcon className="text-slate-400" />
                </div>
                <input
                    type="text"
                    placeholder="Search by name or specialty..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
            </div>
        </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredCounselors.length > 0 ? filteredCounselors.map(counselor => (
                <CounselorCard 
                    key={counselor.id} 
                    counselor={counselor} 
                    onViewProfile={onSelectCounselor}
                    onBookSession={onBookSession}
                />
            )) : (
                <p className="text-slate-600 col-span-full text-center">No counselors match your search.</p>
            )}
        </div>
    </div>
  );
};

export default Booking;