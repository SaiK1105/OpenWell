import React, { useState } from 'react';
import { Counselor } from '../types';
import { TrashIcon, UserIcon } from './icons/Icons';

interface ManageCounselorsProps {
    counselors: Counselor[];
    onAddCounselor: (counselor: Omit<Counselor, 'id'>) => void;
    onRemoveCounselor: (counselorId: number) => void;
}

const ManageCounselors: React.FC<ManageCounselorsProps> = ({ counselors, onAddCounselor, onRemoveCounselor }) => {
    const [formState, setFormState] = useState({
        name: '',
        specialty: '',
        imageUrl: '',
        bio: '',
        qualifications: '',
        languages: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newCounselor = {
            ...formState,
            qualifications: formState.qualifications.split(',').map(q => q.trim()),
            languages: formState.languages.split(',').map(l => l.trim()),
        };
        onAddCounselor(newCounselor);
        // Reset form
        setFormState({ name: '', specialty: '', imageUrl: '', bio: '', qualifications: '', languages: '' });
    };
    
    return (
        <div className="animate-fade-in max-w-4xl mx-auto space-y-8">
            {/* Add Counselor Form */}
            <div className="bg-white p-8 rounded-xl shadow-md">
                <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b pb-4">Add a New Counselor</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-700">Full Name</label>
                            <input type="text" name="name" id="name" value={formState.name} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500"/>
                        </div>
                        <div>
                            <label htmlFor="specialty" className="block text-sm font-medium text-slate-700">Specialty</label>
                            <input type="text" name="specialty" id="specialty" value={formState.specialty} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500"/>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="imageUrl" className="block text-sm font-medium text-slate-700">Image URL</label>
                        <input type="url" name="imageUrl" id="imageUrl" value={formState.imageUrl} onChange={handleInputChange} placeholder="https://picsum.photos/seed/example/200/200" required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500"/>
                    </div>
                    <div>
                        <label htmlFor="bio" className="block text-sm font-medium text-slate-700">Biography</label>
                        <textarea name="bio" id="bio" value={formState.bio} onChange={handleInputChange} required rows={4} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500"></textarea>
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="qualifications" className="block text-sm font-medium text-slate-700">Qualifications</label>
                            <input type="text" name="qualifications" id="qualifications" value={formState.qualifications} onChange={handleInputChange} placeholder="Comma, separated, values" required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500"/>
                        </div>
                        <div>
                            <label htmlFor="languages" className="block text-sm font-medium text-slate-700">Languages</label>
                            <input type="text" name="languages" id="languages" value={formState.languages} onChange={handleInputChange} placeholder="Comma, separated, values" required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500"/>
                        </div>
                    </div>
                    <div className="text-right">
                         <button type="submit" className="bg-sky-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-sky-700 transition-colors">
                            Add Counselor
                        </button>
                    </div>
                </form>
            </div>
            {/* Existing Counselors List */}
            <div className="bg-white p-8 rounded-xl shadow-md">
                <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b pb-4">Current Counselors</h2>
                <div className="space-y-4">
                    {counselors.map(counselor => (
                        <div key={counselor.id} className="flex items-center justify-between p-4 rounded-lg bg-slate-50 border">
                           <div className="flex items-center gap-4">
                                <img src={counselor.imageUrl} alt={counselor.name} className="w-12 h-12 rounded-full"/>
                                <div>
                                    <p className="font-bold text-slate-800">{counselor.name}</p>
                                    <p className="text-sm text-slate-600">{counselor.specialty}</p>
                                </div>
                           </div>
                           <button onClick={() => onRemoveCounselor(counselor.id)} className="p-2 text-red-500 hover:bg-red-100 rounded-full transition-colors">
                                <TrashIcon />
                           </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ManageCounselors;
