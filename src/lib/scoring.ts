import { SCHEMAS } from './schemas';
import { MODES } from './modes';

export interface SchemaScore {
  score: number;
  average: number;
  id: string;
  name: string;
  domain: string;
  description: string;
  techMetaphor: string;
  color: string;
}

export interface ModeScore {
  name: string;
  category: string;
  icon: string;
  description: string;
  color: string;
  triggerSchemas: string[];
  score: number;
  likelihood: 'high' | 'moderate' | 'low';
}

export interface DomainScore {
  total: number;
  count: number;
  average: number;
  schemas: SchemaScore[];
}

export interface AssessmentResults {
  schemaScores: Record<string, SchemaScore>;
  activeModes: ModeScore[];
  domainScores: Record<string, DomainScore>;
}

export function calculateResults(responses: Record<string, number>): AssessmentResults {
  const schemaScores: Record<string, SchemaScore> = {};
  
  // Calculate schema scores
  Object.entries(SCHEMAS).forEach(([schemaId, schema]) => {
    const schemaResponses = schema.questions.map((_, idx) => 
      responses[`${schemaId}-${idx}`] || 0
    );
    const average = schemaResponses.reduce((a, b) => a + b, 0) / schema.questions.length;
    const normalized = (average / 5) * 100; // Convert to percentage
    
    schemaScores[schemaId] = {
      score: normalized,
      average: average,
      ...schema
    };
  });

  // Calculate domain scores
  const domainScores: Record<string, DomainScore> = {};
  Object.values(schemaScores).forEach(schema => {
    if (!domainScores[schema.domain]) {
      domainScores[schema.domain] = { total: 0, count: 0, schemas: [] };
    }
    domainScores[schema.domain].total += schema.score;
    domainScores[schema.domain].count += 1;
    domainScores[schema.domain].schemas.push(schema);
  });

  Object.keys(domainScores).forEach(domain => {
    domainScores[domain].average = domainScores[domain].total / domainScores[domain].count;
  });

  // Calculate active modes
  const activeModes: ModeScore[] = Object.entries(MODES).map(([modeId, mode]) => {
    if (mode.triggerSchemas.length === 0) return null;
    
    const relevantScores = mode.triggerSchemas.map(schemaId => schemaScores[schemaId]?.average || 0);
    const modeScore = relevantScores.reduce((a, b) => a + b, 0) / relevantScores.length;
    
    return {
      ...mode,
      score: (modeScore / 5) * 100,
      likelihood: modeScore >= 3.5 ? 'high' : modeScore >= 2.5 ? 'moderate' : 'low'
    };
  }).filter(mode => mode !== null) as ModeScore[];

  return { schemaScores, activeModes, domainScores };
}

export function getTriggerDescription(schemaId: string): string {
  const triggers: Record<string, string> = {
    abandonment: 'Someone important becomes unavailable or relationships feel unstable',
    mistrust: 'You need to trust someone or are in vulnerable situations',
    deprivation: 'You need emotional support or connection',
    defectiveness: 'You face criticism, rejection, or intimate situations',
    isolation: 'You\'re in social situations or trying to connect',
    dependence: 'You need to make independent decisions or handle things alone',
    vulnerability: 'You face uncertainty or potential threats',
    enmeshment: 'You try to have separate identity or boundaries',
    failure: 'You face challenges, new opportunities, or performance situations',
    entitlement: 'You don\'t get what you want or face rules/limits',
    selfControl: 'You face frustration, delay, or need self-discipline',
    subjugation: 'You need to express your needs or set boundaries',
    selfSacrifice: 'Others have needs or you try to prioritize yourself',
    approvalSeeking: 'You face evaluation, criticism, or potential rejection',
    negativity: 'Things are going well (waiting for the other shoe to drop)',
    inhibition: 'You have strong emotions or could express feelings',
    standards: 'You make mistakes or things are imperfect',
    punitiveness: 'You or others make errors or fall short of standards'
  };
  
  return triggers[schemaId] || 'Various triggering situations occur';
}
