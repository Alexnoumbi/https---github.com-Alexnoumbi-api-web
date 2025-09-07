import api from './api';

export interface AdminStats {
  totalEntreprises: number;
  utilisateursActifs: number;
  kpiValides: number;
  alertes: number;
  evolutionEntreprises: Array<{
    date: string;
    count: number;
  }>;
  activiteRecente: Array<{
    id: string;
    type: string;
    description: string;
    timestamp: string;
    user?: string;
  }>;
}

export interface AuditLog {
  id: string;
  action: string;
  user: string;
  resource: string;
  status: 'success' | 'error' | 'warning';
  timestamp: string;
}

export interface ComplianceStatus {
  overallScore: number;
  activeRegulations: number;
  passedAudits: number;
  requiredActions: number;
}

export interface SecurityAlert {
  id: string;
  type: string;
  status: 'active' | 'resolved' | 'investigating';
  timestamp: string;
}

export interface SystemInfo {
  cpuUsage: number;
  memoryUsage: number;
  diskUsage: number;
  networkIO: number;
  osVersion?: string;
  architecture?: string;
  uptime?: string;
  lastUpdate?: string;
}

export const getAdminStats = async (): Promise<AdminStats> => {
  try {
    const response = await api.get('/admin/stats');
    return response.data.data; // Accéder à la propriété data dans la réponse
  } catch (error) {
    console.error('Erreur lors de la récupération des statistiques admin:', error);
    throw error;
  }
};

export const getRecentActivity = async (): Promise<AdminStats['activiteRecente']> => {
  try {
    const response = await api.get('/admin/activity');
    return response.data.data; // Accéder à la propriété data dans la réponse
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'activité récente:', error);
    throw error;
  }
};

// Stubs to avoid broken imports
export const getAuditLogs = async (): Promise<AuditLog[]> => { throw new Error('getAuditLogs indisponible'); };
export const getComplianceStatus = async (): Promise<ComplianceStatus> => { throw new Error('getComplianceStatus indisponible'); };
export const getSecurityAlerts = async (): Promise<SecurityAlert[]> => { throw new Error('getSecurityAlerts indisponible'); };
export const getSystemInfo = async (): Promise<SystemInfo> => { throw new Error('getSystemInfo indisponible'); };

