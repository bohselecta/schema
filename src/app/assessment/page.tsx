'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Server, CheckCircle } from 'lucide-react';
import { SCHEMAS, RESPONSE_SCALE } from '@/lib/schemas';
import { useAssessment } from '@/contexts/AssessmentContext';
import ProgressBar from '@/components/ProgressBar';

export default function AssessmentPage() {
  const router = useRouter();
  const { responses, updateResponse } = useAssessment();
  const [currentSchema, setCurrentSchema] = useState(0);
  
  const schemaArray = Object.values(SCHEMAS);
  const totalQuestions = schemaArray.reduce((sum, schema) => sum + schema.questions.length, 0);
  const answeredQuestions = Object.keys(responses).length;
  const progress = (answeredQuestions / totalQuestions) * 100;

  const currentSchemaData = schemaArray[currentSchema];
  const allQuestionsAnswered = currentSchemaData.questions.every((_, idx) => 
    responses[`${currentSchemaData.id}-${idx}`] !== undefined
  );

  const handleResponse = (schemaId: string, questionIndex: number, value: number) => {
    const key = `${schemaId}-${questionIndex}`;
    updateResponse(key, value);
  };

  const nextSchema = () => {
    if (currentSchema < schemaArray.length - 1) {
      setCurrentSchema(currentSchema + 1);
    } else {
      router.push('/results');
    }
  };

  const previousSchema = () => {
    if (currentSchema > 0) {
      setCurrentSchema(currentSchema - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <ProgressBar 
            progress={progress} 
            label={`Schema ${currentSchema + 1} of ${schemaArray.length}`}
          />
        </div>

        {/* Schema Info */}
        <div className="bg-slate-800 border-l-4 rounded-lg p-6 mb-8" style={{ borderColor: currentSchemaData.color }}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">{currentSchemaData.name}</h2>
              <p className="text-sm text-gray-400 mb-1">
                <strong>Domain:</strong> {currentSchemaData.domain}
              </p>
              <p className="text-sm text-purple-400">
                <strong>Tech Metaphor:</strong> {currentSchemaData.techMetaphor}
              </p>
            </div>
            <Server className="w-12 h-12 text-purple-400 opacity-50" />
          </div>
          <p className="text-gray-300">{currentSchemaData.description}</p>
        </div>

        {/* Questions */}
        <div className="space-y-6">
          {currentSchemaData.questions.map((question, idx) => {
            const key = `${currentSchemaData.id}-${idx}`;
            const currentResponse = responses[key];

            return (
              <div key={idx} className="bg-slate-800 rounded-lg p-6">
                <p className="text-white text-lg mb-4">{question}</p>
                
                <div className="space-y-2">
                  {RESPONSE_SCALE.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleResponse(currentSchemaData.id, idx, option.value)}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        currentResponse === option.value
                          ? 'border-purple-500 bg-purple-900/30'
                          : 'border-slate-600 bg-slate-700/30 hover:border-slate-500'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-white font-semibold">{option.label}</p>
                          <p className="text-gray-400 text-sm">{option.description}</p>
                        </div>
                        {currentResponse === option.value && (
                          <CheckCircle className="w-6 h-6 text-purple-400" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <button
            onClick={previousSchema}
            disabled={currentSchema === 0}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              currentSchema === 0
                ? 'bg-slate-700 text-gray-500 cursor-not-allowed'
                : 'bg-slate-700 text-white hover:bg-slate-600'
            }`}
          >
            ← Previous
          </button>
          
          <button
            onClick={nextSchema}
            disabled={!allQuestionsAnswered}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              !allQuestionsAnswered
                ? 'bg-slate-700 text-gray-500 cursor-not-allowed'
                : 'bg-purple-600 text-white hover:bg-purple-700'
            }`}
          >
            {currentSchema === schemaArray.length - 1 ? 'View Results' : 'Next'} →
          </button>
        </div>
      </div>
    </div>
  );
}
