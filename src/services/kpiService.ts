import api from './api';

// Interface KPI
export interface KPI {
  id: string;
  name: string;
  category: string;
  currentValue: number;
  targetValue: number;
  unit: string;
  description?: string;
  lastUpdated: string;
  trend?: string;
  previousValue?: number;
  history?: any[]; // Ajouter cette ligne
}

// Interface KPIHistory
export interface KPIHistory {
  id: string;
  name: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  change?: number;
  date: string;
}

export interface KPISubmission {
  kpiId: string;
  value: number;
  comment?: string;
  enterpriseId: string;
}

// Optional shims for backward-compat imports (throw if used)
export const getKPIs = async (_?: any) => { throw new Error('getKPIs n\'est plus supporté. Utilisez kpiService.getKPIsByEnterprise'); };
export const createKPI = async (_data?: any) => { throw new Error('createKPI n\'est plus supporté.'); };
export const updateKPI = async (_id?: string, _data?: any) => { throw new Error('updateKPI n\'est plus supporté.'); };
export const deleteKPI = async (_id?: string) => { throw new Error('deleteKPI n\'est plus supporté.'); };
export const getKPIHistory = async (_period?: string): Promise<KPIHistory[]> => { throw new Error('getKPIHistory(period) legacy n\'est plus supporté. Utilisez kpiService.getKPIHistory(kpiId, period)'); };

const kpiService = {
  getKPIsByEnterprise: async (enterpriseId: string): Promise<KPI[]> => {
    const response = await api.get(`/kpis/enterprise/${enterpriseId}`);
    return response.data;
  },

  getKPIHistory: async (kpiId: string, period?: string): Promise<KPI['history']> => {
    const response = await api.get(`/kpis/${kpiId}/history`, {
      params: { period }
    });
    return response.data;
  },

  submitKPIValue: async (submission: KPISubmission) => {
    const response = await api.post(`/kpis/${submission.kpiId}/submit`, submission);
    return response.data;
  },

  validateKPISubmission: async (kpiId: string, submissionId: string, status: 'validated' | 'rejected', comment?: string) => {
    const response = await api.put(`/kpis/${kpiId}/submissions/${submissionId}`, {
      status,
      comment
    });
    return response.data;
  },

  getKPIOverview: async (enterpriseId: string) => {
    const response = await api.get(`/kpis/enterprise/${enterpriseId}/overview`);
    return response.data;
  }
};

export default kpiService;
