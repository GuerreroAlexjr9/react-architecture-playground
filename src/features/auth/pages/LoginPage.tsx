import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../app/store/authStore';

export function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const handleLogin = () => {
    login('admin');
    navigate('/dashboard');
  };

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Login</h1>
      <p>Authentication module placeholder.</p>
      <button onClick={handleLogin}>Sign in</button>
    </main>
  );
}