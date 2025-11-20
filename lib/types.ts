export interface GoogleAccount {
  id: string;
  email: string;
  name: string;
  picture: string;
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  connectedAt: Date;
}

export interface ServiceStatus {
  gmail: boolean;
  drive: boolean;
  sheets: boolean;
}

export interface AccountWithServices extends GoogleAccount {
  services: ServiceStatus;
  unreadCount?: number;
}

export type GoogleService = 'gmail' | 'drive' | 'sheets';
