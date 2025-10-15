export interface Schema {
  id: string;
  name: string;
  domain: string;
  description: string;
  techMetaphor: string;
  color: string;
  questions: string[];
}

export const SCHEMAS: Record<string, Schema> = {
  // Domain 1: Disconnection/Rejection
  abandonment: {
    id: 'abandonment',
    name: 'Abandonment/Instability',
    domain: 'Disconnection/Rejection',
    description: 'The belief that significant others will leave or be unreliable',
    techMetaphor: 'Connection Timeout Protocol',
    color: '#ef4444',
    questions: [
      'I end relationships preemptively because I know they\'ll leave eventually, so I might as well control when it happens.',
      'When someone I care about is late to respond, I spiral into certainty that I\'ve been discarded or they\'re done with me.',
      'I feel actual panic when I can\'t immediately reach someone I depend on, even if it\'s just briefly.'
    ]
  },
  mistrust: {
    id: 'mistrust',
    name: 'Mistrust/Abuse',
    domain: 'Disconnection/Rejection',
    description: 'The expectation that others will hurt, abuse, or take advantage',
    techMetaphor: 'Threat Detection System',
    color: '#dc2626',
    questions: [
      'I assume everyone has ulterior motives, always. There\'s no such thing as genuine kindness toward me.',
      'I\'ve sabotaged friendships by constantly testing whether people will betray me or prove they\'re trustworthy.',
      'I expect to be used, manipulated, or hurt by others - it\'s just a matter of when, not if.'
    ]
  },
  deprivation: {
    id: 'deprivation',
    name: 'Emotional Deprivation',
    domain: 'Disconnection/Rejection',
    description: 'The belief that one\'s needs for emotional support will not be met',
    techMetaphor: 'Resource Starvation Mode',
    color: '#b91c1c',
    questions: [
      'I\'ve stopped asking for emotional support because I know no one will really be there anyway.',
      'I feel fundamentally alone even when surrounded by people because no one truly understands or cares.',
      'When I\'m hurting, I don\'t bother reaching out because I know I\'ll just be disappointed or dismissed.'
    ]
  },
  defectiveness: {
    id: 'defectiveness',
    name: 'Defectiveness/Shame',
    domain: 'Disconnection/Rejection',
    description: 'The belief that one is fundamentally flawed and unlovable',
    techMetaphor: 'Core System Error',
    color: '#991b1b',
    questions: [
      'Deep down, I believe if people really knew me - the real me - they\'d be disgusted and leave immediately.',
      'I sabotage good things (relationships, jobs, opportunities) because I don\'t deserve them and it\'s just a matter of time before they realize it.',
      'I feel fundamentally flawed in a way that can\'t be fixed, only concealed from others.'
    ]
  },
  isolation: {
    id: 'isolation',
    name: 'Social Isolation/Alienation',
    domain: 'Disconnection/Rejection',
    description: 'The feeling of being different, not belonging anywhere',
    techMetaphor: 'Network Incompatibility',
    color: '#7f1d1d',
    questions: [
      'I feel like I\'m from a different planet - fundamentally different from everyone around me.',
      'I\'ve never felt like I truly belonged anywhere or with any group of people.',
      'I watch others connect easily and wonder what\'s wrong with me that I can\'t do that.'
    ]
  },

  // Domain 2: Impaired Autonomy
  dependence: {
    id: 'dependence',
    name: 'Dependence/Incompetence',
    domain: 'Impaired Autonomy',
    description: 'The belief that one cannot handle daily responsibilities without help',
    techMetaphor: 'Insufficient Processing Power',
    color: '#f59e0b',
    questions: [
      'I genuinely don\'t believe I can handle basic adult life without someone managing or guiding me.',
      'Making decisions feels impossible - I need someone else to tell me what to do or I\'ll choose wrong.',
      'I\'ve stayed in bad relationships because I don\'t think I can survive or function alone.'
    ]
  },
  vulnerability: {
    id: 'vulnerability',
    name: 'Vulnerability to Harm/Illness',
    domain: 'Impaired Autonomy',
    description: 'Exaggerated fear of imminent catastrophe',
    techMetaphor: 'Critical System Warnings',
    color: '#d97706',
    questions: [
      'I live in constant fear that catastrophe is imminent - serious illness, accidents, attacks, disasters.',
      'I avoid normal activities (driving, flying, certain foods) because I\'m convinced something terrible will happen.',
      'I check my body constantly for signs of disease or disorder, convinced I\'m dying.'
    ]
  },
  enmeshment: {
    id: 'enmeshment',
    name: 'Enmeshment/Undeveloped Self',
    domain: 'Impaired Autonomy',
    description: 'Excessive emotional involvement with significant others',
    techMetaphor: 'Identity Merge Conflict',
    color: '#c2410c',
    questions: [
      'I don\'t know where I end and important people in my life begin - we\'re too fused together.',
      'I feel guilty or disloyal when I have thoughts, feelings, or desires that differ from my parent/partner.',
      'I don\'t have a clear sense of who I am separate from my relationships.'
    ]
  },
  failure: {
    id: 'failure',
    name: 'Failure',
    domain: 'Impaired Autonomy',
    description: 'The belief that one will inevitably fail',
    techMetaphor: 'Permanent Error State',
    color: '#92400e',
    questions: [
      'I believe I\'m fundamentally less capable than others and will ultimately fail at important things.',
      'I\'ve avoided pursuing goals or opportunities because I know I\'ll just fail anyway.',
      'When I do succeed, I attribute it to luck or external factors, never my own competence.'
    ]
  },

  // Domain 3: Impaired Limits
  entitlement: {
    id: 'entitlement',
    name: 'Entitlement/Grandiosity',
    domain: 'Impaired Limits',
    description: 'The belief that one is superior and entitled to special treatment',
    techMetaphor: 'Administrator Override Mode',
    color: '#8b5cf6',
    questions: [
      'I genuinely believe rules don\'t apply to me the way they apply to ordinary people.',
      'When I don\'t get what I want immediately, I rage or manipulate until I do.',
      'I\'ve destroyed relationships because I demand perfect accommodation of my needs.'
    ]
  },
  selfControl: {
    id: 'selfControl',
    name: 'Insufficient Self-Control/Self-Discipline',
    domain: 'Impaired Limits',
    description: 'Difficulty with self-regulation and frustration tolerance',
    techMetaphor: 'Process Control Failure',
    color: '#7c3aed',
    questions: [
      'I can\'t resist impulses even when I know they\'ll hurt me - I need what I want NOW.',
      'I\'ve destroyed important things (relationships, jobs, health) through impulsive decisions.',
      'I can\'t tolerate discomfort or delay gratification - if I want something, I must have it immediately.'
    ]
  },

  // Domain 4: Other-Directedness
  subjugation: {
    id: 'subjugation',
    name: 'Subjugation',
    domain: 'Other-Directedness',
    description: 'Surrendering control to avoid anger or retaliation',
    techMetaphor: 'Forced Compliance Protocol',
    color: '#06b6d4',
    questions: [
      'I suppress all my own needs and wants to avoid others\' anger, disappointment, or abandonment.',
      'I\'ve stayed in abusive situations because expressing my needs felt more dangerous than enduring abuse.',
      'I literally don\'t know what I want anymore - I only know what others want from me.'
    ]
  },
  selfSacrifice: {
    id: 'selfSacrifice',
    name: 'Self-Sacrifice',
    domain: 'Other-Directedness',
    description: 'Excessive focus on meeting others\' needs at expense of own',
    techMetaphor: 'Resource Allocation Override',
    color: '#0891b2',
    questions: [
      'I give and give until I\'m completely depleted, then secretly rage at people for "making" me do it.',
      'I feel intense guilt saying "no" to anyone for anything, ever.',
      'I\'ve neglected my own serious needs (health, finances, wellbeing) to take care of others.'
    ]
  },
  approvalSeeking: {
    id: 'approvalSeeking',
    name: 'Approval-Seeking/Recognition-Seeking',
    domain: 'Other-Directedness',
    description: 'Excessive emphasis on gaining approval and recognition',
    techMetaphor: 'External Validation Dependency',
    color: '#0e7490',
    questions: [
      'My entire sense of self-worth depends on others\' approval; without it, I feel worthless.',
      'I\'ve shaped my entire life around what will impress others or gain their acceptance.',
      'I need constant praise and recognition or I spiral into feeling invisible and worthless.'
    ]
  },

  // Domain 5: Overvigilance/Inhibition
  negativity: {
    id: 'negativity',
    name: 'Negativity/Pessimism',
    domain: 'Overvigilance/Inhibition',
    description: 'Pervasive focus on negative aspects of life',
    techMetaphor: 'Negative Feedback Loop',
    color: '#64748b',
    questions: [
      'I focus on what could go wrong in any situation; optimism feels naive and dangerous.',
      'I expect the worst possible outcome and am rarely surprised when it happens.',
      'Good things happening makes me anxious because I know something bad is coming to balance it.'
    ]
  },
  inhibition: {
    id: 'inhibition',
    name: 'Emotional Inhibition',
    domain: 'Overvigilance/Inhibition',
    description: 'Excessive suppression of feelings and impulses',
    techMetaphor: 'Emotion Suppression Mode',
    color: '#475569',
    questions: [
      'I suppress almost all spontaneous feelings, especially positive ones or anger.',
      'I appear cold or robotic to others because showing emotion feels dangerous or shameful.',
      'I\'ve been told I\'m "emotionally unavailable" but I just can\'t let feelings out.'
    ]
  },
  standards: {
    id: 'standards',
    name: 'Unrelenting Standards/Hypercriticalness',
    domain: 'Overvigilance/Inhibition',
    description: 'Belief that one must meet very high standards',
    techMetaphor: 'Maximum Performance Requirement',
    color: '#334155',
    questions: [
      'Good enough never exists. Everything must be perfect or it\'s completely worthless.',
      'I\'ve destroyed my health, relationships, and peace chasing impossible standards.',
      'Making any mistake feels like proof I\'m a complete failure, triggering shame spirals.'
    ]
  },
  punitiveness: {
    id: 'punitiveness',
    name: 'Punitiveness',
    domain: 'Overvigilance/Inhibition',
    description: 'Belief that people should be harshly punished for mistakes',
    techMetaphor: 'Punishment Execution Protocol',
    color: '#1e293b',
    questions: [
      'I believe I deserve to be punished harshly for even small mistakes or failures.',
      'I engage in self-harm (direct or indirect) when I fall short of my standards or expectations.',
      'I\'m consumed with thoughts of how people "should" suffer for their mistakes or wrongdoings.'
    ]
  }
};

export const RESPONSE_SCALE = [
  { value: 1, label: 'Rarely/Never', description: 'Almost never true for me' },
  { value: 2, label: 'Sometimes', description: 'Occasionally true' },
  { value: 3, label: 'Often', description: 'Frequently true' },
  { value: 4, label: 'Very Often', description: 'True most of the time' },
  { value: 5, label: 'Always', description: 'Constantly true for me' }
];
