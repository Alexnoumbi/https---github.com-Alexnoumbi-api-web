import api from './api';

export interface Visit {
  id: string;
  scheduledAt: string;
  status: 'PLANNED' | 'COMPLETED' | 'CANCELLED';
  report?: {
    content: string;
    attachments: Array<{ name: string; url: string }>;
  };
}

const visitService = {
  getCompanyVisits: async (companyId: string): Promise<Visit[]> => {
    const response = await api.get(`/visits/company/${companyId}`);
    return response.data;
  },

  getVisitDetails: async (visitId: string): Promise<Visit> => {
    const response = await api.get(`/visits/${visitId}`);
    return response.data;
  },

  downloadReport: async (visitId: string, attachmentId: string): Promise<Blob> => {
    const response = await api.get(`/visits/${visitId}/attachments/${attachmentId}`, {
      responseType: 'blob'
    });
    return response.data;
  }
};

export default visitService;
