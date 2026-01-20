'use client'

import styles from '@/styles/layout.module.css';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>
          Controle de Demandas
        </h1>

        <p className={styles.subtitle}>
          Sistema de gerenciamento de demandas de João Gabriel
        </p>

        <button
          className={styles.button}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#3b82f6'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#60a5fa'}
          onClick={() => router.push('/login')}
        >
          Acessar o sistema
        </button>
      </div>
    </div>
  );
}