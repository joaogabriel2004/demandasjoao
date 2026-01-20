import styles from '@/styles/layout.module.css';

export default function DemandaCard({ demanda, onConcluir }) {
  return (
    <div className={`${styles.cardDemanda} ${styles[demanda.prioridade]}`}>
      <div className={styles.cardHeader}>
        <h4>{demanda.titulo}</h4>
        <span className={styles.badge}>{demanda.prioridade}</span>
      </div>

      <p className={styles.descricao}>{demanda.descricao}</p>

      <div className={styles.cardFooter}>
        <span>Prazo: {demanda.prazo || '—'}</span>

        {demanda.status === 'aberta' && (
          <button
            className={styles.success}
            onClick={() => onConcluir(demanda.id)}
          >
            Concluir
          </button>
        )}
      </div>
    </div>
  );
}
