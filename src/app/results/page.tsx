'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Server, Shield, TrendingUp, Heart, AlertCircle, Download, RefreshCw, CheckCircle } from 'lucide-react';
import { SCHEMAS } from '@/lib/schemas';
import { MODES } from '@/lib/modes';
import { calculateResults, getTriggerDescription } from '@/lib/scoring';
import { useAssessment } from '@/contexts/AssessmentContext';

export default function ResultsPage() {
  const router = useRouter();
  const { responses, resetResponses } = useAssessment();
  const [activeTab, setActiveTab] = useState('overview');

  const { schemaScores, activeModes, domainScores } = calculateResults(responses);

  // Sort schemas by score
  const sortedSchemas = Object.values(schemaScores).sort((a, b) => b.score - a.score);
  const topSchemas = sortedSchemas.slice(0, 5);
  
  // Sort modes by likelihood
  const sortedModes = activeModes
    .filter(mode => mode.likelihood !== 'low')
    .sort((a, b) => b.score - a.score);

  const handleRestart = () => {
    resetResponses();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-lg p-8 mb-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Your System Report</h1>
          <p className="text-xl text-purple-200">
            Here's what's running in your background
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')}>
            Overview
          </TabButton>
          <TabButton active={activeTab === 'schemas'} onClick={() => setActiveTab('schemas')}>
            All Schemas
          </TabButton>
          <TabButton active={activeTab === 'modes'} onClick={() => setActiveTab('modes')}>
            Runtime Modes
          </TabButton>
          <TabButton active={activeTab === 'insights'} onClick={() => setActiveTab('insights')}>
            Insights
          </TabButton>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <OverviewTab 
            topSchemas={topSchemas} 
            sortedModes={sortedModes}
            domainScores={domainScores}
          />
        )}
        
        {activeTab === 'schemas' && (
          <SchemasTab sortedSchemas={sortedSchemas} />
        )}
        
        {activeTab === 'modes' && (
          <ModesTab sortedModes={sortedModes} />
        )}
        
        {activeTab === 'insights' && (
          <InsightsTab topSchemas={topSchemas} sortedModes={sortedModes} />
        )}

        {/* Important Notice */}
        <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-6 mt-8">
          <h3 className="text-xl font-bold text-yellow-400 mb-3 flex items-center gap-2">
            <AlertCircle className="w-6 h-6" />
            Important: What This Is and Isn't
          </h3>
          
          <div className="space-y-4 text-gray-300">
            <div>
              <p className="font-semibold text-green-400 mb-2">✓ This IS:</p>
              <ul className="space-y-1 ml-4">
                <li>• A map of patterns you might recognize</li>
                <li>• Educational information about how schemas work</li>
                <li>• A starting point for self-awareness</li>
                <li>• Based on established psychological research</li>
              </ul>
            </div>
            
            <div>
              <p className="font-semibold text-red-400 mb-2">✗ This is NOT:</p>
              <ul className="space-y-1 ml-4">
                <li>• A diagnosis of any kind</li>
                <li>• A substitute for professional evaluation</li>
                <li>• Proof you have a personality disorder</li>
                <li>• Medical or clinical advice</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-4 mt-4">
              <p className="font-semibold text-purple-400 mb-2">When to seek professional help:</p>
              <p className="text-sm">
                If these patterns are causing <strong>significant life disruption</strong> in relationships, 
                work, health, or wellbeing - and you find them <strong>difficult to change on your own</strong> - 
                that's when professional support can be valuable. Schema Therapy is the specific modality 
                designed for these patterns. Look for therapists trained in Schema Therapy or Schema Mode Therapy.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-4 justify-center mt-8">
          <button
            onClick={() => window.print()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg flex items-center gap-2 transition-all"
          >
            <Download className="w-5 h-5" />
            Save/Print Results
          </button>
          <button
            onClick={handleRestart}
            className="bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-6 rounded-lg flex items-center gap-2 transition-all"
          >
            <RefreshCw className="w-5 h-5" />
            Take Again
          </button>
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
        active
          ? 'bg-purple-600 text-white'
          : 'bg-slate-800 text-gray-400 hover:bg-slate-700'
      }`}
    >
      {children}
    </button>
  );
}

function OverviewTab({ topSchemas, sortedModes, domainScores }: { 
  topSchemas: any[]; 
  sortedModes: any[]; 
  domainScores: any; 
}) {
  return (
    <div className="space-y-8">
      {/* Primary Processes */}
      <div className="bg-slate-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <Server className="w-6 h-6 text-purple-400" />
          Primary Background Processes
        </h2>
        <p className="text-gray-400 mb-6">These schemas are running most frequently in your system</p>
        
        <div className="space-y-4">
          {topSchemas.map((schema) => (
            <div key={schema.id} className="bg-slate-700/50 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-white">{schema.name}</h3>
                <span className="text-purple-400 font-bold">{Math.round(schema.score)}%</span>
              </div>
              <p className="text-sm text-gray-400 mb-3">{schema.description}</p>
              <div className="w-full bg-slate-600 rounded-full h-3">
                <div 
                  className="h-3 rounded-full transition-all"
                  style={{ 
                    width: `${schema.score}%`,
                    backgroundColor: schema.color
                  }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                <em>Tech analogy: {schema.techMetaphor}</em>
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Domain Breakdown */}
      <div className="bg-slate-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">Domain Breakdown</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {Object.entries(domainScores)
            .sort(([, a], [, b]) => (b as any).average - (a as any).average)
            .map(([domain, data]: [string, any]) => (
              <div key={domain} className="bg-slate-700/50 rounded-lg p-4">
                <h3 className="font-semibold text-white mb-2">{domain}</h3>
                <div className="w-full bg-slate-600 rounded-full h-2 mb-2">
                  <div 
                    className="bg-purple-500 h-2 rounded-full"
                    style={{ width: `${data.average}%` }}
                  />
                </div>
                <p className="text-sm text-gray-400">{Math.round(data.average)}% active</p>
              </div>
            ))}
        </div>
      </div>

      {/* Active Modes */}
      {sortedModes.length > 0 && (
        <div className="bg-slate-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Shield className="w-6 h-6 text-indigo-400" />
            Your Runtime Modes
          </h2>
          <p className="text-gray-400 mb-6">Based on your schemas, you're most likely operating in these modes</p>
          
          <div className="grid md:grid-cols-2 gap-4">
            {sortedModes.slice(0, 4).map((mode) => (
              <div key={mode.name} className="bg-slate-700/50 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{mode.icon}</span>
                  <div>
                    <h3 className="font-semibold text-white">{mode.name}</h3>
                    <p className="text-xs text-gray-400">{mode.category}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-300 mb-3">{mode.description}</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-slate-600 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full"
                      style={{ 
                        width: `${mode.score}%`,
                        backgroundColor: mode.color
                      }}
                    />
                  </div>
                  <span className={`text-xs font-semibold ${
                    mode.likelihood === 'high' ? 'text-red-400' : 'text-yellow-400'
                  }`}>
                    {mode.likelihood.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SchemasTab({ sortedSchemas }: { sortedSchemas: any[] }) {
  return (
    <div className="bg-slate-800 rounded-lg p-6">
      <h2 className="text-2xl font-bold text-white mb-6">Complete Schema Analysis</h2>
      
      <div className="space-y-3">
        {sortedSchemas.map((schema) => (
          <div key={schema.id} className="bg-slate-700/50 rounded-lg p-4">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white">{schema.name}</h3>
                <p className="text-xs text-gray-400">{schema.domain}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-purple-400">{Math.round(schema.score)}%</p>
                <p className="text-xs text-gray-400">
                  {schema.score >= 70 ? 'Very High' :
                   schema.score >= 50 ? 'High' :
                   schema.score >= 30 ? 'Moderate' :
                   schema.score >= 15 ? 'Low' : 'Minimal'}
                </p>
              </div>
            </div>
            
            <p className="text-sm text-gray-300 mb-3">{schema.description}</p>
            
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-slate-600 rounded-full h-3">
                <div 
                  className="h-3 rounded-full transition-all"
                  style={{ 
                    width: `${schema.score}%`,
                    backgroundColor: schema.color
                  }}
                />
              </div>
            </div>
            
            <p className="text-xs text-gray-500 mt-2 italic">
              Tech metaphor: {schema.techMetaphor}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ModesTab({ sortedModes }: { sortedModes: any[] }) {
  const groupedModes = sortedModes.reduce((acc, mode) => {
    if (!acc[mode.category]) acc[mode.category] = [];
    acc[mode.category].push(mode);
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <div className="space-y-6">
      {Object.entries(groupedModes).map(([category, modes]) => (
        <div key={category} className="bg-slate-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-4">{category}s</h2>
          
          <div className="space-y-4">
            {modes.map((mode) => (
              <div key={mode.name} className="bg-slate-700/50 rounded-lg p-5">
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{mode.icon}</span>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-2">{mode.name}</h3>
                    <p className="text-gray-300 mb-4">{mode.description}</p>
                    
                    <div className="bg-slate-800/50 rounded-lg p-3 mb-3">
                      <p className="text-sm text-gray-400 mb-2">
                        <strong>Triggered by schemas:</strong>
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {mode.triggerSchemas.map((schemaId: string) => {
                          const schema = SCHEMAS[schemaId];
                          return (
                            <span 
                              key={schemaId}
                              className="text-xs px-2 py-1 bg-slate-700 rounded text-gray-300"
                            >
                              {schema.name}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-slate-600 rounded-full h-3">
                        <div 
                          className="h-3 rounded-full"
                          style={{ 
                            width: `${mode.score}%`,
                            backgroundColor: mode.color
                          }}
                        />
                      </div>
                      <span className={`text-sm font-bold px-3 py-1 rounded ${
                        mode.likelihood === 'high' 
                          ? 'bg-red-900/50 text-red-300' 
                          : 'bg-yellow-900/50 text-yellow-300'
                      }`}>
                        {mode.likelihood.toUpperCase()} likelihood
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function InsightsTab({ topSchemas, sortedModes }: { topSchemas: any[]; sortedModes: any[] }) {
  return (
    <div className="space-y-6">
      {/* Pattern Recognition */}
      <div className="bg-slate-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-purple-400" />
          Pattern Recognition
        </h2>
        
        <div className="space-y-4">
          <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-4">
            <h3 className="font-semibold text-purple-300 mb-2">Your system frequently crashes when:</h3>
            <ul className="space-y-2 text-gray-300">
              {topSchemas.slice(0, 3).map(schema => (
                <li key={schema.id} className="flex items-start gap-2">
                  <span className="text-purple-400">•</span>
                  <span>{getTriggerDescription(schema.id)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-indigo-900/30 border border-indigo-500/30 rounded-lg p-4">
            <h3 className="font-semibold text-indigo-300 mb-2">Your typical error response:</h3>
            <ul className="space-y-2 text-gray-300">
              {sortedModes.slice(0, 3).map(mode => (
                <li key={mode.name} className="flex items-start gap-2">
                  <span className="text-indigo-400">{mode.icon}</span>
                  <span><strong>{mode.name}:</strong> {mode.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* What Now */}
      <div className="bg-slate-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <Heart className="w-6 h-6 text-pink-400" />
          What Now?
        </h2>
        
        <div className="space-y-4 text-gray-300">
          <p className="text-lg">
            Knowledge is the first step. You can't debug what you don't know is running.
          </p>

          <div className="bg-slate-700/50 rounded-lg p-5">
            <h3 className="font-semibold text-white mb-3">Some options:</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <span><strong>Learn more:</strong> Research Schema Therapy and how these patterns work</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <span><strong>Track patterns:</strong> Journal about when you notice these processes activating</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <span><strong>Self-work:</strong> Practice recognizing and gently challenging these patterns</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <span><strong>Professional support:</strong> Consider whether therapy might help</span>
              </li>
            </ul>
          </div>

          <div className="bg-green-900/30 border border-green-500/30 rounded-lg p-5">
            <h3 className="font-semibold text-green-300 mb-3">For those interested in professional help:</h3>
            <ul className="space-y-2 text-sm">
              <li>• <strong>Schema Therapy</strong> is the specific modality designed for these patterns</li>
              <li>• Look for therapists trained in Schema Therapy or Schema Mode Therapy</li>
              <li>• DBT, EMDR, and other approaches can also address these patterns</li>
              <li>• The International Society of Schema Therapy has a therapist directory</li>
            </ul>
          </div>

          <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-5">
            <p className="text-lg font-semibold text-blue-300 mb-2">
              Remember: Having these processes doesn't mean you're "broken."
            </p>
            <p>
              It means you adapted to survive difficult circumstances. These patterns made sense once. 
              Now you have awareness, and awareness is where change begins. You might be ready to upgrade 
              your operating system.
            </p>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div className="bg-slate-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-4">Resources</h2>
        <div className="space-y-3 text-gray-300">
          <div>
            <h3 className="font-semibold text-purple-300 mb-2">Books:</h3>
            <ul className="space-y-1 text-sm ml-4">
              <li>• "Reinventing Your Life" by Jeffrey Young & Janet Klosko</li>
              <li>• "Schema Therapy: A Practitioner's Guide" by Young, Klosko & Weishaar</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-purple-300 mb-2">Websites:</h3>
            <ul className="space-y-1 text-sm ml-4">
              <li>• International Society of Schema Therapy (ISST): schematherapy.org</li>
              <li>• Schema Therapy Institute: schema.therapy.com</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
