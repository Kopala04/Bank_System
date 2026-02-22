'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (data.success) {
        router.push('/dashboard');
        router.refresh();
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-bg-primary)' }}>
      <div className="container max-w-md">
        <div className="card-elevated" style={{ padding: 'var(--pad-comfortable)' }}>
          <div style={{ marginBottom: 'var(--margin-section)', textAlign: 'center' }}>
            <h1 className="h1" style={{ marginBottom: 'var(--space-2)' }}>Welcome Back</h1>
            <p className="text-secondary">Sign in to your Aurelia Bank account</p>
          </div>

          {error && (
            <div className="alert alert-error" style={{ marginBottom: 'var(--margin-block)' }}>
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ marginBottom: 'var(--margin-block)' }}>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                placeholder="name@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                placeholder="••••••••"
              />
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary w-full">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div style={{ textAlign: 'center', paddingTop: 'var(--space-6)', borderTop: '1px solid var(--color-border-primary)' }}>
            <p className="text-secondary" style={{ marginBottom: 'var(--space-4)' }}>
              Don't have an account?
            </p>
            <Link href="/register" className="btn btn-outline w-full">
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
