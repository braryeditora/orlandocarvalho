export type AtivoId = 'mentoria' | 'ghostwriting' | 'publicacao'

export interface Ativo {
    id: AtivoId
    etapa: string
    nome: string
    transformacao: string
    frase: string
    // Preço-piso do escopo mínimo — nunca um valor fechado. Placeholder até
    // a rodada de precificação final com o Oliver.
    precoDesde: number
    entregaveis: string[]
}

export const ativos: Record<AtivoId, Ativo> = {
    mentoria: {
        id: 'mentoria',
        etapa: 'Etapa I · Mentoria',
        nome: 'Arquitetura Editorial™',
        transformacao:
            'Você deixa de possuir conhecimento disperso e passa a possuir uma direção editorial clara.',
        frase: 'O mapa completo do livro antes da primeira página ser escrita.',
        precoDesde: 4500,
        entregaveis: [
            'Extração de conhecimento',
            'Organização do repertório',
            'Definição do leitor',
            'Linha narrativa',
            'Posicionamento',
            'Sumário',
            'Arquitetura Editorial™',
        ],
    },
    ghostwriting: {
        id: 'ghostwriting',
        etapa: 'Etapa II · Ghostwriting',
        nome: 'Construção do Manuscrito™',
        transformacao:
            'Seu conhecimento deixa de existir apenas na sua cabeça e passa a existir como uma obra escrita.',
        frase: 'O conhecimento organizado em uma obra escrita.',
        precoDesde: 7500,
        entregaveis: [
            'Sessões de extração',
            'Dossiê estratégico',
            'Escrita',
            'Revisões',
            'Refinamento',
            'Manuscrito final',
        ],
    },
    publicacao: {
        id: 'publicacao',
        etapa: 'Etapa III · Publicação',
        nome: 'Legitimação Editorial™',
        transformacao:
            'Seu manuscrito deixa de ser um arquivo e passa a existir como uma obra legitimada.',
        frase: 'O manuscrito torna-se uma obra preparada para existir no mercado.',
        // Preço-piso considerando custo real de produção (diagramação, capa,
        // revisão, registros ≈ R$3.150) + margem de coordenação/curadoria/
        // credencial Brary. Ainda placeholder até validar com o Oliver.
        precoDesde: 5500,
        entregaveis: [
            'Revisão',
            'Diagramação',
            'Projeto gráfico',
            'Capa',
            'ISBN',
            'Código de barras',
            'Ficha catalográfica',
            'Registro',
            'Impressão',
            'Publicação',
        ],
    },
}

export function fmt(n: number) {
    return n.toLocaleString('pt-BR')
}
