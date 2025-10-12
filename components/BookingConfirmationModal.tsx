import React from 'react';
import { Counselor } from '../types';
import { AssessmentIcon } from './icons/Icons';

interface BookingConfirmationModalProps {
    counselor: Counselor;
    onClose: () => void;
}

const BookingConfirmationModal: React.FC<BookingConfirmationModalProps> = ({ counselor, onClose }) => {
    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50"
            onClick={onClose}
        >
            <div 
                className="bg-white p-8 rounded-2xl shadow-lg max-w-md text-center animate-fade-in-up w-full mx-4"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mx-auto bg-green-100 text-green-600 rounded-full h-16 w-16 flex items-center justify-center mb-4">
                    <AssessmentIcon className="h-8 w-8" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Booking Confirmed!</h2>
                <p className="text-slate-600 mb-6">
                    Your confidential session with <strong>{counselor.name}</strong> has been successfully requested. You will receive a notification with further details shortly.
                </p>
                <img 
                    src={counselor.imageUrl}
                    alt={counselor.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-sky-100"
                />
                <div className="bg-slate-50 p-4 rounded-lg text-left">
                    <p><strong>Specialty:</strong> {counselor.specialty}</p>
                    <p><strong>Languages:</strong> {counselor.languages.join(', ')}</p>
                </div>
                <button
                    onClick={onClose}
                    className="mt-6 w-full bg-sky-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-sky-700 transition-colors"
                >
                    Close
                </button>
            </div>
        </div>
    );
};

export default BookingConfirmationModal;