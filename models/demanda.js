export const PRIORIDADES = {
  ALTA: 'alta',
  MEDIA: 'media',
  BAIXA: 'baixa',
};

export const STATUS = {
  ABERTA: 'aberta',
  CONCLUIDA: 'concluida',
};

export function criarDemanda({
  titulo,
  descricao,
  prioridade,
  prazo,
}) {
  return {
    id: crypto.randomUUID(),
    titulo,
    descricao,
    prioridade,
    prazo,
    status: 'aberta',
    criadaEm: new Date().toISOString(),
  };
}

