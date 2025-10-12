import React, { useState } from 'react';
import { DASS21_QUESTIONS } from '../constants';

interface Dass21AssessmentProps {
  onSubmit: (answers: number[]) => void;
}

const Dass21Assessment: React.FC<Dass21AssessmentProps> = ({ onSubmit }) => {
  const [answers, setAnswers] = useState<number[]>(Array(DASS21_QUESTIONS.length).fill(-1));

  const handleAnswerChange = (questionIndex: number, value: number) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = value;
    setAnswers(newAnswers);
  };

  const allQuestionsAnswered = answers.every(answer => answer !== -1);

  const handleSubmit = () => {
    if (allQuestionsAnswered) {
      onSubmit(answers);
    }
  };

  const responseOptions = [
    { label: "Did not apply to me at all", value: 0 },
    { label: "Applied to me to some degree, or some of the time", value: 1 },
    { label: "Applied to me to a considerable degree, or a good part of time", value: 2 },
    { label: "Applied to me very much, or most of the time", value: 3 },
  ];

  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-md">
        <div className="mb-6 border-b pb-4">
            <h2 className="text-2xl font-bold text-slate-800">DASS-21 Assessment</h2>
            <p className="text-slate-600 mt-2">Please read each statement and choose the number which indicates how much the statement applied to you <strong>over the past week</strong>. There are no right or wrong answers. Do not spend too much time on any statement.</p>
        </div>

        <div className="space-y-8">
          {DASS21_QUESTIONS.map((question, index) => (
            <fieldset key={question.id} className="border-t pt-6">
              <legend className="text-lg font-semibold text-slate-800 mb-4">
                {index + 1}. {question.text}
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {responseOptions.map(option => (
                  <label key={option.value} className="flex items-center p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition cursor-pointer">
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option.value}
                      checked={answers[index] === option.value}
                      onChange={() => handleAnswerChange(index, option.value)}
                      className="h-5 w-5 text-sky-600 focus:ring-sky-500 border-slate-300"
                    />
                    <span className="ml-3 text-slate-700">{option.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="mt-8 border-t pt-6 text-right">
          <button
            onClick={handleSubmit}
            disabled={!allQuestionsAnswered}
            className="bg-sky-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-sky-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
          >
            See My Results
          </button>
          {!allQuestionsAnswered && (
            <p className="text-sm text-red-600 mt-2 text-center">Please answer all questions before proceeding.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dass21Assessment;