import api from './api';

interface ReportParams {
  type: 'entreprises' | 'kpis' | 'performance';
  format: 'pdf' | 'xlsx';
  dateDebut?: string;
  dateFin?: string;
}

interface ReportResponse {
  success: boolean;
  data: {
    reportUrl: string;
    filename: string;
  };
}

interface ReportType {
  id: string;
  name: string;
  description: string;
  formats: string[];
}

const reportService = {
  async generateReport(params: ReportParams): Promise<ReportResponse> {
    const response = await api.post('/admin/reports/generate', params);
    return response.data;
  },

  async getReportTypes(): Promise<ReportType[]> {
    const response = await api.get('/admin/reports/types');
    return response.data.data;
  },

  async downloadReport(url: string): Promise<Blob> {
    const response = await api.get(url, { responseType: 'blob' });
    return response.data;
  }
};

export default reportService;
