
import React, { useState } from 'react';
import { RESOURCES } from '../constants';
import { ResourceType } from '../types';
import { ArticleIcon, VideoIcon, AudioIcon } from './icons/Icons';

const ResourceCard: React.FC<{ resource: typeof RESOURCES[0] }> = ({ resource }) => {
    const getIcon = () => {
        switch(resource.type) {
            case 'article': return <ArticleIcon />;
            case 'video': return <VideoIcon />;
            case 'audio': return <AudioIcon />;
        }
    }
    return (
        <a href={resource.link} target="_blank" rel="noopener noreferrer" className="block bg-white p-6 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-start gap-4">
                <div className="bg-emerald-100 text-emerald-600 rounded-full p-3">
                    {getIcon()}
                </div>
                <div>
                    <span className="text-sm font-medium text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full">{resource.type}</span>
                    <h3 className="text-lg font-bold text-slate-800 mt-2 mb-2">{resource.title}</h3>
                    <p className="text-slate-600">{resource.description}</p>
                </div>
            </div>
        </a>
    );
}

const Resources: React.FC = () => {
    const [filter, setFilter] = useState<ResourceType | 'all'>('all');

    const filteredResources = filter === 'all' ? RESOURCES : RESOURCES.filter(r => r.type === filter);
    
    const filters: {id: ResourceType | 'all', label: string}[] = [
        {id: 'all', label: 'All'},
        {id: 'article', label: 'Articles'},
        {id: 'video', label: 'Videos'},
        {id: 'audio', label: 'Audio'}
    ];

  return (
    <div className="animate-fade-in">
        <div className="mb-6 flex flex-wrap gap-2">
            {filters.map(f => (
                 <button 
                 key={f.id}
                 onClick={() => setFilter(f.id)}
                 className={`px-4 py-2 rounded-full font-semibold text-sm transition-colors ${
                     filter === f.id 
                     ? 'bg-sky-600 text-white' 
                     : 'bg-white text-slate-700 hover:bg-slate-100'
                 }`}
             >
                 {f.label}
             </button>
            ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map(resource => (
                <ResourceCard key={resource.id} resource={resource} />
            ))}
        </div>
    </div>
  );
};

export default Resources;
