'use client'

import { useState } from 'react';
import DemandaCard from '@/components/DemandaCard';
import { criarDemanda, PRIORIDADES } from '@/models/demanda';
import { ordenarPorPrioridade, concluirDemanda } from '@/services/demandasService';
import styles from '@/styles/layout.module.css';

export default function DemandasPage() {
  const [demandas, setDemandas] = useState([
    criarDemanda({
      titulo: 'Estudar Next.js',
      descricao: 'Auth, middleware e server components',
      prioridade: PRIORIDADES.ALTA,
      prazo: '2026-01-25',
    }),
    criarDemanda({
      titulo: 'Organizar backlog',
      descricao: 'Separar tarefas por prioridade',
      prioridade: PRIORIDADES.MEDIA,
      prazo: '2026-01-30',
    }),
  ]);

  const abertas = ordenarPorPrioridade(
    demandas.filter(d => d.status === 'aberta')
  );

  const concluidas = demandas.filter(d => d.status === 'concluida');

  function handleConcluir(id) {
    setDemandas(concluirDemanda(demandas, id));
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Controle de Demandas</h2>

        <h3 className={styles.sectionTitle}>Em aberto</h3>
        <div className={styles.cardsGrid}>
          {abertas.map(d => (
            <DemandaCard
              key={d.id}
              demanda={d}
              onConcluir={handleConcluir}
            />
          ))}
        </div>

        <h3 className={styles.sectionTitle}>Concluídas</h3>
        <div className={styles.cardsGrid}>
          {concluidas.map(d => (
            <DemandaCard key={d.id} demanda={d} />
          ))}
        </div>
      </div>
    </div>
  );
}