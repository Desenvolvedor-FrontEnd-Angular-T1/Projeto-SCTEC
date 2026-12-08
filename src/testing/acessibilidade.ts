// acessibilidade.ts - AJUDANTE de teste: roda o axe-core em um pedaço da tela.
// O axe confere regras da WCAG automaticamente. Ele pega PARTE dos problemas:
// o teste manual (teclado, zoom, leitor de tela) continua obrigatório.
import axe from 'axe-core';

export async function verificarAcessibilidade(elemento: Element): Promise<void> {
  const resultado = await axe.run(elemento, {
    // WCAG 2.x níveis A e AA + boas práticas
    runOnly: {
      type: 'tag',
      values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
    },
    // "region" só faz sentido na página inteira, não num componente isolado
    rules: {
      region: { enabled: false },
      // falso positivo: o <mat-icon> usa uma palavra ("search") para desenhar o ícone,
      // mas ele é aria-hidden e o botão já tem aria-label
      'label-content-name-mismatch': { enabled: false },
    },
  });

  // transforma o relatório em frases curtas, fáceis de ler no terminal
  const problemas = resultado.violations.map(
    (v) =>
      `[${v.impact}] ${v.id}: ${v.help} -> ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`,
  );

  expect(problemas)
    .withContext(`\n${problemas.join('\n')}\n`)
    .toEqual([]);
}
