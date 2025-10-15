export interface SchemaMode {
  name: string;
  category: string;
  icon: string;
  description: string;
  color: string;
  triggerSchemas: string[];
}

export const MODES: Record<string, SchemaMode> = {
  vulnerableChild: {
    name: 'Vulnerable Child',
    category: 'Child Mode',
    icon: '😢',
    description: 'Feeling hurt, scared, alone, or defective',
    color: '#ef4444',
    triggerSchemas: ['abandonment', 'mistrust', 'deprivation', 'defectiveness', 'isolation', 'vulnerability']
  },
  angryChild: {
    name: 'Angry Child',
    category: 'Child Mode',
    icon: '😡',
    description: 'Feeling furious, victimized, or enraged',
    color: '#dc2626',
    triggerSchemas: ['mistrust', 'deprivation', 'defectiveness', 'subjugation']
  },
  impulsiveChild: {
    name: 'Impulsive/Undisciplined Child',
    category: 'Child Mode',
    icon: '😤',
    description: 'Acting on impulses without regard for consequences',
    color: '#f59e0b',
    triggerSchemas: ['selfControl', 'entitlement']
  },
  happyChild: {
    name: 'Happy Child',
    category: 'Child Mode',
    icon: '😊',
    description: 'Feeling safe, loved, content, and playful',
    color: '#10b981',
    triggerSchemas: [] // Activated when schemas are not triggered
  },
  compliantSurrenderer: {
    name: 'Compliant Surrenderer',
    category: 'Coping Mode',
    icon: '😔',
    description: 'Passively giving in to schemas, accepting them as true',
    color: '#8b5cf6',
    triggerSchemas: ['subjugation', 'selfSacrifice', 'approvalSeeking', 'abandonment']
  },
  detachedProtector: {
    name: 'Detached Protector',
    category: 'Coping Mode',
    icon: '🧊',
    description: 'Withdrawing emotionally, dissociating, or numbing',
    color: '#06b6d4',
    triggerSchemas: ['deprivation', 'defectiveness', 'mistrust', 'inhibition']
  },
  overcompensator: {
    name: 'Overcompensator',
    category: 'Coping Mode',
    icon: '💪',
    description: 'Fighting schemas by doing the opposite in extreme ways',
    color: '#f59e0b',
    triggerSchemas: ['defectiveness', 'failure', 'dependence', 'entitlement']
  },
  punitiveParent: {
    name: 'Punitive Parent',
    category: 'Parent Mode',
    icon: '👿',
    description: 'Harshly criticizing and punishing oneself',
    color: '#7f1d1d',
    triggerSchemas: ['punitiveness', 'standards', 'defectiveness']
  },
  demandingParent: {
    name: 'Demanding Parent',
    category: 'Parent Mode',
    icon: '📋',
    description: 'Pressuring to achieve and perform',
    color: '#475569',
    triggerSchemas: ['standards', 'approvalSeeking', 'failure']
  },
  healthyAdult: {
    name: 'Healthy Adult',
    category: 'Healthy Mode',
    icon: '✨',
    description: 'Optimal functioning - balanced, nurturing, and capable',
    color: '#10b981',
    triggerSchemas: [] // Goal state
  }
};
