import api from './api';

export interface SystemStats {
  uptime: number;
  requests: {
    total: number;
    averageResponseTime: number;
    perMinute: number;
  };
  system: {
    cpu: number;
    memory: {
      total: number;
      used: number;
      free: number;
    };
    disk: {
      total: number;
      used: number;
      free: number;
    };
  };
  usage: {
    mobile: number;
    web: number;
    totalUsers: number;
  };
  security: {
    failedLogins: number;
    suspiciousIPCount: number;
    blockedIPCount: number;
  };
}

export interface StorageStats {
  totalSize: number;
  fileCount: number;
  uploadDirectory: string;
}

export interface SecurityAlert {
  id: string;
  type: 'failedLogin' | 'suspiciousIP' | 'blockedIP';
  message: string;
  ipAddress: string;
  timestamp: string;
  resolved: boolean;
}

export interface BackupStatus {
  backups: Array<{
    filename: string;
    size: number;
    createdAt: string;
  }>;
  lastBackup: {
    filename: string;
    size: number;
    createdAt: string;
  } | null;
}

const monitoringService = {
  async getSystemStats(): Promise<SystemStats> {
    const response = await api.get('/admin/monitoring/system');
    return response.data.data;
  },

  async getStorageStats(): Promise<StorageStats> {
    const response = await api.get('/admin/monitoring/storage');
    return response.data.data;
  },

  async getSecurityAlerts(): Promise<SecurityAlert[]> {
    const response = await api.get('/admin/monitoring/security');
    return response.data.data;
  },

  async getBackupStatus(): Promise<BackupStatus> {
    const response = await api.get('/admin/monitoring/backups');
    return response.data.data;
  }
};

export default monitoringService;
