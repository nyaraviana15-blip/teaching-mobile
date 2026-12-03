// Edite estas QUATRO funções. Preserve assinaturas e contratos de MISSOES.md.
// O avaliador e o aplicativo importam este mesmo arquivo.

/**
 * M1 · Estado da tela — até 2 pontos.
 * @param {import('./tipos').Status} status
 * @param {readonly import('./tipos').Registro[]} base
 * @param {readonly import('./tipos').Registro[]} visiveis
 * @returns {import('./tipos').Tela}
 */
export function classificarTela(status, base, visiveis) {
  // Carregando e erro têm prioridade: descrevem a espera, não a coleção.
  if (status === 'carregando') return 'carregando';
  if (status === 'erro') return 'erro';
  // Sucesso: a base vazia é diferente de um filtro sem resultado.
  if (base.length === 0) return 'vazia';
  if (visiveis.length === 0) return 'semResultado';
  return 'conteudo';
}

/**
 * M2 · Busca e filtros — até 3 pontos. Nunca altere a coleção recebida.
 * @param {readonly import('./tipos').Registro[]} registros
 * @param {string} busca
 * @param {string} categoria
 * @param {string} periodo
 * @returns {import('./tipos').Registro[]}
 */
export function filtrar(registros, busca, categoria = 'Todas', periodo = 'Todos') {
  const termo = String(busca ?? '').trim().toLowerCase();
  // filter devolve uma seleção; a coleção de origem permanece intacta.
  // Mantemos acentos: "praca" não é equivalente a "praça" nesta regra didática.
  return registros.filter((registro) => {
    const titulo = String(registro.titulo ?? '').trim().toLowerCase();
    const casaTexto = termo === '' || titulo.includes(termo);
    const casaCategoria = categoria === 'Todas' || registro.categoria === categoria;
    const casaPeriodo = periodo === 'Todos' || registro.periodo === periodo;
    return casaTexto && casaCategoria && casaPeriodo;
  });
}

/**
 * M3 · Lista com identidade — até 2 pontos.
 * @param {readonly import('./tipos').Registro[]} visiveis
 * @returns {import('./tipos').Linha[]}
 */
export function prepararLista(visiveis) {
  // A chave é o ID em texto: acompanha o registro quando a ordem muda.
  return visiveis.map((item) => ({ key: String(item.id), item }));
}

/**
 * M4 · Resumo visual — até 3 pontos.
 * @param {readonly import('./tipos').Registro[]} visiveis
 * @param {import('./tipos').Trilha} trilha
 * @returns {import('./tipos').Resumo}
 */
export function resumir(visiveis, trilha) {
  const total = visiveis.length;
  if (total === 0) return { total: 0, segundo: 0, barras: [] };

  if (trilha === 'memorias') {
    const categorias = [...new Set(visiveis.map((r) => r.categoria))];
    const contagens = categorias.map((nome) => ({
      nome,
      valor: visiveis.filter((r) => r.categoria === nome).length,
    }));
    // Escala comum: a maior contagem do recorte ocupa 100.
    const maior = Math.max(...contagens.map((c) => c.valor));
    const barras = contagens.map((c) => ({
      nome: c.nome,
      valor: c.valor,
      unidade: 'memórias',
      largura: Math.round((c.valor / maior) * 100),
      texto: `${c.nome}: ${c.valor} memórias`,
    }));
    return { total, segundo: categorias.length, barras };
  }

  // EDA: somente percentuais finitos entre 0 e 100 entram no eixo.
  // Quantidades de estudantes ficam em texto, fora do eixo percentual.
  const percentuais = visiveis.filter(
    (r) => r.unidade === '%' && Number.isFinite(r.valor) && r.valor >= 0 && r.valor <= 100,
  );
  const barras = percentuais.map((r) => {
    const nome = `${r.titulo} · ${r.periodo || 'sem período'}`;
    return {
      nome,
      valor: r.valor,
      unidade: '%',
      largura: r.valor,
      texto: `${nome}: ${r.valor}%`,
    };
  });
  return {
    total,
    segundo: visiveis.filter((r) => r.categoria === 'atencao').length,
    barras,
  };
}
