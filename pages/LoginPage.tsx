
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Input from '../components/form/Input';
import Button from '../components/form/Button';

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    try {
      await login(username, password);
    } catch (err: any) {
      setError(err.message || 'Failed to log in.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-background px-4">
      <div className="max-w-md w-full bg-brand-surface p-8 rounded-xl shadow-lg space-y-8">
        <div>
          <h2 className="text-center text-3xl font-extrabold text-brand-text-primary">
            Sign in to your account
          </h2>
          <p className="mt-2 text-center text-sm text-brand-text-secondary">
            Use 'modusadmin', 'consultancyadmin', 'sipartneradmin', or 'endclientadmin' as username and 'password123' as password.
          </p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <Input
            id="username"
            label="Username"
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
          />
          <Input
            id="password"
            label="Password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex items-center justify-between">
            <div className="text-sm">
              <a href="#" className="font-medium text-brand-secondary hover:text-brand-primary">
                Forgot your password?
              </a>
            </div>
          </div>
          <div>
            <Button type="submit">
              Sign in
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
