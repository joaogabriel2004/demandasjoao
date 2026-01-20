import { STATUS } from '@/models/demanda';

export function ordenarPorPrioridade(demandas) {
  const ordem = { alta: 1, media: 2, baixa: 3 };
  return [...demandas].sort(
    (a, b) => ordem[a.prioridade] - ordem[b.prioridade]
  );
}

export function concluirDemanda(demandas, id) {
  return demandas.map(d =>
    d.id === id ? { ...d, status: STATUS.CONCLUIDA } : d
  );
}
