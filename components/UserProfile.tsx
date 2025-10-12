import React, { useState } from 'react';
import { User } from '../types';

interface UserProfileProps {
    currentUser: User;
}

const UserProfile: React.FC<UserProfileProps> = ({ currentUser }) => {
  const [name, setName] = useState(`Student ${currentUser.id}`);
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(name);

  const handleEdit = () => {
    setTempName(name);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };
  
  const handleSave = () => {
    setName(tempName);
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-md">
        <div className="flex flex-col items-center">
          <div className="relative mb-4">
            <img 
              src={`https://picsum.photos/seed/${currentUser.id}/128/128`}
              alt="Profile" 
              className="w-32 h-32 rounded-full border-4 border-sky-200 object-cover"
            />
          </div>
          
          <div className="w-full text-center">
            <h2 className="text-3xl font-bold text-slate-800">{name}</h2>
            <p className="text-slate-500 mt-1">Unique User ID: {currentUser.id}</p>
          </div>

          <div className="mt-8 w-full">
            <div className="text-left">
              <h3 className="text-lg font-semibold text-slate-700 mb-4 border-b pb-2">User Information</h3>
              <div className="space-y-4">
                 <div>
                    <label htmlFor="displayName" className="block text-sm font-medium text-slate-600">Display Name</label>
                    <input
                      id="displayName"
                      type="text"
                      value={isEditing ? tempName : name}
                      onChange={(e) => setTempName(e.target.value)}
                      disabled={!isEditing}
                      className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed"
                    />
                 </div>
                 <div>
                    <label htmlFor="emailOrPhone" className="block text-sm font-medium text-slate-600">Registered Email / Phone</label>
                    <input
                      id="emailOrPhone"
                      type="text"
                      value={currentUser.emailOrPhone}
                      disabled
                      className="mt-1 block w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-md shadow-sm text-slate-500 cursor-not-allowed"
                    />
                    <p className="mt-1 text-xs text-slate-500">Contact information cannot be changed.</p>
                 </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 border-t pt-6 w-full flex justify-end gap-3">
            {isEditing ? (
              <>
                <button 
                  onClick={handleCancel}
                  className="bg-slate-200 text-slate-800 font-bold py-2 px-6 rounded-lg hover:bg-slate-300 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSave}
                  className="bg-sky-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-sky-700 transition-colors"
                >
                  Save Changes
                </button>
              </>
            ) : (
              <button 
                onClick={handleEdit}
                className="bg-sky-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-sky-700 transition-colors"
              >
                Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
