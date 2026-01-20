'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '@/styles/layout.module.css';

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    // Login mock (temporário)
    if (username === 'admin' && password === '123') {
      router.push('/demandas');
    } else {
      setError('Usuário ou senha inválidos');
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Login</h1>

        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Usuário"
            className={styles.input}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Senha"
            className={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className={styles.error}>{error}</p>}

          <button type="submit" className={styles.button}>
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
