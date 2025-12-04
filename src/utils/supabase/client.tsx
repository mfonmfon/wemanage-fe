import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './info';

let supabaseInstance: ReturnType<typeof createSupabaseClient> | null = null;

export function createClient() {
  if (!supabaseInstance) {
    const supabaseUrl = `https://${projectId}.supabase.co`;
    supabaseInstance = createSupabaseClient(supabaseUrl, publicAnonKey);
  }
  return supabaseInstance;
}

// Simple session management for WeManage
class SessionManager {
  private userId: string | null = null;

  setUserId(userId: string) {
    this.userId = userId;
    if (typeof window !== 'undefined') {
      localStorage.setItem('wemanage_user_id', userId);
    }
  }

  getUserId(): string | null {
    if (this.userId) return this.userId;
    if (typeof window !== 'undefined') {
      this.userId = localStorage.getItem('wemanage_user_id');
    }
    return this.userId;
  }

  clearSession() {
    this.userId = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('wemanage_user_id');
    }
  }

  isAuthenticated(): boolean {
    return !!this.getUserId();
  }
}

export const sessionManager = new SessionManager();

// API client for WeManage backend
export class WeManageAPI {
  private baseUrl: string;
  private headers: HeadersInit;

  constructor() {
    this.baseUrl = `https://${projectId}.supabase.co/functions/v1/make-server-5d1795cb`;
    this.headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}`,
    };
  }

  private getHeaders(): HeadersInit {
    const userId = sessionManager.getUserId();
    return {
      ...this.headers,
      ...(userId ? { 'X-User-Id': userId } : {}),
    };
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers: {
          ...this.getHeaders(),
          ...options.headers,
        },
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error);
      throw error;
    }
  }

  // Auth
  async signup(email: string, password: string, name: string, role: string) {
    return this.request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name, role }),
    });
  }

  async verifyBVN(userId: string, bvn: string) {
    return this.request('/auth/verify-bvn', {
      method: 'POST',
      body: JSON.stringify({ userId, bvn }),
    });
  }

  async verifyFace(userId: string) {
    return this.request('/auth/verify-face', {
      method: 'POST',
      body: JSON.stringify({ userId }),
    });
  }

  async getSession() {
    return this.request('/auth/session');
  }

  // Accounts
  async linkAccounts(userId: string) {
    return this.request('/accounts/link', {
      method: 'POST',
      body: JSON.stringify({ userId }),
    });
  }

  async getAccounts() {
    return this.request('/accounts/list');
  }

  // Transactions
  async getTransactions(accountId?: string) {
    const query = accountId ? `?accountId=${accountId}` : '';
    return this.request(`/transactions/list${query}`);
  }

  async createTransaction(data: {
    accountId: string;
    amount: number;
    type: string;
    category?: string;
    recipient?: string;
    description?: string;
  }) {
    return this.request('/transactions/create', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Payments
  async createAutomatedPayment(data: {
    accountId: string;
    recipientName: string;
    amount: number;
    frequency: string;
    description?: string;
  }) {
    return this.request('/payments/automated', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getAutomatedPayments() {
    return this.request('/payments/automated');
  }

  async deleteAutomatedPayment(paymentId: string) {
    return this.request(`/payments/automated/${paymentId}`, {
      method: 'DELETE',
    });
  }

  // Analytics
  async getSpendingAnalytics() {
    return this.request('/analytics/spending');
  }

  async getFairScore() {
    return this.request('/analytics/fairscore');
  }

  // Business
  async registerBusiness(data: { companyName: string; registrationNumber: string }) {
    return this.request('/business/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async addEmployee(data: {
    businessId: string;
    name: string;
    phone?: string;
    bank?: string;
    accountNumber?: string;
    salary: number;
  }) {
    return this.request('/business/employees', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getEmployees(businessId: string) {
    return this.request(`/business/employees?businessId=${businessId}`);
  }

  async runPayroll(data: {
    businessId: string;
    employeeIds: string[];
    deductions?: Record<string, number>;
  }) {
    return this.request('/business/payroll', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async estimateTax(monthlyIncome: number) {
    return this.request('/business/tax-estimate', {
      method: 'POST',
      body: JSON.stringify({ monthlyIncome }),
    });
  }

  // Audit
  async getAuditLogs() {
    return this.request('/audit/logs');
  }

  // AI
  async chatWithAI(message: string) {
    return this.request('/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ message }),
    });
  }
}

export const api = new WeManageAPI();
