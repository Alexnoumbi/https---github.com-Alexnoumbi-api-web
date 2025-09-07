import api from './api';

export interface ReportParams {
  type: 'entreprises' | 'kpis' | 'performance' | 'documents' | 'visites';
  format: 'pdf' | 'xlsx' | 'excel';
  dateDebut?: string;
  dateFin?: string;
}

export interface ReportResponse {
  success: boolean;
  data: {
    reportUrl: string;
    filename: string;
  };
}

export interface ReportType {
  id: string;
  name: string;
  description?: string;
  formats: string[];
}

// Legacy interface re-export for compatibility
export interface Report {
  id: string;
  title: string;
  type: string;
  status: 'completed' | 'in-progress' | 'pending' | 'failed';
  createdAt: string;
  author: string;
  progress?: number;
  description?: string;
  filePath?: string;
  size?: number;
}

export const generateReport = async (params: ReportParams) => {
  const response = await api.post('/reports/generate', params);
  return response.data;
};

export const getReports = async () => { throw new Error('getReports n\'existe pas côté backend.'); };

const reportService = {
  // Admin routes
  async getReportTypes(): Promise<ReportType[]> {
    const response = await api.get('/reports/types');
    return response.data.data;
  },

  async generateReport(params: ReportParams): Promise<ReportResponse> {
    const response = await api.post('/reports/generate', params);
    return response.data;
  },

  // Entreprise routes
  async getEntrepriseReportTypes(): Promise<ReportType[]> {
    const response = await api.get('/reports/entreprise/types');
    return response.data.data;
  },

  async generateEntrepriseReport(params: ReportParams): Promise<ReportResponse> {
    const response = await api.post('/reports/entreprise/generate', params);
    return response.data;
  },

  async downloadReport(url: string): Promise<Blob> {
    const response = await api.get(url, { responseType: 'blob' });
    return response.data;
  }
};

export default reportService;
