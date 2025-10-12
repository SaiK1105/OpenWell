import React from 'react';
import { Dass21Scores, Dass21Severity } from '../types';

interface Dass21ResultProps {
  scores: Dass21Scores;
  onDone: () => void;
}

const getSeverityClass = (severity: Dass21Severity) => {
    switch (severity) {
        case 'Normal':
            return { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' };
        case 'Mild':
            return { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-300' };
        case 'Moderate':
            return { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-300' };
        case 'Severe':
            return { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-300' };
        case 'Extremely Severe':
            return { bg: 'bg-rose-100', text: 'text-rose-800', border: 'border-rose-300' };
        default:
            return { bg: 'bg-slate-100', text: 'text-slate-800', border: 'border-slate-300' };
    }
}

const ResultCard: React.FC<{ title: string; score: number; severity: Dass21Severity }> = ({ title, score, severity }) => {
    const { bg, text, border } = getSeverityClass(severity);
    return (
        <div className={`p-6 rounded-xl border-2 ${border} ${bg}`}>
            <h3 className="text-xl font-bold text-slate-800">{title}</h3>
            <p className="text-4xl font-bold text-slate-900 my-3">{score}</p>
            <p className={`font-semibold px-3 py-1 rounded-full inline-block ${bg} ${text} border ${border}`}>{severity}</p>
        </div>
    );
}

const Dass21Result: React.FC<Dass21ResultProps> = ({ scores, onDone }) => {
  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-md">
        <div className="mb-6 border-b pb-4">
            <h2 className="text-3xl font-bold text-slate-800">Your DASS-21 Results</h2>
            <p className="text-slate-600 mt-2">This is a snapshot of your emotional well-being over the past week. These scores are not a diagnosis but can be a helpful guide.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <ResultCard title="Depression" score={scores.depression.score} severity={scores.depression.severity} />
            <ResultCard title="Anxiety" score={scores.anxiety.score} severity={scores.anxiety.severity} />
            <ResultCard title="Stress" score={scores.stress.score} severity={scores.stress.severity} />
        </div>
        
        <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 mb-3">Next Steps & Recommendations</h3>
            <ul className="space-y-3 text-slate-700 list-disc list-inside">
                <li><strong>Explore Resources:</strong> Visit our Resource Hub for articles, videos, and meditations on managing stress, anxiety, and low moods.</li>
                <li><strong>Talk it Out:</strong> Consider chatting with our AI Companion for a confidential, non-judgmental conversation about how you're feeling.</li>
                <li><strong>Professional Guidance:</strong> If your scores are in the moderate to severe range, or if you feel you need more support, we strongly encourage booking a session with a professional counselor.</li>
                <li><strong>Monitor Your Mood:</strong> It can be helpful to retake this assessment periodically to track your progress and understand your emotional patterns.</li>
            </ul>
        </div>

        <div className="mt-8 border-t pt-6 text-right">
          <button
            onClick={onDone}
            className="bg-sky-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-sky-700 transition-colors"
          >
            Talk to AI Companion
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dass21Result;