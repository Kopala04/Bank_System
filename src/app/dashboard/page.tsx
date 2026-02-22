'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Account, TransactionWithDetails } from '@/types';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<TransactionWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const [showModal, setShowModal] = useState<'deposit' | 'withdrawal' | 'transfer' | 'sendToUser' | null>(null);
  const [toast, setToast] = useState<{ type: string; message: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [selectedRecipient, setSelectedRecipient] = useState<any | null>(null);
  const [searchLoading, setSearchLoading] = useState(false);

  useEffect(() => {
    loadData();
    
    // Auto-refresh every 5 seconds
    const interval = setInterval(() => {
      loadData();
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    try {
      const [userRes, accountsRes, transactionsRes] = await Promise.all([
        fetch('/api/auth/me'),
        fetch('/api/accounts'),
        fetch('/api/transactions?limit=10'),
      ]);

      const userData = await userRes.json();
      const accountsData = await accountsRes.json();
      const transactionsData = await transactionsRes.json();

      if (!userData.success) {
        router.push('/login');
        return;
      }

      setUser(userData.data);
      setAccounts(accountsData.data || []);
      setSelectedAccount(accountsData.data?.[0] || null);
      setTransactions(transactionsData.data?.transactions || []);
    } catch (error) {
      console.error('Load data error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  const showToast = (type: string, message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const handleDeposit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const amount = parseFloat((form.elements.namedItem('amount') as HTMLInputElement).value);
    const description = (form.elements.namedItem('description') as HTMLInputElement).value;

    try {
      const res = await fetch('/api/transactions/deposit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountId: selectedAccount?.id,
          amount,
          description,
        }),
      });

      const data = await res.json();

      if (data.success) {
        showToast('success', data.message);
        setShowModal(null);
        form.reset();
        loadData();
      } else {
        showToast('error', data.error);
      }
    } catch {
      showToast('error', 'Network error');
    }
  };

  const handleWithdrawal = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const amount = parseFloat((form.elements.namedItem('amount') as HTMLInputElement).value);
    const description = (form.elements.namedItem('description') as HTMLInputElement).value;

    try {
      const res = await fetch('/api/transactions/withdrawal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountId: selectedAccount?.id,
          amount,
          description,
        }),
      });

      const data = await res.json();

      if (data.success) {
        showToast('success', data.message);
        setShowModal(null);
        form.reset();
        loadData();
      } else {
        showToast('error', data.error);
      }
    } catch {
      showToast('error', 'Network error');
    }
  };

  const handleTransfer = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const toAccountId = (form.elements.namedItem('toAccount') as HTMLSelectElement).value;
    const amount = parseFloat((form.elements.namedItem('amount') as HTMLInputElement).value);
    const description = (form.elements.namedItem('description') as HTMLInputElement).value;

    try {
      const res = await fetch('/api/transactions/transfer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fromAccountId: selectedAccount?.id,
          toAccountId,
          amount,
          description,
        }),
      });

      const data = await res.json();

      if (data.success) {
        showToast('success', data.message);
        setShowModal(null);
        form.reset();
        loadData();
      } else {
        showToast('error', data.error);
      }
    } catch {
      showToast('error', 'Network error');
    }
  };

  // Search for users by email
  const handleSearchUsers = async (query: string) => {
    setSearchQuery(query);
    
    if (query.length < 3) {
      setSearchResults([]);
      return;
    }
    
    setSearchLoading(true);
    try {
      const res = await fetch(`/api/users/search?email=${encodeURIComponent(query)}`);
      const data = await res.json();
      
      if (Array.isArray(data)) {
        setSearchResults(data);
      } else {
        setSearchResults([]);
      }
    } catch {
      showToast('error', 'Failed to search users');
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  // Send money to another user
  const handleSendToUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const amount = parseFloat((form.elements.namedItem('amount') as HTMLInputElement).value);
    const description = (form.elements.namedItem('description') as HTMLInputElement).value;

    if (!selectedRecipient) {
      showToast('error', 'Please select a recipient');
      return;
    }

    try {
      const res = await fetch('/api/transfers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fromAccountId: selectedAccount?.id,
          recipientEmail: selectedRecipient.email,
          toAccountId: selectedRecipient.accounts[0]?.id, // Use first account
          amount,
          description,
        }),
      });

      const data = await res.json();

      if (data.success) {
        showToast('success', data.message || 'Transfer successful');
        setShowModal(null);
        setSelectedRecipient(null);
        setSearchQuery('');
        setSearchResults([]);
        form.reset();
        loadData();
      } else {
        showToast('error', data.error || 'Transfer failed');
      }
    } catch {
      showToast('error', 'Network error');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
        <span className="loading-spinner" style={{ width: '40px', height: '40px' }}></span>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh' }}>
      {/* Header */}
      <header className="border-b" style={{ background: 'var(--surface-raised)', borderColor: 'var(--border-primary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold gradient-text">Aurelia Bank</h1>
            <div className="flex items-center gap-4">
              <span style={{ color: 'var(--text-secondary)' }}>
                {user?.firstName} {user?.lastName}
              </span>
              <button onClick={handleLogout} className="btn btn-secondary btn-sm">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Account Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {accounts.map((account) => (
            <div
              key={account.id}
              className={`card cursor-pointer ${selectedAccount?.id === account.id ? 'border-2' : ''}`}
              style={{
                borderColor: selectedAccount?.id === account.id ? 'var(--secondary-500)' : 'var(--border-primary)',
              }}
              onClick={() => setSelectedAccount(account)}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                    {account.accountType.toUpperCase()}
                  </p>
                  <p className="font-medium" style={{ color: 'var(--text-secondary)' }}>
                    {account.accountName}
                  </p>
                </div>
                <span className={`badge badge-${account.isActive ? 'success' : 'error'}`}>
                  {account.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div>
                <p className="text-3xl font-bold gradient-text">${account.balance.toFixed(2)}</p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                  {account.accountNumber}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <button onClick={() => setShowModal('deposit')} className="btn btn-primary btn-lg">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Deposit Funds
          </button>
          <button onClick={() => setShowModal('withdrawal')} className="btn btn-secondary btn-lg">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
            Withdraw Funds
          </button>
          <button onClick={() => setShowModal('transfer')} className="btn btn-outline btn-lg">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            Internal Transfer
          </button>
          <button onClick={() => setShowModal('sendToUser')} className="btn btn-primary btn-lg" style={{ background: 'linear-gradient(135deg, var(--success-500), var(--success-600))' }}>
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
            </svg>
            Send to User
          </button>
        </div>

        {/* Recent Transactions */}
        <div className="card">
          <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
            Recent Transactions
          </h2>
          {transactions.length === 0 ? (
            <p style={{ color: 'var(--text-tertiary)' }}>No transactions yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Reference</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx) => (
                    <tr key={tx.id}>
                      <td style={{ color: 'var(--text-secondary)' }}>
                        {new Date(tx.createdAt).toLocaleDateString()}
                      </td>
                      <td>
                        <span className={`badge badge-${tx.type === 'deposit' ? 'success' : tx.type === 'withdrawal' ? 'warning' : 'info'}`}>
                          {tx.type}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>{tx.description || '-'}</td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{tx.reference}</td>
                      <td className={tx.type === 'deposit' ? 'font-semibold' : ''} style={{ color: tx.type === 'deposit' ? 'var(--success)' : 'var(--text-primary)' }}>
                        {tx.type === 'deposit' ? '+' : '-'}${tx.amount.toFixed(2)}
                      </td>
                      <td>
                        <span className={`badge badge-${tx.status === 'completed' ? 'success' : 'warning'}`}>
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      {showModal === 'deposit' && (
        <div className="modal-overlay" onClick={() => setShowModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b" style={{ borderColor: 'var(--border-primary)' }}>
              <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Deposit Funds</h3>
            </div>
            <form onSubmit={handleDeposit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Account
                </label>
                <input
                  type="text"
                  disabled
                  className="input"
                  value={selectedAccount?.accountName || ''}
                />
              </div>
              <div>
                <label htmlFor="amount" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Amount ($)
                </label>
                <input
                  id="amount"
                  name="amount"
                  type="number"
                  required
                  min="0.01"
                  step="0.01"
                  className="input"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label htmlFor="description" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Description (Optional)
                </label>
                <input
                  id="description"
                  name="description"
                  type="text"
                  className="input"
                  placeholder="e.g., Paycheck deposit"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(null)} className="btn btn-secondary flex-1">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary flex-1">
                  Deposit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showModal === 'withdrawal' && (
        <div className="modal-overlay" onClick={() => setShowModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b" style={{ borderColor: 'var(--border-primary)' }}>
              <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Withdraw Funds</h3>
            </div>
            <form onSubmit={handleWithdrawal} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Account
                </label>
                <input
                  type="text"
                  disabled
                  className="input"
                  value={selectedAccount?.accountName || ''}
                />
                <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                  Available: ${selectedAccount?.balance.toFixed(2)}
                </p>
              </div>
              <div>
                <label htmlFor="amount" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Amount ($)
                </label>
                <input
                  id="amount"
                  name="amount"
                  type="number"
                  required
                  min="0.01"
                  step="0.01"
                  max={selectedAccount?.balance}
                  className="input"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label htmlFor="description" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Description (Optional)
                </label>
                <input
                  id="description"
                  name="description"
                  type="text"
                  className="input"
                  placeholder="e.g., ATM withdrawal"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(null)} className="btn btn-secondary flex-1">
                  Cancel
                </button>
                <button type="submit" className="btn btn-danger flex-1">
                  Withdraw
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showModal === 'transfer' && (
        <div className="modal-overlay" onClick={() => setShowModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b" style={{ borderColor: 'var(--border-primary)' }}>
              <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Transfer Money</h3>
            </div>
            <form onSubmit={handleTransfer} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  From Account
                </label>
                <input
                  type="text"
                  disabled
                  className="input"
                  value={selectedAccount?.accountName || ''}
                />
                <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                  Available: ${selectedAccount?.balance.toFixed(2)}
                </p>
              </div>
              <div>
                <label htmlFor="toAccount" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  To Account
                </label>
                <select
                  id="toAccount"
                  name="toAccount"
                  required
                  className="input"
                >
                  <option value="">Select account...</option>
                  {accounts
                    .filter((acc) => acc.id !== selectedAccount?.id)
                    .map((acc) => (
                      <option key={acc.id} value={acc.id}>
                        {acc.accountName} - {acc.accountNumber}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label htmlFor="amount" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Amount ($)
                </label>
                <input
                  id="amount"
                  name="amount"
                  type="number"
                  required
                  min="0.01"
                  step="0.01"
                  max={selectedAccount?.balance}
                  className="input"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label htmlFor="description" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Description (Optional)
                </label>
                <input
                  id="description"
                  name="description"
                  type="text"
                  className="input"
                  placeholder="e.g., Savings transfer"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(null)} className="btn btn-secondary flex-1">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary flex-1">
                  Transfer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Send to User Modal */}
      {showModal === 'sendToUser' && (
        <div className="modal-overlay" onClick={() => { setShowModal(null); setSelectedRecipient(null); setSearchQuery(''); setSearchResults([]); }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <div className="p-6 border-b" style={{ borderColor: 'var(--border-primary)' }}>
              <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Send Money to User</h3>
              <p className="text-sm mt-2" style={{ color: 'var(--text-tertiary)' }}>Transfer funds to another registered user</p>
            </div>
            <form onSubmit={handleSendToUser} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  From Account
                </label>
                <input
                  type="text"
                  disabled
                  className="input"
                  value={selectedAccount?.accountName || ''}
                />
                <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                  Available: ${selectedAccount?.balance.toFixed(2)}
                </p>
              </div>
              
              <div>
                <label htmlFor="recipientSearch" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Recipient Email
                </label>
                <input
                  id="recipientSearch"
                  type="text"
                  className="input"
                  placeholder="Search by email (min 3 characters)..."
                  value={searchQuery}
                  onChange={(e) => handleSearchUsers(e.target.value)}
                  disabled={!!selectedRecipient}
                />
                
                {/* Search Results */}
                {searchLoading && (
                  <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>Searching...</p>
                )}
                
                {!selectedRecipient && searchResults.length > 0 && (
                  <div className="mt-2 border rounded" style={{ borderColor: 'var(--border-primary)', maxHeight: '200px', overflowY: 'auto' }}>
                    {searchResults.map((result) => (
                      <div
                        key={result.id}
                        className="p-3 cursor-pointer hover:bg-opacity-80 transition-colors"
                        style={{ background: 'var(--surface-base)', borderBottom: '1px solid var(--border-primary)' }}
                        onClick={() => {
                          setSelectedRecipient(result);
                          setSearchResults([]);
                        }}
                      >
                        <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                          {result.firstName} {result.lastName}
                        </p>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {result.email}
                        </p>
                        {result.accounts && result.accounts.length > 0 && (
                          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                            {result.accounts[0].accountType.toUpperCase()} - {result.accounts[0].accountNumber}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                
                {!selectedRecipient && searchQuery.length >= 3 && searchResults.length === 0 && !searchLoading && (
                  <p className="text-sm mt-2" style={{ color: 'var(--text-tertiary)' }}>No users found</p>
                )}
                
                {/* Selected Recipient */}
                {selectedRecipient && (
                  <div className="mt-2 p-3 border rounded" style={{ borderColor: 'var(--success-500)', background: 'var(--surface-raised)' }}>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                          {selectedRecipient.firstName} {selectedRecipient.lastName}
                        </p>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {selectedRecipient.email}
                        </p>
                        {selectedRecipient.accounts && selectedRecipient.accounts.length > 0 && (
                          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                            To: {selectedRecipient.accounts[0].accountType.toUpperCase()} - {selectedRecipient.accounts[0].accountNumber}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRecipient(null);
                          setSearchQuery('');
                        }}
                        className="text-sm"
                        style={{ color: 'var(--danger-500)' }}
                      >
                        Change
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              <div>
                <label htmlFor="amount" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Amount ($)
                </label>
                <input
                  id="amount"
                  name="amount"
                  type="number"
                  required
                  min="0.01"
                  step="0.01"
                  max={selectedAccount?.balance}
                  className="input"
                  placeholder="0.00"
                />
              </div>
              
              <div>
                <label htmlFor="description" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Description (Optional)
                </label>
                <input
                  id="description"
                  name="description"
                  type="text"
                  className="input"
                  placeholder="e.g., Payment for lunch"
                />
              </div>
              
              <div className="flex gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => {
                    setShowModal(null);
                    setSelectedRecipient(null);
                    setSearchQuery('');
                    setSearchResults([]);
                  }} 
                  className="btn btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary flex-1"
                  disabled={!selectedRecipient}
                  style={{ 
                    opacity: !selectedRecipient ? 0.5 : 1,
                    cursor: !selectedRecipient ? 'not-allowed' : 'pointer',
                  }}
                >
                  Send Money
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <p style={{ color: 'var(--text-primary)' }}>{toast.message}</p>
        </div>
      )}
    </div>
  );
}
