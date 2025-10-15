'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AssessmentContextType {
  responses: Record<string, number>;
  setResponses: (responses: Record<string, number>) => void;
  updateResponse: (key: string, value: number) => void;
  resetResponses: () => void;
}

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined);

export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [responses, setResponses] = useState<Record<string, number>>({});

  const updateResponse = (key: string, value: number) => {
    setResponses(prev => ({ ...prev, [key]: value }));
  };

  const resetResponses = () => {
    setResponses({});
  };

  return (
    <AssessmentContext.Provider value={{
      responses,
      setResponses,
      updateResponse,
      resetResponses
    }}>
      {children}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  const context = useContext(AssessmentContext);
  if (context === undefined) {
    throw new Error('useAssessment must be used within an AssessmentProvider');
  }
  return context;
}
