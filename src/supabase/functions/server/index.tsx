import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'jsr:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Middleware
app.use('*', cors());
app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Helper: Generate DID
function generateDID(type: 'personal' | 'business' | 'employee', identifier: string): string {
  const hash = identifier.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const uniqueId = `${hash.toString(16)}-${Date.now().toString(36)}`;
  
  if (type === 'business') {
    return `did:wem:biz#${uniqueId}`;
  } else if (type === 'employee') {
    return `did:wem:emp#${uniqueId}`;
  }
  return `did:wem:${uniqueId}`;
}

// Auth Helper
async function getUserFromToken(request: Request) {
  const accessToken = request.headers.get('Authorization')?.split(' ')[1];
  if (!accessToken) {
    return null;
  }
  
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user) {
    return null;
  }
  
  return user;
}

// ===== AUTHENTICATION ROUTES =====

// Sign Up
app.post('/make-server-5d1795cb/auth/signup', async (c) => {
  try {
    const body = await c.req.json();
    const { email, password, name, role, bvn, faceData, selectedAccounts, did, pinChoice, weManagePIN } = body;

    // Create user
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role },
      email_confirm: true // Auto-confirm since email server hasn't been configured
    });

    if (error) {
      console.log(`Error creating user during signup: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }

    const userId = data.user.id;
    
    // Use provided DID or generate new one
    const userDID = did || generateDID(role === 'business' ? 'business' : 'personal', userId);
    
    // Hash the WeManage PIN if provided (zero-knowledge encryption)
    let hashedPIN = null;
    if (weManagePIN) {
      // Simple hash for demo - in production use bcrypt or similar
      const encoder = new TextEncoder();
      const data = encoder.encode(weManagePIN + userId);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      hashedPIN = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }
    
    // Store user data in KV
    await kv.set(`user:${userId}`, {
      id: userId,
      email,
      name,
      role,
      did: userDID,
      bvn,
      faceData,
      pinChoice,
      hashedPIN, // Store only the hash, never the actual PIN
      createdAt: new Date().toISOString()
    });

    // Store selected accounts
    if (selectedAccounts && selectedAccounts.length > 0) {
      const accountIds = [];
      for (const account of selectedAccounts) {
        const accountId = `acc-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        await kv.set(`account:${accountId}`, {
          ...account,
          id: accountId,
          userId,
          linkedAt: new Date().toISOString()
        });
        accountIds.push(accountId);
      }
      await kv.set(`user:${userId}:accounts`, accountIds);
    }

    return c.json({ 
      success: true, 
      userId, 
      did: userDID,
      message: 'User created successfully' 
    });
  } catch (error) {
    console.log(`Unexpected error during signup: ${error}`);
    return c.json({ error: 'Signup failed' }, 500);
  }
});

// Get User Profile
app.get('/make-server-5d1795cb/auth/profile', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userData = await kv.get(`user:${user.id}`);
    if (!userData) {
      return c.json({ error: 'User data not found' }, 404);
    }

    return c.json({ user: userData });
  } catch (error) {
    console.log(`Error fetching user profile: ${error}`);
    return c.json({ error: 'Failed to fetch profile' }, 500);
  }
});

// ===== BANK ACCOUNTS ROUTES =====

// Get Linked Accounts by BVN (for onboarding)
app.get('/make-server-5d1795cb/accounts/linked', async (c) => {
  try {
    const bvn = c.req.query('bvn');
    
    if (!bvn) {
      return c.json({ error: 'BVN is required' }, 400);
    }

    // Generate mock linked accounts for demonstration
    // In production, this would query the Open Banking API
    
    // Generate a realistic name based on BVN (in production, this comes from BVN verification API)
    const firstNames = ['Adebayo', 'Chioma', 'Oluwaseun', 'Ngozi', 'Emeka', 'Aisha', 'Chukwudi', 'Funmilayo', 'Yusuf', 'Blessing'];
    const lastNames = ['Okafor', 'Adeleke', 'Ibrahim', 'Nwosu', 'Balogun', 'Okonkwo', 'Hassan', 'Eze', 'Adeyemi', 'Olaniyan'];
    
    // Use BVN to deterministically select a name (so same BVN always gets same name)
    const bvnNumber = parseInt(bvn.substring(0, 5));
    const firstName = firstNames[bvnNumber % firstNames.length];
    const lastName = lastNames[(bvnNumber * 7) % lastNames.length];
    const accountHolderName = `${firstName} ${lastName}`;
    
    const institutionTypes = ['bank', 'fintech', 'microfinance', 'loan'];
    const institutions = {
      bank: ['GTBank', 'Access Bank', 'Zenith Bank', 'First Bank', 'UBA', 'Wema Bank'],
      fintech: ['Opay', 'Kuda', 'Carbon', 'FairMoney', 'PalmPay'],
      microfinance: ['LAPO', 'Grooming Centre', 'AB Microfinance'],
      loan: ['Branch', 'FairMoney Loans', 'Carbon Credit']
    };

    const accountCount = Math.floor(Math.random() * 5) + 3; // 3-7 accounts
    const linkedAccounts = [];

    for (let i = 0; i < accountCount; i++) {
      const type = institutionTypes[Math.floor(Math.random() * institutionTypes.length)];
      const institutionList = institutions[type as keyof typeof institutions];
      const institutionName = institutionList[Math.floor(Math.random() * institutionList.length)];
      
      const statuses = ['active', 'active', 'active', 'dormant']; // More likely to be active
      const accountNumber = `${Math.floor(Math.random() * 9000000000) + 1000000000}`;
      
      linkedAccounts.push({
        id: `linked-${Date.now()}-${i}`,
        institutionName,
        institutionType: type,
        accountNumber,
        accountName: accountHolderName, // Use the generated name based on BVN
        balance: type === 'loan' 
          ? -(Math.floor(Math.random() * 500000) + 50000) // Negative for loans
          : Math.floor(Math.random() * 2000000) + 10000,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        currency: 'NGN'
      });
    }

    return c.json({ accounts: linkedAccounts });
  } catch (error) {
    console.log(`Error fetching linked accounts by BVN: ${error}`);
    return c.json({ error: 'Failed to fetch linked accounts' }, 500);
  }
});

// Link Bank Account (simulated)
app.post('/make-server-5d1795cb/accounts/link', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();
    const { bankName, accountNumber } = body;

    const accountId = `acc-${Date.now()}`;
    const account = {
      id: accountId,
      userId: user.id,
      bankName,
      accountNumber,
      balance: Math.floor(Math.random() * 500000) + 50000, // Simulated balance
      linkedAt: new Date().toISOString()
    };

    await kv.set(`account:${accountId}`, account);

    // Add to user's account list
    const userAccounts = await kv.get(`user:${user.id}:accounts`) || [];
    userAccounts.push(accountId);
    await kv.set(`user:${user.id}:accounts`, userAccounts);

    return c.json({ account });
  } catch (error) {
    console.log(`Error linking bank account: ${error}`);
    return c.json({ error: 'Failed to link account' }, 500);
  }
});

// Get User Accounts
app.get('/make-server-5d1795cb/accounts', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const accountIds = await kv.get(`user:${user.id}:accounts`) || [];
    const accounts = await Promise.all(
      accountIds.map(async (id: string) => await kv.get(`account:${id}`))
    );

    return c.json({ accounts: accounts.filter(Boolean) });
  } catch (error) {
    console.log(`Error fetching accounts: ${error}`);
    return c.json({ error: 'Failed to fetch accounts' }, 500);
  }
});

// ===== TRANSACTIONS ROUTES =====

// Get Transactions
app.get('/make-server-5d1795cb/transactions', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    // Generate mock transactions
    const transactions = Array.from({ length: 20 }, (_, i) => ({
      id: `txn-${Date.now()}-${i}`,
      userId: user.id,
      type: Math.random() > 0.5 ? 'credit' : 'debit',
      amount: Math.floor(Math.random() * 50000) + 1000,
      description: ['Salary', 'Transfer', 'Bill Payment', 'Restaurant', 'Transport', 'Subscription'][Math.floor(Math.random() * 6)],
      category: ['Income', 'Transfer', 'Bills', 'Food', 'Transport', 'Subscriptions'][Math.floor(Math.random() * 6)],
      date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'completed'
    }));

    return c.json({ transactions });
  } catch (error) {
    console.log(`Error fetching transactions: ${error}`);
    return c.json({ error: 'Failed to fetch transactions' }, 500);
  }
});

// Create Transaction
app.post('/make-server-5d1795cb/transactions', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();
    const { accountId, amount, recipient, description, type } = body;

    const transaction = {
      id: `txn-${Date.now()}`,
      userId: user.id,
      accountId,
      type,
      amount,
      recipient,
      description,
      date: new Date().toISOString(),
      status: 'completed'
    };

    await kv.set(`transaction:${transaction.id}`, transaction);

    // Create audit log
    const auditLog = {
      id: `audit-${Date.now()}`,
      userId: user.id,
      action: 'transaction_created',
      details: { transactionId: transaction.id, amount, recipient },
      timestamp: new Date().toISOString(),
      verified: true
    };
    await kv.set(`audit:${auditLog.id}`, auditLog);

    return c.json({ transaction });
  } catch (error) {
    console.log(`Error creating transaction: ${error}`);
    return c.json({ error: 'Failed to create transaction' }, 500);
  }
});

// Transfer Money
app.post('/make-server-5d1795cb/transactions/transfer', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();
    const { fromAccountId, recipientName, recipientAccount, recipientBank, amount, narration } = body;

    const transaction = {
      id: `txn-${Date.now()}`,
      userId: user.id,
      fromAccountId,
      type: 'debit',
      amount,
      recipientName,
      recipientAccount,
      recipientBank,
      narration,
      date: new Date().toISOString(),
      status: 'completed'
    };

    await kv.set(`transaction:${transaction.id}`, transaction);

    // Create audit log
    const auditLog = {
      id: `audit-${Date.now()}`,
      userId: user.id,
      action: 'transfer_initiated',
      details: { 
        transactionId: transaction.id, 
        amount, 
        recipient: recipientName,
        bank: recipientBank 
      },
      timestamp: new Date().toISOString(),
      verified: true
    };
    await kv.set(`audit:${auditLog.id}`, auditLog);

    return c.json({ transaction, success: true });
  } catch (error) {
    console.log(`Error processing transfer: ${error}`);
    return c.json({ error: 'Failed to process transfer' }, 500);
  }
});

// Bill Payment
app.post('/make-server-5d1795cb/transactions/billpayment', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();
    const { fromAccountId, category, provider, customerNumber, amount, email } = body;

    const transaction = {
      id: `txn-${Date.now()}`,
      userId: user.id,
      fromAccountId,
      type: 'debit',
      category: 'bill_payment',
      billCategory: category,
      provider,
      customerNumber,
      amount,
      email,
      date: new Date().toISOString(),
      status: 'completed',
      reference: `BILL-${Date.now()}`
    };

    await kv.set(`transaction:${transaction.id}`, transaction);

    // Create audit log
    const auditLog = {
      id: `audit-${Date.now()}`,
      userId: user.id,
      action: 'bill_payment',
      details: { 
        transactionId: transaction.id, 
        amount, 
        provider,
        category 
      },
      timestamp: new Date().toISOString(),
      verified: true
    };
    await kv.set(`audit:${auditLog.id}`, auditLog);

    return c.json({ transaction, success: true });
  } catch (error) {
    console.log(`Error processing bill payment: ${error}`);
    return c.json({ error: 'Failed to process bill payment' }, 500);
  }
});

// Withdraw Money
app.post('/make-server-5d1795cb/transactions/withdraw', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();
    const { fromAccountId, amount, method, location } = body;

    const withdrawalCode = `WD-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    const withdrawal = {
      id: `wth-${Date.now()}`,
      userId: user.id,
      fromAccountId,
      amount,
      method,
      location,
      withdrawalCode,
      date: new Date().toISOString(),
      status: 'pending',
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    };

    await kv.set(`withdrawal:${withdrawal.id}`, withdrawal);

    // Create audit log
    const auditLog = {
      id: `audit-${Date.now()}`,
      userId: user.id,
      action: 'withdrawal_initiated',
      details: { 
        withdrawalId: withdrawal.id, 
        amount, 
        method,
        code: withdrawalCode 
      },
      timestamp: new Date().toISOString(),
      verified: true
    };
    await kv.set(`audit:${auditLog.id}`, auditLog);

    return c.json({ withdrawal, withdrawalCode, success: true });
  } catch (error) {
    console.log(`Error processing withdrawal: ${error}`);
    return c.json({ error: 'Failed to process withdrawal' }, 500);
  }
});

// ===== BUSINESS ROUTES =====

// Create Employee
app.post('/make-server-5d1795cb/business/employees', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();
    const { name, email, phone, bank, accountNumber, salary } = body;

    const employeeId = `emp-${Date.now()}`;
    const employeeDID = generateDID('employee', employeeId);

    const employee = {
      id: employeeId,
      did: employeeDID,
      businessId: user.id,
      name,
      email,
      phone,
      bank,
      accountNumber,
      salary,
      createdAt: new Date().toISOString()
    };

    await kv.set(`employee:${employeeId}`, employee);

    // Add to business employee list
    const employees = await kv.get(`business:${user.id}:employees`) || [];
    employees.push(employeeId);
    await kv.set(`business:${user.id}:employees`, employees);

    return c.json({ employee });
  } catch (error) {
    console.log(`Error creating employee: ${error}`);
    return c.json({ error: 'Failed to create employee' }, 500);
  }
});

// Get Employees
app.get('/make-server-5d1795cb/business/employees', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const employeeIds = await kv.get(`business:${user.id}:employees`) || [];
    const employees = await Promise.all(
      employeeIds.map(async (id: string) => await kv.get(`employee:${id}`))
    );

    return c.json({ employees: employees.filter(Boolean) });
  } catch (error) {
    console.log(`Error fetching employees: ${error}`);
    return c.json({ error: 'Failed to fetch employees' }, 500);
  }
});

// Pay Vendor
app.post('/make-server-5d1795cb/business/pay-vendor', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();
    const { vendorId, vendorName, amount, invoiceNumber } = body;

    const payment = {
      id: `vpay-${Date.now()}`,
      businessId: user.id,
      vendorId,
      vendorName,
      amount,
      invoiceNumber,
      paidAt: new Date().toISOString(),
      status: 'completed'
    };

    await kv.set(`vendor_payment:${payment.id}`, payment);

    // Create audit log
    const auditLog = {
      id: `audit-${Date.now()}`,
      userId: user.id,
      action: 'vendor_payment',
      details: { 
        paymentId: payment.id, 
        vendorName, 
        amount,
        invoiceNumber 
      },
      timestamp: new Date().toISOString(),
      verified: true
    };
    await kv.set(`audit:${auditLog.id}`, auditLog);

    return c.json({ payment, success: true });
  } catch (error) {
    console.log(`Error processing vendor payment: ${error}`);
    return c.json({ error: 'Failed to process vendor payment' }, 500);
  }
});

// Run Payroll
app.post('/make-server-5d1795cb/business/payroll', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();
    const { employeeIds, deductions } = body;

    const payrollId = `payroll-${Date.now()}`;
    const results = [];

    for (const empId of employeeIds) {
      const employee = await kv.get(`employee:${empId}`);
      if (employee) {
        const netPay = employee.salary - (deductions?.[empId] || 0);
        results.push({
          employeeId: empId,
          name: employee.name,
          grossPay: employee.salary,
          deductions: deductions?.[empId] || 0,
          netPay,
          status: 'processed'
        });
      }
    }

    const payroll = {
      id: payrollId,
      businessId: user.id,
      results,
      processedAt: new Date().toISOString()
    };

    await kv.set(`payroll:${payrollId}`, payroll);

    // Create audit log
    const auditLog = {
      id: `audit-${Date.now()}`,
      userId: user.id,
      action: 'payroll_processed',
      details: { payrollId, employeeCount: employeeIds.length },
      timestamp: new Date().toISOString(),
      verified: true
    };
    await kv.set(`audit:${auditLog.id}`, auditLog);

    return c.json({ payroll });
  } catch (error) {
    console.log(`Error processing payroll: ${error}`);
    return c.json({ error: 'Failed to process payroll' }, 500);
  }
});

// ===== ANALYTICS ROUTES =====

// Get Spending Analytics
app.get('/make-server-5d1795cb/analytics/spending', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    // Mock analytics data
    const analytics = {
      monthlyBreakdown: [
        { category: 'Food', amount: 45000 },
        { category: 'Transport', amount: 25000 },
        { category: 'Bills', amount: 30000 },
        { category: 'Subscriptions', amount: 12000 },
        { category: 'Others', amount: 18000 }
      ],
      monthlyTrend: [
        { month: 'Aug', spending: 120000, income: 250000 },
        { month: 'Sep', spending: 135000, income: 250000 },
        { month: 'Oct', spending: 130000, income: 250000 }
      ],
      insights: [
        { type: 'warning', message: 'Transport spending increased 23% this month' },
        { type: 'tip', message: 'You could save ₦15,000 if you canceled unused subscriptions' }
      ]
    };

    return c.json({ analytics });
  } catch (error) {
    console.log(`Error fetching analytics: ${error}`);
    return c.json({ error: 'Failed to fetch analytics' }, 500);
  }
});

// Get Statements
app.get('/make-server-5d1795cb/statements', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const account = c.req.query('account') || 'all';
    const month = c.req.query('month') || new Date().toISOString().slice(0, 7);

    // Generate mock statements
    const statements = [
      {
        month: month.split('-')[1],
        year: month.split('-')[0],
        accountId: 'acc-1',
        accountName: 'GTBank Savings',
        openingBalance: 1500000,
        closingBalance: 1820000,
        totalCredits: 450000,
        totalDebits: 130000,
        transactionCount: 28
      }
    ];

    return c.json({ statements });
  } catch (error) {
    console.log(`Error fetching statements: ${error}`);
    return c.json({ error: 'Failed to fetch statements' }, 500);
  }
});

// Business Analytics
app.get('/make-server-5d1795cb/business/analytics', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const analytics = {
      revenue: { current: 3200000, previous: 2857143, change: 12 },
      expenses: { current: 1850000, previous: 1712963, change: 8 },
      profit: { current: 1350000, previous: 1144180, change: 18 },
      margin: { current: 42, previous: 40, change: 2 }
    };

    return c.json({ analytics });
  } catch (error) {
    console.log(`Error fetching business analytics: ${error}`);
    return c.json({ error: 'Failed to fetch analytics' }, 500);
  }
});

// Bulk Payment
app.post('/make-server-5d1795cb/business/bulk-payment', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();
    const { payments } = body;

    const batchId = `BATCH-${Date.now()}`;
    const batch = {
      id: batchId,
      businessId: user.id,
      payments: payments.length,
      totalAmount: payments.reduce((sum: number, p: any) => sum + p.amount, 0),
      processedAt: new Date().toISOString(),
      status: 'completed'
    };

    await kv.set(`bulk_payment:${batchId}`, batch);

    // Create audit log
    const auditLog = {
      id: `audit-${Date.now()}`,
      userId: user.id,
      action: 'bulk_payment_processed',
      details: { 
        batchId, 
        paymentCount: payments.length,
        totalAmount: batch.totalAmount
      },
      timestamp: new Date().toISOString(),
      verified: true
    };
    await kv.set(`audit:${auditLog.id}`, auditLog);

    return c.json({ batchId, success: true });
  } catch (error) {
    console.log(`Error processing bulk payment: ${error}`);
    return c.json({ error: 'Failed to process bulk payment' }, 500);
  }
});

// ===== AUDIT LOG ROUTES =====

// Get Audit Logs
app.get('/make-server-5d1795cb/audit', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const auditKeys = await kv.getByPrefix(`audit:`);
    const userAudits = auditKeys.filter((log: any) => log.userId === user.id);

    return c.json({ logs: userAudits });
  } catch (error) {
    console.log(`Error fetching audit logs: ${error}`);
    return c.json({ error: 'Failed to fetch audit logs' }, 500);
  }
});

console.log('WeManage server starting...');
Deno.serve(app.fetch);
