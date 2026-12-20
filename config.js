// =====================================================================
// Configuração compartilhada — Sistema de Gestão de Cozinha Rosewood A&B
// =====================================================================
// Este arquivo é incluído por todas as telas do sistema.
// Centraliza URL e chave anônima do Supabase para evitar duplicação.
//
// Uso nas telas HTML:
//   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
//   <script src="config.js"></script>
//   ...
//   const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
// =====================================================================

const SUPABASE_URL = 'https://nyijprhukndlyijqljbm.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im55aWpwcmh1a25kbHlpanFsamJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY2MjUwMDgsImV4cCI6MjA5MjIwMTAwOH0.Vzljd9xesi1ZJ-l7du00v-elUSDQObRCUz2jPyqL5p8';

// Versão exibida no canto inferior das telas (ajuda a diagnosticar cache)
const SISTEMA_VERSAO = 'v2.0-fase1';

// Mapeamento de perfil → tela inicial após login
const REDIRECT_POR_PERFIL = {
  master_sistema:  'master_sistema.html',
  gerente_compras: 'gerente_compras.html',
  executivo:       'executivo.html',
  pdv:             'pdv.html',           // tela unificada PDV (compra + requisição)
  estoque:         'estoque.html',
  comprador:       'comprador.html',     // fase pós-piloto
  recebimento:     'recebimento.html',   // fase pós-piloto
  nutricionista:   'nutricao.html',      // migration 95
  nutri_estagio:   'nutricao.html',
};

// Rótulo de cada perfil na interface. Fonte única — evita divergência entre telas.
// Os termos são os das SOPs do hotel (19/09/2026): o sistema fala a língua da
// cozinha. Só o rótulo muda; o código do perfil continua o mesmo no banco.
const LABEL_PERFIL = {
  master_sistema:  'Master de Sistema',
  gerente_compras: 'Gestor de Cozinhas e Compras',
  executivo:       'Chef',
  pdv:             'Cozinheiro',
  estoque:         'Comissária',
  comprador:       'Comprador',
  recebimento:     'Recebimento',
  nutricionista:   'Nutricionista',
  nutri_estagio:   'Estagiária de Nutrição',
};

// =====================================================================
// TEMA E ÍCONES (visual novo, 18/12/2026)
// =====================================================================
// O tema segue o celular. A troca manual fica no rodapé do menu e é
// guardada no aparelho. Aplicada aqui, no carregamento do config.js (que
// fica no <head>), para a tela não piscar no tema errado.
(function () {
  try {
    const t = localStorage.getItem('rw_tema');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  } catch (e) { /* modo privado: fica no automático */ }
})();

function definirTema(t) {
  try {
    if (t === 'light' || t === 'dark') { localStorage.setItem('rw_tema', t); document.documentElement.dataset.theme = t; }
    else { localStorage.removeItem('rw_tema'); delete document.documentElement.dataset.theme; }
  } catch (e) { /* sem localStorage */ }
  document.querySelectorAll('.tema-sel button').forEach(b =>
    b.classList.toggle('on', b.dataset.t === (document.documentElement.dataset.theme || 'auto')));
}

function instalarSeletorTema() {
  document.querySelectorAll('.sidebar-foot').forEach(foot => {
    if (foot.querySelector('.tema-sel')) return;
    const atual = document.documentElement.dataset.theme || 'auto';
    const div = document.createElement('div');
    div.className = 'tema-sel';
    div.setAttribute('role', 'group');
    div.setAttribute('aria-label', 'Tema');
    div.innerHTML = [['auto', 'Automático'], ['light', 'Claro'], ['dark', 'Escuro']]
      .map(([t, r]) => `<button type="button" data-t="${t}" class="${t === atual ? 'on' : ''}" onclick="definirTema('${t}')">${r}</button>`)
      .join('');
    const sair = foot.querySelector('.logout-btn');
    foot.insertBefore(div, sair || null);
  });
}

// Ícones de traço, um jogo só para o sistema inteiro (sem emoji).
const ICONES = {
  home:      '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
  cart:      '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.2a1 1 0 0 0 1 .8h9.4a1 1 0 0 0 1-.8L21 7H6.2"/>',
  swap:      '<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  truck:     '<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
  calendar:  '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  list:      '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  plus:      '<path d="M12 5v14M5 12h14"/>',
  plusc:     '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  trash:     '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
  clock:     '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chart:     '<path d="M3 20h18M6 20V11M11 20V5M16 20v-8"/>',
  ficha:     '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 13h6M9 17h6"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="1.5"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
  alert:     '<path d="M12 3 2 20h20zM12 10v4M12 17h.01"/>',
  grid:      '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  tag:       '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
  box:       '<path d="M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10"/>',
  star:      '<path d="M12 3l2.8 5.9 6.2.8-4.5 4.3 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.7l6.2-.8z"/>',
  check:     '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 12l3 3 5-6"/>',
  scale:     '<path d="M12 3v18M6 21h12M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
  sliders:   '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
  mail:      '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  thermo:    '<path d="M10 4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0zM12 9v6"/>',
  edit:      '<path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/>',
  mais:      '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  saidas:    '<path d="M4 4v16h16M8 15l4-4 3 3 5-6"/>',
  users:     '<circle cx="9" cy="8" r="3.5"/><path d="M2 21a7 7 0 0 1 14 0M16 4a3.5 3.5 0 0 1 0 7M22 21a7 7 0 0 0-4-6.3"/>',
  search:    '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
};
// Glifo antigo → ícone. Quem precisa de outro usa data-ico no elemento.
const _GLIFO_ICONE = {
  '$': 'cart', '↔': 'swap', '⇣': 'truck', '⇥': 'calendar', '≡': 'list', '⊕': 'plusc',
  '⊘': 'trash', '⌂': 'home', '⏱': 'clock', '▣': 'chart', '▤': 'ficha', '▦': 'clipboard',
  '△': 'alert', '◈': 'grid', '◎': 'tag', '◐': 'box', '★': 'star', '☑': 'check',
  '⚖': 'scale', '⚙': 'sliders', '⚠': 'alert', '✉': 'mail', '✎': 'ficha', '✓': 'check',
  '❄': 'thermo', '＋': 'plus', '📋': 'clipboard',
};
function icone(nome, tam = 18) {
  const p = ICONES[nome];
  if (!p) return '';
  return `<svg class="ico" width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
}
function instalarIcones(raiz = document) {
  raiz.querySelectorAll('.nav-icon, .bn-ico, .card-acao .glifo, [data-ico]').forEach(el => {
    if (el.dataset.icoFeito) return;
    const nome = el.dataset.ico || _GLIFO_ICONE[el.textContent.trim()];
    if (!nome || !ICONES[nome]) return;
    const tam = el.classList.contains('glifo') ? 26 : (el.classList.contains('bn-ico') ? 22 : 18);
    el.innerHTML = icone(nome, tam);
    el.dataset.icoFeito = '1';
  });
}
document.addEventListener('DOMContentLoaded', () => { instalarIcones(); instalarSeletorTema(); });

// =====================================================================
// BUSCA DE ITENS
// =====================================================================
// A equipe procura pelo nome da planilha, que raramente é igual ao nome
// cadastrado. A busca antiga era substring exata e falhava em dois casos
// muito comuns:
//
//   acento     "CAMARÃO" não achava "CAMARAO ROSA FRESCO..."
//   ordem      "CUBOS DE FILÉ MIGNON" não achava "FILE MIGNON EM CUBOS"
//
// Agora normaliza (tira acento e pontuação), quebra em palavras e exige
// que todas apareçam, em qualquer ordem. Se não achar nada assim, tenta
// de novo ignorando embalagem e gramatura (PCT, KG, 500g) — que a
// planilha traz mas o cadastro nem sempre tem.

function normalizarBusca(s) {
  return String(s || '').toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

// Tokens de embalagem/gramatura: refinam a busca, mas não devem zerar o resultado
const _TOKENS_EMBALAGEM = /^(pct|pc|pcs|po|und|unid|un|cx|bd|bl|rl|kg|kgs|g|gr|grs|ml|lt|l|peca|pecas|balde|lata|caixa|tablete|barra|bloco|rolo)$/;
function _ehTokenEmbalagem(t) {
  return _TOKENS_EMBALAGEM.test(t) || /^\d+[a-z]*$/.test(t);
}

// true se `texto` atende ao termo digitado
function itemCasaBusca(texto, termo) {
  const alvo = normalizarBusca(texto);
  if (!alvo) return false;

  const palavras = normalizarBusca(termo).split(' ').filter(t => t.length >= 3);
  if (!palavras.length) return alvo.includes(normalizarBusca(termo));

  if (palavras.every(t => alvo.includes(t))) return true;

  const significativas = palavras.filter(t => !_ehTokenEmbalagem(t));
  return significativas.length > 0 && significativas.every(t => alvo.includes(t));
}

// Busca no nome e no fornecedor — o que as telas usam
function itemAtendeBusca(item, termo) {
  if (!termo) return true;
  return itemCasaBusca(item.nome, termo)
      || itemCasaBusca(item.fornecedor_principal || '', termo);
}

// =====================================================================
// "VOCÊ QUIS DIZER?" — antes de nascer um item pendente
// =====================================================================
// DECISOES H3 (19/09/2026): o item livre nasce quando a pessoa não acha o
// item na busca e digita o que já existe ("file mignon limpo" para o FILE
// MIGNON LIMPO PORCIONADO). O mesmo casamento aproximado da market list
// acerta esses nomes com folga: palavras em comum e, para erro de
// digitação, a distância entre os textos. Item que não nasce não entra na
// fila do gerente.
function _levenshtein(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let p = Array.from({ length: n + 1 }, (_, i) => i), c = new Array(n + 1);
  for (let i = 1; i <= m; i++) {
    c[0] = i;
    for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    [p, c] = [c, p];
  }
  return p[n];
}

function itensParecidos(nome, lista, max = 4) {
  const alvo = normalizarBusca(nome).split(' ').filter(t => t.length >= 3 && !_ehTokenEmbalagem(t));
  if (!alvo.length) return [];
  const alvoTxt = alvo.join(' ');
  const nota = texto => {
    const t = normalizarBusca(texto);
    if (!t) return 0;
    const palavras = t.split(' ');
    // palavra digitada que casa com alguma do item, aceitando erro de uma
    // letra em palavra comprida ("mignom" = "mignon")
    const casa = alvo.filter(a => palavras.some(p => p === a || (p.startsWith(a) && a.length >= 4)
      || (a.length >= 5 && Math.abs(p.length - a.length) <= 1 && _levenshtein(p, a) <= 1))).length;
    const cobertura = casa / alvo.length;
    const semEmb = palavras.filter(p => p.length >= 3 && !_ehTokenEmbalagem(p)).join(' ');
    const l = Math.max(semEmb.length, alvoTxt.length);
    const prox = l ? 1 - _levenshtein(semEmb, alvoTxt) / l : 0;
    return Math.max(cobertura, prox);
  };
  return (lista || [])
    .map(i => ({ item: i, nota: Math.max(nota(i.nome), nota(i.nome_curto || ''), nota(i.nome_inventario || '')) }))
    .filter(x => x.nota >= 0.6)
    .sort((a, b) => b.nota - a.nota || a.item.nome.localeCompare(b.item.nome))
    .slice(0, max);
}

// =====================================================================
// BUSCA POR ITEM DENTRO DO HISTÓRICO
// =====================================================================
// "Quando foi que a gente pediu morango?" é uma pergunta sobre o ITEM,
// mas a lista é de PEDIDOS. Então a busca precisa olhar dentro dos
// filhos (requisicao_itens / solicitacao_compra_itens) e a linha
// precisa mostrar O QUE casou — senão o resultado não explica por que
// aquele pedido apareceu. Reaproveita itemCasaBusca: acha sem acento e
// com as palavras fora de ordem, que é como a equipe digita.

// O histórico filtra por created_at, não por data_competencia. Parecem a
// mesma coisa e não são: pela regra das 10h, uma compra feita hoje à tarde
// tem competência amanhã. Filtrando por competência, o pedido que a pessoa
// acabou de fazer não aparecia num histórico "até hoje".
//
// created_at é timestamptz (UTC) e a data escolhida na tela é local, então
// os limites do dia precisam ser convertidos — senão o filtro come três
// horas de cada ponta.
function inicioDoDiaISO(d) { return new Date(d + 'T00:00:00').toISOString(); }
function fimDoDiaISO(d)    { return new Date(d + 'T23:59:59.999').toISOString(); }

// Itens do registro que atendem ao termo (vazio = termo em branco)
function itensQueCasam(registro, termo, campoItens) {
  if (!termo) return [];
  return (registro[campoItens] || []).filter(i => itemCasaBusca(i.item_nome, termo));
}

// true se o registro tem pelo menos um item que casa
function registroCasaItem(registro, termo, campoItens) {
  if (!termo) return true;
  return itensQueCasam(registro, termo, campoItens).length > 0;
}

// Linha "o que casou" exibida abaixo do registro no resultado da busca.
// Mostra a quantidade entregue quando ela existe — é a informação que
// falta quando alguém procura o histórico de um item específico.
function resumoItensCasados(itens) {
  if (!itens || !itens.length) return '';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
    ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  return `<div class="itens-casados">${itens.map(i => {
    const un = i.item_unidade ? ' ' + esc(i.item_unidade) : '';
    const ent = i.quantidade_entregue != null && +i.quantidade_entregue !== +i.quantidade_solicitada
      ? ` <span class="text-error">→ ${+i.quantidade_entregue}${un}</span>` : '';
    return `<span class="ic-chip"><b>${esc(i.item_nome)}</b> ${
      +i.quantidade_solicitada}${un}${ent}</span>`;
  }).join('')}</div>`;
}

// =====================================================================
// DOIS NOMES, DUAS LISTAS
// =====================================================================
// O mesmo alimento tem nomes diferentes conforme quem fala dele:
//
//   compradora   QUEIJO BURRATA (CX C/6 DE 100G) - REF.: 3688
//   cozinha      QUEIJO BURRATA
//
// A parte entre parênteses não é lixo — é o que impede o fornecedor de
// separar errado. Só não serve para quem vai pegar o queijo na câmara.
// Por isso o item guarda os dois nomes e cada tela mostra o que serve.
//
// E as duas listas também são diferentes: a de requisição é o que a
// Comissaria tem em estoque (as duas planilhas que a cozinha usa), a de
// compras é o catálogo inteiro. Misturar as duas foi o que fez o
// cozinheiro pedir "PICANHA CONG.FRIBOI BACK(ATÉ 1,35KG)" seis vezes.
//
// Enquanto a migration 30 não roda, as colunas não existem: nome_curto
// vem indefinido (cai no nome) e req_ativo idem (o !== false deixa passar).
// Tudo se comporta como antes.

function nomeExibicao(item) {
  return item?.nome_curto || item?.nome || '';
}

// O inventário é o TERCEIRO vocabulário. Cai no nome da cozinha, e só
// depois no de compra — quem conta a câmara fala como a cozinha, não
// como o fornecedor.
function nomeInventario(item) {
  return item?.nome_inventario || item?.nome_curto || item?.nome || '';
}

// true quando o item deve aparecer na lista de REQUISIÇÃO
function ehDeRequisicao(item) {
  return item?.req_ativo !== false;
}

// true quando o item deve aparecer na lista de COMPRA (compradora e PDV).
// Item transformado nasce dentro da cozinha (peixe porcionado, carne
// porcionada) e não tem o que comprar — quem se compra é o item bruto.
// "DA CASA" (produção própria) é a mesma lógica por outro campo: o item
// só existe pela receita, nunca por nota fiscal de fornecedor.
// Compartilhada entre comprador.html e pdv.html — antes só existia lá.
function ehCompravel(item) {
  // 'externo' = comprado por outra equipe, em outro sistema (secos das fichas
  // da Comissaria). Existe no catálogo para a ficha ligar e custear, mas não
  // é autoridade nossa comprar — migration 70.
  return !['transformado', 'externo'].includes(item?.tipo_aquisicao) && !item?.producao_propria;
}

// =====================================================================
// EDITOR DE ITEM — a paridade feita na tela, não na planilha
// =====================================================================
// Uma tela só, aberta do Catálogo (gerente) ou da matriz (comprador),
// com tudo que descreve o item nos três vocabulários. Antes disso a
// paridade só existia exportando planilha, revisando fora e carregando
// de volta por script; qualquer ajuste de um item pedia a volta inteira.
//
// abrirEditorItem(itemId, catalogo, aoSalvar)
//   catalogo  usado só para montar a lista de "vem de qual item"
//   aoSalvar  chamado com o item atualizado, para a tela se redesenhar
//
// O item é relido do banco ao abrir: as duas telas carregam colunas
// diferentes de `itens`, e editar em cima de um objeto parcial apagaria
// o que não veio no SELECT.

const _CAT_ITEM = { proteina:'Proteína', laticinios:'Laticínios',
                    hortifruti:'Hortifruti', diversos:'Diversos' };
const _ROTULOS_PACOTE = ['PCT', 'UN', 'CX', 'BDJ', 'PT', 'SC'];

function _escEd(s) {
  return String(s ?? '').replace(/[&<>"']/g, c =>
    ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
}

// =====================================================================
// DEVOLUÇÃO DE MERCADORIA JÁ RECEBIDA
// =====================================================================
// Recusar a carga na doca o sistema já sabia. O que faltava é o caso real:
// a mercadoria entra, e dois dias depois a cozinha abre a caixa e devolve
// parte. Migration 45.
//
// A quantidade recebida NÃO é sobrescrita — ela é o que foi conferido na
// doca, e a auditoria pergunta por ela. O líquido é recebido menos devolvido.

const MOTIVOS_DEVOLUCAO = [
  ['qualidade',      'Qualidade'],
  ['validade',       'Validade'],
  ['produto_errado', 'Produto errado'],
  ['embalagem',      'Embalagem'],
  ['temperatura',    'Temperatura'],
  ['excesso',        'Veio a mais'],
  ['outro',          'Outro'],
];

const ROTULO_DEVOLUCAO = Object.fromEntries(MOTIVOS_DEVOLUCAO);

let _devRec = null;      // recebimento aberto
let _devAoSalvar = null;

function _montarModalDevolucao() {
  if (document.getElementById('devolucaoModal')) return;
  const div = document.createElement('div');
  div.className = 'modal-overlay';
  div.id = 'devolucaoModal';
  div.innerHTML = `
    <div class="modal modal-lg">
      <div class="modal-header">
        <span id="devTitulo">Registrar devolução</span>
        <button class="modal-close" onclick="fecharModal('devolucaoModal')">×</button>
      </div>
      <div class="modal-body">
        <div id="devItens"></div>

        <div class="form-row col3 mt-3">
          <div>
            <label class="field-label">Motivo</label>
            <select class="select" id="dev-motivo">
              ${MOTIVOS_DEVOLUCAO.map(([v, r]) => `<option value="${v}">${r}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="field-label">Data da devolução</label>
            <input class="input" id="dev-data" type="date">
          </div>
          <div>
            <label class="field-label">NF de devolução</label>
            <input class="input" id="dev-nf" placeholder="opcional">
          </div>
        </div>

        <label class="field-label mt-2">Observação</label>
        <input class="input" id="dev-obs" placeholder="opcional">

        <label class="ed-checks mt-3" style="display:flex;gap:8px;align-items:center">
          <input type="checkbox" id="dev-recompra" checked>
          Recomprar o que foi devolvido
        </label>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="fecharModal('devolucaoModal')">Cancelar</button>
        <button class="btn btn-gold" id="dev-salvar" onclick="salvarDevolucao()">Registrar</button>
      </div>
    </div>`;
  document.body.appendChild(div);
}

async function abrirDevolucao(recebimentoId, aoSalvar) {
  _montarModalDevolucao();
  _devAoSalvar = aoSalvar || null;

  const { data: rec, error } = await sb.from('recebimentos')
    .select('*, ordens_compra(numero, fornecedor_id, fornecedores(nome)), recebimento_itens(*)')
    .eq('id', recebimentoId).single();
  if (error) { showToast('Erro: ' + error.message, 'error'); return; }

  // O que já foi devolvido antes entra na conta: ninguém pode devolver
  // 5 kg de um item do qual só sobraram 2.
  const { data: jaDev } = await sb.from('devolucoes')
    .select('recebimento_item_id, quantidade').eq('recebimento_id', recebimentoId);
  const devolvido = {};
  (jaDev || []).forEach(d => {
    devolvido[d.recebimento_item_id] = (devolvido[d.recebimento_item_id] || 0) + parseFloat(d.quantidade);
  });

  _devRec = {
    rec,
    itens: (rec.recebimento_itens || [])
      .map(i => ({
        ...i,
        jaDevolvido: devolvido[i.id] || 0,
        disponivel: (parseFloat(i.quantidade_recebida) || 0) - (devolvido[i.id] || 0),
        devolver: '',
      }))
      .filter(i => i.disponivel > 0.0001)
      .sort((a, b) => String(a.item_nome).localeCompare(String(b.item_nome))),
  };

  document.getElementById('devTitulo').textContent =
    'Devolução — ' + fmtPO(rec.ordens_compra?.numero) + ' · ' + (rec.ordens_compra?.fornecedores?.nome || '');
  document.getElementById('dev-data').value = new Date().toISOString().slice(0, 10);
  document.getElementById('dev-nf').value = '';
  document.getElementById('dev-obs').value = '';
  document.getElementById('dev-recompra').checked = true;
  document.getElementById('dev-motivo').value = 'qualidade';

  _renderItensDevolucao();
  abrirModal('devolucaoModal');
}

function _renderItensDevolucao() {
  const cont = document.getElementById('devItens');
  if (!_devRec.itens.length) {
    cont.innerHTML = '<div class="empty-text">Não há saldo para devolver nesta entrega.</div>';
    return;
  }
  cont.innerHTML = `
    <div class="dev-linha dev-cabecalho">
      <div>ITEM</div><div class="right">RECEBIDO</div><div class="right">DEVOLVER</div>
    </div>
    ${_devRec.itens.map((i, n) => `
      <div class="dev-linha">
        <div>${_escEd(i.item_nome)}
          ${i.jaDevolvido ? `<div class="linha-origem">já devolvido: ${i.jaDevolvido}</div>` : ''}
        </div>
        <div class="right">${i.disponivel} ${_escEd(i.item_unidade || '')}</div>
        <input class="po-inp" type="text" inputmode="${modoTeclado(i.item_unidade)}" data-max="${i.disponivel}"
               value="${i.devolver}" placeholder="0"
               onchange="_mudarDevolucao(${n}, this.value)">
      </div>`).join('')}`;
}

function _mudarDevolucao(n, valor) {
  const it = _devRec.itens[n];
  const v = numBR(valor);
  if (v !== null && v > it.disponivel) {
    showToast(`Só há ${it.disponivel} ${it.item_unidade || ''} disponível deste item.`, 'error');
    it.devolver = it.disponivel;
    _renderItensDevolucao();
    return;
  }
  it.devolver = v === null ? '' : v;
}

async function salvarDevolucao() {
  const linhas = _devRec.itens.filter(i => parseFloat(i.devolver) > 0);
  if (!linhas.length) { showToast('Informe a quantidade de ao menos um item.', 'error'); return; }

  const btn = document.getElementById('dev-salvar');
  btn.disabled = true; btn.textContent = 'Registrando...';

  const motivo = document.getElementById('dev-motivo').value;
  const data   = document.getElementById('dev-data').value || new Date().toISOString().slice(0, 10);
  const nf     = document.getElementById('dev-nf').value.trim() || null;
  const obs    = document.getElementById('dev-obs').value.trim() || null;
  const recomprar = document.getElementById('dev-recompra').checked;

  const { error } = await sb.from('devolucoes').insert(linhas.map(i => ({
    recebimento_id:      _devRec.rec.id,
    recebimento_item_id: i.id,
    item_id:             i.item_id,
    item_nome:           i.item_nome,
    item_unidade:        i.item_unidade,
    quantidade:          parseFloat(i.devolver),
    motivo_codigo:       motivo,
    observacao:          obs,
    nota_fiscal_numero:  nf,
    data_devolucao:      data,
    gerou_pendencia:     recomprar,
    registrado_por:      window.state?.perfil?.id ?? null,
  })));

  btn.disabled = false; btn.textContent = 'Registrar';
  if (error) {
    showToast(error.code === 'PGRST204' || error.code === '42P01'
      ? 'Rode a migration 45 para habilitar a devolução.'
      : 'Erro: ' + error.message, 'error');
    return;
  }

  // A devolução vira pendência de recompra, do mesmo jeito que a falta na
  // entrega — quem devolveu continua precisando do produto.
  if (recomprar) {
    const { error: ep } = await sb.from('pendencias_compra').insert(linhas.map(i => ({
      origem_recebimento_id: _devRec.rec.id,
      origem_ordem_id:       _devRec.rec.ordem_id,
      item_id:               i.item_id,
      item_nome:             i.item_nome,
      item_unidade:          i.item_unidade,
      quantidade:            parseFloat(i.devolver),
      fornecedor_id:         _devRec.rec.ordens_compra?.fornecedor_id ?? null,
      motivo_codigo:         motivo === 'excesso' ? 'outro' : motivo,
      observacao:            'Devolvido em ' + data + (obs ? ' — ' + obs : ''),
      criada_por:            window.state?.perfil?.id ?? null,
    })));
    if (ep) showToast('Devolução registrada, mas a recompra não entrou na fila: ' + ep.message, 'error');
  }

  // Uma entrega com devolução é divergente por definição, mesmo que tenha
  // sido aceita limpa na doca.
  if (_devRec.rec.status === 'aceito') {
    await sb.from('recebimentos')
      .update({ status: 'aceito_com_divergencia' }).eq('id', _devRec.rec.id);
  }

  fecharModal('devolucaoModal');
  showToast(`Devolução registrada — ${linhas.length} item(ns).`, 'success');
  if (_devAoSalvar) _devAoSalvar();
}

// Total devolvido por recebimento, para as telas mostrarem o líquido.
async function devolucoesPorRecebimento(ids) {
  if (!ids?.length) return {};
  const { data, error } = await sb.from('devolucoes')
    .select('recebimento_id, quantidade').in('recebimento_id', ids);
  if (error) return {};
  const t = {};
  (data || []).forEach(d => {
    t[d.recebimento_id] = (t[d.recebimento_id] || 0) + parseFloat(d.quantidade);
  });
  return t;
}

function _montarEditorItem() {
  if (document.getElementById('itemEditorModal')) return;
  const div = document.createElement('div');
  div.className = 'modal-overlay';
  div.id = 'itemEditorModal';
  div.innerHTML = `
    <div class="modal modal-lg">
      <div class="modal-header">
        <span>Editar item</span>
        <button class="modal-close" onclick="fecharModal('itemEditorModal')">×</button>
      </div>
      <div class="modal-body">
        <div class="ed-secao">Nome</div>
        <div class="field">
          <label class="field-label">Nome de compra</label>
          <input class="input" id="ed-nome">
        </div>
        <div class="form-row col2 so-gerente">
          <div><label class="field-label">Nome na requisição</label>
            <input class="input" id="ed-curto" placeholder="vazio = usa o nome de compra"></div>
          <div><label class="field-label">Nome no inventário</label>
            <input class="input" id="ed-inv-nome" placeholder="vazio = usa o nome da requisição"></div>
        </div>

        <div class="ed-secao">Cadastro</div>
        <div class="form-row col3">
          <div><label class="field-label">Categoria</label>
            <select class="select" id="ed-cat">
              <option value="proteina">Proteína</option>
              <option value="laticinios">Laticínios</option>
              <option value="hortifruti">Hortifruti</option>
              <option value="diversos">Diversos</option>
            </select></div>
          <div><label class="field-label">Subgrupo na tela de pedido</label>
            <input class="input" id="ed-sub" list="ed-sub-lista"
                   placeholder="vazio = OUTROS">
            <datalist id="ed-sub-lista"></datalist></div>
          <div><label class="field-label">Unidade de compra</label>
            <input class="input" id="ed-unid" placeholder="KG, UN, CX..."></div>
        </div>

        <div class="ed-secao">Fornecedores deste item</div>
        <div id="ed-forn-lista"></div>
        <div class="ed-nota" id="ed-nota-forn"></div>
        <button class="btn btn-sm btn-secondary mt-2" onclick="_edAddFornecedor()">+ Adicionar fornecedor</button>

        <div class="form-row col2 so-gerente">
          <div><label class="field-label">Tipo de aquisição</label>
            <select class="select" id="ed-tipo" onchange="_edSincCheck()">
              <option value="comprado">Comprado</option>
              <option value="transformado">Transformado na cozinha</option>
              <option value="ambos">Ambos</option>
              <option value="externo">Comprado por outra equipe</option>
            </select></div>
          <div></div>
        </div>

        <div class="ed-checks so-gerente">
          <label><input type="checkbox" id="ed-compra" onchange="_edSincTipo()">
            Aparece na lista de compras</label>
          <label><input type="checkbox" id="ed-req"> Aparece na lista de requisição</label>
          <label><input type="checkbox" id="ed-chk"> Entra no checklist da Comissaria</label>
          <label><input type="checkbox" id="ed-inv"> Conta no inventário</label>
        </div>

        <div class="ed-secao so-gerente">Como a cozinha pede</div>
        <div class="form-row col3 so-gerente">
          <div><label class="field-label">Pede por</label>
            <select class="select" id="ed-pede" onchange="_edPedePor()">
              <option value="peso">Peso / unidade simples</option>
              <option value="pacote">Pacote (a Comissaria pesa)</option>
            </select></div>
          <div id="ed-box-rotulo"><label class="field-label">Rótulo do pacote</label>
            <select class="select" id="ed-rotulo">${
              _ROTULOS_PACOTE.map(r => `<option value="${r}">${r}</option>`).join('')}</select></div>
          <div id="ed-box-peso"><label class="field-label">Peso de 1 pacote (kg)</label>
            <input class="input" id="ed-peso" type="text" inputmode="decimal"
                   placeholder="em branco = o sistema aprende pesando"></div>
        </div>
        <div class="ed-nota so-gerente" id="ed-nota-pacote"></div>

        <div class="ed-secao so-gerente">Aproveitamento — usado no fechamento do inventário</div>
        <div class="form-row col2 so-gerente">
          <div><label class="field-label">Aproveitamento (%)</label>
            <input class="input" id="ed-aprov" type="number" step="1" min="1" max="100"
                   placeholder="62 = sobram 62% do peso comprado"
                   oninput="_edAproveitamento()"></div>
          <div><label class="field-label">Vem de qual item bruto</label>
            <select class="select" id="ed-origem"></select></div>
        </div>
        <div class="ed-nota so-gerente" id="ed-nota-aprov">Deixe em branco quando o item é
          contado do mesmo jeito que é comprado.</div>

      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="fecharModal('itemEditorModal')">Cancelar</button>
        <button class="btn btn-gold" id="ed-salvar" onclick="salvarEditorItem()">Salvar</button>
      </div>
    </div>`;
  document.body.appendChild(div);
}

let _edItem = null, _edAoSalvar = null;

async function abrirEditorItem(itemId, catalogo, aoSalvar) {
  _montarEditorItem();
  const { data, error } = await sb.from('itens').select('*').eq('id', itemId).single();
  if (error) { showToast('Não consegui ler o item: ' + error.message, 'error'); return; }
  _edItem = data; _edAoSalvar = aoSalvar || null;

  // Só o gerente enxerga e edita o que é gestão de cozinha.
  const soGerente = ['gerente_compras', 'master_sistema'].includes(window.state?.perfil?.perfil);
  document.querySelectorAll('#itemEditorModal .so-gerente')
    .forEach(el => el.style.display = soGerente ? '' : 'none');
  const v = (id, val) => document.getElementById(id).value = val ?? '';
  const c = (id, val) => document.getElementById(id).checked = !!val;
  v('ed-nome', data.nome);
  v('ed-curto', data.nome_curto);
  v('ed-inv-nome', data.nome_inventario);
  v('ed-cat', data.categoria || 'proteina');
  v('ed-sub', data.subcategoria);
  v('ed-unid', data.unidade);
  // O subgrupo e o que separa "BOVINOS" de "PESCADOS" na tela de pedido.
  // Digitado livre viraria grupo novo por causa de um acento, entao a lista
  // oferece os que ja existem na mesma categoria.
  const subs = [...new Set((catalogo || [])
    .filter(i => i.categoria === data.categoria && i.subcategoria)
    .map(i => String(i.subcategoria).trim()))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  document.getElementById('ed-sub-lista').innerHTML =
    subs.map(x => `<option value="${_escEd(x)}">`).join('');
  // Preço e prazo são do PAR item + fornecedor, então moram aqui dentro:
  // é a mesma tela onde se decide quem é o principal.
  const { data: vinc } = await sb.from('item_fornecedores')
    .select('id, fornecedor_id, preco_unitario, prazo_entrega_dias, preferencia, fornecedores(nome)')
    .eq('item_id', itemId).eq('ativo', true);

  _edForn = (vinc || []).map(x => ({
    id: x.id,
    fornecedor_id: x.fornecedor_id,
    nome: x.fornecedores?.nome || '(fornecedor removido)',
    preco: x.preco_unitario ?? '',
    prazo: x.prazo_entrega_dias ?? '',
    preferencia: x.preferencia ?? 2,
    remover: false,
    original: {
      preco: x.preco_unitario, prazo: x.prazo_entrega_dias, preferencia: x.preferencia,
    },
  })).sort((a, b) => a.preferencia - b.preferencia || a.nome.localeCompare(b.nome));

  // Lista de fornecedores para o seletor de novos vínculos
  const { data: todosF } = await sb.from('fornecedores')
    .select('id, nome').eq('ativo', true).order('nome');
  _edTodosForn = todosF || [];

  _edRenderForn();

  v('ed-tipo', data.tipo_aquisicao || 'comprado');
  c('ed-req', ehDeRequisicao(data));
  c('ed-compra', ehCompravel(data));
  c('ed-chk', data.no_checklist_estoque);
  c('ed-inv', data.inventario);
  v('ed-pede', data.pede_por === 'pacote' ? 'pacote' : 'peso');
  v('ed-rotulo', rotuloPacote(data));
  v('ed-peso', data.peso_medio_pacote);
  v('ed-aprov', data.aproveitamento_pct);

  // Origem: só itens da MESMA categoria. Um filé de peixe vem de um peixe;
  // oferecer o catálogo inteiro só aumenta a chance de escolher errado.
  const irmaos = (catalogo || [])
    .filter(i => i.id !== data.id && i.categoria === data.categoria)
    .sort((a, b) => String(a.nome).localeCompare(String(b.nome), 'pt-BR'));
  document.getElementById('ed-origem').innerHTML =
    '<option value="">— nenhum, é o próprio item comprado —</option>'
    + irmaos.map(i => `<option value="${i.id}">${_escEd(i.nome)}</option>`).join('');
  v('ed-origem', data.item_origem_id);

  _edPedePor(); _edAproveitamento();
  abrirModal('itemEditorModal');
}

// ── Fornecedores do item ─────────────────────────────────────────
let _edForn = [];
let _edTodosForn = [];

function _edRenderForn() {
  const cont = document.getElementById('ed-forn-lista');
  const visiveis = _edForn.filter(f => !f.remover);

  if (!visiveis.length) {
    cont.innerHTML = '<div class="empty-text" style="padding:10px">Nenhum fornecedor cadastrado.</div>';
  } else {
    cont.innerHTML = `
      <div class="ed-forn-linha ed-forn-cab">
        <div>FORNECEDOR</div><div class="right">PREÇO UN. (R$)</div>
        <div class="right">PRAZO (DIAS)</div><div>PREFERÊNCIA</div><div></div>
      </div>
      ${_edForn.map((f, n) => f.remover ? '' : `
        <div class="ed-forn-linha">
          <div>${_escEd(f.nome)}</div>
          <input class="po-inp" type="text" inputmode="decimal" value="${f.preco}"
                 onchange="_edMudarForn(${n},'preco',this.value)">
          <input class="po-inp" type="number" step="1" min="0" value="${f.prazo}"
                 placeholder="padrão" onchange="_edMudarForn(${n},'prazo',this.value)">
          <select class="select" onchange="_edMudarForn(${n},'preferencia',this.value)">
            <option value="1" ${f.preferencia === 1 ? 'selected' : ''}>Principal</option>
            <option value="2" ${f.preferencia === 2 ? 'selected' : ''}>Secundário</option>
            <option value="3" ${f.preferencia === 3 ? 'selected' : ''}>Esporádico</option>
          </select>
          <button class="po-del" title="Tirar este fornecedor do item"
                  onclick="_edMudarForn(${n},'remover',true)">✕</button>
        </div>`).join('')}`;
  }

  const principais = visiveis.filter(f => f.preferencia === 1).length;
  const nota = document.getElementById('ed-nota-forn');
  nota.className = principais > 1 ? 'ed-nota ed-nota-erro' : 'ed-nota';
  nota.textContent = principais > 1
    ? 'Mais de um fornecedor marcado como principal — só um pode ser.'
    : '';
}

function _edMudarForn(n, campo, valor) {
  const f = _edForn[n];
  if (campo === 'preferencia') {
    const novo = parseInt(valor, 10);
    // Principal é exclusivo: marcar um rebaixa o anterior, em vez de deixar
    // dois principais e a PO escolher no sorteio.
    if (novo === 1) _edForn.forEach(o => { if (o !== f && o.preferencia === 1) o.preferencia = 2; });
    f.preferencia = novo;
  } else if (campo === 'remover') {
    f.remover = true;
  } else {
    f[campo] = valor === '' ? '' : numBR(valor);
  }
  _edRenderForn();
}

function _edAddFornecedor() {
  const jaTem = new Set(_edForn.filter(f => !f.remover).map(f => f.fornecedor_id));
  const livres = _edTodosForn.filter(f => !jaTem.has(f.id));
  if (!livres.length) { showToast('Todos os fornecedores já estão neste item.', 'info'); return; }

  const cont = document.getElementById('ed-forn-lista');
  const div = document.createElement('div');
  div.className = 'ed-forn-linha';
  div.id = 'ed-forn-novo';
  div.innerHTML = `
    <select class="select" id="ed-forn-novo-id">
      ${livres.map(f => `<option value="${f.id}">${_escEd(f.nome)}</option>`).join('')}
    </select>
    <input class="po-inp" type="text" inputmode="decimal" id="ed-forn-novo-preco" placeholder="preço">
    <input class="po-inp" type="number" step="1" min="0" id="ed-forn-novo-prazo" placeholder="padrão">
    <select class="select" id="ed-forn-novo-pref">
      <option value="1">Principal</option>
      <option value="2" selected>Secundário</option>
      <option value="3">Esporádico</option>
    </select>
    <button class="po-del" onclick="_edConfirmarNovoForn()" title="Incluir">✓</button>`;
  cont.appendChild(div);
  document.getElementById('ed-forn-novo-id').focus();
}

function _edConfirmarNovoForn() {
  const id = document.getElementById('ed-forn-novo-id').value;
  const f = _edTodosForn.find(x => x.id === id);
  if (!f) return;
  const preco = document.getElementById('ed-forn-novo-preco').value;
  const prazo = document.getElementById('ed-forn-novo-prazo').value;
  const pref  = parseInt(document.getElementById('ed-forn-novo-pref').value, 10);

  if (pref === 1) _edForn.forEach(o => { if (o.preferencia === 1) o.preferencia = 2; });
  _edForn.push({
    id: null, fornecedor_id: f.id, nome: f.nome,
    preco: preco === '' ? '' : parseFloat(preco),
    prazo: prazo === '' ? '' : parseInt(prazo, 10),
    preferencia: pref, remover: false, original: null,
  });
  _edRenderForn();
}

// Grava os vínculos. Só toca no que mudou — reescrever tudo carimbaria
// preco_atualizado_em em linha que ninguém editou, e a data do preço é
// exatamente o que a compradora usa para decidir se a referência vale.
async function _edSalvarFornecedores(itemId) {
  const hoje = new Date().toISOString().slice(0, 10);
  const erros = [];

  for (const f of _edForn) {
    const preco = f.preco === '' ? null : f.preco;
    const prazo = f.prazo === '' ? null : f.prazo;

    if (f.remover) {
      if (f.id) {
        const { error } = await sb.from('item_fornecedores').update({ ativo: false }).eq('id', f.id);
        if (error) erros.push(f.nome + ': ' + error.message);
      }
      continue;
    }

    if (!f.id) {
      const { error } = await sb.from('item_fornecedores').insert({
        item_id: itemId, fornecedor_id: f.fornecedor_id,
        preco_unitario: preco, prazo_entrega_dias: prazo,
        preferencia: f.preferencia, ativo: true,
        preco_atualizado_em: preco != null ? hoje : null,
      });
      if (error) erros.push(f.nome + ': ' + error.message);
      continue;
    }

    const mudou = preco !== f.original.preco || prazo !== f.original.prazo
               || f.preferencia !== f.original.preferencia;
    if (!mudou) continue;

    const patch = { preco_unitario: preco, prazo_entrega_dias: prazo, preferencia: f.preferencia };
    if (preco !== f.original.preco && preco != null) patch.preco_atualizado_em = hoje;
    const { error } = await sb.from('item_fornecedores').update(patch).eq('id', f.id);
    if (error) erros.push(f.nome + ': ' + error.message);
  }

  return erros;
}

// Rótulo e peso só existem no regime de pacote.
function _edPedePor() {
  const pac = document.getElementById('ed-pede').value === 'pacote';
  document.getElementById('ed-box-rotulo').style.visibility = pac ? '' : 'hidden';
  document.getElementById('ed-box-peso').style.visibility   = pac ? '' : 'hidden';
  document.getElementById('ed-nota-pacote').textContent = pac
    ? 'Pacote abre dois campos para a Comissaria: quantos pacotes vieram e quanto pesou. '
    + 'Só use quando a cozinha pede embalagem e a entrega é por peso.'
    : '';
}

// O erro que a faixa do banco não pega sozinha: digitar 0,62 achando que é
// fator. Aqui isso vira aviso antes de virar inventário errado.
function _edAproveitamento() {
  const el = document.getElementById('ed-aprov');
  const n = numBR(el.value);
  const nota = document.getElementById('ed-nota-aprov');
  if (!el.value) {
    nota.className = 'ed-nota';
    nota.textContent = 'Deixe em branco quando o item é contado do mesmo jeito que é comprado.';
  // Piso 1, igual ao do banco: 0,62 é o fator digitado no lugar da
  // porcentagem, e passaria por qualquer teste de "maior que zero".
  } else if (n === null || n < 1 || n > 100) {
    nota.className = 'ed-nota ed-nota-erro';
    nota.textContent = 'Use a porcentagem inteira, de 1 a 100. 62 quer dizer 62%.';
  } else {
    nota.className = 'ed-nota';
    nota.textContent = `Contou 10 kg deste item? São ${(10 / (n / 100)).toFixed(1)} kg do item bruto — `
      + 'é esse peso que multiplica o preço no fechamento.';
  }
}

// O checkbox e o seletor de tipo descrevem a MESMA regra. Sincronizo os
// dois na tela para nao existir estado impossivel: "Comprado" marcado com
// a caixa de compras desmarcada nao quer dizer nada.
function _edSincTipo() {
  const marcado = document.getElementById('ed-compra').checked;
  const sel = document.getElementById('ed-tipo');
  if (!sel) return;
  if (marcado) {
    // Sai de transformado/externo; 'ambos' ja aparece na compra, entao fica.
    if (sel.value === 'transformado' || sel.value === 'externo') sel.value = 'comprado';
  } else if (sel.value !== 'externo') {
    // Desmarcar num item externo nao o transforma em "feito na cozinha".
    sel.value = 'transformado';
  }
}

function _edSincCheck() {
  const el = document.getElementById('ed-compra');
  if (el) el.checked = !['transformado', 'externo'].includes(document.getElementById('ed-tipo').value);
}

async function salvarEditorItem() {
  if (!_edItem) return;
  const t = id => document.getElementById(id).value.trim();
  const b = id => document.getElementById(id).checked;

  const nome = t('ed-nome');
  if (!nome) { showToast('O nome de compra não pode ficar vazio.', 'error'); return; }

  const pacote = document.getElementById('ed-pede').value === 'pacote';
  const peso   = numBR(t('ed-peso'));
  const aprov  = t('ed-aprov') ? numBR(t('ed-aprov')) : null;
  if (aprov != null && (aprov < 1 || aprov > 100)) {
    showToast('Aproveitamento tem que ser uma porcentagem de 1 a 100. '
            + 'Para 62%, escreva 62 — não 0,62.', 'error'); return;
  }

  const soGerente = ['gerente_compras', 'master_sistema'].includes(window.state?.perfil?.perfil);

  // O comprador manda só nos campos de compra. Os de cozinha nem entram no
  // patch — enviar o valor da tela escondida gravaria o que estava em branco.
  const patch = {
    nome,
    categoria:       document.getElementById('ed-cat').value,
    subcategoria:    t('ed-sub') || null,
    unidade:         t('ed-unid') || _edItem.unidade,
    // Deixa de ser digitado: é o fornecedor marcado como principal na lista.
    fornecedor_principal:
      _edForn.find(f => !f.remover && f.preferencia === 1)?.nome
      ?? _edItem.fornecedor_principal ?? null,
  };

  // Gestão de cozinha — só o gerente escreve. Para o comprador estes campos
  // estão escondidos, e um <input> escondido devolve o valor que estava nele:
  // incluí-los no patch gravaria em branco o que ele nem viu.
  if (soGerente) {
    Object.assign(patch, {
      nome_curto:           t('ed-curto') || null,
      nome_inventario:      t('ed-inv-nome') || null,
      tipo_aquisicao:       document.getElementById('ed-tipo').value || 'comprado',
      req_ativo:            b('ed-req'),
      no_checklist_estoque: b('ed-chk'),
      inventario:           b('ed-inv'),
      pede_por:             pacote ? 'pacote' : 'peso',
      rotulo_pacote:        pacote ? document.getElementById('ed-rotulo').value : _edItem.rotulo_pacote,
      // Fora do regime de pacote o peso médio é inerte — nenhuma tela lê. Não
      // apago: em 9 itens ele foi medido na balança, e apagar medição real
      // para limpar campo que ninguém lê é perda pura.
      peso_medio_pacote: pacote ? (peso === null || peso <= 0 ? null : peso) : _edItem.peso_medio_pacote,
      aproveitamento_pct: aprov,
      item_origem_id:     document.getElementById('ed-origem').value || null,
      // Editado à mão resolve a ambiguidade que a carga automática deixou.
      req_revisar: false,
    });
  }

  const btn = document.getElementById('ed-salvar');
  btn.disabled = true; btn.textContent = 'Salvando...';
  let { data, error } = await sb.from('itens')
    .update(patch).eq('id', _edItem.id).select().maybeSingle();
  // Sem a migration 44 a coluna tipo_aquisicao nao existe. Grava o resto em
  // vez de recusar o salvamento inteiro por causa de um campo novo.
  if (error && (error.code === 'PGRST204' || error.code === '42703')) {
    const { tipo_aquisicao, ...semTipo } = patch;
    ({ data, error } = await sb.from('itens')
      .update(semTipo).eq('id', _edItem.id).select().maybeSingle());
  }
  btn.disabled = false; btn.textContent = 'Salvar';

  if (error) { showToast(_msgErroEditor(error, patch), 'error'); return; }

  const errosForn = await _edSalvarFornecedores(_edItem.id);
  if (errosForn.length) showToast('Fornecedores: ' + errosForn[0], 'error');
  // A RLS não dá erro em UPDATE bloqueado: devolve zero linhas e a tela
  // acharia que salvou. Quem não pode editar precisa saber disso.
  if (!data) {
    showToast('Seu perfil não tem permissão para editar o catálogo.', 'error');
    return;
  }
  _edItem = data;
  fecharModal('itemEditorModal');
  showToast('Item atualizado.', 'success');
  if (_edAoSalvar) _edAoSalvar(data);
}

function _msgErroEditor(err, patch) {
  const m = err.message || '';
  // Nome repetido: o banco so diz o nome da constraint. Quem esta na tela
  // precisa saber QUAL nome ja esta em uso — senao a mensagem nao ajuda.
  // Nada foi gravado: o UPDATE inteiro foi recusado.
  if (err.code === '23505' && /itens_nome_categoria_key/.test(m)) {
    const cat = _CAT_ITEM[patch?.categoria] || patch?.categoria || '';
    return `Já existe outro item chamado "${patch?.nome}" em ${cat}. `
         + 'Dois itens não podem ter o mesmo nome dentro da mesma categoria. '
         + 'Nada foi alterado — mude o nome ou desative o repetido.';
  }
  if (err.code === 'PGRST204' || err.code === '42703'
      || /aproveitamento_pct|item_origem_id|nome_inventario/.test(m)) {
    return 'Os campos de aproveitamento e nome de inventário ainda não existem no banco — falta rodar a migration 40.';
  }
  if (/itens_aproveitamento_faixa/.test(m)) return 'Aproveitamento tem que ficar entre 1% e 100%.';
  if (/itens_origem_nao_circular/.test(m)) return 'O item não pode vir dele mesmo.';
  return 'Erro: ' + m;
}

// =====================================================================
// PEDIDO POR PACOTE × CONSUMO POR PESO
// =====================================================================
// Boa parte das proteínas é pedida em pacote de peso variável: o
// cozinheiro pede "2 pacotes de filé mignon", a Comissaria pesa e o peso
// real nunca bate. Enquanto existia um campo só para as duas coisas, isso
// era registrado como divergência — 58% das divergências do piloto eram
// só isso, e nenhuma era falta de nada.
//
// Regra: a unidade do pedido é propriedade do ITEM, não escolha de quem
// pede. Se fosse escolha, "2" às vezes seria pacote e às vezes quilo, e
// nenhum relatório posterior conseguiria somar os dois.
//
//   quantidade_solicitada   pacotes      ← o que o PDV pediu
//   pacotes_entregues       pacotes      ← divergência é medida AQUI
//   quantidade_entregue     peso real    ← relatório e inventário usam ISTO
//
// Enquanto a migration 28 não roda, pede_por vem indefinido e tudo se
// comporta como antes — as telas continuam funcionando sem a coluna.

function ehPacote(x) {
  return x?.pede_por === 'pacote' || x?.pedido_por === 'pacote';
}
function rotuloPacote(x) { return x?.rotulo_pacote || 'PCT'; }

// Unidade em que o peso é medido. Metade dos itens de pacote tem
// unidade = 'PCT' no catálogo — mostrar "≈ 3,06 PCT" não quer dizer nada.
// A balança pesa em quilo, então quando a unidade cadastrada é a própria
// embalagem, o peso vai em kg.
const _UNIDADES_DE_PESO = new Set(['kg', 'g', 'gr', 'l', 'lt', 'ml']);
function unidadePeso(x) {
  const u = String(x?.unidade ?? x?.item_unidade ?? '').trim().toLowerCase();
  return _UNIDADES_DE_PESO.has(u) ? u : 'kg';
}

// =====================================================================
// QUANTIDADE PARA O INVENTÁRIO
// =====================================================================
// O relatório alimenta o inventário, e inventário se mede em PESO. Um item
// pedido em pacote tem duas grandezas na mesma linha:
//
//   pacotes_entregues   3 PCT     <- controle de separação, NÃO é estoque
//   quantidade_entregue 0,21 kg   <- isto é o que entra no inventário
//
// Somar "3" junto com quilos na mesma coluna foi o que fez o relatório
// mostrar 3 unidades de hambúrguer kids onde havia 210 gramas. Some
// pacote com quilo e o total não significa nada.
//
// A exceção são os itens que a Comissaria conta e entrega em unidade
// mesmo (iogurte 170 g, ovo, tablete de manteiga): esses continuam em UN,
// porque é assim que o inventário os conta.
//
// O SISTEMA NÃO ESTIMA. Decisão do Fernando em 2026-08-16: a resposta da
// Comissaria é sempre o peso pesado, e o relatório mostra esse peso ou não
// mostra nada. Cheguei a implementar a conversão por peso médio da
// embalagem e tirei — um número calculado no meio de uma coluna de números
// medidos é indistinguível deles, e essa coluna vira inventário e depois
// vira valor para a auditoria. Falta de peso tem que aparecer como falta.
//
// Devolve { qtd, unidade, semPeso }.

// Mes corrente pelo relogio LOCAL, nao pelo UTC.
// toISOString() converte para UTC antes de formatar: as 21h de 31/08 em
// Brasilia ja e 01/09 em Londres, e a tela abriria setembro. Como a
// contagem do mes acontece justamente na virada, o erro so apareceria na
// pior noite possivel.
function mesCorrente() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString().slice(0, 7);
}

function qtdInventario(it) {
  const pacote = it?.pedido_por === 'pacote' || it?.pede_por === 'pacote';
  const entregue = it?.quantidade_entregue;

  if (!pacote) {
    const q = entregue != null ? parseFloat(entregue)
            : parseFloat(it?.quantidade_solicitada ?? 0);
    return { qtd: q || 0, unidade: it?.item_unidade || it?.unidade || '', semPeso: false };
  }

  const un = unidadePeso(it);
  if (entregue != null) return { qtd: parseFloat(entregue) || 0, unidade: un, semPeso: false };

  // Pedido em pacote e ninguém pesou: a quantidade é desconhecida. Devolver
  // a contagem de pacotes somaria pacote com quilo na mesma coluna, que foi
  // o que fez 3 pacotes de hambúrguer kids virarem "3" no relatório.
  return { qtd: 0, unidade: un, semPeso: true };
}

// Peso que não faz sentido nenhum para a linha. Devolve o texto do aviso,
// ou '' quando está tudo bem. Não bloqueia — confirma: peso de verdade
// varia muito, e travar a Comissaria numa entrega legítima é pior.
//
// Duas peneiras, porque foram dois erros diferentes de digitação:
//   fator 1000  grama digitada no campo de quilo (avocado 0,3 -> 660)
//   fora de faixa  qualquer coisa acima de 2 toneladas numa requisição
function pesoAbsurdo(item, entrega) {
  const peso = parseFloat(entrega?.qtdEntregue);
  if (!(peso > 0)) return '';

  if (peso > 2000) {
    return `O peso informado foi ${peso.toLocaleString('pt-BR')} kg. `
         + 'Uma requisição de cozinha não chega a isso.';
  }
  const pm = parseFloat(item?.peso_medio_pacote ?? 0) || 0;
  const pct = parseFloat(entrega?.pacotesEntregues ?? entrega?.pedido ?? 0) || 0;
  if (pm > 0 && pct > 0) {
    const esperado = pm * pct;
    if (peso > esperado * 20) {
      return `O peso informado foi ${peso.toLocaleString('pt-BR')} kg, mas ${pct} `
           + `embalagem(ns) deste item pesa(m) por volta de `
           + `${esperado.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} kg. `
           + 'Confira se o valor não foi digitado em gramas.';
    }
  }
  const pedido = parseFloat(entrega?.pedido ?? 0) || 0;
  if (!pm && pedido > 0 && peso > pedido * 100) {
    return `Pediram ${pedido} e o peso informado foi `
         + `${peso.toLocaleString('pt-BR')} kg. Confira se não está em gramas.`;
  }
  return '';
}

// "≈ 4,4 kg". Devolve vazio quando ninguém informou nem pesou ainda —
// é melhor não mostrar estimativa nenhuma do que mostrar uma inventada.
//
// DESLIGADA em 19/09/2026, decisão do Fernando (DECISOES_PENDENTES G2):
// agosto, o primeiro mês de operação, teve muitas pesagens erradas, e a
// média aprendida com elas não é confiável. O sistema continua aprendendo
// (registrar_peso_pacote) e as pesagens brutas ficam em requisicao_itens;
// para religar, recalcular a média só a partir de setembro e trocar
// MOSTRAR_ESTIMATIVA_PESO para true. Lembrete agendado para dezembro.
const MOSTRAR_ESTIMATIVA_PESO = false;
function estimativaPeso(qtd, pesoMedio, unidade) {
  if (!MOSTRAR_ESTIMATIVA_PESO) return '';
  const p = parseFloat(pesoMedio), q = parseFloat(qtd);
  if (!p || !(q > 0)) return '';
  const total = q * p;
  return `≈ ${total.toLocaleString('pt-BR', { maximumFractionDigits: total < 10 ? 2 : 1 })} ${unidade || 'kg'}`;
}

// ---------------------------------------------------------------------
// PESO BRUTO — do que se pesa na balança ao que o hotel comprou
// ---------------------------------------------------------------------
// A Comissária pesa o que está entregando, já limpo. O custo da cozinha é
// do peso COMPRADO: o que saiu na limpeza foi pago do mesmo jeito. O fator
// sobe a cadeia do catálogo (porção → filé → peixe inteiro, migration 40),
// então dois saltos multiplicam.
//
// Sem aproveitamento preenchido devolve null, e a tela não mostra nada —
// item comprado pronto é o próprio peso bruto.
function fatorPesoBruto(itemId, catalogo) {
  if (!itemId || !catalogo) return null;
  const porId = catalogo instanceof Map
    ? catalogo : new Map(catalogo.map(i => [i.id, i]));
  let fator = 1, passos = [], atual = porId.get(itemId), voltas = 0;
  while (atual && Number(atual.aproveitamento_pct) > 0 && voltas++ < 6) {
    fator = fator * 100 / Number(atual.aproveitamento_pct);
    passos.push(Number(atual.aproveitamento_pct));
    if (!atual.item_origem_id) break;
    atual = porId.get(atual.item_origem_id);
  }
  return passos.length ? { fator, passos, origem: atual || null } : null;
}

const _pbNum = n => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: 3 });

// A linha que a Comissária lê: quanto rende, por quanto multiplica e qual é
// o peso bruto do que ela acabou de pesar.
// A conta inteira, e nao so o resultado: a Comissaria precisa poder conferir
// o numero sem refazer na calculadora, que e o que ela fazia ate 02/10.
// Antes de pesar, so o que da para dizer e o aproveitamento e o fator.
function avisoPesoBruto(itemId, peso, unidade, catalogo) {
  const f = fatorPesoBruto(itemId, catalogo);
  if (!f) return '';
  const p = numBR(peso);   // a Comissaria digita "1,85"
  const un = unidade || 'kg';
  const fat = f.fator.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const aprov = 'aproveitamento ' + f.passos.map(x => _pbNum(x) + '%').join(' · ');
  return '<span class="peso-bruto">' + (p > 0
    ? 'líquido ' + _pbNum(p) + ' ' + un + ' × ' + fat
      + ' = bruto <strong>' + _pbNum(p * f.fator) + ' ' + un + '</strong> · ' + aprov
    : aprov + ' · fator ' + fat)
    + '</span>';
}

// O relatorio da tela sai na mesma grandeza que a planilha do fechamento.
// A Comissaria digitava o peso bruto, calculado na calculadora, ate o corte;
// a partir dele digita o liquido e quem multiplica e o sistema. Por isso a
// conversao e decidida LINHA A LINHA pela competencia da requisicao, igual ao
// CASE do exportador (migration 82) — um relatorio que atravessa o corte
// converte so a parte de depois, e o que foi digitado em bruto fica como esta.
//
// Se este calculo divergir do SQL, a planilha e a tela mostram numeros
// diferentes do mesmo mes, e nao ha como saber qual esta certo.
function qtdPesoBruto(inv, itemId, competencia, catalogo, desde) {
  if (!desde || !competencia || String(competencia) < String(desde)) return inv;
  const f = fatorPesoBruto(itemId, catalogo);
  if (!f) return inv;
  return Object.assign({}, inv, { qtd: inv.qtd * f.fator, pesoBruto: true, fator: f.fator });
}

// Congela no item do pedido como ele era na hora: se o catálogo mudar de
// regime depois, o pedido antigo continua sendo lido do jeito que foi feito.
//
// Devolve pedido_por SEMPRE, inclusive 'peso'. Não é redundância: o
// PostgREST monta um INSERT em lote com a UNIÃO das chaves de todas as
// linhas e preenche com NULL o que faltar numa delas — não com o DEFAULT.
// Omitir a chave nos itens comuns fazia um pedido misto (um item de pacote
// + um item normal) violar o NOT NULL da coluna e falhar inteiro.
function snapshotPacote(item) {
  return ehPacote(item)
    ? { pedido_por: 'pacote', peso_medio_pacote: item.peso_medio_pacote ?? null }
    : { pedido_por: 'peso',   peso_medio_pacote: null };
}

// =====================================================================
// IDEMPOTÊNCIA DE ENVIO
// =====================================================================
// Cada "carrinho" carrega um UUID. Ele vai no INSERT e o banco tem índice
// UNIQUE sobre a coluna client_token — se o mesmo envio chegar duas vezes
// (clique repetido, retry de rede, duas abas abertas), o Postgres recusa a
// segunda gravação com o erro 23505 em vez de criar um pedido duplicado.

function novoClientToken() {
  if (window.crypto?.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
  });
}

// Guarda tokens por chave ('compra', 'req', 'manual'...). O token só troca
// depois que o envio conclui — assim o retry reaproveita o mesmo e é barrado.
const _tokensCarrinho = {};
function tokenCarrinho(chave = 'default') {
  if (!_tokensCarrinho[chave]) _tokensCarrinho[chave] = novoClientToken();
  return _tokensCarrinho[chave];
}
function resetTokenCarrinho(chave = 'default') {
  _tokensCarrinho[chave] = null;
}

// true quando o erro do Supabase é violação de índice único
function ehEnvioDuplicado(err) {
  return err && (err.code === '23505' || /duplicate key/i.test(err.message || ''));
}

// =====================================================================
// PEDIDO PROGRAMADO — só o hortifruti espera a data (27/10/2026)
// =====================================================================
// Com data de entrega no futuro, só o HORTIFRUTI vai para a lista mais perto
// da entrega: é o que estraga. Proteína, laticínio e o resto entram na
// primeira lista possível (regra das 10h), porque às vezes demoram a chegar.
// Carrinho misto vira duas solicitações, uma para cada lista.
//
// `itens` é o payload do criar_solicitacao_compra; `catalogo` são os itens
// do catálogo, que é o que o calcularCompetenciaFinal da tela lê (o prazo).
function gruposDaCompra(itens, catalogo, dataEntrega, calcular) {
  const horti = c => c === 'hortifruti';
  const prog  = itens.filter(i => horti(i.item_categoria));
  const resto = itens.filter(i => !horti(i.item_categoria));
  const compProg  = isoDate(calcular(dataEntrega, catalogo.filter(i => horti(i.categoria))));
  const compResto = isoDate(calcular(null, catalogo.filter(i => !horti(i.categoria))));
  if (!prog.length)  return [{ itens: resto, competencia: compResto }];
  if (!resto.length) return [{ itens: prog, competencia: compProg }];
  if (compProg === compResto) return [{ itens, competencia: compResto }];
  return [{ itens: prog, competencia: compProg }, { itens: resto, competencia: compResto }];
}

// Uma chamada por grupo. O segundo grupo tem token próprio: se a rede cair
// entre as duas, o reenvio é barrado no primeiro (já gravado) e grava só o
// que faltou. Devolve os ids gravados; se TUDO já estava gravado, lança o
// erro de duplicata, que cada tela já trata.
async function enviarCompraEmGrupos(grupos, base, chaveToken) {
  const ids = [];
  let dup = null;
  for (let g = 0; g < grupos.length; g++) {
    const { data, error } = await sb.rpc('criar_solicitacao_compra', {
      ...base,
      p_client_token:     tokenCarrinho(g ? chaveToken + ':2' : chaveToken),
      p_itens:            grupos[g].itens,
      p_data_competencia: grupos[g].competencia,
      p_solicitacao_id:   g ? null : (base.p_solicitacao_id || null),
    });
    if (error && ehEnvioDuplicado(error)) { dup = error; continue; }
    if (error) throw error;
    ids.push(data);
  }
  if (!ids.length && dup) throw dup;
  resetTokenCarrinho(chaveToken + ':2');
  return ids;
}

// true quando a coluna client_token ainda não existe (migration 17 não rodou).
// PGRST204 = coluna não encontrada no schema cache do PostgREST; 42703 = undefined_column.
function faltaColunaToken(err) {
  return err && (err.code === 'PGRST204' || err.code === '42703'
    || /client_token/i.test(err.message || ''));
}

// INSERT com token de idempotência e degradação graciosa.
// Se a coluna client_token ainda não existir no banco, refaz o INSERT sem ela —
// assim o sistema funciona antes e depois da migration 17, sem quebrar o deploy.
async function inserirIdempotente(sb, tabela, payload, chaveToken, selectStr = '*') {
  const comToken = { ...payload, client_token: tokenCarrinho(chaveToken) };
  let r = await sb.from(tabela).insert(comToken).select(selectStr).single();

  if (r.error && faltaColunaToken(r.error) && !ehEnvioDuplicado(r.error)) {
    console.warn('[idempotência] coluna client_token ausente — rode a migration 17. Gravando sem token.');
    r = await sb.from(tabela).insert(payload).select(selectStr).single();
  }
  return r;
}

// =====================================================================
// DATA AINDA SENDO DIGITADA
// =====================================================================
// Num <input type="date">, o navegador dispara change a cada segmento que
// a pessoa completa — inclusive com o ano pela metade. Se o handler grava e
// redesenha a tela, o campo é recriado no meio da digitação e a pessoa nunca
// termina de escrever o ano. Foi o que aconteceu na validade do recebimento
// e de novo na validade da proposta, na cotação.
//
// A regra é simples: enquanto o ano não fizer sentido, ignore o evento.
function dataIncompleta(iso) {
  const ano = parseInt(String(iso || '').slice(0, 4), 10);
  return !ano || ano < 1900;
}

// =====================================================================
// AVISO DE CONEXÃO
// =====================================================================
// O sistema exige internet para gravar. Sem service worker não há fila
// offline — então o mínimo é avisar o usuário antes que ele perca o que
// digitou. Chame instalarAvisoConexao() no load de cada tela.

// =====================================================================
// SELEÇÃO AUTOMÁTICA EM CAMPO DE QUANTIDADE
// =====================================================================
// No celular, tocar num campo que já tem valor põe o cursor no meio do
// número — a pessoa precisa apagar dígito por dígito antes de digitar o
// certo. Selecionar o conteúdo ao focar faz o primeiro toque substituir
// tudo, que é o que se espera de um campo de quantidade.
//
// O adiamento é necessário: no toque, o navegador dá o foco e SÓ DEPOIS
// posiciona o cursor. Selecionar direto no focus seria desfeito em seguida.
// Usamos setTimeout e não requestAnimationFrame porque o rAF não dispara
// quando a aba está em segundo plano — o campo ficaria sem seleção.
//
// Listener único no document — vale para campo criado depois, que é o
// caso de todas as listas montadas por innerHTML.
document.addEventListener('focusin', e => {
  const el = e.target;
  if (el instanceof HTMLInputElement && el.type === 'number' && el.value !== '') {
    setTimeout(() => {
      // O campo pode ter perdido o foco entre o evento e agora
      if (document.activeElement === el) { try { el.select(); } catch {} }
    }, 0);
  }
});

// =====================================================================
// DETALHE DE UM REGISTRO
// =====================================================================
// As listas mostravam a linha (data, PDV, status, nº de itens) mas não
// deixavam abrir: para saber O QUE tinha dentro do pedido, não havia
// caminho. Isso valia para quase toda tela — só a fila da Comissaria
// abria. Aqui fica o modal, criado uma vez e reaproveitado; cada tela
// só monta o conteúdo.
//
//   abrirDetalhe('PO-00012 — FABENE', '<table>...</table>')
//   abrirDetalhe('Carregando...', null)   → mostra o estado de carga

// =====================================================================
// TIMELINE DO ITEM — onde o pedido está, sem precisar perguntar
// =====================================================================
// Hoje quem quer saber onde está o pedido pergunta para alguém, e a
// resposta some quando a conversa acaba. A timeline responde sozinha.
//
// Fica ABAIXO da tabela, não como linha dela: no celular a tabela vira
// card, e uma linha de colspan quebraria o layout — e a checagem de
// consistência de tabela, que compara <th> com <td>.
//
// O conteúdo vem inteiro do servidor (migration 47). A tela não decide o
// que mostrar nem calcula etapa: recebe a lista pronta e desenha. É o que
// garante que preço não apareça — não é a tela que esconde, é o servidor
// que não manda.

const _ICONE_TIMELINE = { true: '●', false: '✕', null: '○' };

async function abrirTimelineItem(sb, tipo, itemId, botao) {
  const alvo = document.getElementById('timelineItem');
  if (!alvo) return;

  // Segundo clique no mesmo item fecha — é o que a pessoa espera.
  if (alvo.dataset.itemId === itemId && alvo.innerHTML.trim()) {
    alvo.innerHTML = ''; alvo.dataset.itemId = '';
    document.querySelectorAll('.linha-item-detalhe.aberta').forEach(l => l.classList.remove('aberta'));
    return;
  }
  document.querySelectorAll('.linha-item-detalhe.aberta').forEach(l => l.classList.remove('aberta'));
  botao?.closest('.linha-item-detalhe')?.classList.add('aberta');

  alvo.dataset.itemId = itemId;
  alvo.innerHTML = '<div class="loading-text">Carregando o caminho deste item...</div>';

  const fn = tipo === 'req' ? 'timeline_item_requisicao' : 'timeline_item_compra';
  const { data, error } = await sb.rpc(fn, { p_item_id: itemId });

  if (error) {
    // Sem a migration 47 a função não existe. Diz isso em vez de mostrar
    // um erro de banco que ninguém na cozinha sabe interpretar.
    const faltaFn = error.code === 'PGRST202' || /timeline_item/.test(error.message || '');
    alvo.innerHTML = `<div class="aviso aviso-warn">${faltaFn
      ? 'O acompanhamento do item ainda não foi habilitado no banco (migration 47).'
      : 'Não consegui carregar: ' + _esc(error.message)}</div>`;
    return;
  }
  if (data?.erro) { alvo.innerHTML = `<div class="aviso aviso-warn">${_esc(data.erro)}</div>`; return; }

  const eventos = data?.eventos || [];
  alvo.innerHTML = `
    <div class="section-title mt-3"><span>Onde está: ${_esc(data.item)}</span></div>
    <div class="timeline">
      ${eventos.map(e => {
        const estado = e.ok === true ? 'feito' : e.ok === false ? 'ruim' : 'esperando';
        const quando = e.em ? _dataHoraCurta(e.em) : '';
        return `
          <div class="tl-linha ${estado}${e.atual ? ' atual' : ''}">
            <div class="tl-marca">${_ICONE_TIMELINE[String(e.ok)]}</div>
            <div class="tl-texto">
              <div class="tl-rotulo">${_esc(e.rotulo)}${
                e.atual ? '<span class="tl-agora">agora</span>' : ''}</div>
              ${e.detalhe ? `<div class="tl-detalhe">${_esc(e.detalhe)}</div>` : ''}
            </div>
            <div class="tl-quando">${quando}${
              e.aproximado ? '<br><span class="tl-aprox">aprox.</span>' : ''}</div>
          </div>`;
      }).join('')}
    </div>`;
}

// Data curta para a timeline: dia/mês e hora quando é timestamp, só
// dia/mês quando é date. Ano só aparece se não for o ano corrente —
// numa lista de etapas o ano repetido é ruído.
function _dataHoraCurta(v) {
  if (!v) return '';
  const soData = /^\d{4}-\d{2}-\d{2}$/.test(String(v));
  const d = new Date(soData ? v + 'T12:00:00' : v);
  if (isNaN(d)) return '';
  const ano = d.getFullYear() !== new Date().getFullYear() ? '/' + String(d.getFullYear()).slice(2) : '';
  const dm = String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + ano;
  return soData ? dm : dm + '<br><span class="tl-hora">' +
    String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + '</span>';
}

function abrirDetalhe(titulo, corpoHtml) {
  let mod = document.getElementById('detalheModal');
  if (!mod) {
    mod = document.createElement('div');
    mod.className = 'modal-overlay';
    mod.id = 'detalheModal';
    mod.innerHTML = `
      <div class="modal" style="width:840px;max-width:96vw">
        <div class="modal-header">
          <span id="detalheTitulo"></span>
          <button class="modal-close" onclick="fecharDetalhe()">✕</button>
        </div>
        <div class="modal-body" id="detalheCorpo"></div>
        <div class="modal-footer">
          <button class="btn btn-outline" onclick="fecharDetalhe()">Fechar</button>
        </div>
      </div>`;
    document.body.appendChild(mod);
    // fechar clicando fora e com Esc — o usuário espera as duas coisas
    mod.addEventListener('click', e => { if (e.target === mod) fecharDetalhe(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mod.classList.contains('open')) fecharDetalhe();
    });
  }
  document.getElementById('detalheTitulo').textContent = titulo;
  document.getElementById('detalheCorpo').innerHTML =
    corpoHtml ?? '<div class="loading-text">Carregando...</div>';
  mod.classList.add('open');
}

function fecharDetalhe() {
  document.getElementById('detalheModal')?.classList.remove('open');
}

// Tabela de itens no formato que o detalhe usa.
// colunas: [{ rotulo, campo | valor(item), classe }]
function tabelaDetalhe(itens, colunas, vazio = 'Nenhum item.') {
  if (!itens || !itens.length) return `<div class="empty-text">${vazio}</div>`;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
    ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  return `<table class="data-table tabela-cards">
    <thead><tr>${colunas.map(c =>
      `<th class="${c.classe || ''}">${esc(c.rotulo)}</th>`).join('')}</tr></thead>
    <tbody>${itens.map(it => `<tr>${colunas.map((c, i) => {
      const v = c.valor ? c.valor(it) : it[c.campo];
      const cls = i === 0 ? 'td-titulo' : (c.classe || '');
      const lbl = i === 0 ? '' : ` data-label="${esc(c.rotulo)}"`;
      return `<td class="${cls}"${lbl}>${c.valor ? (v ?? '') : esc(v ?? '—')}</td>`;
    }).join('')}</tr>`).join('')}</tbody></table>`;
}

// ── Detalhes que Chef, Gerente e PDV mostram igual ────────────────
// Ficam aqui para não existirem três cópias que envelhecem separado.
// Recebem o cliente `sb` por parâmetro, como inserirIdempotente.

const _esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
  ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
// Texto que vai PARA DENTRO de um onclick="...('AQUI')..." passa por duas
// leituras: o parser de HTML desfaz as entidades e só depois o JS lê a
// string. Escapar só para HTML não basta — em "QUEIJO PONT L' EVEQUE" a
// aspa vira &#39;, o parser a devolve como aspa simples, o literal fecha
// no meio e o atributo inteiro deixa de compilar. O botão então não faz
// nada, e o clique cai na linha de trás: era isso que abria "Onde está"
// no lugar de corrigir o peso (achado em 28/09/2026, requisição do
// Le Jardin noite).
//
// A ordem é o que resolve: escapa para JS primeiro, para HTML depois.
const _jsAttr = s => _esc(String(s ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'"));

const _data = s => s ? new Date(s + 'T00:00:00').toLocaleDateString('pt-BR') : '—';
const _qtd = v => { const n = parseFloat(v) || 0; return n % 1 === 0 ? String(n) : String(n); };

const LABEL_STATUS_SOLC = {
  rascunho:'Rascunho', enviada:'Aguardando aprovação', aprovada:'Aprovada',
  rejeitada:'Rejeitada', entregue:'Entregue',
};
const LABEL_STATUS_REQ = {
  enviado:'Aguardando', separacao:'Em separação', entregue:'Entregue', cancelada:'Cancelada',
};

// ── Quem pediu ──────────────────────────────────────────────────────────
// O embed `usuarios!..._usuario_id_fkey(nome)` volta NULL pra todo mundo que
// não é gerente: o RLS de `usuarios` só libera a própria linha. Quem precisa
// ver o autor é justamente a Comissaria. A view v_autores (migration 35) tem
// nome e perfil, sem e-mail, e é legível por qualquer perfil logado.
let _autores = null;

async function carregarAutores(sb) {
  if (_autores) return _autores;
  const { data, error } = await sb.from('v_autores').select('id,nome,perfil');
  // Sem a migration 35 a view não existe — degrada pra "—" em vez de quebrar
  _autores = new Map((error ? [] : data).map(u => [u.id, u]));
  return _autores;
}

function nomeAutor(usuarioId) {
  return _autores?.get(usuarioId)?.nome || '';
}

// "Fulano" ou "Fulano (Chef)" — o perfil separa o pedido do cozinheiro do que
// o Chef ou a Comissaria lançou em nome do PDV
const _ROTULO_PERFIL = { executivo: 'Chef', gerente_compras: 'Gestor', estoque: 'Comissária', pdv: 'Cozinheiro',
  nutricionista: 'Nutricionista', nutri_estagio: 'Nutrição' };

function autorComPerfil(usuarioId) {
  const u = _autores?.get(usuarioId);
  if (!u) return '';
  const r = _ROTULO_PERFIL[u.perfil];
  return u.nome + (r ? ' (' + r + ')' : '');
}

async function verSolicitacaoCompra(sb, id) {
  abrirDetalhe('Carregando...', null);
  await carregarAutores(sb);
  const { data: s, error } = await sb.from('solicitacoes_compra')
    .select(`*, pdvs(nome), solicitacao_compra_itens(*, itens(fornecedor_principal))`)
    .eq('id', id).single();
  if (error) { abrirDetalhe('Erro', '<div class="empty-text">' + _esc(error.message) + '</div>'); return; }

  const itens = (s.solicitacao_compra_itens || [])
    .sort((a, b) => a.item_nome.localeCompare(b.item_nome));
  const atendidos = itens.filter(i => i.ordem_compra_id).length;

  abrirDetalhe(
    'Solicitação de compra — ' + (s.pdvs?.nome || ''),
    `<div class="email-campo"><b>Situação</b><span>${LABEL_STATUS_SOLC[s.status] || s.status}</span></div>
     <div class="email-campo"><b>Criada</b><span>${new Date(s.created_at).toLocaleString('pt-BR')}${
       autorComPerfil(s.usuario_id) ? ' por ' + _esc(autorComPerfil(s.usuario_id)) : ''}</span></div>
     <div class="email-campo"><b>Entra na lista de</b><span>${_data(s.data_competencia)}${
       s.data_entrega_desejada ? ' · entrega pedida ' + _data(s.data_entrega_desejada) : ''}</span></div>
     ${atendidos ? `<div class="email-campo"><b>Compra</b><span>${atendidos} de ${itens.length}
       item(ns) já em ordem de compra</span></div>` : ''}
     ${s.observacao ? `<div class="obs-box mt-2">${_esc(s.observacao)}</div>` : ''}
     ${s.motivo_rejeicao ? `<div class="aviso aviso-warn mt-2">Rejeitada — ${
       _esc(s.motivo_rejeicao)}</div>` : ''}

     <div class="section-title mt-3"><span>Itens (${itens.length})</span>
       <span class="text-muted" style="font-size:11px">clique no item para ver onde ele está</span></div>
     <table class="data-table tabela-cards">
       <thead><tr><th>Item</th><th>Categoria</th><th>Fornecedor</th>
         <th class="num">Quantidade</th><th>Comentário</th></tr></thead>
       <tbody>${itens.map(i => `<tr class="linha-item-detalhe"
           onclick="abrirTimelineItem(sb,'compra','${i.id}',this)">
         <td class="td-titulo">${_esc(i.item_nome)}</td>
         <td data-label="Categoria">${_esc(i.item_categoria || '—')}</td>
         <td data-label="Fornecedor">${_esc(i.itens?.fornecedor_principal || '—')}</td>
         <td class="num" data-label="Quantidade">${_qtd(i.quantidade_solicitada)} ${_esc(i.item_unidade || '')}</td>
         <td data-label="Comentário">${_esc(i.comentario || '—')}</td>
       </tr>`).join('')}</tbody>
     </table>
     <div id="timelineItem"></div>`
  );
}

// =====================================================================
// CORRIGIR O PESO DE UMA ENTREGA JÁ REGISTRADA
// =====================================================================
// Um dígito errado na balança contamina o relatório, que vira inventário,
// que vira valor para a auditoria. Antes disso o único conserto era
// cancelar a requisição e refazer — jogando fora o histórico de quem
// pediu e quando por causa de um número.
//
// Quem corrige: a Comissaria (pesou) e o gerente (fecha o mês e vê o erro
// no relatório). O PDV não — ele não estava na balança.
//
// A correção nunca é silenciosa: guarda o peso anterior, quem mudou,
// quando e por quê. Número que muda sem rastro é o que a auditoria recusa.

const _PERFIS_CORRIGEM_PESO = ['estoque', 'gerente_compras', 'master_sistema'];

function podeCorrigirPeso() {
  const p = window.state?.perfil?.perfil;
  return _PERFIS_CORRIGEM_PESO.includes(p);
}

function _montarModalPeso() {
  if (document.getElementById('pesoModal')) return;
  const d = document.createElement('div');
  d.className = 'modal-overlay';
  d.id = 'pesoModal';
  d.innerHTML = `
    <div class="modal" style="width:480px">
      <div class="modal-header">
        <span>Corrigir peso entregue</span>
        <button class="modal-close" onclick="fecharModal('pesoModal')">×</button>
      </div>
      <div class="modal-body">
        <div class="ed-secao" id="pk-item"></div>
        <div class="form-row col2">
          <div><label class="field-label">Peso registrado</label>
            <input class="input" id="pk-antes" disabled></div>
          <div><label class="field-label">Peso correto</label>
            <input class="input" id="pk-novo" type="text" inputmode="decimal" autofocus></div>
        </div>
        <label class="field-label">Por que está sendo corrigido</label>
        <select class="select" id="pk-motivo">
          <option value="Erro de digitação na pesagem">Erro de digitação na pesagem</option>
          <option value="Peso informado em gramas no lugar de quilos">Peso informado em gramas no lugar de quilos</option>
          <option value="Peso lançado na linha do item errado">Peso lançado na linha do item errado</option>
          <option value="Repesagem após a entrega">Repesagem após a entrega</option>
          <option value="outro">Outro — descrever abaixo</option>
        </select>
        <input class="input mt-2" id="pk-obs" placeholder="detalhe (opcional)">
        <div class="ed-nota mt-2">
          O peso anterior fica guardado junto com seu nome e a data. A correção
          aparece no detalhe da requisição e no relatório do mês.
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="fecharModal('pesoModal')">Cancelar</button>
        <button class="btn btn-gold" id="pk-salvar" onclick="salvarCorrecaoPeso()">Salvar correção</button>
      </div>
    </div>`;
  document.body.appendChild(d);
}

let _pkCtx = null;

function corrigirPeso(sb, itemId, nome, pesoAtual, unidade, reqId) {
  _montarModalPeso();
  _pkCtx = { sb, itemId, reqId };
  document.getElementById('pk-item').textContent = nome;
  document.getElementById('pk-antes').value = pesoAtual + ' ' + (unidade || '');
  document.getElementById('pk-novo').value = '';
  document.getElementById('pk-obs').value = '';
  abrirModal('pesoModal');
  setTimeout(() => document.getElementById('pk-novo')?.focus(), 60);
}

async function salvarCorrecaoPeso() {
  if (!_pkCtx) return;
  const novo = numBR(document.getElementById('pk-novo').value);
  if (novo === null || novo < 0) {
    showToast('Informe o peso correto.', 'error'); return;
  }
  const sel = document.getElementById('pk-motivo').value;
  const obs = document.getElementById('pk-obs').value.trim();
  if (sel === 'outro' && !obs) {
    showToast('Descreva o motivo da correção.', 'error'); return;
  }
  const motivo = (sel === 'outro' ? obs : sel + (obs ? ' — ' + obs : ''));

  const btn = document.getElementById('pk-salvar');
  btn.disabled = true; btn.textContent = 'Salvando...';
  const { sb, itemId, reqId } = _pkCtx;

  // Lê o peso atual na hora de gravar, não o que estava na tela: entre
  // abrir o modal e salvar, outra pessoa pode ter corrigido.
  const { data: atual, error: e0 } = await sb.from('requisicao_itens')
    .select('quantidade_entregue, peso_anterior').eq('id', itemId).single();
  if (e0) { btn.disabled = false; btn.textContent = 'Salvar correção';
            showToast('Erro: ' + e0.message, 'error'); return; }

  const { data, error } = await sb.from('requisicao_itens').update({
    quantidade_entregue: novo,
    // A primeira correção guarda o original. As seguintes preservam ele —
    // o que interessa à auditoria é de onde o número partiu.
    peso_anterior: atual.peso_anterior ?? atual.quantidade_entregue,
    corrigido_por: window.state?.perfil?.id ?? null,
    corrigido_em: new Date().toISOString(),
    motivo_correcao: motivo,
  }).eq('id', itemId).select('id').maybeSingle();

  btn.disabled = false; btn.textContent = 'Salvar correção';
  if (error) {
    showToast(error.code === 'PGRST204' || error.code === '42703'
      ? 'A correção de peso ainda não existe no banco — falta rodar a migration 41.'
      : 'Erro: ' + error.message, 'error');
    return;
  }
  if (!data) { showToast('Seu perfil não pode corrigir peso de entrega.', 'error'); return; }

  fecharModal('pesoModal');
  showToast('Peso corrigido.', 'success');
  if (reqId) verRequisicaoInterna(sb, reqId);
}

async function verRequisicaoInterna(sb, id) {
  abrirDetalhe('Carregando...', null);
  await carregarAutores(sb);
  const { data: r, error } = await sb.from('requisicoes')
    .select('*, pdvs(nome), requisicao_itens(*)')
    .eq('id', id).single();
  if (error) { abrirDetalhe('Erro', '<div class="empty-text">' + _esc(error.message) + '</div>'); return; }

  const itens = (r.requisicao_itens || []).sort((a, b) => a.item_nome.localeCompare(b.item_nome));
  const entregue = ['entregue', 'cancelada'].includes(r.status);
  const divs = itens.filter(i => i.divergencia).length;

  abrirDetalhe(
    'Requisição — ' + (r.pdvs?.nome || ''),
    `<div class="email-campo"><b>Situação</b><span>${LABEL_STATUS_REQ[r.status] || r.status}${
       divs ? ' · ' + divs + ' item(ns) com divergência' : ''}</span></div>
     <div class="email-campo"><b>Criada</b><span>${new Date(r.created_at).toLocaleString('pt-BR')}${
       autorComPerfil(r.usuario_id) ? ' por ' + _esc(autorComPerfil(r.usuario_id)) : ''}</span></div>
     ${r.entregue_em ? `<div class="email-campo"><b>Entregue</b><span>${
       new Date(r.entregue_em).toLocaleString('pt-BR')}</span></div>` : ''}
     ${r.observacao ? `<div class="obs-box mt-2">${_esc(r.observacao)}</div>` : ''}
     ${r.motivo_cancelamento ? `<div class="aviso aviso-warn mt-2">Cancelada — ${
       _esc(r.motivo_cancelamento)}</div>` : ''}

     <div class="section-title mt-3"><span>Itens (${itens.length})</span>
       <span class="text-muted" style="font-size:11px">clique no item para ver onde ele está</span></div>
     <table class="data-table tabela-cards">
       <thead><tr><th>Item</th><th>Categoria</th><th class="num">Pedido</th>
         ${entregue ? '<th class="num">Entregue</th><th>Divergência</th>' : ''}</tr></thead>
       <tbody>${itens.map(i => {
         // Item de pacote tem duas grandezas: pacotes (o que foi pedido) e
         // peso (o que a balança disse). A falta se mede nos pacotes.
         const pct = ehPacote(i);
         const rot = _esc(rotuloPacote(i));
         const un = _esc(i.item_unidade || '');
         const falta = pct
           ? (entregue && i.pacotes_entregues != null
               ? (+i.quantidade_solicitada) - (+i.pacotes_entregues) : 0)
           : (entregue && i.quantidade_entregue != null
               ? (+i.quantidade_solicitada) - (+i.quantidade_entregue) : 0);
         const uPeso = _esc(unidadePeso(i));
         const est = estimativaPeso(i.quantidade_solicitada, i.peso_medio_pacote, unidadePeso(i));
         return `<tr class="linha-item-detalhe" onclick="abrirTimelineItem(sb,'req','${i.id}',this)">
           <td class="td-titulo">${_esc(i.item_nome)}${pct ? ` <span class="pct-badge">por ${rot}</span>` : ''}${
             i.comentario ? `<span class="item-obs">${_esc(i.comentario)}</span>` : ''}${
             // A Comissaria trocou o item (migration 74): quem pediu vê o que
             // pediu, quem trocou e por quê.
             i.trocado_em ? `<span class="item-obs" style="color:var(--orange)">pediu ${_esc(i.item_nome_original || 'item livre')}${
               i.quantidade_original != null ? ' ' + _qtd(i.quantidade_original) + ' ' + _esc(i.unidade_original || '') : ''} · trocado${
               autorComPerfil(i.trocado_por) ? ' por ' + _esc(autorComPerfil(i.trocado_por)) : ''} · ${_esc(i.motivo_troca || '')}</span>` : ''}</td>
           <td data-label="Categoria">${_esc(i.item_categoria || '—')}</td>
           <td class="num" data-label="Pedido">${_qtd(i.quantidade_solicitada)} ${pct ? rot : un}${
             pct && est ? `<br><span class="est-peso">${est}</span>` : ''}</td>
           ${entregue ? `
             <td class="num" data-label="Entregue">${pct
               // O PESO é a resposta da Comissaria; o pacote é o controle de
               // separação. Estava invertido: o pacote vinha grande e o peso
               // em letra pequena, dando a entender que ela tinha respondido
               // em pacotes — o que ela nunca pode fazer.
               ? (i.quantidade_entregue != null
                   ? `<span class="${falta > 0.0001 ? 'text-error' : ''}">${_qtd(i.quantidade_entregue)} ${uPeso}</span>${
                       i.pacotes_entregues != null
                         ? `<br><span class="est-peso">${_qtd(i.pacotes_entregues)} ${rot} separados</span>`
                         : ''}`
                   : `<span class="text-error">não pesado</span>${
                       i.pacotes_entregues != null
                         ? `<br><span class="est-peso">${_qtd(i.pacotes_entregues)} ${rot} separados</span>`
                         : ''}`)
               : (i.quantidade_entregue != null
                   ? `<span class="${falta > 0.0001 ? 'text-error' : ''}">${_qtd(i.quantidade_entregue)} ${un}</span>`
                   : '—')}${
               // Trilha da correção: fica à vista de quem abre a requisição,
               // e é o que a auditoria precisa ver quando o número mudou.
               i.corrigido_em ? `<br><span class="est-peso" title="${_esc(i.motivo_correcao || '')}">corrigido de ${
                 _qtd(i.peso_anterior)} · ${_esc(autorComPerfil(i.corrigido_por) || 'sistema')}</span>` : ''}${
               podeCorrigirPeso() && i.quantidade_entregue != null
                 ? `<br><button class="btn btn-sm btn-outline" style="font-size:10px;padding:2px 7px;margin-top:4px"
                      onclick="event.stopPropagation();corrigirPeso(sb,'${i.id}','${_jsAttr(i.item_nome)}',${
                        i.quantidade_entregue},'${pct ? uPeso : un}','${r.id}')">corrigir peso</button>` : ''}</td>
             <td data-label="Divergência">${i.motivo_divergencia
               ? '<span class="text-error">' + _esc(i.motivo_divergencia) + '</span>'
               : '<span class="text-muted">—</span>'}</td>` : ''}
         </tr>`;
       }).join('')}</tbody>
     </table>
     ${await _insumosDaRequisicaoHtml(sb, itens)}
     <div id="timelineItem"></div>`
  );
}

// Ingredientes que a ficha carregou em cada produto da Comissaria desta
// requisição (migration 69). Fechado por padrão: quem abre a requisição
// quer ver primeiro o que foi pedido; o detalhe da receita é para quem
// precisa entender o custo.
async function _insumosDaRequisicaoHtml(sb, itens) {
  const ids = itens.map(i => i.id);
  if (!ids.length) return '';
  const { data, error } = await sb.from('requisicao_item_insumos')
    .select('requisicao_item_id, item_id, descricao, quantidade, unidade, custeavel, ficha_nome, ficha_versao, produto_kg, ordem, itens(nome)')
    .in('requisicao_item_id', ids).order('ordem');
  if (error || !data || !data.length) {
    // Quem não é do PDV da ficha não vê a receita (migration 71), mas o chef
    // de outra cozinha e o gerente continuam precisando do custo da linha.
    if (!perfilVePreco()) return '';
    const custos = await custosPelaFicha(sb, ids);
    const comCusto = itens.filter(i => custos[i.id]);
    if (!comCusto.length) return '';
    const fmtR = v => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return `<div class="section-title mt-3"><span>Custo pela ficha técnica</span></div>
      <table class="data-table tabela-cards">
        <thead><tr><th>Produto</th><th class="num">Custo dos ingredientes</th></tr></thead>
        <tbody>${comCusto.map(i => {
          const c = custos[i.id], pend = c.semPreco + c.abertos;
          return `<tr><td class="td-titulo">${_esc(i.item_nome)}</td>
            <td class="num" data-label="Custo">${fmtR(c.valor)}${
              pend ? `<br><span class="ficha-tag parcial">parcial — ${pend} sem valor</span>` : ''}</td></tr>`;
        }).join('')}</tbody>
      </table>`;
  }

  const vePreco = perfilVePreco();
  let precos = {};
  if (vePreco) {
    const itIds = [...new Set(data.map(x => x.item_id).filter(Boolean))];
    const { data: pr } = await sb.from('precos').select('item_id, preco_unitario')
      .eq('vigente', true).in('item_id', itIds);
    precos = Object.fromEntries((pr || []).map(p => [p.item_id, parseFloat(p.preco_unitario) || 0]));
  }
  const fmtR = v => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  // Ingrediente vem com 4 casas do banco; na tela, 3 bastam (grama).
  const fmtQ = v => Number(v).toLocaleString('pt-BR', { maximumFractionDigits: 3 });

  const porLinha = {};
  data.forEach(x => { (porLinha[x.requisicao_item_id] ||= []).push(x); });

  return `<div class="section-title mt-3"><span>Ingredientes pela ficha técnica</span></div>`
    + itens.filter(i => porLinha[i.id]).map(i => {
      const ins = porLinha[i.id];
      const c = custoPelaFicha(ins, id => precos[id]);
      const parcial = c.semPreco + c.abertos;
      return `<details class="req-insumos">
        <summary><strong>${_esc(i.item_nome)}</strong>
          <span class="text-muted">· ficha ${_esc(ins[0].ficha_nome || '')}${
            ins[0].ficha_versao ? ' v' + ins[0].ficha_versao : ''} · ${fmtQ(ins[0].produto_kg)} kg${
            vePreco ? ` · custo ${fmtR(c.valor)}${parcial ? ` (parcial: ${parcial} sem valor)` : ''}` : ''}</span>
        </summary>
        <table class="data-table tabela-cards">
          <thead><tr><th>Ingrediente</th><th class="num">Quantidade</th>${vePreco ? '<th class="num">Custo</th>' : ''}</tr></thead>
          <tbody>${ins.map(x => {
            const aberto = !x.item_id || x.quantidade == null;
            const p = precos[x.item_id];
            return `<tr>
              <td class="td-titulo">${_esc(x.itens?.nome || x.descricao || '—')}${
                aberto ? ' <span class="ft-tag ft-tag-aberto">em aberto</span>' : ''}</td>
              <td class="num" data-label="Quantidade">${x.quantidade == null ? '—' : fmtQ(x.quantidade) + ' ' + _esc(x.unidade || '')}</td>
              ${vePreco ? `<td class="num" data-label="Custo">${
                aberto ? '<span class="text-muted">—</span>'
                : x.custeavel && p > 0 ? fmtR(x.quantidade * p)
                : '<span class="text-muted">sem preço</span>'}</td>` : ''}
            </tr>`;
          }).join('')}</tbody>
        </table>
      </details>`;
    }).join('');
}

function instalarAvisoConexao() {
  const barra = document.createElement('div');
  barra.id = 'barra-offline';
  barra.textContent = '⚠  Sem conexão — não envie pedidos até a internet voltar';
  barra.style.cssText = [
    'position:fixed', 'top:0', 'left:0', 'right:0', 'z-index:9999',
    'background:#B03B3B', 'color:#fff', 'text-align:center',
    'padding:10px 16px', 'font-size:14px', 'font-weight:600',
    'letter-spacing:0.5px', 'display:none',
  ].join(';');
  document.body.appendChild(barra);

  const sync = () => {
    const off = !navigator.onLine;
    barra.style.display = off ? 'block' : 'none';
    document.body.style.paddingTop = off ? '42px' : '';
  };
  window.addEventListener('online', sync);
  window.addEventListener('offline', sync);
  sync();
}

// =====================================================================
// INVENTÁRIO — a contagem no celular
// =====================================================================
// Substitui imprimir 725 linhas, preencher à mão e redigitar. Mora aqui
// porque roda em duas telas: o chef conta pelo executivo.html e o
// cozinheiro pelo pdv.html — desde a migration 53 as duas coisas valem em
// todas as cozinhas. Duplicar isso em dois arquivos garantiria que um
// ficasse para trás do outro.
//
// A contagem é CEGA: nada de contagem anterior nem saldo teórico na tela.
// O inventário existe para achar a diferença; mostrar o número esperado
// ancora quem conta e a diferença some.
//
// Decisão do Fernando em 2026-08-25: item que ninguém contou é item que a
// cozinha não tem. Por isso não existe botão de "zero" — deixar em branco
// já diz isso, e pedir o gesto extra em 700 itens tornaria a contagem
// impraticável. O banco continua sabendo distinguir (contagem existe ou
// não existe), o que preserva a informação se um dia a regra mudar.
//
//   montarInventario('#invRoot', { pdvId, pdvNome, competencia })

const _INV = {
  raiz: null, pdvId: null, pdvNome: '', competencia: null,
  inventarioId: null, status: 'aberto', concluido: false, livres: [],
  linhas: [],          // linhas da planilha do financeiro
  producoes: [],       // itens de produção do açougue (aba 2)
  contagem: new Map(), // chave -> { id, qtd }
  commodity: null,     // filtro atual
  busca: '',
  // Lista curta (migration 83): o que ESTA cozinha contou no mes passado
  // mais o que ela requisitou neste. `extras` sao os itens que a pessoa
  // achou na busca e mandou incluir — valem enquanto a tela estiver
  // aberta; a partir do momento em que recebem contagem, ficam sozinhos.
  usarLista: false, listaCurta: null, extras: new Set(),
  salvando: new Set(),
  foraPlanilha: [],
  // Peso bruto (migration 96). O que a Comissaria transforma e contado
  // pesado pronto, e o relatorio sai no peso COMPRADO. Quem multiplica e a
  // exportacao, nao a gravacao: o banco guarda o que a pessoa digitou, e
  // uma revisao de fator vale para tudo que for extraido dali em diante.
  // O que mora aqui e so a previa, para quem conta conferir na hora.
  catalogo: null,        // Map id -> { aproveitamento_pct, item_origem_id }
  pesoBrutoDesde: null,  // competencia a partir da qual a conversao vale
};

const _invChave = (l) => (l.anotado ? 'A' + l.chaveA : l.linha_id ? 'L' + l.linha_id : 'I' + l.item_id);

// Os campos de quantidade são type="text", não type="number", e é de
// propósito: <input type="number"> RECUSA vírgula. Quem digita "1,8" no
// celular em português vê o campo esvaziar sem aviso nenhum. Aqui a
// validação é nossa, e aceita vírgula e ponto.
function _invNum(v) {
  let t = String(v == null ? '' : v).trim();
  if (t === '') return null;
  // A unidade digitada junto é comum na contagem ("1,5 kg", "3 cx") e
  // antes virava "Quantidade inválida". O número é o que importa.
  t = t.replace(/[a-zA-Z\u00C0-\u017F%\s]+$/, '').trim();
  // Ponto sozinho é VÍRGULA. Teclado de celular em padrão americano só
  // oferece o ponto: "3.132" é 3,132 kg, não 3.132 kg. Até 30/10/2026 isto
  // era lido como milhar e gerou 3.132 kg de robalo e 4.225 kg de mostarda
  // no inventário de outubro. Só quando há vírgula o ponto é milhar.
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  if (/^[.,]/.test(t)) t = '0' + t;       // ",5" é meio quilo
  t = t.replace(/[.,]$/, '');            // "10," e "10." são 10
  // O ponto tem que ser escapado: antes era /^[0-9]+(.[0-9]+)?$/, em que
  // o ponto casava com QUALQUER caractere — "1a5" virava 1 calado.
  if (!/^[0-9]+(\.[0-9]+)?$/.test(t)) return null;
  const n = parseFloat(t);
  return isNaN(n) || n < 0 ? null : n;
}

async function montarInventario(seletor, opts) {
  const raiz = typeof seletor === 'string' ? document.querySelector(seletor) : seletor;
  if (!raiz) return;
  _INV.raiz = raiz;
  _INV.pdvId = opts.pdvId;
  _INV.pdvNome = opts.pdvNome || '';
  // O inventário é do mês CORRENTE: conta-se no dia 30 o estoque de
  // agosto, e isso é o inventário de agosto. Não confundir com o
  // fechamento da requisição, que é do mês que terminou — copiei essa
  // regra de lá por engano e a primeira contagem de teste caiu em julho.
  // Quem conta no dia 1º ou 2 troca o mês no seletor do cabeçalho.
  _INV.competencia = opts.competencia || (mesCorrente() + '-01');

  raiz.innerHTML = '<div class="loading-text">Abrindo a contagem...</div>';

  const { data: inv, error: eI } = await sb.rpc('abrir_inventario',
    { p_pdv_id: _INV.pdvId, p_competencia: _INV.competencia });
  if (eI) {
    // Quem lê isto está de pé na câmara com o celular na mão. A frase tem
    // que dizer o que fazer; o texto do Postgres fica embaixo, pequeno,
    // para quando a pessoa mandar print pra mim.
    const m = String(eI.message || '');
    const humano =
      /schema cache|does not exist/i.test(m) ? 'O inventário ainda não foi liberado neste sistema. Avise a Gestão de Cozinhas e Compras.'
      : /permiss|denied|policy/i.test(m)     ? 'Seu usuário não conta a câmara desta cozinha.'
      : !navigator.onLine                     ? 'Sem internet. A contagem abre assim que a conexão voltar.'
      : 'Não consegui abrir a contagem deste mês.';
    raiz.innerHTML =
      '<div class="empty-text">' + escapeHtml(humano) + '</div>'
      + '<div class="text-muted" style="font-size:11px;text-align:center;margin-top:6px">'
      + escapeHtml(m) + '</div>';
    return;
  }
  _INV.inventarioId = inv.id;
  _INV.status = inv.status;
  _INV.concluido = !!inv.concluido_em;

  // Linhas da planilha ativa, na ordem dela — é a ordem da prateleira que
  // a equipe já usa no papel.
  let linhas = [];
  for (let i = 0; i < 4000; i += 1000) {
    const { data } = await sb.from('planilha_modelo_linhas')
      .select('id, linha, nome, commodity, uom')
      .eq('modelo_id', inv.modelo_id).order('linha').range(i, i + 999);
    if (!data || !data.length) break;
    linhas = linhas.concat(data);
  }
  _INV.linhas = linhas.map(l => ({ ...l, linha_id: l.id, item_id: null }));

  _INV.producoes = await _invCarregarProducoes();
  _INV.foraPlanilha = await _invCarregarForaDaPlanilha();

  const { data: cont } = await sb.from('inventario_contagens')
    .select('id, linha_id, item_id, quantidade').eq('inventario_id', inv.id);
  _INV.contagem = new Map((cont || []).map(c =>
    [_invChave(c), { id: c.id, qtd: parseFloat(c.quantidade) }]));

  await _invCarregarLivres();
  await _invCarregarAnotados();
  await _invCarregarPesoBruto();

  const { data: cfg } = await sb.from('pdvs')
    .select('inventario_lista_curta').eq('id', _INV.pdvId).maybeSingle();
  _INV.usarLista = !!(cfg && cfg.inventario_lista_curta);
  _INV.listaCurta = null;
  _INV.extras = new Set();
  // O que a cozinha tem e a planilha nao lista entra sempre: a lista curta
  // e montada a partir das linhas da planilha, entao esses itens nao teriam
  // chave nenhuma para casar e sumiriam da contagem (migration 84).
  _INV.foraPlanilha.forEach(l => _INV.extras.add(_invChave(l)));
  _INV.anotados.forEach(l => _INV.extras.add(_invChave(l)));
  if (_INV.usarLista) await _invCarregarListaCurta();

  _INV.commodity = null;
  _INV.busca = '';
  _invRender();
}

// As produções do açougue não têm linha entre os itens da planilha —
// o lugar delas é a aba 2, por receita. Aqui elas aparecem como itens
// nossos, e a exportação soma os que caem na mesma receita.
async function _invCarregarProducoes() {
  const { data: mod } = await sb.from('planilha_modelos')
    .select('id').eq('tipo', 'receitas').eq('ativo', true).maybeSingle();
  if (!mod) return [];
  const { data: lin } = await sb.from('planilha_modelo_linhas')
    .select('id, linha, nome').eq('modelo_id', mod.id).order('linha');
  const { data: lig } = await sb.from('planilha_receita_itens')
    .select('linha_id, item_id, itens(id, nome, unidade)');
  const porLinha = {};
  (lig || []).forEach(x => { (porLinha[x.linha_id] = porLinha[x.linha_id] || []).push(x); });

  const out = [];
  (lin || []).forEach(l => {
    const ligados = (porLinha[l.id] || []).filter(x => x.itens);
    if (ligados.length) {
      // Linha com item nosso: conta-se o item, e a exportação soma os que
      // caem na mesma receita (hambúrguer 180g + kids).
      ligados.forEach(x => out.push({
        linha_id: null, item_id: x.itens.id,
        nome: x.itens.nome, uom: x.itens.unidade,
        commodity: 'PRODUÇÃO DO AÇOUGUE', receita: l.nome,
      }));
    } else {
      // Sem item no catálogo: conta-se a própria linha da receita. É o que
      // permite pesar o bacon e o salame da casa sem antes inventar um item
      // de catálogo que ninguém confirmou que existe.
      out.push({
        linha_id: l.id, item_id: null,
        nome: l.nome, uom: 'KG',
        commodity: 'PRODUÇÃO DO AÇOUGUE', receita: 'sem item no catálogo',
      });
    }
  });
  return out;
}

function _invTodos() {
  return _INV.linhas.concat(_INV.producoes, _INV.foraPlanilha, _INV.anotados || []);
}

// ---------------------------------------------------------------------
// ANOTADOS À MÃO NOS DOIS MESES ANTERIORES (27/10/2026)
// ---------------------------------------------------------------------
// O que a cozinha escreveu em "Itens que não estão na planilha" em agosto
// e setembro volta como linha da contagem: aparece na busca, e a pessoa só
// digita a quantidade em vez de escrever o nome de novo. Por baixo continua
// sendo item anotado (inventario_livres): a linha grava ali, com o mesmo
// nome e unidade, e a exportação sai igual. Sem migration — a leitura dos
// meses anteriores usa a mesma função do mês corrente.
const _invNomeAnotado = s => normalizarBusca(s);
function _invChaveDoAnotado(nome, un) {
  const s = _invNomeAnotado(nome) + '|' + String(un || '').trim().toUpperCase();
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

async function _invCarregarAnotados() {
  _INV.anotados = [];
  const [y, m] = _INV.competencia.split('-').map(Number);
  const meses = [1, 2].map(n => {
    const d = new Date(y, m - 1 - n, 1);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-01';
  });
  // Nome que já tem linha neste mês (planilha, açougue, fora da planilha)
  // não volta: seria o mesmo produto contado em dois lugares.
  const jaTem = new Set(_INV.linhas.concat(_INV.producoes, _INV.foraPlanilha)
    .map(l => _invNomeAnotado(l.nome)));
  const vistos = new Set();
  for (const comp of meses) {   // o mês mais recente primeiro: vale a grafia dele
    const { data, error } = await sb.rpc('inventario_livres_do_mes',
      { p_pdv_id: _INV.pdvId, p_competencia: comp });
    if (error) continue;
    for (const x of (data || [])) {
      const chaveA = _invChaveDoAnotado(x.nome, x.unidade);
      if (vistos.has(chaveA) || jaTem.has(_invNomeAnotado(x.nome))) continue;
      vistos.add(chaveA);
      _INV.anotados.push({ anotado: true, chaveA, linha_id: null, item_id: null,
        nome: x.nome, uom: x.unidade, commodity: 'ANOTADOS À MÃO' });
    }
  }
  // O que já foi anotado ESTE mês com o mesmo nome e unidade é a contagem
  // da linha — inclusive o que foi escrito antes desta linha existir.
  const porChave = new Map(_INV.anotados.map(l => [l.chaveA, l]));
  for (const lv of (_INV.livres || [])) {
    const k = _invChaveDoAnotado(lv.nome, lv.unidade);
    if (porChave.has(k) && !_INV.contagem.has('A' + k)) {
      _INV.contagem.set('A' + k, { id: lv.id, qtd: parseFloat(lv.quantidade), livre: true });
    }
  }
}

async function _invSalvarAnotado(alvo, chave, qtd, eu) {
  const atual = _INV.contagem.get(chave);
  if (atual) {
    const { data, error } = await sb.from('inventario_livres')
      .update({ quantidade: qtd, anotado_por: eu, anotado_em: new Date().toISOString() })
      .eq('id', atual.id).select('id').maybeSingle();
    if (error || !data) throw error || new Error('sem permissão para gravar');
    const lv = (_INV.livres || []).find(x => x.id === atual.id);
    if (lv) lv.quantidade = qtd;
    _INV.contagem.set(chave, { id: atual.id, qtd, livre: true });
  } else {
    const { data, error } = await sb.from('inventario_livres').insert({
      inventario_id: _INV.inventarioId, nome: alvo.nome, quantidade: qtd,
      unidade: alvo.uom || 'KG', anotado_por: eu,
    }).select('id, nome, quantidade, unidade').single();
    if (error) throw error;
    _INV.livres.push({ ...data, quantidade: parseFloat(data.quantidade) });
    _INV.contagem.set(chave, { id: data.id, qtd, livre: true });
  }
}

// Mercadoria que esta cozinha contou no mes passado ou requisitou no mes e
// que nao tem linha na planilha do controller. Sao as que mais giram —
// ATUM PEDACO PCT, SALMAO TARTAR, FILE MIGNON MOIDO — e ate agora nenhuma
// aparecia na contagem. A contagem delas grava por item_id, igual a
// producao do acougue; na exportacao saem num bloco de texto, porque nao
// ha coluna da planilha onde encaixa-las (pedido do Fernando, 28/09/2026).
async function _invCarregarForaDaPlanilha() {
  const { data, error } = await sb.rpc('inventario_itens_fora_da_planilha',
    { p_pdv: _INV.pdvId, p_competencia: _INV.competencia });
  // Sem a migration 84 a funcao nao existe: a tela segue sem esses itens,
  // que e exatamente como ela era antes.
  if (error) return [];
  return (data || []).map(x => ({
    linha_id: null, item_id: x.item_id, nome: x.nome,
    uom: x.uom, commodity: x.commodity || 'FORA DA PLANILHA',
  }));
}

// ---------------------------------------------------------------------
// PREVIA DO PESO BRUTO NA CONTAGEM
// ---------------------------------------------------------------------
// So as tres colunas que a conta usa — quem conta esta de pe na camara com
// o celular, e o catalogo inteiro nao serve para nada aqui.
//
// PAGINADO: o PostgREST devolve no maximo 1000 linhas e ignora um .limit()
// maior, calado. Sao 803 itens ativos hoje; no dia em que passarem de mil,
// um select solto perderia os ultimos em ordem de id — e o item perdido
// nao daria erro nenhum, so deixaria de converter.
//
// Nao filtra por `ativo`: o fator sobe a cadeia por `item_origem_id`, e o
// item de origem pode estar desativado sem que isso mude o fator de quem
// ainda se conta.
async function _invCarregarPesoBruto() {
  _INV.catalogo = null;
  _INV.pesoBrutoDesde = null;

  // Linhas da planilha com fator (migration 103): charcutaria da casa e,
  // fora da Comissaria, as linhas onde se conta o porcionado. O banco decide
  // quais sao; erro aqui so tira a previa, a exportacao converte igual.
  const { data: fl } = await sb.rpc('inventario_fatores_linha',
    { p_inventario: _INV.inventarioId });
  _INV.fatorLinha = new Map((fl || []).map(x => [x.linha_id, parseFloat(x.fator)]));

  const { data: desde, error } = await sb.rpc('inventario_peso_bruto_desde');
  // Sem a migration 96 a funcao nao existe, e sem a chave preenchida a
  // conversao esta desligada: a contagem segue sem a previa, que e
  // exatamente como ela era antes.
  if (error || !desde) return;
  // Mes anterior ao corte sai como sempre saiu — agosto e setembro ja
  // foram entregues ao financeiro.
  if (String(_INV.competencia) < String(desde)) return;

  const itens = [];
  for (let de = 0; ; de += 1000) {
    const { data, error: e2 } = await sb.from('itens')
      .select('id, aproveitamento_pct, item_origem_id').order('id').range(de, de + 999);
    if (e2) return;
    itens.push(...data);
    if (data.length < 1000) break;
  }
  _INV.pesoBrutoDesde = desde;
  _INV.catalogo = new Map(itens.map(i => [i.id, i]));
}

const _invFmt = n => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: 3 });

// A conta inteira embaixo do nome, e nao so o resultado: quem conta precisa
// poder conferir sem refazer na calculadora. Devolve '' para linha que nao
// converte, que e a imensa maioria. Item nosso tira o fator do catalogo;
// linha da planilha, de _INV.fatorLinha.
function _invTextoBruto(l, valor) {
  if (!l) return '';
  let f = null;
  if (l.item_id) {
    if (_INV.catalogo) f = fatorPesoBruto(l.item_id, _INV.catalogo);
  } else if (l.linha_id && _INV.fatorLinha && _INV.fatorLinha.get(l.linha_id)) {
    f = { fator: _INV.fatorLinha.get(l.linha_id) };
  }
  if (!f) return '';
  const un = l.uom || 'kg';
  const fat = f.fator.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const q = _invNum(valor);
  return q === null || q === 0
    ? 'fator ' + fat + ' — entra no relatório em peso comprado'
    : 'contado ' + _invFmt(q) + ' ' + escapeHtml(un) + ' × ' + fat
      + ' = <strong>' + _invFmt(q * f.fator) + ' ' + escapeHtml(un) + '</strong> no relatório';
}

// Reescreve so a previa a cada tecla. Redesenhar a linha fecharia o teclado
// no meio da digitacao — mesma razao do _invAtualizarLinha.
function _invPrevia(chave, valor) {
  const cx = document.getElementById('invpb-' + chave);
  if (!cx) return;   // linha sem fator: nem procura o item
  cx.innerHTML = _invTextoBruto(_invTodos().find(l => _invChave(l) === chave), valor);
}

async function _invCarregarListaCurta() {
  const { data, error } = await sb.rpc('inventario_lista_curta',
    { p_pdv: _INV.pdvId, p_competencia: _INV.competencia });
  // Erro aqui nao pode esconder item: sem lista, vale a planilha inteira.
  _INV.listaCurta = error ? null : new Set((data || []).map(x => x.chave));
}

// Cozinha sem historico devolve lista vazia — na primeira contagem dela,
// ou num mes em que nao requisitou nada. Esconder tudo seria pior que
// mostrar tudo, entao a chave fica ligada e a planilha inteira aparece.
function _invListaAtiva() {
  return !!(_INV.usarLista && _INV.listaCurta && _INV.listaCurta.size);
}

function _invNaLista(l) {
  if (!_invListaAtiva()) return true;
  const k = _invChave(l);
  return _INV.listaCurta.has(k) || _INV.extras.has(k) || _INV.contagem.has(k);
}

async function _invTrocarLista(ligar) {
  const { error } = await sb.rpc('definir_lista_curta',
    { p_pdv: _INV.pdvId, p_valor: !!ligar });
  if (error) { showToast('Nao consegui mudar: ' + error.message, 'error'); return; }
  _INV.usarLista = !!ligar;
  if (ligar && !_INV.listaCurta) await _invCarregarListaCurta();
  _invRender();
}

// A busca alcanca a planilha inteira mesmo com a lista ligada. Quem achou
// o item assim pode mande-lo para a lista, e ele fica visivel depois de
// limpar a busca — sem isso a pessoa teria que buscar de novo a cada item.
function _invIncluir(k) {
  _INV.extras.add(k);
  showToast('Item incluido na contagem desta cozinha.', 'success');
  _invRender();
}

function _invFiltrados() {
  const q = normalizarBusca(_INV.busca || '');
  return _invTodos().filter(l => {
    if (_INV.commodity && String(l.commodity || '').trim() !== _INV.commodity) return false;
    // Buscando, a planilha inteira responde. A lista curta encurta o que
    // aparece de saida, nao o que existe.
    if (q) return itemCasaBusca(l.nome, q);
    return _invNaLista(l);
  });
}

function _invRender() {
  // Com a lista ligada, o universo da contagem e a lista — contar "12 de
  // 764" quando a cozinha so tem 90 itens nao diz nada sobre o progresso.
  const universo = _invTodos().filter(l => _invNaLista(l));
  const contados = _INV.contagem.size;
  const total = universo.length;
  const fechado = _INV.status === 'fechado';

  const commodities = [...new Set(universo
    .map(l => String(l.commodity || '').trim()).filter(Boolean))];
  const contadosDe = (c) => universo
    .filter(l => String(l.commodity || '').trim() === c && _INV.contagem.has(_invChave(l))).length;
  const totalDe = (c) => universo
    .filter(l => String(l.commodity || '').trim() === c).length;

  const lista = _invFiltrados();

  _INV.raiz.innerHTML = ''
    + '<div class="inv-topo">'
    +   '<div class="inv-titulo">'
    +     '<div><div class="inv-pdv">' + escapeHtml(_INV.pdvNome) + '</div>'
    +     '<div class="inv-mes"><input type="month" class="inv-mes-sel" value="'
    +       _INV.competencia.slice(0, 7) + '" onchange="_invTrocarMes(this.value)">'
    +       (fechado ? ' <span>contagem fechada</span>' : '') + '</div></div>'
    +     '<div class="inv-progresso"><strong>' + contados + '</strong><span>/ ' + total + '</span></div>'
    +   '</div>'
    +   (fechado ? ''
        : '<button class="btn ' + (_INV.concluido ? 'btn-outline' : 'btn-gold') + ' inv-concluir"'
          + ' onclick="_invConcluir(' + (_INV.concluido ? 'false' : 'true') + ')">'
          + (_INV.concluido ? '✓ Concluído — clique para voltar a contar'
                            : 'Marcar inventário como concluído')
          + '</button>')
    +   '<input class="input inv-busca" id="inv-busca" placeholder="Buscar item pelo nome"'
    +     ' value="' + escapeHtml(_INV.busca) + '" oninput="_invBuscar(this.value)"'
    +     ' autocomplete="off" spellcheck="false">'
    +   '<div class="inv-chips">'
    +     '<button class="inv-chip' + (_INV.commodity ? '' : ' on') + '"'
    +       ' onclick="_invFiltrar(null)">Tudo <em>' + contados + '/' + total + '</em></button>'
    +     commodities.map(c =>
          '<button class="inv-chip' + (_INV.commodity === c ? ' on' : '') + '"'
        + ' onclick="_invFiltrar(\'' + _escEd(c) + '\')">' + escapeHtml(c)
        + ' <em>' + contadosDe(c) + '/' + totalDe(c) + '</em></button>').join('')
    +   '</div>'
    +   '<label class="inv-chave">'
    +     '<input type="checkbox"' + (_INV.usarLista ? ' checked' : '')
    +       ' onchange="_invTrocarLista(this.checked)">'
    +     '<span>Mostrar só o que esta cozinha usa</span>'
    +     (_INV.usarLista && !_invListaAtiva()
        ? '<em>ainda sem histórico — a planilha inteira está à vista</em>'
        : _invListaAtiva()
          ? '<em>' + total + ' de ' + _invTodos().length + ' itens · a busca acha o resto</em>'
          : '')
    +   '</label>'
    + '</div>'
    + '<div class="inv-lista" id="inv-lista">'
    +   (lista.length ? lista.map(l => _invLinha(l, fechado)).join('')
                      : '<div class="empty-text">Nenhum item com esse nome.</div>')
    + '</div>'
    + '<div class="inv-livres" id="inv-livres"></div>'
    + '<div class="inv-rodape">'
    +   (fechado
        ? '<span class="text-muted">Contagem fechada pela Gestão. Não dá mais para alterar.</span>'
        : '<span class="text-muted">' + (total - contados) + ' item(ns) ainda sem contagem</span>'
          + '<span class="text-muted" style="font-size:11px">grava sozinho a cada item</span>')
    + '</div>';

  _invRenderLivres();
}

function _invLinha(l, fechado) {
  const k = _invChave(l);
  const c = _INV.contagem.get(k);
  const tem = !!c;
  const zero = tem && c.qtd === 0;
  // So aparece quando a busca trouxe algo de fora da lista da cozinha.
  const fora = _invListaAtiva() && !_invNaLista(l);
  // Item transformado: o relatorio sai no peso comprado, e quem conta ve a
  // conta. Vazio para toda linha que nao tem fator (migration 96).
  const bruto = _invTextoBruto(l, tem ? c.qtd : '');
  return ''
    + '<div class="inv-item' + (tem ? ' contado' : '') + (zero ? ' zerado' : '')
    +   (fora ? ' fora-da-lista' : '') + '" id="inv-' + k + '">'
    +   '<div class="inv-nome">' + escapeHtml(l.nome)
    +     (l.receita ? '<span class="inv-receita">' + escapeHtml(l.receita) + '</span>' : '')
    +     (bruto ? '<span class="inv-bruto peso-bruto" id="invpb-' + k + '">' + bruto + '</span>' : '')
    +     (fora && !fechado
        ? '<button class="inv-incluir" onclick="_invIncluir(\'' + k + '\')">'
          + '+ incluir na minha lista</button>'
        : '')
    +   '</div>'
    +   '<div class="inv-campo">'
    +     '<input class="input inv-qtd" type="text" inputmode="decimal"'
    +       ' value="' + (tem ? c.qtd : '') + '" placeholder="—" ' + (fechado ? 'disabled' : '')
    +       ' onchange="_invSalvar(\'' + k + '\', this.value)" onclick="this.select()"'
    +       ' oninput="_invPrevia(\'' + k + '\', this.value)">'
    +     '<span class="inv-uom">' + escapeHtml(l.uom || '') + '</span>'
    +     (fechado ? ''
        : '<button class="inv-apagar" onclick="_invApagar(\'' + k + '\')"'
          + ' title="Apagar o que foi digitado"' + (tem ? '' : ' disabled') + '>×</button>')
    +   '</div>'
    + '</div>';
}

function _invBuscar(v) {
  _INV.busca = v;
  const lista = _invFiltrados();
  document.getElementById('inv-lista').innerHTML =
    lista.length ? lista.map(l => _invLinha(l, _INV.status === 'fechado')).join('')
                 : '<div class="empty-text">Nenhum item com esse nome.</div>';
}

function _invFiltrar(c) { _INV.commodity = c; _invRender(); }

// Avisa o gerente que esta cozinha terminou. Não tranca nada: se aparecer
// um item esquecido, é só clicar de novo e continuar contando. Quem tranca
// é o gerente, ao fechar para mandar ao financeiro.
async function _invConcluir(concluir) {
  // Sem aviso sobre o que ficou em branco: item não contado quer dizer que
  // a cozinha não tem. Alertar sobre 700 "faltando" toda vez seria alarme
  // sobre a situação normal, e alarme normal ninguém lê.
  if (concluir && !confirm('Marcar o inventário como concluído?')) return;

  const { error } = await sb.rpc('concluir_inventario',
    { p_inventario_id: _INV.inventarioId, p_concluir: !!concluir });
  if (error) { showToast('Não consegui: ' + error.message, 'error'); return; }
  _INV.concluido = !!concluir;
  showToast(concluir ? 'Avisado à Gestão: contagem concluída.'
                     : 'Voltou para em andamento.', 'success');
  _invRender();
}

// Trocar o mês reabre a contagem daquele mês — cada uma é um registro
// separado, então nada do que já foi contado se mistura.
async function _invTrocarMes(ym) {
  if (!ym) return;
  await montarInventario(_INV.raiz, {
    pdvId: _INV.pdvId, pdvNome: _INV.pdvNome, competencia: ym + '-01' });
}

// Grava item a item. O celular na câmara fria perde conexão o tempo todo;
// um "salvar tudo" no fim perderia a contagem inteira.
async function _invSalvar(chave, valor) {
  if (_INV.status === 'fechado') return;
  const qtd = _invNum(valor);
  if (qtd === null) { showToast('Quantidade inválida.', 'error'); return; }
  if (_INV.salvando.has(chave)) return;
  _INV.salvando.add(chave);

  const alvo = _invTodos().find(l => _invChave(l) === chave);
  const atual = _INV.contagem.get(chave);
  const eu = (window.state && window.state.perfil && window.state.perfil.id) || null;

  try {
    if (alvo && alvo.anotado) {
      await _invSalvarAnotado(alvo, chave, qtd, eu);
    } else if (atual) {
      const { data, error } = await sb.from('inventario_contagens')
        .update({ quantidade: qtd, contado_por: eu, contado_em: new Date().toISOString() })
        .eq('id', atual.id).select('id').maybeSingle();
      if (error || !data) throw error || new Error('sem permissão para gravar');
      _INV.contagem.set(chave, { id: atual.id, qtd });
    } else {
      const { data, error } = await sb.from('inventario_contagens').insert({
        inventario_id: _INV.inventarioId,
        linha_id: (alvo && alvo.linha_id) || null,
        item_id: (alvo && alvo.item_id) || null,
        quantidade: qtd, contado_por: eu,
      }).select('id').single();
      if (error) {
        // 23505 = o índice único recusou: a linha JÁ tem contagem no
        // servidor e este aparelho não sabia. Acontece de verdade — a
        // cozinha conta em dois celulares com o mesmo login, e quem abriu
        // a tela primeiro ficou com o mapa velho.
        if (error.code === '23505' && await _invReaproveitar(alvo, chave, qtd, eu)) {
          _invAtualizarLinha(chave);
          return;
        }
        throw error;
      }
      _INV.contagem.set(chave, { id: data.id, qtd });
    }
    _invAtualizarLinha(chave);
  } catch (e) {
    showToast('Não gravou: ' + (e.message || e), 'error');
  } finally {
    _INV.salvando.delete(chave);
  }
}

// Acha a contagem que já existe para esta linha/item e grava por cima.
// Devolve true se conseguiu.
//
// Sobrescrever é o certo aqui: quem está digitando agora está com o
// produto na mão. Mas não pode ser calado — se duas pessoas contaram a
// mesma prateleira, as duas precisam saber, senão uma delas conta o dobro
// achando que a outra não passou por ali.
async function _invReaproveitar(alvo, chave, qtd, eu) {
  if (!alvo) return false;
  let q = sb.from('inventario_contagens')
    .select('id, quantidade')
    .eq('inventario_id', _INV.inventarioId);
  q = alvo.linha_id ? q.eq('linha_id', alvo.linha_id) : q.eq('item_id', alvo.item_id);

  const { data: achou, error } = await q.maybeSingle();
  if (error || !achou) return false;

  const { data, error: e2 } = await sb.from('inventario_contagens')
    .update({ quantidade: qtd, contado_por: eu, contado_em: new Date().toISOString() })
    .eq('id', achou.id).select('id').maybeSingle();
  if (e2 || !data) return false;

  _INV.contagem.set(chave, { id: achou.id, qtd });
  const fmt = n => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: 3 });
  const antes = parseFloat(achou.quantidade);
  showToast(antes === qtd
    ? 'Este item já tinha sido contado com o mesmo valor.'
    : 'Este item já tinha contagem de ' + fmt(antes) + '. Atualizei para ' + fmt(qtd) + '.',
    'info');
  return true;
}

async function _invApagar(chave) {
  const atual = _INV.contagem.get(chave);
  if (!atual) return;
  const { error } = await sb.from(atual.livre ? 'inventario_livres' : 'inventario_contagens')
    .delete().eq('id', atual.id);
  if (error) { showToast('Não apagou: ' + error.message, 'error'); return; }
  if (atual.livre) _INV.livres = (_INV.livres || []).filter(x => x.id !== atual.id);
  _INV.contagem.delete(chave);
  _invAtualizarLinha(chave);
}

// Redesenha só a linha e o contador. Redesenhar as 725 a cada número
// digitado trava o celular e fecha o teclado no meio da contagem.
function _invAtualizarLinha(chave) {
  const alvo = _invTodos().find(l => _invChave(l) === chave);
  const el = document.getElementById('inv-' + chave);
  if (alvo && el) el.outerHTML = _invLinha(alvo, _INV.status === 'fechado');
  const prog = _INV.raiz.querySelector('.inv-progresso');
  if (prog) prog.innerHTML = '<strong>' + _INV.contagem.size + '</strong><span>/ ' + _invTodos().length + '</span>';
  const falta = _INV.raiz.querySelector('.inv-rodape .text-muted');
  if (falta && _INV.status !== 'fechado') {
    falta.textContent = (_invTodos().length - _INV.contagem.size) + ' item(ns) ainda sem contagem';
  }
}

// Não existe "fechar" aqui de propósito. Decisão do Fernando em 2026-08-25:
// a contagem fica aberta até ele exportar e mandar o e-mail para o
// financeiro — quem fecha é o gerente, na tela Fechar o Mês. Se o chef
// fechasse, uma correção de última hora exigiria pedir reabertura, e o
// número que foi para o financeiro poderia não ser o número contado.

// =====================================================================
// ITENS FORA DA PLANILHA
// =====================================================================
// A cozinha às vezes tem em câmara um produto que a planilha do financeiro
// não prevê. Ele não cabe na coluna colada — cairia em linha errada — e vai
// no corpo do e-mail, com a planilha em anexo. Aqui a pessoa anota na hora
// da contagem, com o produto na mão, em vez de lembrar depois.

function _invRenderLivres() {
  const cx = document.getElementById('inv-livres');
  if (!cx) return;
  const fechado = _INV.status === 'fechado';
  // O que já aparece como linha "ANOTADOS À MÃO" não se repete aqui.
  const naLinha = new Set([..._INV.contagem.values()].filter(c => c.livre).map(c => c.id));
  const l = (_INV.livres || []).filter(x => !naLinha.has(x.id));

  cx.innerHTML = ''
    + '<div class="inv-livres-titulo">Itens que não estão na planilha'
    +   (l.length ? ' <em>' + l.length + '</em>' : '') + '</div>'
    + (l.length
        ? '<div class="inv-livres-lista">' + l.map(x =>
            '<div class="inv-livre">'
          +   '<span class="inv-livre-nome">' + escapeHtml(x.nome) + '</span>'
          +   '<span class="inv-livre-qtd">' + x.quantidade + ' ' + escapeHtml(x.unidade) + '</span>'
          +   (fechado ? '' : '<button class="inv-apagar" title="Remover"'
              + ' onclick="_invApagarLivre(\'' + x.id + '\')">×</button>')
          + '</div>').join('') + '</div>'
        : '')
    + (fechado ? ''
        : '<div class="inv-livre-form">'
        +   '<input class="input" id="lv-nome" placeholder="Nome do item" autocomplete="off">'
        +   '<input class="input" id="lv-qtd" type="text" inputmode="decimal" placeholder="Qtd">'
        +   '<input class="input" id="lv-un" placeholder="KG" list="lv-unidades" autocomplete="off">'
        +   '<datalist id="lv-unidades">'
        +     ['KG', 'UN', 'CX', 'L', 'PCT', 'BDJ'].map(u => '<option value="' + u + '">').join('')
        +   '</datalist>'
        +   '<button class="btn btn-secondary" onclick="_invAddLivre()">Adicionar</button>'
        + '</div>');
}

async function _invCarregarLivres() {
  const { data } = await sb.rpc('inventario_livres_do_mes',
    { p_pdv_id: _INV.pdvId, p_competencia: _INV.competencia });
  _INV.livres = data || [];
}

async function _invAddLivre() {
  const nome = (document.getElementById('lv-nome').value || '').trim();
  const qtd  = _invNum(document.getElementById('lv-qtd').value);
  const un   = ((document.getElementById('lv-un').value || 'KG').trim() || 'KG').toUpperCase();
  if (!nome) { showToast('Escreva o nome do item.', 'error'); return; }
  if (qtd === null) { showToast('Quantidade inválida.', 'error'); return; }

  const eu = (window.state && window.state.perfil && window.state.perfil.id) || null;
  const { data, error } = await sb.from('inventario_livres').insert({
    inventario_id: _INV.inventarioId, nome, quantidade: qtd, unidade: un, anotado_por: eu,
  }).select('id, nome, quantidade, unidade').single();
  if (error) { showToast('Não gravou: ' + error.message, 'error'); return; }

  _INV.livres.push({ ...data, quantidade: parseFloat(data.quantidade) });
  _invRenderLivres();
  // O foco volta pro nome: quem está anotando geralmente tem mais de um.
  const n = document.getElementById('lv-nome');
  if (n) n.focus();
}

async function _invApagarLivre(id) {
  const { error } = await sb.from('inventario_livres').delete().eq('id', id);
  if (error) { showToast('Não apagou: ' + error.message, 'error'); return; }
  _INV.livres = (_INV.livres || []).filter(x => x.id !== id);
  _invRenderLivres();
}

// =====================================================================
// FICHAS TÉCNICAS — a receita registrada
// =====================================================================
// Mora aqui pelo mesmo motivo do inventário: roda no executivo.html (chef)
// e no pdv.html (cozinheiro). Duplicar garantiria que uma das duas ficasse
// para trás.
//
// A tela existe para três coisas que o Fernando prometeu aos chefs:
// consultar a ficha, calcular os insumos de N produções, e registrar o que
// foi produzido. E, no fim do mês, é ela que deixa o inventário pesar a
// produção em vez de contar ingrediente por ingrediente.
//
// DUAS GRANDEZAS QUE NÃO SÃO A MESMA COISA, e a tela precisa deixar isso
// óbvio para quem preenche:
//   fator de correção   por LINHA — bruto ÷ líquido do ingrediente
//   rendimento          por RECEITA — quanto sai de produto pronto
// Ver migration 66.

const _FT = {
  raiz: null, pdvId: null, pdvNome: null, pdvCodigo: '', pdvs: null,
  lista: [], catalogo: [], categoria: null, busca: '', filtroStatus: null,
  revisoes: {},        // ficha_id -> alteração aberta (ficha publicada em revisão)
  fila: [],            // o que espera o aprovador, em todas as cozinhas
  ficha: null,         // a ficha como está no banco (a publicada, se houver)
  rev: null,           // a alteração aberta dela
  vendo: 'ficha',      // ficha | revisao | versao
  aberta: null, linhas: [], linhasFicha: [], usada: [], eventos: [], salvando: false,
  original: null, publicadaEstado: null, custo: null, gerencial: null,
  precos: null,        // item_id -> preço vigente; só carrega para quem vê preço
  nutri: {},           // ficha_id -> última revisão da nutricionista (migration 95)
  filtroNutri: null,   // pendente | revisada
  nutriAberta: null,   // a revisão da ficha aberta
};

// Revisão de alergênicos da nutricionista (migration 95). A revisão vale
// para a versão: ficha alterada depois volta a pendente. Quem acompanha a
// fila é a nutricionista e a gerência; a cozinha só vê o selo na ficha.
function _ftVeNutri() {
  const p = window.state && window.state.perfil && window.state.perfil.perfil;
  return ['nutricionista', 'gerente_compras', 'master_sistema'].includes(p);
}
function _ftRevisaNutri() {
  const p = window.state && window.state.perfil && window.state.perfil.perfil;
  return p === 'nutricionista' || p === 'master_sistema';
}
const _ftNutriOk = f => { const r = _FT.nutri[f.id]; return !!r && r.versao === f.versao; };

// =====================================================================
// CUSTO PELA FICHA — compartilhado por fichas, requisição e relatórios
// =====================================================================
// Quando o PDV pede um produto da Comissaria, o custo dele é o dos
// ingredientes que a receita consumiu, com o rendimento já aplicado
// (migration 69). É o que os sistemas de cozinha central fazem: o produto
// pronto vale a soma dos insumos dividida pelo rendimento.

// Mesma tabela da função converter_unidade do banco. NULL quando não há
// conversão segura — nunca inventa o número.
function converterUnidade(qtd, de, para) {
  if (qtd == null) return null;
  const n = u => ({ gr: 'g', grs: 'g', kgs: 'kg', lt: 'l', lts: 'l', litro: 'l',
                    und: 'un', unid: 'un', unidade: 'un' }[String(u || '').trim().toLowerCase()]
                 || String(u || '').trim().toLowerCase());
  const a = n(de), b = n(para);
  if (a === b) return qtd;
  if (a === 'g'  && b === 'kg') return qtd / 1000;
  if (a === 'kg' && b === 'g')  return qtd * 1000;
  if (a === 'ml' && b === 'l')  return qtd / 1000;
  if (a === 'l'  && b === 'ml') return qtd * 1000;
  if (a === 'ml' && b === 'kg') return qtd / 1000;
  if (a === 'l'  && b === 'kg') return qtd;
  return null;
}

// Cozinheiro e Comissaria não veem valor. Chef, compras e master veem —
// decisão do Fernando em 10/09 para os chefs.
function perfilVePreco() {
  const p = window.state && window.state.perfil && window.state.perfil.perfil;
  return ['gerente_compras', 'master_sistema', 'executivo', 'comprador'].includes(p);
}

// Soma os ingredientes de UMA linha de requisição. `precoDe(itemId)` devolve
// o preço vigente. Linha em aberto e ingrediente sem preço não somam, mas
// são contados — um custo parcial precisa dizer que é parcial.
// O custo pela ficha de várias linhas de requisição, SEM a lista de
// ingredientes. A receita só é visível para quem é do PDV dela (migration
// 71); o chef de outra cozinha e o relatório precisam do valor, não da
// receita. Devolve { requisicao_item_id: { valor, semPreco, abertos, temFicha } }.
async function custosPelaFicha(sb, ids) {
  const mapa = {};
  const unicos = [...new Set((ids || []).filter(Boolean))];
  for (let i = 0; i < unicos.length; i += 200) {
    const { data, error } = await sb.rpc('custo_ficha_linhas', { p_ids: unicos.slice(i, i + 200) });
    if (error) { console.warn('[ficha] custo por linha indisponível:', error.message); break; }
    (data || []).forEach(r => {
      mapa[r.requisicao_item_id] = { valor: parseFloat(r.valor) || 0,
        semPreco: r.sem_preco || 0, abertos: r.abertos || 0, temFicha: true };
    });
  }
  return mapa;
}

function custoPelaFicha(insumos, precoDe) {
  let valor = 0, semPreco = 0, abertos = 0;
  (insumos || []).forEach(x => {
    if (!x.item_id || x.quantidade == null) { abertos++; return; }
    const p = parseFloat(precoDe(x.item_id)) || 0;
    if (!x.custeavel || !(p > 0)) { semPreco++; return; }
    valor += parseFloat(x.quantidade) * p;
  });
  return { valor, semPreco, abertos, temFicha: (insumos || []).length > 0 };
}

// A mesma lista da RWSPO-KIT-GENERAL-09 e da RDC 26/2015, com cada castanha
// em separado: hóspede alérgico a pistache não é alérgico a toda castanha, e
// "castanhas" genérico obrigava o salão a recusar o prato inteiro. A ordem é
// a da SOP. "Castanhas (outras)" existe para não invalidar ficha antiga.
const _FT_ALERGENOS = [
  ['gluten', 'Glúten (trigo, centeio, cevada, aveia)'], ['crustaceos', 'Crustáceos'],
  // Molusco é alergia distinta de crustáceo: quem não pode mexilhão pode
  // camarão. Veio do cardápio de alergênicos do Blaise (08/10).
  ['moluscos', 'Moluscos'],
  ['ovos', 'Ovos'], ['peixes', 'Peixes'], ['amendoim', 'Amendoim'], ['soja', 'Soja'],
  ['leite', 'Leite (todas as espécies)'], ['lactose', 'Lactose'],
  ['amendoa', 'Amêndoa'], ['avela', 'Avelã'], ['castanha_caju', 'Castanha-de-caju'],
  ['castanha_para', 'Castanha-do-pará'], ['macadamia', 'Macadâmia'], ['nozes', 'Nozes'],
  ['peca', 'Pecã'], ['pistache', 'Pistache'], ['pinoli', 'Pinoli'],
  ['castanhas', 'Castanhas (outras)'],
  // Semente de girassol, abóbora e amburana: o Blaise declara as três e
  // nenhuma é castanha — marcar como castanha avisaria a pessoa errada.
  ['sementes', 'Sementes (girassol, abóbora, amburana)'],
  ['latex', 'Látex natural'], ['gergelim', 'Gergelim'], ['sulfitos', 'Sulfitos'],
  // Pimenta não é alergênico da RDC, mas é o que a cozinha marca na ficha —
  // as planilhas já vinham com "Pimentas" e "Pimenta do reino" (22/09).
  ['pimenta', 'Pimenta'],
];

// =====================================================================
// SUGESTÃO DE ALERGÊNICO LIDA DOS INGREDIENTES
// =====================================================================
// Pedido do Fernando em 09/10/2026: 569 fichas ativas e só 100 com algum
// alergênico marcado. A nutrição não vai preencher 469 do zero.
//
// Isto NÃO grava nada e NÃO é laudo: só pré-marca a caixa e diz qual
// ingrediente levantou a suspeita. Quem confirma é a nutricionista, no
// botão de sempre. Enquanto ela não confirma, a ficha segue pendente.
//
// As regras foram escritas contra os 1.372 textos de ingrediente que
// existem hoje no sistema, não de cabeça — por isso os `menos`, que são
// as armadilhas reais desta casa:
//   leite de coco / de amêndoas / de aveia / de soja / de tigre  ≠ leite
//   manteiga de cacau, manteiga vegetal, queijo vegano           ≠ leite
//   "chocolate nacional sem leite"                               ≠ leite
//   NOZ-MOSCADA (17 linhas)                                      ≠ noz
//   "caju" sozinho é a fruta; a castanha é "castanha de caju"
//   óleo de girassol  ≠  semente de girassol
//   farinha de arroz / milho / mandioca / amêndoas               ≠ glúten
//   "Gema Amassada" não é massa; "vagem holandesa" não é holandês
//   fornecedor MARISCO aparece no texto e não é molusco
//   Portobelo é cogumelo, não vinho do Porto
const _FT_ALERG_PISTAS = [
  { al: ['gluten'],
    // "torrada" ficou de fora de proposito: "castanha de caju torrada" e
    // "castanha do para torrada" sao castanha tostada, nao pao. O pao de
    // verdade ja entra por pao/focaccia/sourdough/baguete.
    quando: /\b(trigo|centeio|cevada|aveia|malte|panko|semolina|cuscuz)\b|farinha de rosca|\b(pao|paes|brioche|focaccia|sourdough|baguete|crouton|croutons|biscoito|bolacha|cerveja|shoyu|miso|misso)\w*|empanad|empanament|tempura|\bmassa\b|\bfarinha\b/,
    menos: /pao de queijo|massa de gelatina|farinha de (arroz|milho|caju|amendoas?|mandioca|linhaca|castanha|polvilho)/ },

  { al: ['leite', 'lactose'],
    quando: /\b(leite|manteiga|queijo|iogurte|nata|requeijao|mascarpone|burrata|catupiry|coalhada|ricota|gorgonzola|brie|gruyere|parmesao|provolone|feta|boursin|buttermilk|chantilly|lactose|ghee)\b|cream cheese|chocolate branco/,
    menos: /leite de (coco|amendoas?|aveia|soja|castanha|tigre)|leite aveia|manteiga de cacau|manteiga vegetal|queijo vegano|sem leite/ },

  { al: ['ovos'],
    quando: /\b(ovo|ovos|gema|gemas|clara|claras|maionese|aioli|merengue|anglaise|mousseline|holandes)\b/,
    menos: /vagem holandesa|batata holandesa/ },

  { al: ['peixes'],
    quando: /\b(peixe|peixes|robalo|salmao|atum|linguado|pescada|badejo|cherne|corvina|garoupa|truta|bacalhau|anchova|sardinha|namorado|tilapia|bottarga|katsuobushi|hondashi|dashi|caviar|ovas|shiokara)\b|ova de/ },

  { al: ['crustaceos'], quando: /\b(camarao|camaroes|lagosta|lagostim|siri|caranguejo)\b/ },

  // "marisco" fica de fora de proposito: e o nome do fornecedor de peixe,
  // aparece em "peixe do dia (fornecedor MARISCO)".
  { al: ['moluscos'], quando: /\b(lula|lulas|polvo|vieira|vieiras|mexilhao|ostra|ostras|berbigao|vongole)\b/ },

  { al: ['soja'], quando: /\b(soja|shoyu|tofu|edamame|miso|misso)\b/ },

  { al: ['amendoim'],      quando: /\bamendoi(m|ns)\b/ },
  { al: ['amendoa'],       quando: /\bamendoas?\b/ },
  { al: ['avela'],         quando: /\bavelas?\b/ },
  { al: ['pistache'],      quando: /\bpistache\b/ },
  { al: ['pinoli'],        quando: /\bpinolis?\b/ },
  { al: ['macadamia'],     quando: /\bmacadamia\b/ },
  { al: ['peca'],          quando: /\bpecan\b|noz pec/ },
  { al: ['castanha_caju'], quando: /castanha de caju|castanha caju|castanhas de caju|farinha de caju|ou caju/ },
  { al: ['castanha_para'], quando: /castanhas? do para|cast do para/ },

  { al: ['castanhas'],
    quando: /\bcastanhas?\b|\blicuri\b|\bbaru\b/,
    menos: /castanha de caju|castanha caju|castanhas? do para|cast do para/ },

  // So a semente. Oleo de girassol refinado aparece em 35 linhas e nao e o
  // que o cardapio do Blaise declarou.
  { al: ['sementes'], quando: /sementes? de girassol|sementes? de abobora|amburana/ },

  { al: ['gergelim'], quando: /\b(gergelim|tahine|tahini|sesamo)\b/ },

  { al: ['sulfitos'],
    quando: /\bvinho\b|vinagre de vinho|\bbalsamico\b|\bjerez\b|frutas secas|uva passa|\bpassas\b|\bdamasco\b/ },

  { al: ['pimenta'], quando: /\bpimentas?\b/ },
];

// Texto normalizado de uma linha: o que a cozinha escreveu + o nome do item
// do catalogo quando ela ja vinculou.
function _ftAlergTextoLinha(l) {
  return _ftNormCat([l.nomeFicha, l.nomeCat].filter(Boolean).join(' '));
}

// Devolve { porAlerg: {codigo: [ingredientes que levantaram]}, subPendentes: [] }
// `fichasDoPdv` é _FT.lista, para herdar o alergênico da sub-receita.
// O nome da receita também conta: "Crumble de castanha de caju" e "Tartar de
// Salmão" dizem o que têm mesmo quando a linha correspondente não foi escrita.
function _ftAlergSugerir(linhas, fichasDoPdv, nomeFicha) {
  const porAlerg = {};
  const subPendentes = [];
  const marca = (cod, motivo) => {
    (porAlerg[cod] = porAlerg[cod] || []);
    if (!porAlerg[cod].includes(motivo)) porAlerg[cod].push(motivo);
  };
  const aplica = (texto, motivo) => {
    if (!texto) return;
    _FT_ALERG_PISTAS.forEach(r => {
      if (!r.quando.test(texto)) return;
      if (r.menos && r.menos.test(texto)) return;
      r.al.forEach(a => marca(a, motivo));
    });
  };
  aplica(_ftNormCat(nomeFicha), 'nome da receita');
  (linhas || []).forEach(l => {
    if (l.sub_ficha_id) {
      // sub-receita nao se le por texto: vale o que ela ja tem confirmado
      const sub = (fichasDoPdv || []).find(f => f.id === l.sub_ficha_id);
      const dela = (sub && sub.alergenos) || [];
      if (dela.length) dela.forEach(a => marca(a, 'sub-receita ' + (l.nomeCat || l.nome)));
      else subPendentes.push(l.nomeCat || l.nome || 'sub-receita');
      return;
    }
    aplica(_ftAlergTextoLinha(l), l.nomeFicha || l.nomeCat || l.nome);
  });
  return { porAlerg, subPendentes };
}

// Motivos de desperdício — lista única das SOPs (GENERAL-03, 10 e 11, LJ-04,
// LJ-06 e Manual LJ). Antes eram três listas diferentes e duas SOPs mandavam
// descartar por um motivo que nenhuma lista tinha. O grupo é o que o relatório
// da Controladoria soma; o banco só aceita o código (migration 72).
const _DESP_MOTIVOS = [
  ['vencimento', 'Vencimento', 'Validade e identificação'],
  ['sem_identificacao', 'Sem etiqueta ou etiqueta ilegível', 'Validade e identificação'],
  ['temperatura', 'Fora do binômio tempo-temperatura', 'Segurança dos alimentos'],
  ['contaminacao', 'Contaminação', 'Segurança dos alimentos'],
  ['falha_equipamento', 'Falha de equipamento', 'Segurança dos alimentos'],
  ['queima', 'Queimado', 'Execução'],
  ['corte_incorreto', 'Corte incorreto', 'Execução'],
  ['erro_preparo', 'Erro de preparo', 'Execução'],
  ['qualidade_abaixo_padrao', 'Qualidade abaixo do padrão', 'Execução'],
  ['quebra_queda', 'Quebra ou queda', 'Execução'],
  ['excesso_producao', 'Excesso de produção', 'Planejamento'],
  ['sobra_evento', 'Sobra de evento', 'Planejamento'],
  ['devolucao_cliente', 'Devolução do cliente', 'Salão'],
  ['erro_lancamento_salao', 'Erro de lançamento do salão', 'Salão'],
  ['avaria_recebimento', 'Avaria no recebimento', 'Recebimento'],
  ['outro', 'Outro', 'Outro'],
];
const _FT_UNIDADES = ['g', 'kg', 'ml', 'L', 'un'];

// ---------------------------------------------------------------------
// CATEGORIAS DA FICHA, E A COR DE CADA UMA
// ---------------------------------------------------------------------
// Antes de 06/10/2026 a categoria era texto livre: as 291 fichas da casa
// tinham 80 valores diferentes, metade deles anotacao solta do modelo
// ("Janeiro/2026", "Acompanhamento Croqueta", "Croqueta/Schnitzel"). Isso
// nao filtra e nao organiza nada.
//
// A lista abaixo e fechada. Cinco categorias para o que vai ao hospede e
// seis para o que a cozinha produz, na ordem em que a cozinha pensa: do
// cafe da manha a sobremesa, depois da base mais acabada para a mais crua.
// A cor sai dessa ordem; quem diz se e prato ou base e o preenchimento da
// tarja do card (cheia = prato, tracejada = base), nao a cor.
//
// `cor` e so documentacao aqui — o valor mora em .ft-cat-<classe> no CSS,
// senao a cor ficaria em dois lugares.
const _FT_CATEGORIAS = [
  { nome: 'Café da manhã',                classe: 'ft-cat-cafe',      tipo: 'prato', cor: '#F0C44A' },
  { nome: 'Entradas e saladas',           classe: 'ft-cat-entrada',   tipo: 'prato', cor: '#6FBF73' },
  { nome: 'Pratos principais',            classe: 'ft-cat-principal', tipo: 'prato', cor: '#D14B3F' },
  { nome: 'Sanduíches e pizzetas',        classe: 'ft-cat-sanduiche', tipo: 'prato', cor: '#E9842F' },
  { nome: 'Sobremesas',                   classe: 'ft-cat-sobremesa', tipo: 'prato', cor: '#D96BA0' },
  { nome: 'Proteínas preparadas',         classe: 'ft-cat-proteina',  tipo: 'base',  cor: '#B5744C' },
  { nome: 'Guarnições e purês',           classe: 'ft-cat-guarnicao', tipo: 'base',  cor: '#9BB04B' },
  { nome: 'Molhos e emulsões',            classe: 'ft-cat-molho',     tipo: 'base',  cor: '#3FA7A0' },
  { nome: 'Temperos, vinagretes e óleos', classe: 'ft-cat-tempero',   tipo: 'base',  cor: '#5B9BD5' },
  { nome: 'Conservas, picles e compotas', classe: 'ft-cat-conserva',  tipo: 'base',  cor: '#9B7FD4' },
  { nome: 'Massas, pães e bases',         classe: 'ft-cat-massa',     tipo: 'base',  cor: '#8E9AA8' },
  { nome: 'Doces e sorvetes',             classe: 'ft-cat-doce',      tipo: 'base',  cor: '#B06A89' },
];

// As categorias da Comissaria sao outras e ja estavam em uso nas 28 fichas
// de embutidos. Elas reaproveitam as cores: a lista e sempre de uma cozinha
// so, entao a mesma cor em dois PDVs nunca aparece junta na tela.
const _FT_CATEGORIAS_COMISSARIA = [
  { nome: 'Peças curadas',       classe: 'ft-cat-proteina',  tipo: 'prato' },
  { nome: 'Embutidos curados',   classe: 'ft-cat-principal', tipo: 'prato' },
  { nome: 'Embutidos frescos',   classe: 'ft-cat-sanduiche', tipo: 'prato' },
  { nome: 'Cozidos e defumados', classe: 'ft-cat-guarnicao', tipo: 'prato' },
];

// A Confeitaria produz sub-receita para as outras cozinhas, nao prato de
// carta, entao as familias dela sao outras: uma ganache e uma mousse nao
// cabem em "Molhos e emulsoes". Mesmas cores, tag propria.
const _FT_CATEGORIAS_CONFEITARIA = [
  { nome: 'Sobremesas de carta',             classe: 'ft-cat-sobremesa', tipo: 'prato' },
  { nome: 'Bolos e tortas',                  classe: 'ft-cat-principal', tipo: 'prato' },
  { nome: 'Biscoitos e petit fours',         classe: 'ft-cat-sanduiche', tipo: 'prato' },
  { nome: 'Docinhos e brigadeiros',          classe: 'ft-cat-doce',      tipo: 'prato' },
  { nome: 'Massas e bases assadas',          classe: 'ft-cat-massa',     tipo: 'base'  },
  { nome: 'Cremes e mousses',                classe: 'ft-cat-molho',     tipo: 'base'  },
  { nome: 'Ganaches e caldas',               classe: 'ft-cat-tempero',   tipo: 'base'  },
  { nome: 'Compotas, geleias e frutas',      classe: 'ft-cat-entrada',   tipo: 'base'  },
  { nome: 'Crocantes e preparos auxiliares', classe: 'ft-cat-guarnicao', tipo: 'base'  },
];

// Categoria antiga, de texto livre, nao casa com nenhuma das listas: fica
// sem classe e o card continua com a tarja dourada de antes.
const _FT_CLASSE_CAT = (() => {
  const m = {};
  [..._FT_CATEGORIAS, ..._FT_CATEGORIAS_COMISSARIA, ..._FT_CATEGORIAS_CONFEITARIA]
    .forEach(c => { m[_ftNormCat(c.nome)] = c.classe; });
  return m;
})();

function _ftNormCat(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

function _ftClasseCat(categoria) {
  return _FT_CLASSE_CAT[_ftNormCat(categoria)] || '';
}

// Cada cozinha ve a lista dela. A Comissaria faz embutido e a Confeitaria faz
// sub-receita de doce: nenhuma das duas cabe na lista do restaurante, e tanto
// o filtro da tela quanto o editor seguem a lista da cozinha aberta.
function _ftListaCat() {
  if (/confeitaria/i.test(_FT.pdvNome || '')) return _FT_CATEGORIAS_CONFEITARIA;
  if (/comissaria/i.test(_FT.pdvNome || '')) return _FT_CATEGORIAS_COMISSARIA;
  return _FT_CATEGORIAS;
}

// Grupo do <select> de categoria. Grupo vazio nao vai para a tela: a lista da
// Comissaria nao tem nada em "a cozinha produz".
function _ftGrupoCat(rotulo, nomes, atual) {
  if (!nomes.length) return '';
  return `<optgroup label="${escapeHtml(rotulo)}">${nomes
    .map(n => `<option${n === atual ? ' selected' : ''}>${escapeHtml(n)}</option>`).join('')}</optgroup>`;
}

// Categoria que a cozinha usa e nao esta na lista dela. Entra no editor como
// opcao propria, senao salvar a ficha apagaria a categoria dela.
function _ftCatForaDaLista(c) {
  const nomes = new Set(_ftListaCat().map(x => _ftNormCat(x.nome)));
  return c && !nomes.has(_ftNormCat(c));
}

// Aceita vírgula: <input type="number"> recusa "1,8" e a cozinha digita
// com vírgula. Mesma correção que o inventário precisou.
function _ftNum(v) {
  const t = String(v == null ? '' : v).trim().replace(',', '.');
  if (t === '') return null;
  if (!/^[0-9]+(\.[0-9]+)?$/.test(t)) return null;
  const n = parseFloat(t);
  return isNaN(n) || n <= 0 ? null : n;
}
const _ftFmt = n => n == null ? '' :
  Number(n).toLocaleString('pt-BR', { maximumFractionDigits: 3 });
const _ftNorm = s => String(s || '').toUpperCase().normalize('NFD')
  .replace(/[̀-ͯ]/g, '');

// ---------------------------------------------------------------------
// O FLUXO DA FICHA — RWSPO-KIT-GENERAL-09 (migration 73)
// ---------------------------------------------------------------------
// rascunho → em degustação → validação de custo → publicada (ou reprovada).
// Quem elabora: quem responde pela cozinha (a regra da contagem,
// pode_contar_pdv). Quem aprova: o gerente de compras, no papel de
// Executive Chef e de Cost Controller (decisão do Fernando, 18/09). O
// banco confere tudo de novo — os botões aqui só evitam oferecer o que vai
// dar "sem permissão".
//
// Ficha publicada que é alterada NÃO sai do ar: a alteração vai para
// ficha_revisoes e a publicada continua valendo — custo da requisição,
// produção e PDF — até a nova ser aprovada.

const _FT_STATUS = {
  rascunho:        { rot: 'Rascunho',           cls: 'st-rascunho' },
  degustacao:      { rot: 'Em degustação',      cls: 'st-degustacao' },
  validacao_custo: { rot: 'Validação de custo', cls: 'st-validacao' },
  publicada:       { rot: 'Publicada',          cls: 'st-publicada' },
  reprovada:       { rot: 'Reprovada',          cls: 'st-reprovada' },
};
const _FT_EVENTOS = {
  criada: 'criou a ficha', importada: 'importou da planilha',
  alteracao_iniciada: 'começou uma alteração', reaberta: 'voltou para rascunho',
  enviar_degustacao: 'enviou para degustação', aprovar_degustacao: 'aprovou a degustação',
  publicar: 'publicou', devolver: 'devolveu para ajustes', reprovar: 'reprovou',
  descartar: 'descartou a alteração', sharepoint: 'salvou o PDF no SharePoint',
  revisao_nutri: 'revisou os alergênicos (nutrição)',
  categoria: 'corrigiu a categoria', alergenos: 'corrigiu os alergênicos da carga',
};
const _FT_ABERTAS = ['rascunho', 'degustacao', 'validacao_custo'];

function _ftStatusPill(st, prefixo) {
  const s = _FT_STATUS[st];
  return s ? `<span class="ft-status ${s.cls}">${prefixo ? escapeHtml(prefixo) + ' ' : ''}${s.rot}</span>` : '';
}
// Onde a ficha está no fluxo: a alteração aberta manda, se houver.
function _ftEtapa(f) { return (_FT.revisoes[f.id] || {}).status || f.status; }
// O custo da ficha — o "CMV do prato" que o Fernando liberou em 19/09 para
// chef e cozinheiro. A Comissária continua sem ver valor: é a decisão de
// 10/09, e a ficha dela é a produção da casa, não um prato de cardápio.
function _ftVeCusto() {
  const p = window.state && window.state.perfil && window.state.perfil.perfil;
  return perfilVePreco() || p === 'pdv';
}

// Preço de venda, CMV % e margem. O chef vê: "o preço de venda dos pratos não
// é uma informação restrita" (22/09). O cozinheiro não vê — é foco, não
// sigilo. Quem grava preço e meta continua sendo compras (RLS da migration 75).
function _ftVeGerencial() {
  const p = window.state && window.state.perfil && window.state.perfil.perfil;
  return p === 'gerente_compras' || p === 'master_sistema' || p === 'executivo';
}
function _ftEditaGerencial() {
  const p = window.state && window.state.perfil && window.state.perfil.perfil;
  return p === 'gerente_compras' || p === 'master_sistema';
}
const _ftFmtR = v => v == null || !isFinite(v) ? '—'
  : 'R$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const _ftDataBR = d => d ? new Date(String(d).length <= 10 ? d + 'T12:00:00' : d).toLocaleDateString('pt-BR') : '';
const _ftTexto = t => escapeHtml(t || '').replace(/\n/g, '<br>');

// ---------------------------------------------------------------------
async function montarFichas(seletor, opts) {
  const raiz = typeof seletor === 'string' ? document.querySelector(seletor) : seletor;
  if (!raiz) return;
  _FT.raiz = raiz;
  if (opts.pdvs) _FT.pdvs = opts.pdvs;
  _FT.pdvId = opts.pdvId;
  _FT.pdvNome = opts.pdvNome || (_FT.pdvs || []).find(p => p.id === opts.pdvId)?.nome || '';
  raiz.innerHTML = '<div class="loading-text">Carregando fichas...</div>';

  const { data, error } = await sb.from('fichas_tecnicas')
    .select('id, nome, categoria, tipo, status, rendimento, rendimento_un, porcoes, versao, atualizada_em, item_id, criada_em, sharepoint_versao, alergenos')
    .eq('pdv_id', _FT.pdvId).eq('ativa', true).order('categoria').order('nome');
  if (error) {
    raiz.innerHTML = '<div class="empty-text">Não consegui carregar as fichas.</div>'
      + '<div class="text-muted" style="font-size:11px;text-align:center;margin-top:6px">'
      + escapeHtml(error.message) + '</div>';
    return;
  }
  _FT.lista = data || [];
  _FT.revisoes = {};
  const ids = _FT.lista.map(f => f.id);
  for (let i = 0; i < ids.length; i += 150) {
    const { data: rv } = await sb.from('ficha_revisoes').select('id, ficha_id, status, atualizada_em')
      .in('ficha_id', ids.slice(i, i + 150)).in('status', _FT_ABERTAS);
    (rv || []).forEach(r => { _FT.revisoes[r.ficha_id] = r; });
  }
  _FT.nutri = {};
  if (_ftVeNutri()) {
    for (let i = 0; i < ids.length; i += 150) {
      const { data: rn } = await sb.from('ficha_revisao_nutri').select('ficha_id, versao, revisada_em')
        .in('ficha_id', ids.slice(i, i + 150));
      (rn || []).forEach(r => { _FT.nutri[r.ficha_id] = r; });
    }
  }
  _FT.aberta = null;

  // Ver é de quem é do PDV; editar é de quem responde por ele (a mesma regra
  // da contagem); aprovar é do gerente de compras.
  const [pode, aprova, pdv, fase, ate] = await Promise.all([
    sb.rpc('pode_editar_fichas_pdv', { p_pdv: _FT.pdvId }),
    sb.rpc('pode_aprovar_fichas'),
    sb.from('pdvs').select('nome, codigo').eq('id', _FT.pdvId).maybeSingle(),
    sb.rpc('fichas_fase_cadastro'),
    sb.from('config_sistema').select('valor').eq('chave', 'fichas_cadastro_ate').maybeSingle(),
  ]);
  _FT.podeEditar = pode.data === true;
  _FT.aprova = aprova.data === true;
  // Na fase de cadastro as cozinhas cadastram as fichas que já usam: quem é
  // do PDV edita (o cozinheiro inclusive) e o que se salva já fica publicado.
  // Desde 16/10 a fase fica em aberto (fichas_cadastro_ate = 2099-12-31,
  // gravado em 27/10), por isso o aviso não mostra prazo.
  _FT.fase = fase.data === true;
  _FT.faseAte = ate.data?.valor || null;
  _FT.pdvCodigo = pdv.data?.codigo || '';
  if (pdv.data?.nome) _FT.pdvNome = pdv.data.nome;
  if (!_FT.catalogo.length) await _ftCarregarCatalogo();
  if (perfilVePreco() && !_FT.precos) {
    const { data: pr } = await sb.from('precos').select('item_id, preco_unitario').eq('vigente', true);
    _FT.precos = Object.fromEntries((pr || []).map(p => [p.item_id, parseFloat(p.preco_unitario) || 0]));
  }
  _FT.fila = _FT.aprova ? await _ftCarregarFila() : [];
  _FT.vinc = _FT.podeEditar ? await _ftCarregarVinc() : [];
  _ftRenderLista();
}

// O catálogo inteiro de uma vez: são centenas de itens e a busca tem que
// responder enquanto se digita, sem ida ao servidor por tecla. Os nomes
// alternativos entram porque é por eles que a planilha da cozinha chama o
// item ("Pastrami", e não "PASTRAMI DA CASA").
async function _ftCarregarCatalogo() {
  let todos = [];
  for (let i = 0; ; i += 1000) {
    const { data } = await sb.from('itens')
      .select('id, nome, nome_curto, nome_inventario, unidade, categoria').eq('ativo', true)
      .order('nome').range(i, i + 999);
    todos = todos.concat(data || []);
    if (!data || data.length < 1000) break;
  }
  _FT.catalogo = todos;
}

function _ftTrocarPdv(id) {
  const p = (_FT.pdvs || []).find(x => x.id === id);
  _FT.categoria = null; _FT.busca = ''; _FT.filtroStatus = null;
  montarFichas(_FT.raiz, { pdvId: id, pdvNome: p?.nome || '' });
}

// O que espera o aprovador em TODAS as cozinhas — é a caixa de entrada dele.
async function _ftCarregarFila() {
  const [a, b] = await Promise.all([
    sb.from('fichas_tecnicas').select('id, nome, status, pdv_id, atualizada_em, pdvs(nome)')
      .eq('ativa', true).in('status', ['degustacao', 'validacao_custo']),
    sb.from('ficha_revisoes').select('ficha_id, status, atualizada_em, fichas_tecnicas!inner(nome, pdv_id, ativa, pdvs(nome))')
      .in('status', ['degustacao', 'validacao_custo']),
  ]);
  const fila = (a.data || []).map(f => ({ id: f.id, nome: f.nome, etapa: f.status, pdvId: f.pdv_id,
    pdvNome: f.pdvs?.nome || '', quando: f.atualizada_em, alteracao: false }));
  (b.data || []).filter(r => r.fichas_tecnicas?.ativa).forEach(r => fila.push({
    id: r.ficha_id, nome: r.fichas_tecnicas.nome, etapa: r.status, pdvId: r.fichas_tecnicas.pdv_id,
    pdvNome: r.fichas_tecnicas.pdvs?.nome || '', quando: r.atualizada_em, alteracao: true }));
  return fila.sort((x, y) => String(x.quando).localeCompare(String(y.quando)));
}

async function _ftAbrirDaFila(pdvId, fichaId, alteracao) {
  if (pdvId !== _FT.pdvId) {
    const p = (_FT.pdvs || []).find(x => x.id === pdvId);
    await montarFichas(_FT.raiz, { pdvId, pdvNome: p?.nome || '' });
  }
  await _ftAbrir(fichaId, { revisao: alteracao });
}

// ---------------------------------------------------------------------
// A LISTA
// ---------------------------------------------------------------------
function _ftRenderLista() {
  // Na ordem da cozinha (cafe da manha -> sobremesa -> bases), nao alfabetica.
  // O que nao esta na lista fechada vai para o fim, em ordem de nome.
  const usadas = new Set(_FT.lista.map(f => f.categoria).filter(Boolean));
  const daCozinha = _ftListaCat();
  const cats = [
    ...daCozinha.map(c => c.nome).filter(n => usadas.has(n)),
    ...[...usadas].filter(n => !daCozinha.some(c => c.nome === n)).sort(),
  ];
  const q = _ftNorm(_FT.busca);
  const emAprovacao = f => ['degustacao', 'validacao_custo'].includes(_ftEtapa(f));
  const passaStatus = f => {
    switch (_FT.filtroStatus) {
      case 'aprovacao': return emAprovacao(f);
      case 'rascunho':  return _ftEtapa(f) === 'rascunho';
      case 'publicada': return f.status === 'publicada';
      case 'reprovada': return f.status === 'reprovada';
      default: return true;
    }
  };
  const veNutri = _ftVeNutri();
  const passaNutri = f => !veNutri || !_FT.filtroNutri
    || (_FT.filtroNutri === 'revisada') === _ftNutriOk(f);
  const vis = _FT.lista.filter(f =>
    (!_FT.categoria || f.categoria === _FT.categoria) && passaStatus(f) && passaNutri(f) &&
    (!q || _ftNorm(f.nome).includes(q)));
  const nNutriOk = veNutri ? _FT.lista.filter(_ftNutriOk).length : 0;

  const chip = (rot, val, n, fn) => `<button class="filter-chip${fn === '_ftFiltrar' && val ? ' ' + _ftClasseCat(val) : ''}${
    (fn === '_ftFiltrarStatus' ? _FT.filtroStatus : fn === '_ftFiltrarNutri' ? _FT.filtroNutri : _FT.categoria) === val ? ' active' : ''}"
    onclick="${fn}(${val === null ? 'null' : "'" + String(val).replace(/'/g, "\\'") + "'"})"
    >${escapeHtml(rot)}${n != null ? ` <span class="text-muted">${n}</span>` : ''}</button>`;
  const conta = fn => _FT.lista.filter(fn).length;
  const nAprov = conta(emAprovacao), nRasc = conta(f => _ftEtapa(f) === 'rascunho'),
        nRepr = conta(f => f.status === 'reprovada');

  const fila = (_FT.fila || []);
  _FT.raiz.innerHTML = `
    ${fila.length ? `<div class="ft-fila">
      <div class="ft-fila-titulo">Aguardando sua aprovação <span class="text-muted">${fila.length}</span></div>
      ${fila.map(x => `<button class="ft-fila-item" onclick="_ftAbrirDaFila('${x.pdvId}','${x.id}',${x.alteracao})">
        <span class="ft-fila-nome">${escapeHtml(x.nome)}${x.alteracao ? ' <span class="ft-tag">alteração</span>' : ''}</span>
        <span class="text-muted">${escapeHtml(x.pdvNome)}</span>
        ${_ftStatusPill(x.etapa)}
      </button>`).join('')}
    </div>` : ''}
    ${_FT.fase && _FT.podeEditar ? `<div class="ft-fase">
      <span>Fase de cadastro das fichas — o que for salvo já entra como publicado.</span>
      ${_FT.lista.filter(f => f.status !== 'publicada').length ? `<button class="btn btn-sm btn-outline"
        onclick="_ftPublicarCadastro()">Publicar ${_FT.lista.filter(f => f.status !== 'publicada').length} em rascunho</button>` : ''}
    </div>` : ''}
    <div class="ft-topo">
      ${_FT.pdvs && _FT.pdvs.length > 1 ? `<select class="select ft-pdv" onchange="_ftTrocarPdv(this.value)">
        ${_FT.pdvs.map(p => `<option value="${p.id}"${p.id === _FT.pdvId ? ' selected' : ''}>${escapeHtml(p.nome)}</option>`).join('')}
      </select>` : ''}
      ${_FT.podeEditar ? `<button class="btn btn-primary" onclick="_ftNova()">+ Nova ficha</button>
        <button class="btn btn-outline" onclick="_ftImportar()">Importar planilha</button>
        ${(_FT.vinc || []).length ? `<button class="btn btn-outline" onclick="_ftAbrirVinc()">Vincular ingredientes
          <span class="ft-vinc-n">${_FT.vinc.length}</span></button>` : ''}` : ''}
      <input class="input ft-busca" id="ft-busca" placeholder="Buscar receita pelo nome"
             value="${escapeHtml(_FT.busca)}" oninput="_ftBuscar(this.value)" autocomplete="off">
    </div>
    ${nAprov || nRasc || nRepr ? `<div class="ft-chips">
      ${chip('Todas as situações', null, null, '_ftFiltrarStatus')}
      ${nAprov ? chip('Em aprovação', 'aprovacao', nAprov, '_ftFiltrarStatus') : ''}
      ${nRasc ? chip('Rascunho', 'rascunho', nRasc, '_ftFiltrarStatus') : ''}
      ${chip('Publicadas', 'publicada', conta(f => f.status === 'publicada'), '_ftFiltrarStatus')}
      ${nRepr ? chip('Reprovadas', 'reprovada', nRepr, '_ftFiltrarStatus') : ''}
    </div>` : ''}
    ${veNutri && _FT.lista.length ? `<div class="ft-chips">
      ${chip('Revisão nutricional', null, null, '_ftFiltrarNutri')}
      ${chip('Pendentes', 'pendente', _FT.lista.length - nNutriOk, '_ftFiltrarNutri')}
      ${chip('Revisadas', 'revisada', nNutriOk, '_ftFiltrarNutri')}
    </div>` : ''}
    <div class="ft-chips">
      ${chip('Todas', null, _FT.lista.length, '_ftFiltrar')}
      ${cats.map(c => chip(c, c, _FT.lista.filter(f => f.categoria === c).length, '_ftFiltrar')).join('')}
    </div>
    ${vis.length ? `<div class="ft-lista">${vis.map(f => {
      const rev = _FT.revisoes[f.id];
      const pdfVelho = f.status === 'publicada' && f.sharepoint_versao != null && f.sharepoint_versao !== f.versao;
      return `
      <div class="ft-card ${f.tipo === 'prato' ? 'ft-prato' : 'ft-base'} ${_ftClasseCat(f.categoria)}"
           onclick="_ftAbrir('${f.id}')">
        <div class="ft-card-nome">${escapeHtml(f.nome)}</div>
        <div class="ft-card-meta">
          ${f.status !== 'publicada' ? _ftStatusPill(f.status) : ''}
          ${rev ? _ftStatusPill(rev.status, 'alteração:') : ''}
          ${f.tipo === 'prato' ? '<span class="ft-tag ft-tag-prato">prato</span>' : ''}
          ${f.categoria ? `<span class="ft-tag ft-tag-cat">${escapeHtml(f.categoria)}</span>` : ''}
          ${f.rendimento ? `<span>rende ${_ftFmt(f.rendimento)} ${escapeHtml(f.rendimento_un)}</span>` : ''}
          ${f.porcoes ? `<span>${f.porcoes} porç.</span>` : ''}
          ${pdfVelho ? '<span class="ft-tag ft-tag-aberto">PDF desatualizado</span>' : ''}
          ${veNutri && !_ftNutriOk(f) ? '<span class="ft-tag ft-tag-nutri">revisão pendente</span>' : ''}
        </div>
      </div>`; }).join('')}</div>`
      : `<div class="empty-text">${_FT.lista.length
          ? 'Nenhuma receita com esse filtro.'
          : (_FT.podeEditar ? 'Nenhuma ficha cadastrada ainda. Comece por "Nova ficha" ou "Importar planilha".' : 'Nenhuma ficha cadastrada para esta cozinha.')}</div>`}`;
}

function _ftFiltrar(cat) { _FT.categoria = cat; _ftRenderLista(); }
function _ftFiltrarStatus(st) { _FT.filtroStatus = st; _ftRenderLista(); }
function _ftFiltrarNutri(st) { _FT.filtroNutri = st; _ftRenderLista(); }
function _ftBuscar(v) {
  _FT.busca = v;
  const el = document.getElementById('ft-busca');
  const pos = el && el.selectionStart;
  _ftRenderLista();
  const novo = document.getElementById('ft-busca');
  if (novo) { novo.focus(); if (pos != null) novo.setSelectionRange(pos, pos); }
}

// ---------------------------------------------------------------------
// ABRIR
// ---------------------------------------------------------------------
function _ftNova() {
  _FT.ficha = null;
  _FT.rev = null;
  _FT.vendo = 'ficha';
  _FT.aberta = { id: null, nome: '', categoria: '', tipo: 'base', rendimento: null,
                 rendimento_un: 'kg', porcoes: null, modo_preparo: '', historia: '',
                 validade_secundaria: '', alergenos: [], versao: 0, item_id: null,
                 observacao: '', status: 'rascunho' };
  _FT.linhas = [];
  _FT.usada = [];
  _FT.original = null;
  _FT.publicadaEstado = null;
  _ftRenderEditor();
}

// Linhas a partir do banco (ficha_itens com join) ou de um retrato (versão
// antiga, alteração pendente). O retrato traz os nomes que guardou — o item
// pode ter mudado de nome desde então.
function _ftLinhasDe(rows, doRetrato) {
  return (rows || []).map(l => ({
    id: l.id || null, item_id: l.item_id || null, sub_ficha_id: l.sub_ficha_id || null,
    descricao: l.descricao || null, observacao: l.observacao || null,
    // `nome` é o item do catálogo — é por ele que o custo e as comparações
    // andam. `nomeFicha` é como a cozinha escreveu ("cebola branca"), e é o
    // que a tela e o PDF mostram: vincular ao catálogo não renomeia a receita
    // (decisão dele em 22/09).
    nomeFicha: (l.descricao || '').trim() || null,
    nomeCat: l.item_id ? ((doRetrato ? l.item_nome : l.itens?.nome) || null)
           : l.sub_ficha_id ? ((doRetrato ? l.sub_ficha_nome : l.fichas_tecnicas?.nome) || null)
           : null,
    nome: l.item_id ? ((doRetrato ? l.item_nome : l.itens?.nome) || l.descricao || '?')
        : l.sub_ficha_id ? ((doRetrato ? l.sub_ficha_nome : l.fichas_tecnicas?.nome) || l.descricao || '?')
        : (l.descricao || 'Linha em aberto'),
    // Quantidade NULL = valor ainda não confirmado. Number(null) daria 0 e
    // gravaria um zero que a tabela recusa.
    quantidade: l.quantidade == null ? null : Number(l.quantidade), unidade: l.unidade || 'g',
    fator_correcao: Number(l.fator_correcao || 1),
  }));
}

async function _ftAbrir(id, opcoes = {}) {
  _FT.raiz.innerHTML = '<div class="loading-text">Abrindo...</div>';
  const { data: f } = await sb.from('fichas_tecnicas').select('*').eq('id', id).maybeSingle();
  if (!f) { showToast('Ficha não encontrada.', 'error'); return montarFichas(_FT.raiz, _FT); }
  const [{ data: linhas }, { data: usada }, { data: rev }, { data: ev }, { data: rn }] = await Promise.all([
    sb.from('ficha_itens')
      .select('id, item_id, sub_ficha_id, descricao, observacao, quantidade, unidade, fator_correcao, ordem, itens(nome, unidade), fichas_tecnicas!ficha_itens_sub_ficha_id_fkey(nome)')
      .eq('ficha_id', id).order('ordem'),
    // Onde esta receita é usada — é o que avisa do impacto antes de mexer.
    sb.rpc('fichas_que_usam', { p_ficha_id: id }),
    sb.from('ficha_revisoes').select('*').eq('ficha_id', id).in('status', _FT_ABERTAS).maybeSingle(),
    sb.from('ficha_eventos').select('evento, de_status, para_status, motivo, usuario_id, criado_em, revisao_id')
      .eq('ficha_id', id).order('criado_em', { ascending: false }).limit(20),
    sb.from('ficha_revisao_nutri').select('*').eq('ficha_id', id).maybeSingle(),
  ]);
  await carregarAutores(sb);
  _FT.nutriAberta = rn || null;

  _FT.ficha = f;
  _FT.rev = rev || null;
  _FT.eventos = ev || [];
  _FT.usada = usada || [];
  _FT.linhasFicha = _ftLinhasDe(linhas, false);
  _FT.publicadaEstado = _ftEstadoDe(f, _FT.linhasFicha);
  _FT.original = null;
  _FT.custo = null;

  if (opcoes.revisao && rev) {
    _FT.vendo = 'revisao';
    _FT.aberta = { ...f, ...rev.dados, id: f.id, versao: f.versao, status: rev.status,
                   pdv_id: f.pdv_id, atualizada_em: rev.atualizada_em };
    _FT.linhas = _ftLinhasDe(rev.dados.linhas, true);
  } else {
    _FT.vendo = 'ficha';
    _FT.aberta = f;
    _FT.linhas = _FT.linhasFicha.map(l => ({ ...l }));
  }
  _ftRenderVisualizar();
  window.scrollTo({ top: 0 });
  _ftCarregarCusto();
  if (_ftVeGerencial()) _ftCarregarGerencial();
}

// =====================================================================
// VER A FICHA — sem nada que altere
// =====================================================================
// Pedido do Fernando em 15/09: abrir a ficha tem de ser só olhar. Editar é
// um botão, e cada gravação guarda a versão anterior.
function _ftRenderVisualizar(versaoAntiga) {
  const f = _FT.aberta;
  const vendoRev = _FT.vendo === 'revisao';
  const produto = f.item_id ? _FT.catalogo.find(i => i.id === f.item_id) : null;
  const alerg = _FT_ALERGENOS.filter(([v]) => (f.alergenos || []).includes(v)).map(([, r]) => r);
  const vePreco = perfilVePreco();
  const temFc = _FT.linhas.some(l => l.fator_correcao && l.fator_correcao !== 1);
  const fcy = _ftFcy(f, _FT.linhas);
  const voltar = versaoAntiga || vendoRev ? `_ftAbrir('${f.id}')` : '_ftVoltar()';

  _FT.raiz.innerHTML = `
    <div class="ft-editor ft-leitura">
      <div class="ft-editor-topo">
        <button class="btn btn-secondary btn-sm" onclick="${voltar}">← ${
          versaoAntiga ? 'Versão atual' : vendoRev ? 'Versão publicada' : 'Voltar'}</button>
        <span class="text-muted" style="font-size:12px">REV ${String(f.versao).padStart(2, '0')}${
          f.atualizada_em ? ' · ' + _ftDataBR(f.atualizada_em) : ''}</span>
      </div>

      ${versaoAntiga ? `<div class="aviso aviso-warn">
        Você está vendo a <strong>versão ${f.versao}</strong>, salva em ${_ftDataBR(versaoAntiga.criada_em)}${
          versaoAntiga.autor ? ' por ' + escapeHtml(versaoAntiga.autor) : ''}. Ela não vale mais.</div>` : ''}
      ${vendoRev ? `<div class="aviso aviso-info">
        Alteração em aprovação. A versão publicada continua valendo até esta ser aprovada.</div>` : ''}

      <div class="ft-ver-titulo">${escapeHtml(f.nome)}</div>
      <div class="ft-ver-meta">
        ${versaoAntiga ? '' : _ftStatusPill(vendoRev ? _FT.rev.status : f.status)}
        ${f.tipo === 'prato' ? '<span class="ft-tag ft-tag-prato">prato</span>' : ''}
        ${f.categoria ? `<span class="ft-tag" title="Categoria de Menu">${escapeHtml(f.categoria)}</span>` : ''}
        <span>${f.rendimento != null
          ? `rende <strong>${_ftFmt(f.rendimento)} ${escapeHtml(f.rendimento_un || '')}</strong>`
          : '<span class="ft-tag ft-tag-aberto">rendimento em aberto</span>'}</span>
        ${f.porcoes ? `<span><strong>${f.porcoes}</strong> ${f.porcoes === 1 ? 'porção' : 'porções'}</span>` : ''}
        ${fcy ? `<span title="FCy — Fator de Cocção: peso pronto ÷ peso líquido cru">FCy <strong>${_ftFmt(fcy)}</strong></span>` : ''}
        ${f.validade_secundaria ? `<span>validade <strong>${escapeHtml(f.validade_secundaria)}</strong></span>` : ''}
        ${produto || versaoAntiga?.produto_nome || f.produto_nome ? `<span>produz <strong>${
          escapeHtml(produto?.nome || versaoAntiga?.produto_nome || f.produto_nome)}</strong></span>` : ''}
      </div>

      ${versaoAntiga ? '' : _ftSituacaoHtml()}
      ${versaoAntiga ? '' : `<div class="ft-ver-acoes" id="ft-acoes">${_ftAcoesHtml()}</div>`}
      <div id="ft-motivo"></div>

      <div class="section-title mt-3"><span>Ingredientes (${_FT.linhas.length})</span></div>
      <div class="table-wrap"><table class="data-table tabela-cards ft-ver-tabela">
        <thead><tr><th>Ingrediente</th>
          <th class="num" title="Peso Líquido — pronto para uso">PL</th>
          ${temFc ? '<th class="num" title="FC — Fator de Correção: PB ÷ PL">FC</th><th class="num" title="Peso Bruto — como sai da câmara">PB</th>' : ''}
          ${vePreco && !versaoAntiga ? '<th class="num">Custo</th>' : ''}</tr></thead>
        <tbody>${_FT.linhas.map((l, i) => `<tr class="${!l.item_id && !l.sub_ficha_id ? 'ft-linha-aberta' : ''}">
          <td class="td-titulo">${escapeHtml(_ftNomeLinha(l))}
            ${l.sub_ficha_id ? '<span class="ft-tag ft-tag-rec">sub-receita</span>' : ''}
            ${!l.item_id && !l.sub_ficha_id ? '<span class="ft-tag ft-tag-aberto">a vincular</span>' : ''}
            ${_ftNomeCatDiferente(l) ? `<div class="ft-linha-cat">${escapeHtml(_ftNomeCatDiferente(l))}</div>` : ''}
            ${l.observacao ? `<div class="ft-linha-obs">${escapeHtml(l.observacao)}</div>` : ''}</td>
          <td class="num" data-label="PL">${l.quantidade == null
            ? '<span class="ft-tag ft-tag-aberto">a completar</span>'
            : _ftFmt(l.quantidade) + ' ' + escapeHtml(l.unidade || '')}</td>
          ${temFc ? `<td class="num" data-label="FC">${_ftFmt(l.fator_correcao)}</td>
            <td class="num" data-label="PB">${l.quantidade == null ? '—'
              : _ftFmt(l.quantidade * (l.fator_correcao || 1)) + ' ' + escapeHtml(l.unidade || '')}</td>` : ''}
          ${vePreco && !versaoAntiga ? `<td class="num" data-label="Custo" id="ft-cl-${i}">…</td>` : ''}
        </tr>`).join('')}</tbody>
      </table></div>
      ${versaoAntiga || !_ftVeCusto() ? '' : '<div id="ft-custo"><div class="ft-custo"><span class="text-muted">Calculando o custo...</span></div></div>'}
      ${versaoAntiga || !_ftVeGerencial() || f.tipo !== 'prato' ? '' : '<div id="ft-gerencial"></div>'}

      ${versaoAntiga || f.tipo !== 'prato' ? '' : `<div class="section-title mt-3"><span>Foto do prato</span></div>
        <div class="ft-foto-vazia">
          <span>Espaço reservado para as duas fotos da GENERAL-09 — vista superior e 45°.</span>
        </div>`}

      ${f.modo_preparo ? `<div class="section-title mt-3"><span>Modo de Preparo</span></div>
        <div class="ft-ver-texto">${_ftTexto(f.modo_preparo)}</div>` : ''}

      <div class="section-title mt-3"><span>Alergênicos</span></div>
      <div class="ft-ver-meta">${alerg.length
        ? alerg.map(a => `<span class="ft-tag ft-tag-alerg">${escapeHtml(a)}</span>`).join('')
        : '<span class="text-muted">nenhum marcado</span>'}</div>
      ${versaoAntiga || vendoRev ? '' : _ftNutriHtml(f)}

      ${f.observacao ? `<div class="section-title mt-3"><span>Observações</span></div>
        <div class="ft-ver-texto">${_ftTexto(f.observacao)}</div>` : ''}
      ${f.historia ? `<div class="section-title mt-3"><span>História do prato</span></div>
        <div class="ft-ver-texto">${_ftTexto(f.historia)}</div>` : ''}

      ${!versaoAntiga && !vendoRev && f.status === 'publicada' ? `<div id="ft-sharepoint">${_ftSharepointHtml()}</div>` : ''}

      ${!versaoAntiga && _FT.usada.length ? `<div class="aviso aviso-info mt-3">
        Esta receita é usada em: ${_FT.usada.map(u =>
          escapeHtml(u.nome) + (u.nivel > 1 ? ` (via ${u.nivel} níveis)` : '')).join(' · ')}.</div>` : ''}

      <div id="ft-producao"></div>
    </div>`;
}

// O selo da nutricionista abaixo dos alergênicos. A cozinha vê só quando a
// revisão vale para a versão atual; a nutricionista e a gerência veem também
// a pendência. Quem revisa ganha a lista para marcar e o botão de confirmar.
function _ftNutriHtml(f) {
  const r = _FT.nutriAberta;
  const ok = r && r.versao === f.versao;
  const quem = r ? autorComPerfil(r.revisada_por) || nomeAutor(r.revisada_por) : '';
  const selo = ok
    ? `<div class="ft-nutri-selo">✓ Revisados pela nutrição em ${_ftDataBR(r.revisada_em)}${
        quem ? ' · ' + escapeHtml(quem) : ''} · REV ${String(r.versao).padStart(2, '0')}${
        r.observacao ? `<div class="ft-linha-obs">${escapeHtml(r.observacao)}</div>` : ''}</div>`
    : !_ftVeNutri() ? ''
    : r ? `<div class="ft-nutri-pend">Revisão pendente · a última foi na REV ${String(r.versao).padStart(2, '0')}, em ${_ftDataBR(r.revisada_em)}</div>`
    : '<div class="ft-nutri-pend">Revisão pendente</div>';
  if (!_ftRevisaNutri()) return selo;

  // Sugestão lida dos ingredientes. Vem pré-marcada para não obrigar a
  // nutrição a preencher do zero, mas só vira alergênico da ficha quando
  // ela clica em confirmar.
  const jaTem = f.alergenos || [];
  const { porAlerg, subPendentes } = _ftAlergSugerir(_FT.linhas, _FT.lista, f.nome);
  const sugeridos = Object.keys(porAlerg).filter(a => !jaTem.includes(a));
  const rotulo = Object.fromEntries(_FT_ALERGENOS);

  return selo + `
    <div class="form-panel ft-nutri-form" style="display:block">
      <div class="section-title" style="margin-top:0"><span>${ok ? 'Revisar de novo' : 'Revisão de alergênicos'}</span></div>
      <div class="ft-alerg" id="ft-nutri-alerg">${_FT_ALERGENOS.map(([v, rot]) => `
        <label class="ft-alerg-item${sugeridos.includes(v) ? ' ft-alerg-sug' : ''}"><input type="checkbox" value="${v}"${
          jaTem.includes(v) || sugeridos.includes(v) ? ' checked' : ''}> ${rot}${
          sugeridos.includes(v) ? '<span class="ft-sug-tag">sugerido</span>' : ''}</label>`).join('')}</div>
      ${sugeridos.length || subPendentes.length ? `
      <div class="ft-sug-box">
        <div class="ft-sug-titulo">Sugestão lida dos ingredientes — confira antes de confirmar</div>
        ${sugeridos.map(a => `<div class="ft-sug-linha"><b>${escapeHtml(rotulo[a] || a)}</b> · ${
          escapeHtml(porAlerg[a].slice(0, 5).join(', '))}${porAlerg[a].length > 5
            ? ' e mais ' + (porAlerg[a].length - 5) : ''}</div>`).join('')}
        ${subPendentes.length ? `<div class="ft-sug-linha ft-sug-alerta">Não dá para ler ${
          subPendentes.length > 1 ? 'estas sub-receitas' : 'esta sub-receita'}, que ainda não ${
          subPendentes.length > 1 ? 'foram revisadas' : 'foi revisada'}: ${
          escapeHtml([...new Set(subPendentes)].join(', '))}</div>` : ''}
      </div>` : `
      <div class="ft-sug-box"><div class="ft-sug-linha">Nenhum alergênico apareceu nos ingredientes desta ficha. Confira mesmo assim.</div></div>`}
      <div class="form-group" style="margin-top:10px">
        <label>Observação</label>
        <input class="input" id="ft-nutri-obs" placeholder="opcional" value="">
      </div>
      <div class="ft-rodape" style="margin-top:6px">
        <button class="btn btn-gold" onclick="_ftNutriConfirmar('${f.id}')">Confirmar revisão</button>
      </div>
    </div>`;
}

async function _ftNutriConfirmar(id) {
  if (_FT.salvando) return;
  const alerg = [...document.querySelectorAll('#ft-nutri-alerg input:checked')].map(x => x.value);
  const obs = (document.getElementById('ft-nutri-obs')?.value || '').trim();
  _FT.salvando = true;
  const { data, error } = await sb.rpc('nutri_revisar_ficha', { p_ficha: id, p_alergenos: alerg, p_obs: obs || null });
  _FT.salvando = false;
  if (error) { showToast('Não confirmou: ' + error.message, 'error'); return; }
  const antes = (_FT.aberta && _FT.aberta.versao) || null;
  showToast(data !== antes ? `Revisão confirmada · alergênicos corrigidos (REV ${String(data).padStart(2, '0')})`
                           : 'Revisão confirmada.', 'success');
  await _ftAbrir(id);
}

// FCy — Fator de Cocção (GENERAL-09, Passo 5): peso pronto ÷ peso líquido
// cru. Só existe quando dá para somar tudo em peso: basta uma linha em ml,
// em unidade ou sem quantidade para a conta não ter sentido.
function _ftFcy(f, linhas) {
  const rend = converterUnidade(f.rendimento, f.rendimento_un, 'g');
  if (!rend || !linhas.length) return null;
  let cru = 0;
  for (const l of linhas) {
    const g = l.quantidade == null ? null : converterUnidade(l.quantidade, l.unidade, 'g');
    if (g == null || !['g', 'kg'].includes(String(l.unidade).toLowerCase())) return null;
    cru += g;
  }
  return cru > 0 ? Math.round(rend / cru * 100) / 100 : null;
}

// Onde a ficha está e por quê — o motivo da última devolução ou reprovação
// fica à vista de quem vai corrigir.
function _ftSituacaoHtml() {
  const f = _FT.ficha || _FT.aberta;
  const rev = _FT.rev;
  const partes = [];
  if (_FT.vendo === 'ficha' && f.status === 'publicada' && rev) {
    partes.push(`<div class="aviso aviso-warn ft-situacao">
      Há uma alteração desta ficha em <strong>${_FT_STATUS[rev.status].rot.toLowerCase()}</strong>.
      A versão abaixo é a publicada e continua valendo.
      <button class="btn btn-sm btn-outline" onclick="_ftAbrir('${f.id}',{revisao:true})">Ver a alteração</button></div>`);
  }
  const alvoRev = _FT.vendo === 'revisao' ? rev?.id : null;
  const ult = (_FT.eventos || []).find(e => ['devolver', 'reprovar'].includes(e.evento)
    && (alvoRev ? e.revisao_id === alvoRev : !e.revisao_id));
  const etapa = _FT.vendo === 'revisao' ? rev?.status : f.status;
  if (ult && ['rascunho', 'reprovada'].includes(etapa)) {
    partes.push(`<div class="aviso ${ult.evento === 'reprovar' ? 'aviso-error' : 'aviso-warn'} ft-situacao">
      ${ult.evento === 'reprovar' ? 'Reprovada' : 'Devolvida para ajustes'} em ${_ftDataBR(ult.criado_em)}${
        autorComPerfil(ult.usuario_id) ? ' por ' + escapeHtml(autorComPerfil(ult.usuario_id)) : ''}:
      <strong>${escapeHtml(ult.motivo || '')}</strong></div>`);
  }
  return partes.join('');
}

function _ftAcoesHtml() {
  const f = _FT.ficha || _FT.aberta;
  const rev = _FT.rev;
  const vendoRev = _FT.vendo === 'revisao';
  const etapa = vendoRev ? rev.status : f.status;
  const b = [];
  const botao = (rot, fn, cls = 'btn-outline') => `<button class="btn ${cls} btn-sm" onclick="${fn}">${rot}</button>`;

  if (_FT.podeEditar && !(etapa === 'publicada' && rev)) {
    b.push(botao(vendoRev ? 'Editar alteração' : 'Editar ficha', '_ftEditar()', 'btn-primary'));
  }
  if (etapa === 'rascunho' && _FT.podeEditar) {
    b.push(_FT.fase && !vendoRev
      ? botao('Publicar', `_ftPublicarCadastro('${f.id}')`, 'btn-gold')
      : botao('Enviar para degustação', "_ftAvancar('enviar_degustacao')", 'btn-gold'));
  }
  if (etapa === 'degustacao' && _FT.aprova) {
    b.push(botao('Aprovar degustação', "_ftAvancar('aprovar_degustacao')", 'btn-gold'));
    b.push(botao('Devolver para ajustes', "_ftPedirMotivo('devolver')"));
    b.push(botao('Reprovar', "_ftPedirMotivo('reprovar')"));
  }
  if (etapa === 'validacao_custo' && _FT.aprova) {
    b.push(botao('Publicar', "_ftAvancar('publicar')", 'btn-gold'));
    b.push(botao('Devolver para ajustes', "_ftPedirMotivo('devolver')"));
    b.push(botao('Reprovar', "_ftPedirMotivo('reprovar')"));
  }
  if (vendoRev && etapa === 'rascunho' && (_FT.podeEditar || _FT.aprova)) {
    b.push(botao('Descartar alteração', "_ftAvancar('descartar')", 'btn-secondary'));
  }
  if (!vendoRev && etapa === 'publicada') {
    b.push(botao('Calcular produção', '_ftProduzir()'));
    b.push(botao('Imprimir PDF', '_ftImprimir(false)'));
    if (_ftVeGerencial()) b.push(botao('PDF gerencial', '_ftImprimir(true)'));
  }
  b.push(botao('Histórico', '_ftHistorico()', 'btn-secondary'));

  const espera = etapa === 'degustacao' && !_FT.aprova ? 'Aguardando a degustação com o Executive Chef.'
    : etapa === 'validacao_custo' && !_FT.aprova ? 'Aguardando a validação de custo.' : '';
  return b.join('') + (espera ? `<span class="text-muted ft-espera">${espera}</span>` : '');
}

// ── Custo da receita e da porção ──────────────────────────────────
// Pelo banco (custo_receita), porque é lá que as sub-receitas descem:
// o pastel custa o recheio, que custa o mix de cogumelos. Quem vê a ficha
// vê o custo — é o "CMV do prato" que o Fernando liberou para chefs e
// cozinheiros. O custo linha a linha fica com quem já via preço.
function _ftLinhasParaCusto(linhas) {
  return linhas.map(l => ({ item_id: l.item_id, sub_ficha_id: l.sub_ficha_id,
    quantidade: l.quantidade, unidade: l.unidade, fator_correcao: l.fator_correcao }));
}

async function _ftCarregarCusto() {
  if (!_ftVeCusto()) return;
  const pdv = (_FT.ficha && _FT.ficha.pdv_id) || _FT.pdvId;
  const { data, error } = await sb.rpc('custo_receita', { p_pdv: pdv, p_linhas: _ftLinhasParaCusto(_FT.linhas) });
  const cx = document.getElementById('ft-custo');
  if (error) { if (cx) cx.innerHTML = `<div class="ft-custo"><span class="text-muted">Custo indisponível: ${escapeHtml(error.message)}</span></div>`; return; }
  _FT.custo = data;
  (data.linhas || []).forEach(x => {
    const td = document.getElementById('ft-cl-' + x.i);
    if (td) td.innerHTML = x.custo != null ? _ftFmtR(x.custo)
      + (x.motivo === 'base_parcial' ? ' <span class="ft-tag ft-tag-aberto" title="a base tem ingrediente sem preço">parcial</span>' : '')
      : `<span class="text-muted">${_FT_MOTIVO_CUSTO[x.motivo] || '—'}</span>`;
  });
  if (cx) cx.innerHTML = _ftCustoResumoHtml(_FT.aberta, data);
  _ftRenderGerencial();
}

const _FT_MOTIVO_CUSTO = {
  aberta: 'a vincular', sem_quantidade: 'a completar', unidade: 'unidade não converte',
  sem_preco: 'sem preço', base_sem_rendimento: 'base sem rendimento', base_parcial: 'parcial',
};

function _ftCustoResumoHtml(f, custo) {
  const faltas = (custo.linhas || []).filter(x => x.motivo);
  const rendKg = converterUnidade(f.rendimento, f.rendimento_un, 'kg');
  const porcao = f.porcoes ? custo.total / f.porcoes : null;
  const conta = {};
  faltas.forEach(x => { const r = _FT_MOTIVO_CUSTO[x.motivo] || x.motivo; conta[r] = (conta[r] || 0) + 1; });
  const falta = Object.entries(conta).map(([r, n]) => `${n} ${r}`).join(' · ');
  // Nenhuma linha com custo: "R$ 0,00" pareceria uma receita de graça.
  if (!(custo.total > 0) && faltas.length) {
    return `<div class="ft-custo"><span class="text-muted">Custo ainda sem base para calcular</span>
      <span class="ft-custo-falta">${falta}</span></div>`;
  }
  return `<div class="ft-custo">
    <span>Custo da receita <strong>${_ftFmtR(custo.total)}</strong>${
      porcao != null ? ` · Custo da Porção <strong>${_ftFmtR(porcao)}</strong>`
      : f.tipo === 'prato' ? ' · <span class="text-muted">Custo da Porção: falta o rendimento em porções</span>' : ''}${
      !porcao && rendKg ? ` · <strong>${_ftFmtR(custo.total / rendKg)}</strong> por kg pronto` : ''}</span>
    ${falta ? `<span class="ft-custo-falta">parcial — ${falta}</span>` : ''}
  </div>`;
}

// ── Preço de venda, CMV % e margem (só compras e master) ──────────
async function _ftCarregarGerencial() {
  const f = _FT.ficha || _FT.aberta;
  const [{ data: pv }, { data: meta }] = await Promise.all([
    sb.from('ficha_precos_venda').select('preco_venda').eq('ficha_id', f.id).maybeSingle(),
    sb.from('pdv_metas_cmv').select('meta_cmv_pct').eq('pdv_id', f.pdv_id).maybeSingle(),
  ]);
  _FT.gerencial = { preco: pv ? Number(pv.preco_venda) : null, meta: meta ? Number(meta.meta_cmv_pct) : null };
  _ftRenderGerencial();
}

function _ftIndicadores() {
  const f = _FT.aberta;
  const g = _FT.gerencial || {};
  const porcao = _FT.custo && f.porcoes ? _FT.custo.total / f.porcoes : null;
  const cmv = porcao != null && g.preco ? porcao / g.preco * 100 : null;
  return { porcao, preco: g.preco, meta: g.meta, cmv,
           margem: porcao != null && g.preco ? g.preco - porcao : null,
           acima: cmv != null && g.meta != null && cmv > g.meta };
}

function _ftRenderGerencial() {
  const cx = document.getElementById('ft-gerencial');
  if (!cx || !_FT.gerencial) return;
  const k = _ftIndicadores();
  const pct = v => v == null ? '—' : v.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%';
  cx.innerHTML = `<div class="ft-gerencial">
    <div class="ft-gerencial-titulo">Custo e preço <span class="text-muted">— chef e compras</span></div>
    <div class="ft-gerencial-grade">
      <label>Preço de venda líquido<input class="input ft-mini" id="ft-pv" inputmode="decimal"
        value="${k.preco != null ? _ftFmt(k.preco) : ''}" placeholder="R$"${_ftEditaGerencial() ? '' : ' disabled'}></label>
      <label>Meta de CMV da cozinha<input class="input ft-mini" id="ft-meta" inputmode="decimal"
        value="${k.meta != null ? _ftFmt(k.meta) : ''}" placeholder="%"${_ftEditaGerencial() ? '' : ' disabled'}></label>
      ${_ftEditaGerencial() ? '<button class="btn btn-sm btn-outline" onclick="_ftSalvarGerencial()">Salvar</button>' : ''}
    </div>
    <div class="ft-gerencial-kpis">
      <span>Custo da Porção <strong>${_ftFmtR(k.porcao)}</strong></span>
      <span>CMV <strong class="${k.acima ? 'text-error' : ''}">${pct(k.cmv)}</strong></span>
      <span>Margem de contribuição <strong>${_ftFmtR(k.margem)}</strong></span>
    </div>
    ${k.acima ? `<div class="aviso aviso-warn mt-2">CMV acima da meta de ${pct(k.meta)}. A GENERAL-09 manda rever
      porcionamento ou guarnição antes da aprovação final.</div>` : ''}
  </div>`;
}

async function _ftSalvarGerencial() {
  const f = _FT.ficha || _FT.aberta;
  const pv = _ftNum(document.getElementById('ft-pv')?.value);
  const meta = _ftNum(document.getElementById('ft-meta')?.value);
  const eu = window.state?.perfil?.id || null;
  const erros = [];
  if (pv != null) {
    const { error } = await sb.from('ficha_precos_venda').upsert({ ficha_id: f.id, preco_venda: pv,
      atualizado_em: new Date().toISOString(), atualizado_por: eu });
    if (error) erros.push(error.message);
  }
  if (meta != null) {
    if (meta >= 100) erros.push('A meta de CMV é um percentual abaixo de 100.');
    else {
      const { error } = await sb.from('pdv_metas_cmv').upsert({ pdv_id: f.pdv_id, meta_cmv_pct: meta,
        atualizado_em: new Date().toISOString(), atualizado_por: eu });
      if (error) erros.push(error.message);
    }
  }
  if (erros.length) { showToast('Não gravou: ' + erros.join(' · '), 'error'); return; }
  showToast('Salvo.', 'success');
  await _ftCarregarGerencial();
}


// =====================================================================
// EDITAR
// =====================================================================
function _ftEditar() {
  const etapa = _FT.vendo === 'revisao' ? _FT.rev?.status : _FT.aberta.status;
  if (['degustacao', 'validacao_custo'].includes(etapa)
      && !confirm('Esta ficha está em aprovação. Alterar agora faz ela voltar para rascunho. Continuar?')) return;
  // Ficha publicada sem alteração aberta: a edição parte da publicada e vira
  // uma alteração — a publicada não muda até ser aprovada.
  _FT.original = _ftEstadoDe(_FT.aberta, _FT.linhas);
  _ftRenderEditor();
}

async function _ftCancelarEdicao() {
  if (_FT.original && JSON.stringify(_ftColetarEdicao()) !== JSON.stringify(_FT.original)
      && !confirm('Descartar as alterações desta ficha?')) return;
  if (_FT.aberta.id) await _ftAbrir(_FT.aberta.id, { revisao: _FT.vendo === 'revisao' });
  else _ftVoltar();
}

function _ftRenderEditor() {
  const f = _FT.aberta;
  const novo = !f.id;
  const publicada = !novo && _FT.ficha && _FT.ficha.status === 'publicada';
  const cats = [...new Set(_FT.lista.map(x => x.categoria).filter(Boolean))].sort();

  _FT.raiz.innerHTML = `
    <div class="ft-editor">
      <div class="ft-editor-topo">
        <button class="btn btn-secondary btn-sm" onclick="_ftCancelarEdicao()">← Cancelar</button>
        <span class="ft-modo-edicao">${novo ? 'nova ficha'
          : publicada ? `alteração da REV ${String(f.versao).padStart(2, '0')} · vai para aprovação`
          : `editando rascunho · versão ${f.versao} → ${f.versao + 1}`}</span>
      </div>

      <div class="form-row col2">
        <div class="form-group">
          <label>Nome da receita</label>
          <input class="input" id="ft-nome" value="${escapeHtml(f.nome)}" autocomplete="off">
        </div>
        <div class="form-group">
          <label>Categoria</label>
          <select class="select" id="ft-cat">
            <option value=""${f.categoria ? '' : ' selected'}>— sem categoria —</option>
            ${_ftGrupoCat('Vai para o hóspede', _ftListaCat().filter(c => c.tipo === 'prato').map(c => c.nome), f.categoria)}
            ${_ftGrupoCat('A cozinha produz', _ftListaCat().filter(c => c.tipo === 'base').map(c => c.nome), f.categoria)}
            ${_ftGrupoCat('Em uso nesta cozinha, fora da lista', cats.filter(_ftCatForaDaLista), f.categoria)}
          </select>
        </div>
      </div>

      <div class="form-row col3">
        <div class="form-group">
          <label>Tipo</label>
          <select class="select" id="ft-tipo">
            <option value="prato"${f.tipo === 'prato' ? ' selected' : ''}>Prato vendável</option>
            <option value="base"${f.tipo !== 'prato' ? ' selected' : ''}>Base / sub-receita</option>
          </select>
        </div>
        <div class="form-group">
          <label>Rendimento</label>
          <div style="display:flex;gap:6px">
            <input class="input" id="ft-rend" inputmode="decimal" autocomplete="off" style="flex:1"
                   value="${f.rendimento == null ? '' : _ftFmt(f.rendimento)}"
                   placeholder="quanto sai pronto" onchange="_ftRedesenharLinhas()">
            <select class="select" id="ft-rend-un" style="width:74px" onchange="_ftRedesenharLinhas()">
              ${_FT_UNIDADES.map(u => `<option value="${u}"${
                f.rendimento_un === u ? ' selected' : ''}>${u}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Rendimento em porções</label>
          <input class="input" id="ft-porcoes" inputmode="numeric" autocomplete="off"
                 value="${f.porcoes || ''}" onchange="_ftRedesenharLinhas()">
        </div>
      </div>

      <div class="form-row col2">
        <div class="form-group">
          <label>Validade Secundária</label>
          <input class="input" id="ft-validade" autocomplete="off" value="${escapeHtml(f.validade_secundaria || '')}"
                 placeholder="ex.: 3 dias refrigerado (≤ 4 °C)">
        </div>
        <div class="form-group">
          <label>Produto que esta ficha produz</label>
          <div id="ft-produto">${_ftProdutoHtml()}</div>
        </div>
      </div>

      <div class="section-title"><span>Ingredientes</span></div>
      <div class="ft-ing-cabec">
        <span>Ingrediente</span><span class="num" title="Peso Líquido">PL</span>
        <span>Un</span><span class="num" title="FC — Fator de Correção: PB ÷ PL">FC</span><span></span>
      </div>
      <div id="ft-linhas">${_ftLinhasHtml()}</div>
      <div id="ft-custo"></div>

      <div class="ft-add">
        <input class="input" id="ft-add-busca" autocomplete="off"
               placeholder="Digite para achar um item ou uma sub-receita..."
               oninput="_ftSugerir(this.value)">
        <div id="ft-sug" class="ft-sug"></div>
        <div class="ft-add-aberto">
          <input class="input" id="ft-add-aberto" autocomplete="off"
                 placeholder="Ou descreva uma linha em aberto — ex.: proteína a definir">
          <button class="btn btn-sm btn-secondary" onclick="_ftAdicionarAberto()">Adicionar em aberto</button>
        </div>
      </div>

      <div class="form-group mt-3">
        <label>Modo de Preparo</label>
        <textarea class="input" id="ft-modo" rows="6"></textarea>
      </div>

      <div class="section-title mt-3"><span>Alergênicos</span></div>
      <div class="ft-alerg">${_FT_ALERGENOS.map(([v, r]) => `
        <label class="ft-alerg-item">
          <input type="checkbox" value="${v}"${
            (f.alergenos || []).includes(v) ? ' checked' : ''}> ${r}
        </label>`).join('')}</div>

      <div class="form-group mt-3">
        <label>Observações</label>
        <textarea class="input" id="ft-obs" rows="3"></textarea>
      </div>
      <div class="form-group">
        <label>História do prato</label>
        <textarea class="input" id="ft-historia" rows="2"></textarea>
      </div>

      ${_FT.usada.length ? `
        <div class="aviso aviso-info mt-3">
          Esta receita é usada em: ${_FT.usada.map(u =>
            escapeHtml(u.nome) + (u.nivel > 1 ? ` (via ${u.nivel} níveis)` : '')).join(' · ')}.
          Mudar as quantidades muda o cálculo dessas também.
        </div>` : ''}

      <div class="ft-rodape">
        <button class="btn btn-primary" onclick="_ftSalvar()">
          ${novo ? 'Criar rascunho' : publicada ? 'Salvar alteração' : 'Salvar rascunho'}</button>
        <button class="btn btn-outline" onclick="_ftCancelarEdicao()">Cancelar</button>
        ${novo || _FT.vendo === 'revisao' ? '' : '<button class="btn btn-secondary" onclick="_ftArquivar()">Arquivar</button>'}
      </div>
      <div id="ft-producao"></div>
    </div>`;

  // O textarea recebe o valor por .value, nunca por innerHTML: a primeira
  // quebra de linha é descartada na análise do HTML e o texto sobe uma
  // linha inteira. Já mordeu no bloco do fechamento.
  const setv = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
  setv('ft-modo', f.modo_preparo);
  setv('ft-obs', f.observacao);
  setv('ft-historia', f.historia);
  _ftAgendarCusto();
}

// ── Produto que a ficha produz ─────────────────────────────────────
// É por ele que a requisição acha a receita: o PDV pede PASTRAMI DA CASA
// e os ingredientes desta ficha entram na linha, com o rendimento aplicado.
function _ftProdutoHtml() {
  const f = _FT.aberta;
  const it = f.item_id ? _FT.catalogo.find(i => i.id === f.item_id) : null;
  // Duas fichas ativas para o mesmo produto: o banco usa a mais antiga.
  const irmas = f.item_id ? _FT.lista.filter(x => x.item_id === f.item_id && x.id !== f.id) : [];
  const todas = [..._FT.lista.filter(x => x.item_id === f.item_id)];
  if (f.id == null && f.item_id) todas.push({ id: null, nome: f.nome || 'esta ficha', criada_em: '9999' });
  const vale = todas.sort((a, b) => String(a.criada_em).localeCompare(String(b.criada_em)))[0];

  return it
    ? `<div class="ft-produto-sel">
         <span>${escapeHtml(it.nome)}</span>
         <button class="ft-del" onclick="_ftSetProduto(null)" title="Desligar">×</button>
       </div>
       ${irmas.length ? `<div class="aviso aviso-warn mt-2" style="font-size:12px">
         Outra ficha ativa produz o mesmo item: ${irmas.map(x => escapeHtml(x.nome)).join(', ')}.
         O custo da requisição usa <strong>${escapeHtml(vale.nome)}</strong>, a mais antiga.
         Arquive a que não vale.</div>` : ''}`
    : `<input class="input" id="ft-prod-busca" autocomplete="off"
              placeholder="Item do catálogo que o PDV pede (opcional)"
              oninput="_ftSugerirProduto(this.value)">
       <div id="ft-prod-sug" class="ft-sug"></div>`;
}

function _ftSugerirProduto(v) {
  const cx = document.getElementById('ft-prod-sug');
  const q = _ftNorm(v).trim();
  if (!cx) return;
  if (q.length < 2) { cx.innerHTML = ''; return; }
  const achados = _FT.catalogo.filter(i => _ftNorm(i.nome).includes(q)).slice(0, 10);
  cx.innerHTML = achados.length
    ? achados.map(i => `<button class="ft-sug-item" onclick="_ftSetProduto('${i.id}')">${escapeHtml(i.nome)}</button>`).join('')
    : '<div class="text-muted" style="font-size:12px;padding:8px">Nada encontrado.</div>';
}

function _ftSetProduto(id) {
  _FT.aberta.item_id = id;
  const el = document.getElementById('ft-produto');
  if (el) el.innerHTML = _ftProdutoHtml();
}

// O custo no editor acompanha o que se digita, sem ida ao banco por tecla.
let _ftTimerCusto = null;
function _ftAgendarCusto() {
  clearTimeout(_ftTimerCusto);
  _ftTimerCusto = setTimeout(async () => {
    const cx = document.getElementById('ft-custo');
    if (!cx || !_ftVeCusto()) return;
    if (!_FT.linhas.length) { cx.innerHTML = ''; return; }
    const { data, error } = await sb.rpc('custo_receita',
      { p_pdv: _FT.pdvId, p_linhas: _ftLinhasParaCusto(_FT.linhas) });
    if (error || !document.getElementById('ft-custo')) return;
    const rend = _ftNum(document.getElementById('ft-rend')?.value);
    const porc = parseInt(document.getElementById('ft-porcoes')?.value || '', 10);
    const f = { ..._FT.aberta, rendimento: rend,
                rendimento_un: document.getElementById('ft-rend-un')?.value || _FT.aberta.rendimento_un,
                porcoes: porc > 0 ? porc : null, tipo: document.getElementById('ft-tipo')?.value };
    document.getElementById('ft-custo').innerHTML = _ftCustoResumoHtml(f, data);
  }, 400);
}

function _ftLinhasHtml() {
  if (!_FT.linhas.length) {
    return '<div class="empty-text" style="padding:14px">Nenhum ingrediente ainda.</div>';
  }
  const vePreco = perfilVePreco() && _FT.precos;
  return _FT.linhas.map((l, i) => `
    <div class="ft-linha${!l.item_id && !l.sub_ficha_id ? ' ft-linha-aberta' : ''}">
      <div class="ft-linha-nome">
        ${escapeHtml(_ftNomeLinha(l))}
        ${l.sub_ficha_id ? '<span class="ft-tag ft-tag-rec">sub-receita</span>' : ''}
        ${_ftNomeCatDiferente(l) ? `<div class="ft-linha-cat">${escapeHtml(_ftNomeCatDiferente(l))}</div>` : ''}
        ${!l.item_id && !l.sub_ficha_id
          ? `<button class="ft-vincular" onclick="_ftVincular(${i})">vincular</button>`
          : l.quantidade == null ? '<span class="ft-tag ft-tag-aberto">a completar</span>' : ''}
        ${vePreco && l.item_id && !(_FT.precos[l.item_id] > 0) ? '<span class="ft-tag">sem preço</span>' : ''}
        ${l.observacao ? `<div class="ft-linha-obs">${escapeHtml(l.observacao)}</div>` : ''}
        <div class="ft-vinc-caixa" id="ft-vinc-${i}"></div>
      </div>
      <input class="input ft-mini" inputmode="decimal" value="${l.quantidade == null ? '' : _ftFmt(l.quantidade)}"
             placeholder="—" onchange="_ftSetQtd(${i}, this.value)" onclick="this.select()">
      <select class="select ft-mini" onchange="_ftSetUn(${i}, this.value)">
        ${_FT_UNIDADES.map(u => `<option value="${u}"${
          String(l.unidade).toLowerCase() === u.toLowerCase() ? ' selected' : ''}>${u}</option>`).join('')}
      </select>
      <input class="input ft-mini" inputmode="decimal" value="${_ftFmt(l.fator_correcao)}"
             title="FC — Fator de Correção: PB ÷ PL. 1 = não há perda no pré-preparo."
             onchange="_ftSetFator(${i}, this.value)" onclick="this.select()">
      <button class="ft-del" onclick="_ftRemover(${i})" title="Remover">×</button>
    </div>`).join('');
}

// O que a linha mostra: o texto da cozinha quando existe, senão o do catálogo.
function _ftNomeLinha(l) { return l.nomeFicha || l.nome || ''; }
// O item do catálogo, só quando ele diz outra coisa que não o texto da ficha.
function _ftNomeCatDiferente(l) {
  if (!l.nomeCat || !l.nomeFicha) return null;
  return _ftNorm(l.nomeCat) === _ftNorm(l.nomeFicha) ? null : l.nomeCat;
}

function _ftRedesenharLinhas() {
  const el = document.getElementById('ft-linhas');
  if (el) el.innerHTML = _ftLinhasHtml();
  _ftAgendarCusto();
}

function _ftSetQtd(i, v) {
  // Campo vazio é válido: a linha fica "a completar" até alguém confirmar o
  // valor — foi como o Fernando pediu o sal grosso do parma e a papada.
  if (String(v || '').trim() === '') { _FT.linhas[i].quantidade = null; _ftRedesenharLinhas(); return; }
  const n = _ftNum(v);
  if (n === null) { showToast('Quantidade inválida.', 'error'); _ftRedesenharLinhas(); return; }
  _FT.linhas[i].quantidade = n;
  _ftRedesenharLinhas();
}

function _ftAdicionarAberto() {
  const el = document.getElementById('ft-add-aberto');
  const txt = (el?.value || '').trim();
  if (!txt) { showToast('Descreva o que falta definir.', 'error'); return; }
  _FT.linhas.push({ id: null, item_id: null, sub_ficha_id: null, descricao: txt,
                    observacao: null, nome: txt, quantidade: null, unidade: 'g', fator_correcao: 1 });
  el.value = '';
  _ftRedesenharLinhas();
}
function _ftSetUn(i, v) { _FT.linhas[i].unidade = v; _ftAgendarCusto(); }
function _ftSetFator(i, v) {
  const n = _ftNum(v);
  // FC é bruto ÷ líquido: nunca menor que 1. Aceitar 0,8 aqui seria gravar
  // um número que subavalia o estoque sem ninguém perceber.
  if (n === null || n < 1) {
    showToast('O FC vai de 1 para cima (PB ÷ PL).', 'error');
    _ftRedesenharLinhas(); return;
  }
  _FT.linhas[i].fator_correcao = n;
  _ftAgendarCusto();
}
function _ftRemover(i) { _FT.linhas.splice(i, 1); _ftRedesenharLinhas(); }

// ── Vincular uma linha em aberto ───────────────────────────────────
// A linha que veio da planilha sem par no catálogo ("Azeite de Ervas")
// ganha o item ou a sub-receita, mantendo quantidade e unidade. O nome da
// planilha fica guardado na linha: é por ele que a próxima importação
// reconhece o vínculo e não pede de novo.
function _ftVincular(i) {
  const cx = document.getElementById('ft-vinc-' + i);
  if (!cx) return;
  if (cx.innerHTML) { cx.innerHTML = ''; return; }
  cx.innerHTML = `<input class="input" id="ft-vinc-in-${i}" autocomplete="off"
      value="${escapeHtml(_FT.linhas[i].descricao || '')}" oninput="_ftVincularSugerir(${i}, this.value)">
    <div class="ft-sug" id="ft-vinc-sug-${i}"></div>`;
  const inp = document.getElementById('ft-vinc-in-' + i);
  inp.focus(); inp.select();
  _ftVincularSugerir(i, inp.value);
}

function _ftCandidatos(v, excluir) {
  const palavras = _ftNorm(v).split(/\s+/).filter(p => p.length >= 3);
  if (!palavras.length) return [];
  const nota = nome => { const n = _ftNorm(nome); return palavras.filter(p => n.includes(p)).length; };
  const recs = _FT.lista.filter(f => f.id !== (_FT.aberta && _FT.aberta.id) && !excluir.has(f.id))
    .map(f => ({ tipo: 'rec', id: f.id, nome: f.nome, n: nota(f.nome) }));
  const itens = _FT.catalogo.filter(i => !excluir.has(i.id))
    .map(i => ({ tipo: 'item', id: i.id, nome: i.nome,
                 n: Math.max(nota(i.nome), nota(i.nome_curto || ''), nota(i.nome_inventario || '')) }));
  return [...recs, ...itens].filter(x => x.n > 0)
    .sort((a, b) => b.n - a.n || (a.tipo === 'rec' ? -1 : 1) || a.nome.localeCompare(b.nome)).slice(0, 12);
}

function _ftVincularSugerir(i, v) {
  const cx = document.getElementById('ft-vinc-sug-' + i);
  if (!cx) return;
  const todos = _ftCandidatos(v, new Set());
  cx.innerHTML = todos.length
    ? todos.map(x => `<button class="ft-sug-item" onclick="_ftVincularEscolher(${i},'${x.tipo}','${x.id}')">
        ${escapeHtml(x.nome)}${x.tipo === 'rec' ? ' <span class="ft-tag ft-tag-rec">sub-receita</span>' : ''}</button>`).join('')
    : '<div class="text-muted" style="font-size:12px;padding:8px">Nada encontrado. Se o item não existe no catálogo, avise a Gestão de Cozinhas e Compras.</div>';
}

function _ftVincularEscolher(i, tipo, id) {
  const o = tipo === 'rec' ? _FT.lista.find(f => f.id === id) : _FT.catalogo.find(x => x.id === id);
  if (!o) return;
  const l = _FT.linhas[i];
  l.item_id = tipo === 'item' ? id : null;
  l.sub_ficha_id = tipo === 'rec' ? id : null;
  l.nome = o.nome;
  _ftRedesenharLinhas();
}

// ---------------------------------------------------------------------
// VINCULAR INGREDIENTES AO CATÁLOGO — pelo texto, não pela linha
// ---------------------------------------------------------------------
// As 128 fichas da Kosher chegaram com 444 linhas sem item no catálogo, mas
// só 232 textos diferentes: "sal" aparece 25 vezes e "cebola branca" 9.
// Vincular pelo texto resolve as 25 de uma vez. E a escolha fica guardada:
// na cozinha seguinte, "cebola branca" já chega sugerida (migration 77).
//
// O texto da ficha não muda. A cozinha escreveu "cebola branca" e a ficha
// continua dizendo "cebola branca"; "CEBOLA BRANCA C4" fica por baixo, só
// para o custo (decisão dele em 22/09).

async function _ftCarregarVinc() {
  const { data } = await sb.rpc('ingredientes_a_vincular', { p_pdv: _FT.pdvId });
  return data || [];
}

function _ftAbrirVinc() { _FT.vendo = 'vincular'; _FT.vincQ = ''; _ftRenderVinc(); }

function _ftRenderVinc() {
  const fila = _FT.vinc || [];
  const q = _ftNorm(_FT.vincQ || '');
  const vis = q ? fila.filter(x => _ftNorm(x.texto).includes(q)) : fila;
  const linhas = fila.reduce((a, x) => a + (x.linhas || 0), 0);

  _FT.raiz.innerHTML = `
    <button class="btn btn-secondary btn-sm" onclick="_ftVoltarLista()">← Fichas</button>
    <div class="ft-ver-titulo mt-2">Vincular ingredientes ao catálogo</div>
    <div class="ft-ver-meta">
      <span><strong>${fila.length}</strong> ${fila.length === 1 ? 'ingrediente' : 'ingredientes'}</span>
      <span><strong>${linhas}</strong> ${linhas === 1 ? 'linha' : 'linhas'} de ficha</span>
      <span>${escapeHtml(_FT.pdvNome)}</span>
    </div>
    ${fila.length ? `<input class="input ft-busca mt-2" placeholder="Buscar ingrediente"
        value="${escapeHtml(_FT.vincQ || '')}" oninput="_ftVincFiltrar(this.value)" autocomplete="off">` : ''}
    <div class="ft-vinc-lista mt-2">
      ${vis.length ? vis.map(x => _ftVincLinhaHtml(x)).join('')
        : `<div class="empty-text">${fila.length
            ? 'Nenhum ingrediente com esse nome.'
            : 'Todos os ingredientes desta cozinha já estão vinculados.'}</div>`}
    </div>`;
}

function _ftVincFiltrar(v) { _FT.vincQ = v; _ftRenderVinc(); }
function _ftVoltarLista() { _FT.vendo = 'ficha'; _ftRenderLista(); }

// Uma linha por texto. A sugestão aprendida vem primeiro; depois as do
// catálogo por semelhança de palavra; e a busca para o resto.
function _ftVincLinhaHtml(x) {
  const id = 'ft-vl-' + x.chave.replace(/[^A-Z0-9]/g, '_');
  if (x.feito) {
    return `<div class="ft-vinc-linha ft-vinc-feito" id="${id}">
      <div class="ft-vinc-txt">${escapeHtml(x.texto)}
        <span class="text-muted">→ ${escapeHtml(x.feito.nome)} · ${x.feito.n} linha(s)</span></div>
    </div>`;
  }
  const cand = _ftCandidatos(x.texto, new Set()).slice(0, 4);
  const jaTem = new Set(cand.map(c => c.id));
  const chips = [];
  if (x.sugestao_id && !jaTem.has(x.sugestao_id)) {
    chips.push({ tipo: x.sugestao_tipo, id: x.sugestao_id, nome: x.sugestao_nome, aprendida: true });
  } else if (x.sugestao_id) {
    cand.forEach(c => { if (c.id === x.sugestao_id) c.aprendida = true; });
  }
  chips.push(...cand);

  return `<div class="ft-vinc-linha" id="${id}">
    <div class="ft-vinc-txt">${escapeHtml(x.texto)}
      <span class="text-muted">${x.linhas} linha(s) em ${x.fichas} ficha(s)</span></div>
    <div class="ft-vinc-chips">
      ${chips.map(c => `<button class="ft-vinc-chip${c.aprendida ? ' ft-vinc-chip-ap' : ''}"
        onclick="_ftVincAplicar('${x.chave}','${c.tipo}','${c.id}')"
        >${escapeHtml(c.nome)}${c.tipo === 'rec' ? ' <span class="ft-tag ft-tag-rec">sub-receita</span>' : ''}</button>`).join('')}
      <button class="ft-vinc-chip ft-vinc-chip-mais" onclick="_ftVincBuscarAbrir('${x.chave}')">buscar…</button>
    </div>
    <div class="ft-vinc-busca" id="${id}-b"></div>
  </div>`;
}

function _ftVincAchar(chave) { return (_FT.vinc || []).find(x => x.chave === chave); }
function _ftVincEl(chave) { return document.getElementById('ft-vl-' + chave.replace(/[^A-Z0-9]/g, '_')); }

function _ftVincBuscarAbrir(chave) {
  const cx = document.getElementById('ft-vl-' + chave.replace(/[^A-Z0-9]/g, '_') + '-b');
  const x = _ftVincAchar(chave);
  if (!cx || !x) return;
  if (cx.innerHTML) { cx.innerHTML = ''; return; }
  cx.innerHTML = `<input class="input" autocomplete="off" value="${escapeHtml(x.texto)}"
      oninput="_ftVincSugerir('${chave}', this.value)">
    <div class="ft-sug" id="ft-vs-${chave.replace(/[^A-Z0-9]/g, '_')}"></div>`;
  const inp = cx.querySelector('input');
  inp.focus(); inp.select();
  _ftVincSugerir(chave, inp.value);
}

function _ftVincSugerir(chave, v) {
  const cx = document.getElementById('ft-vs-' + chave.replace(/[^A-Z0-9]/g, '_'));
  if (!cx) return;
  const todos = _ftCandidatos(v, new Set());
  cx.innerHTML = todos.length
    ? todos.map(c => `<button class="ft-sug-item" onclick="_ftVincAplicar('${chave}','${c.tipo}','${c.id}')">
        ${escapeHtml(c.nome)}${c.tipo === 'rec' ? ' <span class="ft-tag ft-tag-rec">sub-receita</span>' : ''}</button>`).join('')
    : '<div class="text-muted" style="font-size:12px;padding:8px">Nada encontrado. Se o item não existe no catálogo, avise a Gestão de Cozinhas e Compras.</div>';
}

async function _ftVincAplicar(chave, tipo, id) {
  const x = _ftVincAchar(chave);
  if (!x || x.feito) return;
  const o = tipo === 'rec' ? _FT.lista.find(f => f.id === id) : _FT.catalogo.find(c => c.id === id);
  const { data, error } = await sb.rpc('vincular_ingrediente', {
    p_pdv: _FT.pdvId, p_texto: x.texto,
    p_item: tipo === 'item' ? id : null, p_sub: tipo === 'rec' ? id : null });
  if (error) { showToast('Não vinculou: ' + error.message, 'error'); return; }
  x.feito = { nome: o?.nome || '', n: data || 0 };
  const el = _ftVincEl(chave);
  if (el) el.outerHTML = _ftVincLinhaHtml(x);
  showToast(`${x.texto}: ${data} linha(s) vinculada(s).`, 'success');
}

// ---------------------------------------------------------------------
// Busca de ingrediente: itens do catálogo E outras receitas do PDV
// ---------------------------------------------------------------------
function _ftSugerir(v) {
  const cx = document.getElementById('ft-sug');
  const q = _ftNorm(v).trim();
  if (!cx) return;
  if (q.length < 2) { cx.innerHTML = ''; return; }

  const jaTem = new Set(_FT.linhas.map(l => l.item_id || l.sub_ficha_id));
  const recs = _FT.lista
    .filter(f => f.id !== (_FT.aberta && _FT.aberta.id) && !jaTem.has(f.id)
              && _ftNorm(f.nome).includes(q))
    .slice(0, 5)
    .map(f => ({ tipo: 'rec', id: f.id, nome: f.nome }));
  const itens = _FT.catalogo
    .filter(i => !jaTem.has(i.id) && _ftNorm(i.nome).includes(q))
    .slice(0, 12)
    .map(i => ({ tipo: 'item', id: i.id, nome: i.nome }));

  const todos = [...recs, ...itens];
  cx.innerHTML = todos.length
    ? todos.map(x => `
        <button class="ft-sug-item" onclick="_ftAdicionar('${x.tipo}','${x.id}')">
          ${escapeHtml(x.nome)}
          ${x.tipo === 'rec' ? '<span class="ft-tag ft-tag-rec">sub-receita</span>' : ''}
        </button>`).join('')
    : '<div class="text-muted" style="font-size:12px;padding:8px">'
      + 'Nada encontrado. Se o ingrediente não existe no catálogo, avise a Gestão de Cozinhas e Compras.</div>';
}

function _ftAdicionar(tipo, id) {
  const o = tipo === 'rec'
    ? _FT.lista.find(f => f.id === id)
    : _FT.catalogo.find(i => i.id === id);
  if (!o) return;
  _FT.linhas.push({
    id: null,
    item_id: tipo === 'item' ? id : null,
    sub_ficha_id: tipo === 'rec' ? id : null,
    descricao: null, observacao: null,
    nome: o.nome, quantidade: 100, unidade: 'g', fator_correcao: 1,
  });
  const b = document.getElementById('ft-add-busca');
  if (b) b.value = '';
  const s = document.getElementById('ft-sug');
  if (s) s.innerHTML = '';
  _ftRedesenharLinhas();
  if (b) b.focus();
}

// ── O estado comparável de uma ficha ──────────────────────────────
function _ftEstadoDe(f, linhas) {
  const n = v => (v === '' || v === undefined) ? null : v;
  return {
    nome: String(f.nome || '').trim(), categoria: n(f.categoria), tipo: f.tipo || 'base',
    rendimento: f.rendimento == null ? null : Number(f.rendimento),
    rendimento_un: f.rendimento_un || 'kg', porcoes: f.porcoes ? Number(f.porcoes) : null,
    validade_secundaria: n(f.validade_secundaria),
    modo_preparo: n(f.modo_preparo), observacao: n(f.observacao), historia: n(f.historia),
    item_id: n(f.item_id), alergenos: [...(f.alergenos || [])].sort(),
    linhas: linhas.map(l => ({
      item_id: n(l.item_id), sub_ficha_id: n(l.sub_ficha_id),
      descricao: n(l.descricao), observacao: n(l.observacao), nome: l.nome,
      quantidade: l.quantidade == null ? null : Number(l.quantidade),
      unidade: l.unidade, fator_correcao: Number(l.fator_correcao || 1),
    })),
  };
}

function _ftColetarEdicao() {
  const val = id => (document.getElementById(id)?.value || '').trim();
  return _ftEstadoDe({
    nome: val('ft-nome'), categoria: val('ft-cat'), tipo: val('ft-tipo') || 'base',
    rendimento: _ftNum(val('ft-rend')), rendimento_un: val('ft-rend-un') || 'kg',
    porcoes: val('ft-porcoes') ? parseInt(val('ft-porcoes'), 10) : null,
    validade_secundaria: val('ft-validade'),
    modo_preparo: val('ft-modo'), observacao: val('ft-obs'), historia: val('ft-historia'),
    item_id: _FT.aberta.item_id,
    alergenos: [...document.querySelectorAll('.ft-alerg input:checked')].map(x => x.value),
  }, _FT.linhas);
}

// O "logzinho" da versão: o que mudou, em português, sem precisar abrir as
// duas versões lado a lado.
function _ftResumoMudancas(antes, depois) {
  if (!antes) return 'Ficha criada';
  const m = [];
  const rot = { nome: 'nome', categoria: 'categoria de menu', tipo: 'tipo', rendimento: 'rendimento',
                rendimento_un: 'unidade do rendimento', porcoes: 'porções',
                validade_secundaria: 'validade secundária' };
  Object.keys(rot).forEach(k => {
    if (String(antes[k] ?? '') !== String(depois[k] ?? '')) {
      m.push(`${rot[k]}: ${antes[k] ?? '—'} → ${depois[k] ?? '—'}`);
    }
  });
  if (antes.item_id !== depois.item_id) {
    const nome = id => _FT.catalogo.find(i => i.id === id)?.nome || '—';
    m.push(`produto: ${antes.item_id ? nome(antes.item_id) : '—'} → ${depois.item_id ? nome(depois.item_id) : '—'}`);
  }
  if (antes.observacao !== depois.observacao) m.push('observações alteradas');
  if (antes.modo_preparo !== depois.modo_preparo) m.push('modo de preparo alterado');
  if (antes.historia !== depois.historia) m.push('história do prato alterada');
  if (antes.alergenos.join() !== depois.alergenos.join()) m.push('alergênicos alterados');

  const chave = l => l.item_id || l.sub_ficha_id || ('aberto:' + l.descricao);
  const qtd = l => l.quantidade == null ? 'a completar' : _ftFmt(l.quantidade) + ' ' + l.unidade;
  const ant = Object.fromEntries(antes.linhas.map(l => [chave(l), l]));
  const dep = Object.fromEntries(depois.linhas.map(l => [chave(l), l]));
  // Linha em aberto que ganhou vínculo não é "saiu X, entrou Y".
  const vinculadas = new Set();
  depois.linhas.forEach(l => {
    if (!ant[chave(l)] && l.descricao && ant['aberto:' + l.descricao]) {
      vinculadas.add('aberto:' + l.descricao);
      m.push(`${l.descricao} vinculado a ${l.nome}`);
    }
  });
  depois.linhas.forEach(l => {
    if (!ant[chave(l)] && !(l.descricao && vinculadas.has('aberto:' + l.descricao))) m.push(`entrou ${l.nome} (${qtd(l)})`);
  });
  antes.linhas.forEach(l => { if (!dep[chave(l)] && !vinculadas.has(chave(l))) m.push(`saiu ${l.nome}`); });
  depois.linhas.forEach(l => {
    const a = ant[chave(l)] || (l.descricao && ant['aberto:' + l.descricao]);
    if (!a) return;
    if (qtd(a) !== qtd(l)) m.push(`${l.nome}: ${qtd(a)} → ${qtd(l)}`);
    if (a.fator_correcao !== l.fator_correcao) m.push(`${l.nome}: FC ${_ftFmt(a.fator_correcao)} → ${_ftFmt(l.fator_correcao)}`);
    if ((a.observacao || '') !== (l.observacao || '')) m.push(`${l.nome}: observação alterada`);
  });
  return m.join('; ');
}

// ---------------------------------------------------------------------
// Gravar
// ---------------------------------------------------------------------
async function _ftSalvar() {
  if (_FT.salvando) return;
  const estado = _ftColetarEdicao();
  if (!estado.nome) { showToast('Dê um nome à receita.', 'error'); return; }
  if (!estado.linhas.length) { showToast('Adicione ao menos um ingrediente.', 'error'); return; }

  const publicada = _FT.aberta.id && _FT.ficha && _FT.ficha.status === 'publicada';
  if (_FT.aberta.id && _FT.original && JSON.stringify(estado) === JSON.stringify(_FT.original)) {
    showToast('Nada mudou — nenhuma versão nova foi criada.', 'info');
    return _ftAbrir(_FT.aberta.id, { revisao: _FT.vendo === 'revisao' });
  }
  // A alteração de uma publicada se descreve contra a publicada, que é o
  // que o aprovador vai comparar. O rascunho, contra o que estava salvo.
  const resumo = _ftResumoMudancas(publicada ? _FT.publicadaEstado : _FT.original, estado)
    || (publicada ? 'Sem diferença da versão publicada' : 'Sem mudanças');

  _FT.salvando = true;
  try {
    const { data, error } = await sb.rpc('salvar_ficha_rascunho', {
      p_ficha_id: _FT.aberta.id || null,
      p_pdv: _FT.pdvId,
      p_cabecalho: {
        nome: estado.nome, categoria: estado.categoria, tipo: estado.tipo,
        rendimento: estado.rendimento, rendimento_un: estado.rendimento_un,
        porcoes: estado.porcoes, validade_secundaria: estado.validade_secundaria,
        modo_preparo: estado.modo_preparo, observacao: estado.observacao, historia: estado.historia,
        data_referencia: _FT.aberta.data_referencia || null,
        item_id: estado.item_id, alergenos: estado.alergenos,
      },
      p_linhas: estado.linhas.map(l => ({
        item_id: l.item_id, sub_ficha_id: l.sub_ficha_id, descricao: l.descricao,
        observacao: l.observacao, quantidade: l.quantidade, unidade: l.unidade,
        fator_correcao: l.fator_correcao,
      })),
      p_resumo: resumo,
      p_origem: 'tela',
    });
    if (error) throw error;
    showToast(publicada ? 'Alteração salva. A versão publicada continua valendo até a aprovação.'
      : _FT.aberta.id ? 'Rascunho salvo.' : 'Rascunho criado.', 'success');
    await montarFichas(_FT.raiz, _FT);
    await _ftAbrir(data.ficha_id, { revisao: !!data.revisao_id });
  } catch (e) {
    showToast('Não gravou: ' + (e.message || e), 'error');
  } finally {
    _FT.salvando = false;
  }
}

async function _ftArquivar() {
  if (!_FT.aberta.id) return;
  if (!confirm('Arquivar esta ficha? Ela sai da lista, mas o histórico continua.')) return;
  const { error } = await sb.rpc('arquivar_ficha', { p_ficha: _FT.aberta.id });
  if (error) { showToast('Não arquivou: ' + error.message, 'error'); return; }
  showToast('Ficha arquivada.', 'success');
  await montarFichas(_FT.raiz, _FT);
}

function _ftVoltar() { montarFichas(_FT.raiz, _FT); }

// =====================================================================
// ANDAR NO FLUXO
// =====================================================================
function _ftPedirMotivo(acao) {
  const cx = document.getElementById('ft-motivo');
  if (!cx) return;
  cx.innerHTML = `<div class="form-panel ft-motivo" style="display:block">
    <label>${acao === 'reprovar' ? 'Motivo da reprovação' : 'O que precisa ser ajustado'}</label>
    <textarea class="input" id="ft-motivo-txt" rows="3"></textarea>
    <div class="ft-rodape" style="margin-top:10px">
      <button class="btn btn-primary btn-sm" onclick="_ftAvancar('${acao}')">${
        acao === 'reprovar' ? 'Reprovar' : 'Devolver para ajustes'}</button>
      <button class="btn btn-outline btn-sm" onclick="document.getElementById('ft-motivo').innerHTML=''">Cancelar</button>
    </div></div>`;
  document.getElementById('ft-motivo-txt').focus();
}

async function _ftAvancar(acao) {
  const f = _FT.ficha;
  if (!f || _FT.avancando) return;
  let motivo = null;
  if (acao === 'devolver' || acao === 'reprovar') {
    motivo = (document.getElementById('ft-motivo-txt')?.value || '').trim();
    if (!motivo) { showToast('Escreva o motivo.', 'error'); return; }
  }
  if (acao === 'enviar_degustacao') {
    const faltam = [];
    if (_FT.aberta.rendimento == null) faltam.push('o rendimento');
    const abertas = _FT.linhas.filter(l => !l.item_id && !l.sub_ficha_id).length;
    const semQtd = _FT.linhas.filter(l => l.quantidade == null).length;
    if (abertas) faltam.push(abertas + ' ingrediente(s) a vincular');
    if (semQtd) faltam.push(semQtd + ' quantidade(s) a completar');
    if (faltam.length && !confirm('Falta ' + faltam.join(', ') + '.\n\nEnviar para degustação assim mesmo?')) return;
  }
  if (acao === 'publicar') {
    const k = _ftIndicadores();
    if (k.acima && !confirm(`O CMV desta porção (${k.cmv.toFixed(1)}%) está acima da meta da cozinha (${k.meta}%). `
        + 'A GENERAL-09 manda rever porcionamento ou guarnição antes da aprovação.\n\nPublicar assim mesmo?')) return;
    if (_FT.custo && _FT.custo.faltas && !confirm(`O custo desta ficha está parcial (${_FT.custo.faltas} linha(s) fora da conta). Publicar assim mesmo?`)) return;
  }
  if (acao === 'descartar' && !confirm('Descartar esta alteração? A versão publicada continua como está.')) return;

  _FT.avancando = true;
  try {
    const { data: para, error } = await sb.rpc('avancar_ficha', { p_ficha_id: f.id, p_acao: acao, p_motivo: motivo });
    if (error) throw error;
    // Ficha publicada passa a valer no mês aberto: as requisições deste
    // produto desde o dia 1 são remontadas pela receita nova. Meses
    // anteriores ficam como estavam — já foram fechados com o outro número.
    if (para === 'publicada' && (f.item_id || _FT.aberta.item_id)) {
      const hoje = new Date();
      const dia1 = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
      const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0')
                     + '-' + String(d.getDate()).padStart(2, '0');
      const { error: eR } = await sb.rpc('remontar_insumos_requisicoes',
        { p_de: iso(dia1), p_ate: iso(hoje), p_ficha: f.id });
      if (eR) console.warn('[ficha] custo do mês não remontado:', eR.message);
    }
    const msg = { degustacao: 'Enviada para degustação.', validacao_custo: 'Degustação aprovada — segue para validação de custo.',
                  publicada: 'Ficha publicada.', rascunho: 'Devolvida para ajustes.', reprovada: 'Ficha reprovada.',
                  descartada: 'Alteração descartada.' }[para] || 'Feito.';
    showToast(msg, 'success');
    await montarFichas(_FT.raiz, _FT);
    await _ftAbrir(f.id, { revisao: _FT_ABERTAS.includes(para) && _FT.vendo === 'revisao' });
  } catch (e) {
    showToast('Não foi: ' + (e.message || e), 'error');
  } finally {
    _FT.avancando = false;
  }
}

// Fase de cadastro: a ficha já foi aprovada fora do sistema, então publicar é
// registro, não aprovação. Vale até a data em config_sistema.
async function _ftPublicarCadastro(fichaId) {
  const quantas = fichaId ? 1 : _FT.lista.filter(f => f.status !== 'publicada').length;
  if (!fichaId && !confirm(`Publicar ${quantas} ficha(s) em rascunho de ${_FT.pdvNome}?`)) return;
  const { data, error } = await sb.rpc('publicar_fichas_cadastro',
    { p_pdv: _FT.pdvId, p_ficha: fichaId || null });
  if (error) { showToast('Não publicou: ' + error.message, 'error'); return; }
  showToast(data === 1 ? 'Ficha publicada.' : data + ' fichas publicadas.', 'success');
  await montarFichas(_FT.raiz, _FT);
  if (fichaId) await _ftAbrir(fichaId);
}

// ── Histórico: versões e aprovações, numa linha do tempo só ────────
async function _ftHistorico() {
  const cx = document.getElementById('ft-producao');
  if (!cx) return;
  cx.innerHTML = '<div class="loading-text">Carregando histórico...</div>';
  const id = (_FT.ficha || _FT.aberta).id;
  const [{ data: vs, error }, { data: ev }] = await Promise.all([
    sb.from('ficha_versoes').select('versao, resumo, usuario_id, criada_em')
      .eq('ficha_id', id).order('versao', { ascending: false }),
    sb.from('ficha_eventos').select('evento, de_status, para_status, versao, motivo, usuario_id, criado_em, revisao_id')
      .eq('ficha_id', id).order('criado_em', { ascending: false }),
  ]);
  if (error) { cx.innerHTML = '<div class="empty-text">' + escapeHtml(error.message) + '</div>'; return; }
  await carregarAutores(sb);
  const atual = (_FT.ficha || _FT.aberta).versao;
  const itens = [
    ...(vs || []).map(v => ({ quando: v.criada_em, tipo: 'versao', v })),
    // A criação e a importação já aparecem como a versão 1; o evento repetiria.
    ...(ev || []).filter(e => !(['criada', 'importada'].includes(e.evento) && !e.revisao_id && e.versao === 1))
      .map(e => ({ quando: e.criado_em, tipo: 'evento', e })),
  ].sort((a, b) => String(b.quando).localeCompare(String(a.quando)));
  const autor = u => autorComPerfil(u) ? ' · ' + escapeHtml(autorComPerfil(u)) : '';
  cx.innerHTML = `
    <div class="form-panel ft-prod" style="display:block">
      <div class="section-title" style="margin-top:0"><span>Histórico</span></div>
      ${itens.length ? `<div class="ft-hist">${itens.map(x => x.tipo === 'versao' ? `
        <div class="ft-hist-linha">
          <div class="ft-hist-cab">
            <strong>versão ${x.v.versao}</strong>${x.v.versao === atual ? ' <span class="ft-tag">atual</span>' : ''}
            <span class="text-muted">${new Date(x.v.criada_em).toLocaleString('pt-BR')}${autor(x.v.usuario_id)}</span>
            ${x.v.versao !== atual ? `<button class="btn btn-sm btn-secondary" onclick="_ftVerVersao(${x.v.versao})">Ver</button>` : ''}
          </div>
          <div class="ft-hist-resumo">${escapeHtml(x.v.resumo || 'sem descrição')}</div>
        </div>` : `
        <div class="ft-hist-linha ft-hist-evento">
          <div class="ft-hist-cab">
            ${_FT_STATUS[x.e.para_status] ? _ftStatusPill(x.e.para_status) : ''}
            <span>${escapeHtml(_FT_EVENTOS[x.e.evento] || x.e.evento)}${x.e.revisao_id ? ' (alteração)' : ''}</span>
            <span class="text-muted">${new Date(x.e.criado_em).toLocaleString('pt-BR')}${autor(x.e.usuario_id)}</span>
          </div>
          ${x.e.motivo ? `<div class="ft-hist-resumo">${escapeHtml(x.e.motivo)}</div>` : ''}
        </div>`).join('')}</div>`
        : '<div class="empty-text">Nenhum registro.</div>'}
    </div>`;
  cx.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

async function _ftVerVersao(versao) {
  const id = (_FT.ficha || _FT.aberta).id;
  const { data: v, error } = await sb.from('ficha_versoes')
    .select('versao, dados, usuario_id, criada_em')
    .eq('ficha_id', id).eq('versao', versao).maybeSingle();
  if (error || !v) { showToast('Versão não encontrada.', 'error'); return; }
  await carregarAutores(sb);
  const d = v.dados || {};
  _FT.vendo = 'versao';
  _FT.aberta = { ...d, id, versao: v.versao, atualizada_em: v.criada_em };
  _FT.linhas = _ftLinhasDe(d.linhas, true);
  _FT.usada = [];
  _ftRenderVisualizar({ criada_em: v.criada_em, autor: autorComPerfil(v.usuario_id), produto_nome: d.produto_nome });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


// =====================================================================
// PDF E SHAREPOINT (GENERAL-09, Passos 12 e 13) — sem integração
// =====================================================================
// O sistema imprime; quem salva no SharePoint é a pessoa. O que o sistema
// guarda é "a REV NN foi salva em DD/MM por X" e avisa quando a ficha mudou
// depois disso, que é quando o PDF da praça fica velho.

// [COD_UNIDADE]-[CATEGORIA]-[NOME_DO_PRATO]-REV[NN]-[DDMMAAAA]
// Exemplo da SOP: RWSPO-LJ-PRIN-FILET_MIGNON_ROTI-REV02-27082026
function _ftNomeArquivo(f, gerencial) {
  const limpa = s => String(s || '').toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^A-Z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  const cat = limpa(f.categoria).split('_')[0].slice(0, 4) || 'GERAL';
  const d = new Date(f.atualizada_em || Date.now());
  const data = String(d.getDate()).padStart(2, '0') + String(d.getMonth() + 1).padStart(2, '0') + d.getFullYear();
  return ['RWSPO', limpa(_FT.pdvCodigo || _FT.pdvNome), cat, limpa(f.nome),
          'REV' + String(f.versao).padStart(2, '0'), data].filter(Boolean).join('-')
    + (gerencial ? '-GERENCIAL' : '');
}

function _ftSharepointHtml() {
  const f = _FT.ficha;
  if (!f || f.status !== 'publicada') return '';
  const podeMarcar = _FT.podeEditar || _FT.aprova;
  const rev = n => 'REV ' + String(n).padStart(2, '0');
  const estado = f.sharepoint_versao == null
    ? '<span class="text-muted">Ainda não salva no SharePoint.</span>'
    : f.sharepoint_versao === f.versao
      ? `<span class="text-success">✓ ${rev(f.versao)} salva em ${_ftDataBR(f.sharepoint_em)}${
          autorComPerfil(f.sharepoint_por) ? ' por ' + escapeHtml(autorComPerfil(f.sharepoint_por)) : ''}</span>`
      : `<span class="text-error">A ficha mudou depois do PDF salvo (${rev(f.sharepoint_versao)}). Imprima a ${rev(f.versao)} e substitua o arquivo.</span>`;
  return `<div class="ft-sp">
    <div class="ft-sp-titulo">SharePoint</div>
    <div>${estado}</div>
    <div class="ft-sp-arquivo">${escapeHtml(_ftNomeArquivo(f, false))}.pdf</div>
    <div class="text-muted ft-sp-pasta">Documents › Public › Culinary › Fichas_Tecnicas › ${
      escapeHtml(_FT.pdvNome)} › ${escapeHtml(f.categoria || 'sem categoria')}</div>
    ${podeMarcar && f.sharepoint_versao !== f.versao ? `<button class="btn btn-sm btn-outline" onclick="_ftMarcarSharepoint()">
      Salvei a ${rev(f.versao)} no SharePoint</button>` : ''}
  </div>`;
}

async function _ftMarcarSharepoint() {
  const f = _FT.ficha;
  if (!confirm(`Confirma que o PDF da REV ${String(f.versao).padStart(2, '0')} foi salvo no SharePoint?`)) return;
  const { error } = await sb.rpc('marcar_ficha_sharepoint', { p_ficha_id: f.id });
  if (error) { showToast('Não registrou: ' + error.message, 'error'); return; }
  showToast('Registrado.', 'success');
  await montarFichas(_FT.raiz, _FT);
  await _ftAbrir(f.id);
}

// Imprime pela janela de impressão do navegador ("Salvar como PDF"). O
// título da página vira o nome do arquivo sugerido — por isso ele é trocado
// pelo nome da SOP durante a impressão e volta depois.
//   operacional  a da praça: gramaturas, modo de preparo, alergênicos, sem custo
//   gerencial    com custo por linha, custo da porção, preço, CMV e margem
async function _ftImprimir(gerencial) {
  const f = _FT.ficha;
  if (!f) return;
  if (!_FT.custo) await _ftCarregarCusto();
  if (gerencial && !_FT.gerencial) await _ftCarregarGerencial();
  const linhas = _FT.linhasFicha;
  const custo = _FT.custo || { total: 0, linhas: [] };
  const k = gerencial ? _ftIndicadores() : {};
  const pct = v => v == null ? '—' : v.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%';
  const fcy = _ftFcy(f, linhas);
  const nome = _ftNomeArquivo(f, gerencial);
  const rev = 'REV ' + String(f.versao).padStart(2, '0');
  const cl = i => (custo.linhas || []).find(x => x.i === i);

  const html = `
    <div class="fp-cab">
      <div>
        <div class="fp-hotel">Rosewood São Paulo · ${escapeHtml(_FT.pdvNome)}</div>
        <div class="fp-titulo">${escapeHtml(f.nome)}</div>
        <div class="fp-sub">Ficha Técnica ${gerencial ? 'Gerencial' : 'Operacional'} · ${rev} · publicada em ${_ftDataBR(f.atualizada_em)}</div>
      </div>
      <div class="fp-cod">${escapeHtml(nome)}</div>
    </div>
    <table class="fp-meta"><tr>
      <td><b>Categoria de Menu</b>${escapeHtml(f.categoria || '—')}</td>
      <td><b>Tipo</b>${f.tipo === 'prato' ? 'Prato vendável' : 'Base / sub-receita'}</td>
      <td><b>Rendimento</b>${f.rendimento != null ? _ftFmt(f.rendimento) + ' ' + escapeHtml(f.rendimento_un) : '—'}</td>
      <td><b>Rendimento em porções</b>${f.porcoes || '—'}</td>
      <td><b>FCy</b>${fcy ? _ftFmt(fcy) : '—'}</td>
      <td><b>Validade Secundária</b>${escapeHtml(f.validade_secundaria || '—')}</td>
    </tr></table>
    <table class="fp-ing">
      <thead><tr><th>Ingrediente</th><th>PB</th><th>PL</th><th>FC</th>${gerencial ? '<th>Custo</th>' : ''}</tr></thead>
      <tbody>${linhas.map((l, i) => `<tr>
        <td>${escapeHtml(_ftNomeLinha(l))}${l.sub_ficha_id ? ' <i>(sub-receita)</i>' : ''}${
          l.observacao ? `<div class="fp-obs">${escapeHtml(l.observacao)}</div>` : ''}</td>
        <td>${l.quantidade == null ? '—' : _ftFmt(l.quantidade * (l.fator_correcao || 1)) + ' ' + escapeHtml(l.unidade)}</td>
        <td>${l.quantidade == null ? '—' : _ftFmt(l.quantidade) + ' ' + escapeHtml(l.unidade)}</td>
        <td>${_ftFmt(l.fator_correcao || 1)}</td>
        ${gerencial ? `<td>${cl(i)?.custo != null ? _ftFmtR(cl(i).custo) : (_FT_MOTIVO_CUSTO[cl(i)?.motivo] || '—')}</td>` : ''}
      </tr>`).join('')}</tbody>
    </table>
    ${gerencial ? `<table class="fp-meta fp-kpi"><tr>
      <td><b>Custo da receita</b>${_ftFmtR(custo.total)}${custo.faltas ? ' (parcial)' : ''}</td>
      <td><b>Custo da Porção</b>${_ftFmtR(k.porcao)}</td>
      <td><b>Preço de venda líquido</b>${_ftFmtR(k.preco)}</td>
      <td><b>CMV</b>${pct(k.cmv)}</td>
      <td><b>Meta de CMV</b>${pct(k.meta)}</td>
      <td><b>Margem de contribuição</b>${_ftFmtR(k.margem)}</td>
    </tr></table>` : ''}
    ${gerencial || f.tipo !== 'prato' ? '' : '<h3>Foto do prato</h3><div class="fp-foto"><span>vista superior</span><span>vista 45°</span></div>'}
    ${f.modo_preparo ? `<h3>Modo de Preparo</h3><div class="fp-texto">${_ftTexto(f.modo_preparo)}</div>` : ''}
    <h3>Alergênicos</h3>
    <table class="fp-alerg"><tbody>${(() => {
      const l = _FT_ALERGENOS.map(([v, r]) => `<td class="${(f.alergenos || []).includes(v) ? 'sim' : ''}">${
        escapeHtml(r)}<b>${(f.alergenos || []).includes(v) ? 'SIM' : 'NÃO'}</b></td>`);
      const out = [];
      for (let i = 0; i < l.length; i += 3) out.push('<tr>' + l.slice(i, i + 3).join('') + '</tr>');
      return out.join('');
    })()}</tbody></table>
    ${f.historia ? `<h3>História do prato</h3><div class="fp-texto">${_ftTexto(f.historia)}</div>` : ''}
    <div class="fp-rodape">Gerado pelo Sistema de Gestão de Cozinha em ${new Date().toLocaleString('pt-BR')} ·
      versão vigente ${rev}. Cópia impressa sem este selo de versão não vale (GENERAL-09).</div>`;

  let cx = document.getElementById('ft-print');
  if (!cx) { cx = document.createElement('div'); cx.id = 'ft-print'; document.body.appendChild(cx); }
  cx.innerHTML = html;
  const tituloAntes = document.title;
  document.title = nome;
  document.body.classList.add('imprimindo-ficha');
  const volta = () => {
    document.title = tituloAntes;
    document.body.classList.remove('imprimindo-ficha');
    cx.innerHTML = '';
    window.removeEventListener('afterprint', volta);
  };
  window.addEventListener('afterprint', volta);
  setTimeout(() => window.print(), 50);
}

// ---------------------------------------------------------------------
// "Quero produzir N" — e registrar o que foi produzido
// ---------------------------------------------------------------------
async function _ftProduzir() {
  const cx = document.getElementById('ft-producao');
  if (!cx || !_FT.aberta.id) return;
  cx.innerHTML = `
    <div class="form-panel ft-prod" style="display:block">
      <div class="section-title" style="margin-top:0"><span>Calcular produção</span></div>
      <div class="ft-prod-topo">
        <label>Quantas receitas?</label>
        <input class="input ft-mini" id="ft-qtd" inputmode="decimal" value="1"
               onclick="this.select()" onchange="_ftCalcular()">
        <button class="btn btn-sm btn-outline" onclick="_ftCalcular()">Calcular</button>
      </div>
      <div id="ft-prod-res"></div>
    </div>`;
  _ftCalcular();
}

async function _ftCalcular() {
  const n = _ftNum(document.getElementById('ft-qtd').value);
  const res = document.getElementById('ft-prod-res');
  if (n === null) { res.innerHTML = '<div class="empty-text">Quantidade inválida.</div>'; return; }
  res.innerHTML = '<div class="loading-text">Calculando...</div>';

  const { data, error } = await sb.rpc('explodir_ficha',
    { p_ficha_id: _FT.aberta.id, p_quantidade: n });
  if (error) { res.innerHTML = '<div class="empty-text">' + escapeHtml(error.message) + '</div>'; return; }
  if (!data || !data.length) { res.innerHTML = '<div class="empty-text">Nada a calcular.</div>'; return; }

  res.innerHTML = `
    <table class="data-table">
      <thead><tr><th>Insumo</th><th class="num">PL</th>
        <th class="num">PB — retirar da câmara</th><th>Un</th></tr></thead>
      <tbody>${data.map(x => `
        <tr>
          <td data-label="Insumo">${escapeHtml(x.nome)}</td>
          <td class="num text-muted" data-label="PL">${_ftFmt(x.qtd_liquida)}</td>
          <td class="num" style="font-weight:500" data-label="PB">${_ftFmt(x.qtd_bruta)}</td>
          <td class="text-muted">${escapeHtml(x.unidade || '')}</td>
        </tr>`).join('')}</tbody>
    </table>
    <div class="text-muted" style="font-size:12px;margin-top:8px">
      PB = PL × FC de cada linha. Sub-receitas aparecem explodidas nos insumos delas.
    </div>
    <div class="ft-prod-acoes">
      <button class="btn btn-primary btn-sm" onclick="_ftRegistrarProducao()">
        Registrar produção de ${_ftFmt(n)} receita(s)</button>
    </div>`;
}

async function _ftRegistrarProducao() {
  const n = _ftNum(document.getElementById('ft-qtd').value);
  if (n === null) return;
  if (!confirm(`Registrar que foram produzidas ${_ftFmt(n)} receita(s) de "${_FT.aberta.nome}"?`)) return;

  const { error } = await sb.from('producoes').insert({
    ficha_id: _FT.aberta.id, pdv_id: _FT.pdvId, quantidade: n,
    // Guarda a versão usada: mudar a receita depois não pode reescrever
    // o que já foi produzido.
    ficha_versao: _FT.aberta.versao,
    usuario_id: (window.state && window.state.perfil && window.state.perfil.id) || null,
  });
  if (error) { showToast('Não registrou: ' + error.message, 'error'); return; }
  showToast('Produção registrada.', 'success');
}

// <IMPORTADOR>
// ---------------------------------------------------------------------
// IMPORTADOR — o Excel das fichas ("Template ficha técnica Rosewood")
// ---------------------------------------------------------------------
// Uma ficha por aba. Layout (conferido nas 137 abas da Kosher, 19/09):
//   A1 nome · C3 outlet · C4 porções · C5 preço de venda · C8 data ·
//   C9 categoria · C10 alergênicos (texto livre) · cabeçalho "INGREDIENT"
//   na linha 13 · linha "Rendimento" (D) com o valor em E · "STORY BEHIND
//   THIS FOOD" · "Steps" com o modo de preparo na coluna B.
// As linhas são achadas pelo texto, não pelo número: três abas do arquivo
// da Kosher têm o cabeçalho uma linha acima ou abaixo.
//
// Decisões do Fernando (plano da etapa 4): genérico fica em BRANCO.
//   - E29 = 25 é resto do template ("$ 25,00"), não rendimento.
//   - "qb" vira quantidade em branco — a linha fica "a completar".
//   - A coluna UNIT não vale para peso: "Focaccia · Kg · 120" é 120 g,
//     porque o cabeçalho da coluna diz QUANTITY (GR). Volume (ml, L) e
//     unidade (und, un) continuam valendo — 3 gemas não são 3 g.
//   - Nome igual NÃO garante item certo: ingrediente só é ligado ao
//     catálogo quando o nome casa com UM item só. O resto fica a vincular.

const _FT_IMP_IGNORAR = /^(planilha\s*\d*|base\s*\(\d+\))$/i;
const _FT_IMP_RENDIMENTO_TEMPLATE = 25;

// "ALHO PORÓ " -> "alho poro"
function _ftImpChave(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}
// Mais solta, só para achar sub-receita: "Mix cogumelos" = "Mix de cogumelos".
function _ftImpChaveSolta(s) {
  return _ftImpChave(s).replace(/\b(de|da|do|das|dos|e|com|c)\b/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

const _FT_IMP_ALERG = [
  [/gl[uú]ten|trigo|centeio|cevada|aveia/i, 'gluten'], [/crust|camar[aã]o|lagosta/i, 'crustaceos'],
  [/\bovos?\b/i, 'ovos'], [/peixe/i, 'peixes'], [/amendoim/i, 'amendoim'], [/\bsoja\b/i, 'soja'],
  [/lactose/i, 'lactose'], [/\bleite|latic/i, 'leite'], [/am[eê]ndoa/i, 'amendoa'], [/avel[aã]/i, 'avela'],
  [/caju/i, 'castanha_caju'], [/par[aá]|brasil/i, 'castanha_para'], [/macad[aâ]mia/i, 'macadamia'],
  [/\bnoz(es)?\b/i, 'nozes'], [/pec[aã]/i, 'peca'], [/pistache/i, 'pistache'], [/pinoli|pinh[aã]o/i, 'pinoli'],
  [/oleaginosa|castanha/i, 'castanhas'], [/l[aá]tex/i, 'latex'], [/gergelim|s[eé]samo/i, 'gergelim'],
  [/sulfit/i, 'sulfitos'], [/pimenta/i, 'pimenta'],
];

function _ftImpAlergenos(texto) {
  const lista = [], fora = [];
  String(texto || '').split(/[\/,;+]|\s+e\s+/).map(t => t.trim()).filter(Boolean).forEach(t => {
    const hit = _FT_IMP_ALERG.find(([re]) => re.test(t));
    if (hit) { if (!lista.includes(hit[1])) lista.push(hit[1]); }
    else fora.push(t);
  });
  return { lista, fora };
}

function _ftImpNumero(v) {
  if (typeof v === 'number') return isFinite(v) ? v : null;
  const t = String(v || '').trim();
  if (!t) return null;
  const m = t.replace(/\s/g, '').match(/^(\d+(?:[.,]\d+)?)/);
  return m ? parseFloat(m[1].replace(',', '.')) : null;
}

function _ftImpData(v, XLSX) {
  if (typeof v === 'number' && v > 20000 && v < 80000 && XLSX && XLSX.SSF) {
    const d = XLSX.SSF.parse_date_code(v);
    if (d) return `${d.y}-${String(d.m).padStart(2, '0')}-${String(d.d).padStart(2, '0')}`;
  }
  if (v instanceof Date && !isNaN(v)) return v.toISOString().slice(0, 10);
  const m = String(v || '').trim().match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})$/);
  if (m) {
    const a = m[3].length === 2 ? '20' + m[3] : m[3];
    return `${a}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  }
  return null;
}

// Lê UMA aba. Devolve { ficha } ou { ignorada: motivo }.
function _ftImpLerAba(ws, nomeAba, XLSX) {
  if (_FT_IMP_IGNORAR.test(String(nomeAba).trim())) return { ignorada: 'aba de rascunho do arquivo' };
  if (!ws || !ws['!ref']) return { ignorada: 'aba vazia' };
  const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '', raw: true });
  const cel = (r, c) => (rows[r] && rows[r][c] != null ? rows[r][c] : '');
  const txt = (r, c) => String(cel(r, c)).trim();

  const nome = txt(0, 0);
  if (!nome) return { ignorada: 'sem nome em A1' };
  const iCab = rows.findIndex(r => String(r[1]).trim().toUpperCase() === 'INGREDIENT');
  if (iCab < 0) return { ignorada: 'sem a tabela de ingredientes' };
  const cabQtd = String(rows[iCab][4] || '').toUpperCase();
  if (!/\bGR\b|GRAMA|QUANTIT|QUANTID/.test(cabQtd)) {
    return { ignorada: `a coluna de quantidade diz "${String(rows[iCab][4]).trim()}", não quantidade — conferir à mão` };
  }
  let iRend = rows.findIndex((r, i) => i > iCab && /rendimento/i.test(String(r[3])));
  const fimLinhas = iRend > 0 ? iRend : Math.min(rows.length, iCab + 16);

  // Cabeçalho: rótulo na coluna A, valor na C (o modelo mescla C:D).
  const valorDe = re => {
    const i = rows.findIndex((r, k) => k < iCab && re.test(String(r[0])));
    return i >= 0 ? cel(i, 2) : '';
  };
  const avisos = [];
  const outlet = String(valorDe(/^outlet/i)).trim();
  const porcoesBrutas = valorDe(/^servings/i);
  let porcoes = null;
  if (String(porcoesBrutas).trim() !== '') {
    const n = typeof porcoesBrutas === 'number' ? porcoesBrutas
      : /portion|por[cç]/i.test(String(porcoesBrutas)) || /^\d+$/.test(String(porcoesBrutas).trim())
        ? _ftImpNumero(porcoesBrutas) : null;
    if (n && Number.isInteger(n) && n > 0) porcoes = n;
    else avisos.push(`porções "${String(porcoesBrutas).trim()}" não é um número de porções — ficou em branco`);
  }
  const precoBruto = valorDe(/selling price/i);
  const preco_venda = _ftImpNumero(precoBruto) > 0 ? _ftImpNumero(precoBruto) : null;
  const dataBruta = valorDe(/^updated/i);
  const data_referencia = _ftImpData(dataBruta, XLSX);
  if (String(dataBruta).trim() && !data_referencia) avisos.push(`data "${String(dataBruta).trim()}" não é data — ficou em branco`);
  const categoria = String(valorDe(/^category/i)).trim() || null;
  const alergTexto = String(valorDe(/^alerg/i)).trim();
  const alerg = _ftImpAlergenos(alergTexto);

  // A coluna UNIT dizendo KG: nas fichas do Le Jardin (06/10) ela vale, e
  // sao 153 linhas — "Hamburger de Wagyu · KG · 0,18" e 180 g, "Ossobuco ·
  // KG · 150" sao 150 kg de uma producao que rende 90 kg. Mas no arquivo da
  // Kosher havia "Focaccia · Kg · 120", que e 120 g. O que separa os dois e
  // a propria coluna: quem escreveu em quilo usa decimal (0,18 / 2,5 / 0,5)
  // ou valor pequeno. Aba em que TODO valor em kg e inteiro e >= 50 e a
  // excecao da Kosher — ali o kg nao vale e a coluna continua em gramas.
  const valoresKg = [];
  for (let i = iCab + 1; i < fimLinhas; i++) {
    const r = rows[i] || [];
    if (!String(r[1] || '').trim()) continue;
    if (!/^(kg|k)$/.test(String(r[2] || '').trim().toLowerCase())) continue;
    const n = _ftImpNumero(r[4]);
    if (n != null && n > 0) valoresKg.push(n);
  }
  const kgEhGrama = valoresKg.length > 0
    && valoresKg.every(n => Number.isInteger(n) && n >= 50);

  const linhas = [];
  for (let i = iCab + 1; i < fimLinhas; i++) {
    const r = rows[i] || [];
    const ing = String(r[1] || '').trim();
    if (!ing) continue;
    const un = String(r[2] || '').trim().toLowerCase();
    const bruto = r[4];
    const brutoTxt = String(bruto == null ? '' : bruto).trim();
    let unidade = 'g', quantidade = null, aCompletar = false, obs = null;
    if (/^(qb|qd|q\.b\.?)$/i.test(un) || /^(qb|qd|q\.b\.?)$/i.test(brutoTxt)) {
      aCompletar = true; obs = 'qb na planilha';
    } else {
      if (un === 'ml') unidade = 'ml';
      else if (un === 'l' || un === 'lt' || un === 'litro') unidade = 'L';
      else if (/^(kg|k)$/.test(un)) {
        if (kgEhGrama) obs = 'a planilha diz kg, mas todos os valores em kg desta aba são inteiros ≥ 50 — lido em gramas, conferir';
        else unidade = 'kg';
      }
      else if (/^(und|un|um|unid|unit|unidade)$/.test(un)) unidade = 'un';
      else if (/fava/i.test(brutoTxt)) unidade = 'un';
      quantidade = _ftImpNumero(bruto);
      if (quantidade == null || quantidade <= 0) {
        quantidade = null; aCompletar = true;
        // "," 50" e ",0,02" aparecem na Fraldinha: guardar o que estava
        // escrito, senao o cozinheiro nao sabe o que completar.
        if (brutoTxt) obs = `a planilha trazia "${brutoTxt}" na quantidade`;
      }
    }
    linhas.push({ nome: ing, quantidade, unidade, aCompletar, observacao: obs });
  }
  if (!linhas.length) return { ignorada: 'nenhum ingrediente preenchido' };

  // O rendimento vem com a unidade dentro do texto: "90kg", "550 ml", "3 L",
  // "608 gr", "14 porcoes", "20 und de 60 gr". Numero solto ("40", "4000")
  // NAO entra: em aba escrita em quilo, 40 pode ser 40 kg e 4000 pode ser
  // 4000 g, e o rendimento errado erra o inventario em mil vezes.
  let rendimento = null, rendimento_un = 'g', porcoesRend = null;
  if (iRend > 0) {
    const bruto = String(cel(iRend, 4) || '').trim();
    const n = _ftImpNumero(bruto);
    const temUn = bruto.match(/(kg|quilos?|gr?\b|gramas?|ml|mililitros?|l\b|lt\b|litros?|por[cç][oõ]es|por[cç][aã]o|und?\b|unid)/i);
    if (n != null && n > 0 && n !== _FT_IMP_RENDIMENTO_TEMPLATE && temUn) {
      const u = temUn[1].toLowerCase();
      if (/por[cç]|und?|unid/.test(u)) { porcoesRend = Number.isInteger(n) ? n : null; }
      else if (/^(kg|quilo)/.test(u)) { rendimento = n; rendimento_un = 'kg'; }
      else if (/^ml|mililitro/.test(u)) { rendimento = n; rendimento_un = 'ml'; }
      else if (/^(l|lt|litro)/.test(u)) { rendimento = n; rendimento_un = 'L'; }
      else { rendimento = n; rendimento_un = 'g'; }
    } else if (n != null && n > 0 && n !== _FT_IMP_RENDIMENTO_TEMPLATE) {
      // Numero solto. A propria receita decide a unidade: o que sai nunca e
      // mil vezes o que entra. "Molho Roti" recebe 136 kg e diz 40 -> 40 kg;
      // "Mousseline" recebe 10 kg e diz 4000 -> 4000 g. Quando nenhuma das
      // duas leituras cabe, e porque o campo tem outra coisa ("1", de uma
      // porcao) e fica em branco.
      const emG = { g: 1, kg: 1000, ml: 1, L: 1000 };
      const entrada = linhas.reduce((s, l) =>
        s + (l.quantidade && emG[l.unidade] ? l.quantidade * emG[l.unidade] : 0), 0);
      const cabe = g => entrada > 0 && g >= entrada * 0.05 && g <= entrada * 1.5;
      const dominante = linhas.filter(l => l.unidade === 'kg').length
        > linhas.filter(l => l.unidade === 'g').length ? 'kg' : 'g';
      const ordem = dominante === 'kg' ? ['kg', 'g'] : ['g', 'kg'];
      const escolhida = ordem.find(u => cabe(n * emG[u]));
      if (escolhida) { rendimento = n; rendimento_un = escolhida; }
      else avisos.push(`rendimento "${bruto}" está sem unidade na planilha — ficou em branco`);
    }
  }
  if (rendimento == null && !avisos.some(a => /^rendimento "/.test(a))) avisos.push('rendimento em branco');

  // História: a linha logo abaixo de "STORY BEHIND THIS FOOD".
  const iStory = rows.findIndex(r => /story behind/i.test(String(r[0])));
  const iPrep = rows.findIndex(r => /preparation method/i.test(String(r[0])));
  let historia = null;
  if (iStory >= 0) {
    const fim = iPrep > iStory ? iPrep : iStory + 2;
    historia = rows.slice(iStory + 1, fim).map(r => r.map(x => String(x).trim()).filter(Boolean).join(' '))
      .filter(Boolean).join('\n') || null;
    const naMesma = (rows[iStory] || []).slice(1).map(x => String(x).trim()).filter(Boolean).join(' ');
    if (naMesma) historia = [naMesma, historia].filter(Boolean).join('\n');
  }
  // Modo de preparo: da linha "Steps" até o fim, colunas B em diante.
  const iSteps = rows.findIndex(r => /^steps/i.test(String(r[0]).trim()));
  let modo_preparo = null;
  if (iSteps >= 0) {
    modo_preparo = rows.slice(iSteps).map(r => r.slice(1).map(x => String(x).trim()).filter(Boolean).join(' '))
      .filter(Boolean).join('\n') || null;
  }

  const obsFicha = [];
  if (alerg.fora.length) obsFicha.push('Alergênicos na planilha fora da lista: ' + alerg.fora.join(', ') + '.');
  if (alerg.lista.includes('castanhas') && /oleaginosa/i.test(alergTexto)) {
    obsFicha.push('A planilha diz "Oleaginosas": marcar a castanha específica.');
  }

  // "Rendimento: 14 porcoes" nao e peso, e o numero de porcoes — vale quando
  // o cabecalho (C4) nao trouxe nenhum.
  if (porcoes == null && porcoesRend) porcoes = porcoesRend;

  return { ficha: {
    aba: nomeAba, nome, outlet, porcoes, preco_venda, data_referencia, categoria,
    alergenos: alerg.lista, alergTexto, observacao: obsFicha.join('\n') || null,
    tipo: /p\.?\s*f\.?\s*$/i.test(String(nomeAba).trim()) ? 'prato' : 'base',
    rendimento, rendimento_un, historia, modo_preparo, linhas, avisos,
  } };
}

function _ftImpLerArquivo(wb, XLSX) {
  const fichas = [], ignoradas = [];
  wb.SheetNames.forEach(n => {
    const r = _ftImpLerAba(wb.Sheets[n], n, XLSX);
    if (r.ficha) fichas.push(r.ficha); else ignoradas.push({ aba: n, motivo: r.ignorada });
  });
  // Duas abas com o mesmo nome em A1 gravariam uma por cima da outra.
  const vistos = {};
  fichas.forEach(f => {
    const k = _ftImpChave(f.nome);
    if (vistos[k]) { f.nome = f.nome + ' (' + f.aba + ')'; f.avisos.push('nome repetido em outra aba — renomeada'); }
    vistos[k] = true;
  });
  return { fichas, ignoradas };
}

// Liga cada ingrediente: 1) outra ficha do arquivo ou do PDV (sub-receita),
// 2) item do catálogo com o MESMO nome e só um, 3) a vincular.
// `existentes`: fichas ativas do PDV [{id, nome}]; `catalogo`: itens ativos.
function _ftImpResolver(lidas, existentes, catalogo) {
  const porNomeArquivo = {}, porNomeSolto = {};
  lidas.fichas.forEach(f => {
    // `apelidos`: nomes de abas iguais que o carregamento juntou numa ficha so
    // (a aba "Roti" do Magret e a mesma receita do "Molho Roti"). Sem isso o
    // ingrediente escrito com o outro nome ficaria a vincular.
    [f.nome, f.aba, ...(f.apelidos || [])].forEach(n => {
      const k = _ftImpChave(n), s = _ftImpChaveSolta(n);
      if (k) (porNomeArquivo[k] = porNomeArquivo[k] || new Set()).add(f);
      if (s) (porNomeSolto[s] = porNomeSolto[s] || new Set()).add(f);
    });
  });
  const existe = {};
  (existentes || []).forEach(e => { existe[_ftImpChave(e.nome)] = e; });
  const itens = {};
  (catalogo || []).forEach(i => {
    [i.nome, i.nome_curto, i.nome_inventario].filter(Boolean).forEach(n => {
      const k = _ftImpChave(n);
      (itens[k] = itens[k] || new Set()).add(i);
    });
  });

  lidas.fichas.forEach(f => {
    f.existente = existe[_ftImpChave(f.nome)] || null;
    f.linhas.forEach(l => {
      l.sub = null; l.subExistente = null; l.item = null;
      const k = _ftImpChave(l.nome), s = _ftImpChaveSolta(l.nome);
      const cand = [...(porNomeArquivo[k] || porNomeSolto[s] || [])].filter(x => x !== f);
      if (cand.length === 1) { l.sub = cand[0]; return; }
      if (existe[k] && existe[k].nome !== f.nome) { l.subExistente = existe[k]; return; }
      const it = [...(itens[k] || [])];
      if (it.length === 1) l.item = it[0];
    });
  });

  // Ordem de gravação: base antes de quem a usa.
  const ordem = [], marca = new Map();
  const visita = f => {
    if (marca.get(f) === 2) return;
    marca.set(f, 1);
    f.linhas.forEach(l => {
      if (!l.sub) return;
      // Uma base que volta a usar quem a usa: o banco recusaria. Fica a vincular.
      if (marca.get(l.sub) === 1) { l.sub = null; l.ciclo = true; return; }
      visita(l.sub);
    });
    marca.set(f, 2);
    ordem.push(f);
  };
  lidas.fichas.forEach(visita);
  lidas.ordem = ordem;
  return lidas;
}
// </IMPORTADOR>


// =====================================================================
// IMPORTAR A PLANILHA DE FICHAS
// =====================================================================
// O chef escolhe o .xlsx; o navegador lê (nada sobe para servidor), mostra
// a prévia e só grava quando ele confirma. Cada ficha entra pela mesma
// função da tela (salvar_ficha_rascunho): nasce rascunho, e a que já existe
// com o mesmo nome ganha versão nova em vez de duplicar.

function _ftCarregarScript(src) {
  return new Promise((ok, falha) => {
    if ([...document.scripts].some(s => s.src === src)) return ok();
    const s = document.createElement('script');
    s.src = src; s.onload = () => ok(); s.onerror = () => falha(new Error('não carregou ' + src));
    document.head.appendChild(s);
  });
}

function _ftImportar() {
  _FT.imp = null;
  _FT.raiz.innerHTML = `
    <div class="ft-editor">
      <div class="ft-editor-topo">
        <button class="btn btn-secondary btn-sm" onclick="_ftVoltar()">← Voltar</button>
        <span class="ft-modo-edicao">importar para ${escapeHtml(_FT.pdvNome)}</span>
      </div>
      <div class="ft-ver-titulo">Importar planilha de fichas</div>
      <label class="ft-imp-arquivo">
        <input type="file" accept=".xlsx,.xlsm,.xls" onchange="_ftImpArquivo(this)">
        <span>Escolher o arquivo .xlsx</span>
      </label>
      <div class="text-muted" style="font-size:12px;margin-top:6px">Modelo "Template ficha técnica Rosewood": uma ficha por aba.</div>
      <div id="ft-imp-res"></div>
    </div>`;
}

async function _ftImpArquivo(input) {
  const arq = input.files && input.files[0];
  const res = document.getElementById('ft-imp-res');
  if (!arq || !res) return;
  res.innerHTML = '<div class="loading-text">Lendo a planilha...</div>';
  try {
    if (!window.XLSX) await _ftCarregarScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js');
    const buf = await arq.arrayBuffer();
    const wb = window.XLSX.read(buf, { type: 'array' });
    const lidas = _ftImpLerArquivo(wb, window.XLSX);

    // As fichas do PDV que têm o mesmo nome: trazer as linhas para saber o
    // que mudou e para reaproveitar o vínculo que alguém já fez à mão.
    const existentes = _FT.lista.map(f => ({ id: f.id, nome: f.nome, item_id: f.item_id }));
    _ftImpResolver(lidas, existentes, _FT.catalogo);
    const ids = lidas.fichas.filter(f => f.existente).map(f => f.existente.id);
    const antigas = {};
    for (let i = 0; i < ids.length; i += 100) {
      const [{ data: fs }, { data: ls }] = await Promise.all([
        sb.from('fichas_tecnicas').select('*').in('id', ids.slice(i, i + 100)),
        sb.from('ficha_itens').select('ficha_id, item_id, sub_ficha_id, descricao, observacao, quantidade, unidade, fator_correcao, ordem')
          .in('ficha_id', ids.slice(i, i + 100)).order('ordem'),
      ]);
      (fs || []).forEach(f => { antigas[f.id] = { ficha: f, linhas: [] }; });
      (ls || []).forEach(l => antigas[l.ficha_id] && antigas[l.ficha_id].linhas.push(l));
    }
    lidas.fichas.forEach(f => {
      if (!f.existente) return;
      const a = antigas[f.existente.id];
      if (!a) return;
      f.antiga = a;
      const vinc = {};
      a.linhas.forEach(l => { if (l.descricao && (l.item_id || l.sub_ficha_id)) vinc[_ftImpChave(l.descricao)] = l; });
      f.linhas.forEach(l => {
        if (l.sub || l.subExistente || l.item) return;
        const v = vinc[_ftImpChave(l.nome)];
        if (v) { l.vinculoAntigo = { item_id: v.item_id, sub_ficha_id: v.sub_ficha_id }; }
      });
    });
    _FT.imp = { arquivo: arq.name, lidas };
    _ftImpRenderPrevia();
  } catch (e) {
    res.innerHTML = `<div class="aviso aviso-error">Não consegui ler o arquivo: ${escapeHtml(e.message || e)}</div>`;
  }
}

// O que vai para o banco. Campo que a planilha traz em branco NÃO apaga o
// que já está no sistema — genérico fica em branco na primeira carga, mas
// quem completou o rendimento na tela não pode perdê-lo numa reimportação.
function _ftImpPayload(f, ids) {
  const a = f.antiga && f.antiga.ficha;
  const ou = (novo, velho) => (novo == null || novo === '' ? (velho ?? null) : novo);
  const cab = {
    nome: f.nome, categoria: ou(f.categoria, a?.categoria), tipo: f.tipo,
    rendimento: f.rendimento != null ? f.rendimento : (a?.rendimento ?? null),
    rendimento_un: f.rendimento != null ? f.rendimento_un : (a?.rendimento_un || f.rendimento_un),
    porcoes: ou(f.porcoes, a?.porcoes), modo_preparo: ou(f.modo_preparo, a?.modo_preparo),
    observacao: ou(f.observacao, a?.observacao), historia: ou(f.historia, a?.historia),
    validade_secundaria: a?.validade_secundaria || null,
    data_referencia: ou(f.data_referencia, a?.data_referencia),
    item_id: a?.item_id || null,
    alergenos: f.alergenos.length ? f.alergenos : (a?.alergenos || []),
    preco_venda: f.preco_venda,
  };
  const linhas = f.linhas.map(l => {
    const sub = l.sub ? ids.get(l.sub) : (l.subExistente ? l.subExistente.id : l.vinculoAntigo?.sub_ficha_id);
    const item = l.item ? l.item.id : (sub ? null : l.vinculoAntigo?.item_id);
    return { item_id: item || null, sub_ficha_id: sub || null,
      // O nome da planilha fica na linha mesmo depois de vinculada.
      descricao: l.nome, observacao: l.observacao, quantidade: l.quantidade,
      unidade: l.unidade, fator_correcao: 1 };
  });
  return { cab, linhas };
}

function _ftImpContas(f) {
  const vinc = l => l.sub || l.subExistente || l.item || l.vinculoAntigo;
  return {
    sub: f.linhas.filter(l => l.sub || l.subExistente || l.vinculoAntigo?.sub_ficha_id).length,
    item: f.linhas.filter(l => l.item || l.vinculoAntigo?.item_id).length,
    vincular: f.linhas.filter(l => !vinc(l)).length,
    completar: f.linhas.filter(l => l.quantidade == null).length,
  };
}

// Sem mudança: mesmo cabeçalho que a planilha traz e mesmas linhas.
function _ftImpIgual(f) {
  const a = f.antiga;
  if (!a) return false;
  const p = _ftImpPayload(f, new Map());
  const x = a.ficha;
  const n = v => v == null ? '' : String(v);
  if (n(p.cab.categoria) !== n(x.categoria) || n(p.cab.rendimento != null ? Number(p.cab.rendimento) : '') !== n(x.rendimento != null ? Number(x.rendimento) : '')
      || n(p.cab.porcoes) !== n(x.porcoes) || n(p.cab.modo_preparo) !== n(x.modo_preparo)
      || (p.cab.tipo || 'base') !== (x.tipo || 'base')) return false;
  if (p.linhas.length !== a.linhas.length) return false;
  return p.linhas.every((l, i) => {
    const o = a.linhas[i];
    return _ftImpChave(l.descricao) === _ftImpChave(o.descricao || '')
      && n(l.quantidade != null ? Number(l.quantidade) : '') === n(o.quantidade != null ? Number(o.quantidade) : '')
      && String(l.unidade).toLowerCase() === String(o.unidade).toLowerCase();
  });
}

function _ftImpRenderPrevia() {
  const res = document.getElementById('ft-imp-res');
  const { lidas, arquivo } = _FT.imp;
  const fichas = lidas.fichas;
  fichas.forEach(f => { f.acao = !f.existente ? 'nova' : _ftImpIgual(f) ? 'igual' : 'versao'; });
  const tot = fichas.reduce((s, f) => { const c = _ftImpContas(f);
    s.sub += c.sub; s.item += c.item; s.vincular += c.vincular; s.completar += c.completar; return s; },
    { sub: 0, item: 0, vincular: 0, completar: 0 });
  const conta = a => fichas.filter(f => f.acao === a).length;
  const semRend = fichas.filter(f => f.rendimento == null && !(f.antiga && f.antiga.ficha.rendimento)).length;
  const pdv = _ftImpChave(_FT.pdvNome);
  const outrosOutlets = [...new Set(fichas.map(f => f.outlet).filter(o => o && !pdv.includes(_ftImpChave(o))
    && !_ftImpChave(o).includes(pdv)))];

  const linhaHtml = l => {
    const tag = l.sub ? `<span class="ft-tag ft-tag-rec">sub-receita: ${escapeHtml(l.sub.nome)}</span>`
      : l.subExistente ? `<span class="ft-tag ft-tag-rec">sub-receita: ${escapeHtml(l.subExistente.nome)}</span>`
      : l.item ? `<span class="ft-tag">${escapeHtml(l.item.nome)}</span>`
      : l.vinculoAntigo ? '<span class="ft-tag">vínculo já feito</span>'
      : `<span class="ft-tag ft-tag-aberto">a vincular</span>`;
    return `<li>${escapeHtml(l.nome)} · ${l.quantidade == null ? '<span class="ft-tag ft-tag-aberto">a completar</span>'
      : _ftFmt(l.quantidade) + ' ' + escapeHtml(l.unidade)} ${tag}${l.ciclo ? ' <span class="text-muted">(voltaria para a própria receita)</span>' : ''}${
      l.observacao ? ` <span class="text-muted">— ${escapeHtml(l.observacao)}</span>` : ''}</li>`;
  };

  res.innerHTML = `
    <div class="ft-imp-resumo">
      <div><strong>${fichas.length}</strong> fichas em "${escapeHtml(arquivo)}" — ${fichas.filter(f => f.tipo === 'prato').length} pratos, ${
        fichas.filter(f => f.tipo !== 'prato').length} bases</div>
      <div>${conta('nova')} novas · ${conta('versao')} já existem e ganham versão nova · ${conta('igual')} sem mudança</div>
      <div>Ingredientes: ${tot.item} ligados ao catálogo · ${tot.sub} sub-receitas · <strong>${tot.vincular} a vincular</strong> · ${tot.completar} a completar</div>
      <div>${semRend} fichas com rendimento em branco${lidas.ignoradas.length ? ` · ${lidas.ignoradas.length} abas ignoradas` : ''}</div>
    </div>
    ${outrosOutlets.length ? `<div class="aviso aviso-warn">A planilha diz outlet "${outrosOutlets.map(escapeHtml).join('", "')}" e você está importando em <strong>${escapeHtml(_FT.pdvNome)}</strong>.</div>` : ''}
    <div class="aviso aviso-info">Todas entram como <strong>rascunho</strong>. Ficha publicada que já existe continua valendo; a importação vira uma alteração para aprovar.</div>
    <div class="ft-rodape" style="margin:14px 0">
      <button class="btn btn-primary" id="ft-imp-go" onclick="_ftImpGravar()"${conta('nova') + conta('versao') ? '' : ' disabled'}>
        Importar ${conta('nova') + conta('versao')} fichas</button>
      <button class="btn btn-outline" onclick="_ftImportar()">Escolher outro arquivo</button>
    </div>
    <div id="ft-imp-prog"></div>
    <div class="ft-imp-lista">${fichas.map(f => { const c = _ftImpContas(f); return `
      <details class="ft-imp-ficha">
        <summary>
          <span class="ft-imp-nome">${escapeHtml(f.nome)}</span>
          <span class="ft-tag ${f.acao === 'nova' ? '' : f.acao === 'versao' ? 'ft-tag-rec' : ''}">${
            f.acao === 'nova' ? 'nova' : f.acao === 'versao' ? 'nova versão' : 'sem mudança'}</span>
          ${f.tipo === 'prato' ? '<span class="ft-tag ft-tag-prato">prato</span>' : ''}
          <span class="text-muted">${f.linhas.length} ingr.${c.vincular ? ` · ${c.vincular} a vincular` : ''}${
            c.completar ? ` · ${c.completar} a completar` : ''}${f.rendimento == null ? ' · sem rendimento' : ''}</span>
        </summary>
        <div class="ft-imp-det">
          <div class="text-muted">aba "${escapeHtml(f.aba)}"${f.categoria ? ' · ' + escapeHtml(f.categoria) : ''}${
            f.rendimento != null ? ` · rende ${_ftFmt(f.rendimento)} g` : ''}${f.porcoes ? ` · ${f.porcoes} porções` : ''}</div>
          ${f.avisos.filter(a => a !== 'rendimento em branco').map(a => `<div class="ft-custo-falta">${escapeHtml(a)}</div>`).join('')}
          ${f.observacao ? `<div class="ft-custo-falta">${escapeHtml(f.observacao)}</div>` : ''}
          <ul>${f.linhas.map(linhaHtml).join('')}</ul>
        </div>
      </details>`; }).join('')}</div>
    ${lidas.ignoradas.length ? `<div class="section-title mt-3"><span>Abas ignoradas</span></div>
      <ul class="ft-imp-ign">${lidas.ignoradas.map(x => `<li>${escapeHtml(x.aba)} — ${escapeHtml(x.motivo)}</li>`).join('')}</ul>` : ''}`;
}

async function _ftImpGravar() {
  const { lidas, arquivo } = _FT.imp;
  const btn = document.getElementById('ft-imp-go');
  const prog = document.getElementById('ft-imp-prog');
  if (btn) btn.disabled = true;
  const ids = new Map();
  const feitas = { nova: 0, versao: 0, igual: 0 };
  const erros = [];
  const fila = lidas.ordem;
  for (let i = 0; i < fila.length; i++) {
    const f = fila[i];
    if (prog) prog.innerHTML = `<div class="loading-text">Gravando ${i + 1} de ${fila.length}: ${escapeHtml(f.nome)}</div>`;
    if (f.acao === 'igual') { ids.set(f, f.existente.id); feitas.igual++; continue; }
    const { cab, linhas } = _ftImpPayload(f, ids);
    const { data, error } = await sb.rpc('salvar_ficha_rascunho', {
      p_ficha_id: f.existente ? f.existente.id : null, p_pdv: _FT.pdvId,
      p_cabecalho: cab, p_linhas: linhas,
      p_resumo: `Importada da planilha "${arquivo}", aba "${f.aba}"`, p_origem: 'importacao',
    });
    if (error) { erros.push({ f, msg: error.message }); continue; }
    ids.set(f, data.ficha_id);
    feitas[f.acao]++;
  }
  const pend = lidas.fichas.filter(f => ids.has(f)).map(f => ({ f, c: _ftImpContas(f) }))
    .filter(x => x.c.vincular || x.c.completar || x.f.rendimento == null);
  if (prog) prog.innerHTML = `
    <div class="aviso ${erros.length ? 'aviso-warn' : 'aviso-info'}">
      <strong>${feitas.nova} fichas criadas · ${feitas.versao} com versão nova · ${feitas.igual} sem mudança${
        erros.length ? ` · ${erros.length} com erro` : ''}.</strong>
      ${pend.length ? `<br>${pend.length} fichas ainda têm pendência (ingrediente a vincular, quantidade a completar ou rendimento).` : ''}
      ${erros.map(x => `<br>• ${escapeHtml(x.f.nome)}: ${escapeHtml(x.msg)}`).join('')}
    </div>
    <button class="btn btn-primary btn-sm" onclick="_ftVoltar()">Ver as fichas</button>`;
  // A lista de fundo precisa saber das fichas novas antes de qualquer outra ação.
  const { data } = await sb.from('fichas_tecnicas').select('id, nome, categoria, tipo, status, rendimento, rendimento_un, porcoes, versao, atualizada_em, item_id, criada_em, sharepoint_versao')
    .eq('pdv_id', _FT.pdvId).eq('ativa', true);
  if (data) _FT.lista = data;
}

// =====================================================================
// REGISTRO DE DESCARTE
// =====================================================================
// LJ-04 e BLAISE-04 mandam registrar o que se joga fora com quantidade e
// motivo, e a liderança do turno validar depois; a GENERAL-11 acrescenta o
// descarte por etiqueta e por validade. Os 16 motivos são a lista única das
// SOPs (migration 72).
//
// Quem registra é quem tem o produto na mão — o cozinheiro inclusive
// (migration 75). A conferência não trava nada: descarte que espera
// aprovação para ser anotado não é anotado.
//
// O descarte não baixa estoque (decisão de 04/09): é indicador. O custo
// aparece para quem já vê preço, porque é o que transforma "três bandejas"
// em "R$ 180 no lixo".

const _DS = {
  raiz: null, pdvId: null, pdvNome: '', pdvs: null,
  lista: [], catalogo: [], fichas: [], precos: null, custoFicha: {},
  de: null, ate: null, alvo: null,
  podeRegistrar: false, podeConferir: false, salvando: false,
};

const _DS_DESTINOS = [['lixo', 'Lixo'], ['consumo_interno', 'Consumo interno'], ['doacao', 'Doação']];
const _dsHoje = () => { const d = new Date(); return d.getFullYear() + '-'
  + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const _dsRot = m => (_DESP_MOTIVOS.find(x => x[0] === m) || [m, m])[1];
const _dsGrupo = m => (_DESP_MOTIVOS.find(x => x[0] === m) || [m, m, 'Outro'])[2];

async function montarDescartes(seletor, opts) {
  const raiz = typeof seletor === 'string' ? document.querySelector(seletor) : seletor;
  if (!raiz) return;
  _DS.raiz = raiz;
  if (opts.pdvs) _DS.pdvs = opts.pdvs;
  _DS.pdvId = opts.pdvId;
  _DS.pdvNome = opts.pdvNome || (_DS.pdvs || []).find(p => p.id === opts.pdvId)?.nome || '';
  if (!_DS.de) { _DS.de = _dsHoje().slice(0, 8) + '01'; _DS.ate = _dsHoje(); }
  raiz.innerHTML = '<div class="loading-text">Carregando descartes...</div>';

  const [lista, pode, confere, fichas] = await Promise.all([
    sb.from('desperdicios')
      .select('*, itens(nome, unidade), fichas_tecnicas(nome, rendimento_un)')
      .eq('pdv_id', _DS.pdvId).gte('data', _DS.de).lte('data', _DS.ate)
      .order('data', { ascending: false }).order('criado_em', { ascending: false }),
    sb.rpc('pode_ver_fichas_pdv', { p_pdv: _DS.pdvId }),
    sb.rpc('pode_conferir_descarte', { p_pdv: _DS.pdvId }),
    sb.from('fichas_tecnicas').select('id, nome, rendimento, rendimento_un')
      .eq('pdv_id', _DS.pdvId).eq('ativa', true).order('nome'),
  ]);
  if (lista.error) {
    raiz.innerHTML = '<div class="empty-text">Não consegui carregar os descartes.</div>'
      + '<div class="text-muted" style="font-size:11px;text-align:center;margin-top:6px">'
      + escapeHtml(lista.error.message) + '</div>';
    return;
  }
  _DS.lista = lista.data || [];
  _DS.podeRegistrar = pode.data === true;
  _DS.podeConferir = confere.data === true;
  _DS.fichas = fichas.data || [];
  if (!_DS.catalogo.length) {
    let todos = [];
    for (let i = 0; ; i += 1000) {
      const { data } = await sb.from('itens').select('id, nome, nome_curto, unidade, categoria')
        .eq('ativo', true).order('nome').range(i, i + 999);
      todos = todos.concat(data || []);
      if (!data || data.length < 1000) break;
    }
    _DS.catalogo = todos;
  }
  if (_ftVeCusto() && !_DS.precos) {
    const { data: pr } = await sb.from('precos').select('item_id, preco_unitario').eq('vigente', true);
    _DS.precos = Object.fromEntries((pr || []).map(p => [p.item_id, parseFloat(p.preco_unitario) || 0]));
  }
  await carregarAutores(sb);
  // Custo do que é produção da casa: R$ por unidade de rendimento da ficha.
  if (_ftVeCusto()) {
    const ids = [...new Set(_DS.lista.filter(d => d.ficha_id).map(d => d.ficha_id))]
      .filter(id => !(id in _DS.custoFicha));
    for (const id of ids) {
      const { data } = await sb.rpc('custo_ficha_pronto', { p_ficha: id });
      _DS.custoFicha[id] = data || null;
    }
  }
  _dsRender();
}

// Quanto custou o que foi para o lixo. Sem preço, devolve null — e a tela
// mostra "—", não zero: zero diria que não custou nada.
function _dsCusto(d) {
  if (!_ftVeCusto()) return null;
  if (d.item_id) {
    const it = _DS.catalogo.find(i => i.id === d.item_id);
    const p = _DS.precos ? _DS.precos[d.item_id] : 0;
    const q = converterUnidade(d.quantidade, d.unidade, it?.unidade);
    return q != null && p > 0 ? q * p : null;
  }
  if (d.ficha_id) {
    const c = _DS.custoFicha[d.ficha_id];
    if (!c || c.custo_unitario == null) return null;
    const q = converterUnidade(d.quantidade, d.unidade, c.rendimento_un);
    return q != null ? q * Number(c.custo_unitario) : null;
  }
  return null;
}

function _dsRender() {
  const vePreco = _ftVeCusto();
  const total = { qtdKg: 0, custo: 0, semCusto: 0 };
  const porGrupo = {};
  _DS.lista.forEach(d => {
    const kg = converterUnidade(d.quantidade, d.unidade, 'kg');
    const c = _dsCusto(d);
    if (kg != null) total.qtdKg += kg;
    if (c != null) total.custo += c; else total.semCusto++;
    const g = _dsGrupo(d.motivo);
    porGrupo[g] = porGrupo[g] || { n: 0, kg: 0, custo: 0 };
    porGrupo[g].n++;
    if (kg != null) porGrupo[g].kg += kg;
    if (c != null) porGrupo[g].custo += c;
  });
  const aConferir = _DS.lista.filter(d => !d.conferido_em).length;

  _DS.raiz.innerHTML = `
    ${_DS.pdvs && _DS.pdvs.length > 1 ? `<div class="ds-topo">
      <select class="select ft-pdv" onchange="_dsTrocarPdv(this.value)">
        ${_DS.pdvs.map(p => `<option value="${p.id}"${p.id === _DS.pdvId ? ' selected' : ''}>${escapeHtml(p.nome)}</option>`).join('')}
      </select>
    </div>` : ''}

    ${_DS.podeRegistrar ? `<div class="form-panel ds-form" style="display:block">
      <div class="section-title" style="margin-top:0"><span>Registrar descarte</span></div>
      <div class="ds-alvo" id="ds-alvo">${_dsAlvoHtml()}</div>
      <div class="form-row col3">
        <div class="form-group">
          <label>Quantidade</label>
          <div style="display:flex;gap:6px">
            <input class="input" id="ds-qtd" inputmode="decimal" style="flex:1" placeholder="0,0">
            <select class="select" id="ds-un" style="width:78px">
              ${['kg', 'g', 'un', 'L', 'ml'].map(u => `<option value="${u}">${u}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Motivo</label>
          <select class="select" id="ds-motivo">
            <option value="">Escolha...</option>
            ${[...new Set(_DESP_MOTIVOS.map(m => m[2]))].map(g => `<optgroup label="${escapeHtml(g)}">${
              _DESP_MOTIVOS.filter(m => m[2] === g).map(m => `<option value="${m[0]}">${escapeHtml(m[1])}</option>`).join('')
            }</optgroup>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>Destino</label>
          <select class="select" id="ds-destino">
            ${_DS_DESTINOS.map(([v, r]) => `<option value="${v}">${r}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-row col2">
        <div class="form-group">
          <label>Data</label>
          <input class="input" type="date" id="ds-data" value="${_dsHoje()}" max="${_dsHoje()}">
        </div>
        <div class="form-group">
          <label>Observação</label>
          <input class="input" id="ds-obs" placeholder="opcional">
        </div>
      </div>
      <div class="ft-rodape" style="margin-top:6px">
        <button class="btn btn-primary" onclick="_dsRegistrar()">Registrar</button>
      </div>
    </div>` : ''}

    <div class="ds-topo ds-filtro">
      <span class="ds-periodo-rot">Registros de</span>
      <label class="ds-periodo"><input class="input" type="date" value="${_DS.de}" onchange="_dsPeriodo('de', this.value)"></label>
      <label class="ds-periodo">até <input class="input" type="date" value="${_DS.ate}" onchange="_dsPeriodo('ate', this.value)"></label>
    </div>

    ${_DS.lista.length ? `
      <div class="ds-resumo">
        ${Object.entries(porGrupo).sort((a, b) => b[1].custo - a[1].custo || b[1].kg - a[1].kg).map(([g, v]) => `
          <div class="ds-card">
            <div class="ds-card-rot">${escapeHtml(g)}</div>
            <div class="ds-card-val">${_ftFmt(v.kg)} kg${vePreco ? ` · ${_ftFmtR(v.custo)}` : ''}</div>
            <div class="text-muted" style="font-size:11px">${v.n} registro(s)</div>
          </div>`).join('')}
        <div class="ds-card ds-card-total">
          <div class="ds-card-rot">No período</div>
          <div class="ds-card-val">${_ftFmt(total.qtdKg)} kg${vePreco ? ` · ${_ftFmtR(total.custo)}` : ''}</div>
          <div class="text-muted" style="font-size:11px">${_DS.lista.length} registro(s)${
            aConferir ? ` · ${aConferir} a conferir` : ' · todos conferidos'}${
            vePreco && total.semCusto ? ` · ${total.semCusto} sem preço` : ''}</div>
        </div>
      </div>

      <div class="table-wrap ds-tabela"><table class="data-table tabela-cards">
        <thead><tr><th>Data</th><th>O que</th><th class="num">Quantidade</th><th>Motivo</th>
          <th>Destino</th><th>Quem</th>${vePreco ? '<th class="num">Custo</th>' : ''}<th></th></tr></thead>
        <tbody>${_DS.lista.map(d => {
          const nome = d.itens?.nome || d.fichas_tecnicas?.nome || d.descricao || '—';
          const c = _dsCusto(d);
          // Remover e da lideranca, nunca de quem registrou (24/09/2026):
          // registro que o proprio autor apaga nao serve de indicador. O
          // cozinheiro que errar pede para o chef corrigir. A regra vale de
          // verdade no banco (migration 81) — aqui e so o botao.
          const podeApagar = _DS.podeConferir;
          return `<tr>
            <td data-label="Data">${_ftDataBR(d.data)}</td>
            <td class="td-titulo">${escapeHtml(nome)}
              ${d.ficha_id ? '<span class="ft-tag ft-tag-rec">produção</span>' : ''}
              ${!d.item_id && !d.ficha_id ? '<span class="ft-tag ft-tag-aberto">fora do catálogo</span>' : ''}
              ${d.observacao ? `<div class="ft-linha-obs">${escapeHtml(d.observacao)}</div>` : ''}</td>
            <td class="num" data-label="Quantidade">${_ftFmt(d.quantidade)} ${escapeHtml(d.unidade)}</td>
            <td data-label="Motivo">${escapeHtml(_dsRot(d.motivo))}</td>
            <td data-label="Destino">${(_DS_DESTINOS.find(x => x[0] === d.destino) || [, d.destino])[1]}</td>
            <td data-label="Quem" class="text-muted">${escapeHtml(autorComPerfil(d.usuario_id) || '—')}${
              d.conferido_em ? `<br><span class="ds-conf">✓ conferido${
                autorComPerfil(d.conferido_por) ? ' por ' + escapeHtml(autorComPerfil(d.conferido_por)) : ''}</span>` : ''}</td>
            ${vePreco ? `<td class="num" data-label="Custo">${c == null ? '<span class="text-muted">—</span>' : _ftFmtR(c)}</td>` : ''}
            <td class="td-acoes">
              ${_DS.podeConferir && !d.conferido_em
                ? `<button class="btn btn-sm btn-outline" onclick="_dsConferir('${d.id}')">Conferir</button>` : ''}
              ${podeApagar ? `<button class="btn btn-sm btn-secondary" onclick="_dsRemover('${d.id}')">Remover</button>` : ''}
            </td>
          </tr>`; }).join('')}</tbody>
      </table></div>`
      : '<div class="empty-text">Nenhum descarte registrado no período.</div>'}`;
}

function _dsAlvoHtml() {
  const a = _DS.alvo;
  if (a) {
    return `<div class="ft-produto-sel">
      <span>${escapeHtml(a.nome)}${a.tipo === 'ficha' ? ' — produção da casa' : a.tipo === 'livre' ? ' — fora do catálogo' : ''}</span>
      <button class="ft-del" onclick="_dsLimparAlvo()" title="Trocar">×</button>
    </div>`;
  }
  return `<label>O que foi descartado</label>
    <input class="input" id="ds-busca" autocomplete="off" oninput="_dsBuscar(this.value)"
           placeholder="Item do catálogo ou produção da cozinha...">
    <div class="ft-sug" id="ds-sug"></div>`;
}

function _dsBuscar(v) {
  const cx = document.getElementById('ds-sug');
  const q = String(v || '').trim();
  if (!cx) return;
  if (q.length < 2) { cx.innerHTML = ''; return; }
  const fichas = _DS.fichas.filter(f => itemCasaBusca(f.nome, q)).slice(0, 5)
    .map(f => ({ tipo: 'ficha', id: f.id, nome: f.nome }));
  const itens = _DS.catalogo.filter(i => itemAtendeBusca(i, q)
      || (i.nome_curto && itemCasaBusca(i.nome_curto, q))).slice(0, 10)
    .map(i => ({ tipo: 'item', id: i.id, nome: nomeExibicao(i), un: i.unidade }));
  const todos = [...fichas, ...itens];
  cx.innerHTML = (todos.length ? todos.map(x => `
      <button class="ft-sug-item" onclick="_dsEscolher('${x.tipo}','${x.id}')">${escapeHtml(x.nome)}
        ${x.tipo === 'ficha' ? '<span class="ft-tag ft-tag-rec">produção</span>'
          : `<span class="text-muted">${escapeHtml(x.un || '')}</span>`}</button>`).join('') : '')
    + `<button class="ft-sug-item" onclick="_dsEscolher('livre','${_jsAttr(q)}')">
        Registrar como "${escapeHtml(q)}" <span class="ft-tag ft-tag-aberto">fora do catálogo</span></button>`;
}

function _dsEscolher(tipo, id) {
  if (tipo === 'livre') _DS.alvo = { tipo, nome: id };
  else if (tipo === 'ficha') {
    const f = _DS.fichas.find(x => x.id === id);
    _DS.alvo = { tipo, id, nome: f?.nome || '', un: f?.rendimento_un || 'kg' };
  } else {
    const i = _DS.catalogo.find(x => x.id === id);
    _DS.alvo = { tipo, id, nome: nomeExibicao(i), un: i?.unidade || 'kg' };
  }
  document.getElementById('ds-alvo').innerHTML = _dsAlvoHtml();
  // A unidade começa na do item: quem descarta 2 kg não quer trocar o campo.
  const un = document.getElementById('ds-un');
  const alvoUn = String(_DS.alvo.un || 'kg').toLowerCase();
  if (un) un.value = ['kg', 'g', 'un', 'l', 'ml'].includes(alvoUn) ? (alvoUn === 'l' ? 'L' : alvoUn) : 'kg';
  document.getElementById('ds-qtd')?.focus();
}

function _dsLimparAlvo() {
  _DS.alvo = null;
  document.getElementById('ds-alvo').innerHTML = _dsAlvoHtml();
  document.getElementById('ds-busca')?.focus();
}

function _dsPeriodo(campo, valor) {
  _DS[campo] = valor;
  montarDescartes(_DS.raiz, _DS);
}

function _dsTrocarPdv(id) {
  const p = (_DS.pdvs || []).find(x => x.id === id);
  _DS.alvo = null;
  montarDescartes(_DS.raiz, { pdvId: id, pdvNome: p?.nome || '' });
}

async function _dsRegistrar() {
  if (_DS.salvando) return;
  const qtd = numBR(document.getElementById('ds-qtd')?.value);
  const motivo = document.getElementById('ds-motivo')?.value;
  const destino = document.getElementById('ds-destino')?.value || 'lixo';
  const data = document.getElementById('ds-data')?.value || _dsHoje();
  const obs = (document.getElementById('ds-obs')?.value || '').trim();
  const un = document.getElementById('ds-un')?.value || 'kg';
  if (!_DS.alvo) { showToast('Escolha o que foi descartado.', 'error'); return; }
  if (!(qtd > 0)) { showToast('Informe a quantidade.', 'error'); return; }
  if (!motivo) { showToast('Escolha o motivo.', 'error'); return; }

  _DS.salvando = true;
  const linha = {
    pdv_id: _DS.pdvId, data, quantidade: qtd, unidade: un, motivo, destino,
    observacao: obs || null, usuario_id: window.state?.perfil?.id || null,
    item_id: _DS.alvo.tipo === 'item' ? _DS.alvo.id : null,
    ficha_id: _DS.alvo.tipo === 'ficha' ? _DS.alvo.id : null,
    descricao: _DS.alvo.tipo === 'livre' ? _DS.alvo.nome : null,
  };
  const { error } = await sb.from('desperdicios').insert(linha);
  _DS.salvando = false;
  if (error) { showToast('Não registrou: ' + error.message, 'error'); return; }
  showToast('Descarte registrado.', 'success');
  _DS.alvo = null;
  await montarDescartes(_DS.raiz, _DS);
}

async function _dsConferir(id) {
  const { data, error } = await sb.from('desperdicios').update({
    conferido_por: window.state?.perfil?.id || null, conferido_em: new Date().toISOString(),
  }).eq('id', id).select('id').maybeSingle();
  if (error) { showToast('Não conferiu: ' + error.message, 'error'); return; }
  if (!data) { showToast('Seu perfil não pode conferir descarte.', 'error'); return; }
  await montarDescartes(_DS.raiz, _DS);
}

async function _dsRemover(id) {
  if (!confirm('Remover este registro de descarte?')) return;
  const { error } = await sb.from('desperdicios').delete().eq('id', id);
  if (error) { showToast('Não removeu: ' + error.message, 'error'); return; }
  showToast('Registro removido.', 'info');
  await montarDescartes(_DS.raiz, _DS);
}

// =====================================================================
// ÚLTIMOS PEDIDOS DO ITEM — "quanto eu pedi da última vez?"
// =====================================================================
// A pergunta aparece na hora de montar o pedido, não depois. Quem não
// tinha a resposta chutava, e o chute vira sobra ou falta. Mostra os três
// últimos deste PDV para este item, no mesmo processo em que a pessoa
// está — pedido de compra não ajuda quem está fazendo requisição.
//
// Só leitura, e sem preço: a tela do cozinheiro nunca mostra valor.

function _upModal() {
  let el = document.getElementById('ultimosPedidosModal');
  if (el) return el;
  el = document.createElement('div');
  el.className = 'modal-overlay';
  el.id = 'ultimosPedidosModal';
  el.innerHTML = `
    <div class="modal">
      <div class="modal-header">
        <span id="up-titulo">Últimos pedidos</span>
        <button class="modal-close" onclick="_upFechar()">&times;</button>
      </div>
      <div class="modal-body" id="up-corpo"></div>
    </div>`;
  el.addEventListener('click', ev => { if (ev.target === el) _upFechar(); });
  document.body.appendChild(el);
  return el;
}

function _upFechar() {
  document.getElementById('ultimosPedidosModal')?.classList.remove('open');
}

function _upData(v) {
  if (!v) return '';
  const d = new Date(String(v).length <= 10 ? v + 'T12:00:00' : v);
  return isNaN(d) ? '' : d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' });
}

function _upQtd(n) {
  const v = Number(n);
  if (!isFinite(v)) return '—';
  return v.toLocaleString('pt-BR', { maximumFractionDigits: 3 });
}

const _UP_STATUS = {
  rascunho: 'rascunho', enviada: 'enviada', aprovada: 'aprovada',
  rejeitada: 'rejeitada', entregue: 'entregue',
  enviado: 'enviada', separacao: 'em separação', cancelada: 'cancelada',
};

// pdvIdExplicito: a Comissaria pede em nome de outro PDV, entao o
// historico que interessa a ela e o do PDV de destino, nao o dela.
async function abrirUltimosPedidos(aba, itemId, pdvIdExplicito) {
  const el = _upModal();
  const corpo = document.getElementById('up-corpo');
  const item = (window.state?.catalogo || []).find(i => i.id === itemId);
  const pdvId = pdvIdExplicito || window.state?.pdvId || window.state?.perfil?.pdv_id || null;

  document.getElementById('up-titulo').textContent =
    item ? (aba === 'req' && item.nome_curto ? item.nome_curto : item.nome) : 'Últimos pedidos';
  corpo.innerHTML = '<div class="loading-text">Buscando os últimos pedidos...</div>';
  el.classList.add('open');

  if (!pdvId) {
    corpo.innerHTML = '<div class="aviso aviso-warn">Escolha primeiro o PDV de destino '
      + 'para eu saber de quem é o histórico.</div>';
    return;
  }

  const req = aba === 'req';
  const q = req
    ? sb.from('requisicao_itens')
        .select('quantidade_solicitada,quantidade_entregue,item_unidade,pedido_por,comentario,created_at,'
              + 'requisicoes!inner(id,pdv_id,status,data_competencia)')
        .eq('item_id', itemId).eq('requisicoes.pdv_id', pdvId)
    : sb.from('solicitacao_compra_itens')
        .select('quantidade_solicitada,item_unidade,pedido_por,comentario,created_at,'
              + 'solicitacoes_compra!inner(id,pdv_id,status,data_competencia)')
        .eq('item_id', itemId).eq('solicitacoes_compra.pdv_id', pdvId)
        .neq('solicitacoes_compra.status', 'rascunho');

  const { data, error } = await q.order('created_at', { ascending: false }).limit(3);

  if (error) {
    corpo.innerHTML = `<div class="aviso aviso-warn">Não consegui carregar: ${_esc(error.message)}</div>`;
    return;
  }
  if (!data || !data.length) {
    corpo.innerHTML = `<div class="empty-text" style="padding:18px">
      Este PDV ainda não pediu este item ${req ? 'por requisição' : 'por compra'}.</div>`;
    return;
  }

  const linhas = data.map(l => {
    const pai = req ? l.requisicoes : l.solicitacoes_compra;
    const un = l.pedido_por === 'pacote' ? (item ? rotuloPacote(item) : 'PCT') : (l.item_unidade || '');
    // Na requisição o que interessa é o par: o que pediu e o que chegou.
    // Em pedido por pacote o que chega é peso; nos outros a unidade é a
    // mesma em que se pediu.
    const unEntregue = l.pedido_por === 'pacote'
      ? (item ? unidadePeso(item) : 'kg')
      : (l.item_unidade || '');
    const entregue = req && l.quantidade_entregue != null
      ? `<span class="up-entregue">chegou ${_upQtd(l.quantidade_entregue)} ${_esc(unEntregue)}</span>`
      : '';
    return `
      <div class="up-linha">
        <div class="up-quando">${_upData(pai?.data_competencia || l.created_at)}</div>
        <div class="up-qtd">${_upQtd(l.quantidade_solicitada)} <span class="up-un">${_esc(un)}</span>${
          entregue ? '<br>' + entregue : ''}</div>
        <div class="up-status">${_esc(_UP_STATUS[pai?.status] || pai?.status || '')}</div>
      </div>
      ${l.comentario ? `<div class="up-coment">“${_esc(l.comentario)}”</div>` : ''}`;
  }).join('');

  const media = data.reduce((s, l) => s + Number(l.quantidade_solicitada || 0), 0) / data.length;
  corpo.innerHTML = `
    <div class="up-cabec"><span>Quando</span><span>Pediu</span><span>Situação</span></div>
    ${linhas}
    <div class="up-media">Média dos ${data.length === 1 ? 'último pedido' : data.length + ' últimos'}:
      <strong>${_upQtd(media)}</strong></div>`;
}

// =====================================================================
// A BUSCA MANDA; A CATEGORIA É FILTRO
// =====================================================================
// Quem digita um nome quer procurar no catálogo inteiro. Enquanto a
// categoria vinha primeiro, procurar "flor de abobrinha" na aba Proteína
// devolvia lista vazia — e a pessoa concluía que o item não existe e
// mandava cadastrar de novo um item que já estava lá.
//
// Por isso, começar a digitar leva a lista para "Todas". Só na transição
// de vazio → com texto: se a pessoa escolher uma categoria de propósito
// no meio da digitação, o filtro dela fica de pé até limpar a busca.

const _buscaAnterior = {};

function buscaAbriuCatalogo(chave, valor) {
  const antes = String(_buscaAnterior[chave] || '').trim();
  const agora = String(valor || '').trim();
  _buscaAnterior[chave] = valor || '';
  return !antes && !!agora;
}

// Agrupa por categoria — é o cabeçalho que diz onde o item mora quando o
// resultado vem de várias.
function blocoPorCategoria(lista, renderLinha) {
  const porCat = {};
  lista.forEach(it => { (porCat[it.categoria] = porCat[it.categoria] || []).push(it); });
  return Object.keys(_CAT_ITEM).filter(c => porCat[c]).map(c => `
    <div class="subgroup-head">
      <span>${_escEd(_CAT_ITEM[c] || c)}</span>
      <span class="count">${porCat[c].length} ${porCat[c].length === 1 ? 'item' : 'itens'}</span>
    </div>
    ${porCat[c].map(i => renderLinha(i)).join('')}`).join('');
}

// Rede de segurança para quem estreitou a busca de propósito: o que ficou
// fora da categoria escolhida aparece embaixo, separado, em vez de sumir.
function blocoForaDaCategoria(fora, quantosDentro, cat, renderLinha) {
  if (!fora.length) return '';
  return `
    <div class="fora-cat-aviso">${quantosDentro
      ? 'Também achei em outras categorias:'
      : 'Nada em ' + _escEd(_CAT_ITEM[cat] || cat) + '. Achei em outras categorias:'}</div>
    ${blocoPorCategoria(fora, renderLinha)}`;
}

// =====================================================================
// NÚMERO DIGITADO EM PORTUGUÊS
// =====================================================================
// `<input type="number">` recusa vírgula: quem digita "1,8" tem o campo
// recusado pelo navegador ou lido como 1. Nas telas o padrão passa a ser
// `type="text" inputmode="decimal"` — o teclado do celular continua
// numérico — e a leitura vem por aqui.
//
// Devolve null para vazio e para lixo, nunca NaN: NaN escapava para o
// banco como null silencioso ou quebrava a conta na tela.
function numBR(v) {
  if (v === null || v === undefined) return null;
  const t = String(v).trim();
  if (t === '') return null;
  // "1.234,56" (formato pt-BR) e "1234.56" (o que o input devolve)
  const limpo = t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t;
  const n = parseFloat(limpo);
  return isFinite(n) ? n : null;
}

// =====================================================================
// QUANTIDADE QUEBRADA DEPENDE DA UNIDADE
// =====================================================================
// Pedido do Fernando em 28/09/2026: "produtos pesados em KG deveriam
// poder preencher como números racionais; produtos em unidades, não".
//
// O que manda é a UNIDADE do item, não o `pede_por`. MT entra porque
// tripa se pede por metro e meio. UM fica de fora por decisão dele: são
// linhas guarda-chuva do catálogo (FRUTAS, FLORES E BROTOS, CONGELADOS).
const _UN_FRACIONAVEL = ['KG', 'L', 'LT', 'MT'];

function unidadeFracionavel(unidade) {
  return _UN_FRACIONAVEL.indexOf(String(unidade || '').trim().toUpperCase()) >= 0;
}

// Lê a quantidade digitada já sabendo o que a unidade permite.
// Devolve { n, erro }; erro null quer dizer que pode gravar.
//
// Isto existe porque <input type="number"> fazia as duas coisas erradas:
// no celular em português esvaziava o campo na vírgula, e o `step`
// recusava 0,25 (step=0,1) ou até o 2 (min=0,1 com step=1). A validação
// passa a ser nossa, e a mensagem diz o motivo.
function numQtd(valor, opts) {
  const o = opts || {};
  const n = numBR(valor);
  if (n === null) return { n: null, erro: 'Quantidade inválida.' };
  if (n <= 0) return { n: null, erro: 'Quantidade tem que ser maior que zero.' };
  // Pacote manda em qualquer unidade: ali o número é quantos pacotes.
  if ((o.pacote || !unidadeFracionavel(o.unidade)) && n % 1 !== 0) {
    return { n: null, erro: o.pacote
      ? 'Pedido por pacote vai em número inteiro de pacotes.'
      : 'Item contado em ' + String(o.unidade || 'unidade').toUpperCase()
        + ' não aceita número quebrado.' };
  }
  return { n, erro: null };
}

// O teclado que o celular abre. Quem só pode inteiro não precisa da
// tecla de vírgula na frente.
function modoTeclado(unidade, pacote) {
  return (pacote || !unidadeFracionavel(unidade)) ? 'numeric' : 'decimal';
}

// =====================================================================
// EXPORTAR A REQUISIÇÃO DO MÊS — tela da cozinha
// =====================================================================
// O bloco colável da planilha REQUISIÇÃO COZINHA, do jeito que o gerente
// de compras já gera em "Fechar o Mês", agora na mão de quem precisa
// mandar o número para o financeiro (pedido de 24/09/2026).
//
// Só a requisição. O inventário continua exclusivo do gerente.
//
// A cozinha não é escolhida aqui: vem de `pdvs_para_exportar()`, que
// devolve o que o login pode exportar (migration 80). Montar o seletor
// com a lista inteira de PDVs deixaria o chef escolher uma cozinha que o
// servidor recusa no fim — depois de escolher o mês e clicar em Gerar.
//
// A tela do gerente continua com a implementação dela, que tem o que
// aqui não existe: o seletor requisição/inventário, os grupos de centro
// de custo e o painel das 14 contagens. Quando esta mudar, conferir se a
// de lá precisa da mesma mudança.
const _FQ = { raiz: null, pdvs: [], dados: null, gerando: false };

async function montarFechamentoReq(seletor) {
  const raiz = typeof seletor === 'string' ? document.querySelector(seletor) : seletor;
  if (!raiz) return;
  _FQ.raiz = raiz;
  if (_FQ.pdvs.length) { _fqTela(); return; }

  raiz.innerHTML = '<div class="loading-text">Carregando...</div>';
  const { data, error } = await sb.rpc('pdvs_para_exportar');
  if (error) {
    raiz.innerHTML = '<div class="empty-text">Não consegui carregar as cozinhas.</div>';
    showToast('Erro: ' + error.message, 'error');
    return;
  }
  _FQ.pdvs = data || [];
  if (!_FQ.pdvs.length) {
    raiz.innerHTML = '<div class="empty-text">Seu login não está ligado a nenhuma cozinha, '
      + 'então não há o que exportar. Fale com a Gestão de Cozinhas e Compras.</div>';
    return;
  }
  _fqTela();
}

// Primeiro e ultimo dia do mes corrente, no fuso local. `toISOString()`
// sozinho volta um dia em UTC-3 e o dia 01 virava o 30 do mes anterior.
function _fqDia(d) {
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
function _fqPeriodoPadrao() {
  const h = new Date();
  return { de: _fqDia(new Date(h.getFullYear(), h.getMonth(), 1)),
           ate: _fqDia(new Date(h.getFullYear(), h.getMonth() + 1, 0)) };
}

// Atalhos de periodo. O mes inteiro continua sendo o caso normal — o
// fechamento do financeiro é mensal —, mas quem manda o próprio relatório
// para o Cost Controller toda semana não deveria ter que fazer conta de
// calendário no celular (pedido de 25/09/2026).
function _fqAtalho(quantos) {
  const h = new Date();
  if (quantos === 'mes') {
    const p = _fqPeriodoPadrao();
    document.getElementById('fq-de').value = p.de;
    document.getElementById('fq-ate').value = p.ate;
  } else {
    const ate = new Date(h.getFullYear(), h.getMonth(), h.getDate());
    const de = new Date(ate.getTime() - (quantos - 1) * 86400000);
    document.getElementById('fq-de').value = _fqDia(de);
    document.getElementById('fq-ate').value = _fqDia(ate);
  }
  _fqGerar();
}

function _fqTela() {
  // O periodo abre no mes corrente: o fechamento acontece nos ultimos dias
  // do mes, sobre o mes que esta terminando. Quem fecha no dia 1o ou 2 do
  // mes seguinte troca as datas.
  const ant = _fqPeriodoPadrao();
  const de  = document.getElementById('fq-de')?.value  || ant.de;
  const ate = document.getElementById('fq-ate')?.value || ant.ate;
  const pdv = document.getElementById('fq-pdv')?.value || _FQ.pdvs[0].id;
  const um = _FQ.pdvs.length === 1;
  _FQ.raiz.innerHTML = `
    <div class="filters-bar" style="display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap">
      ${um ? `<input type="hidden" id="fq-pdv" value="${_FQ.pdvs[0].id}">
        <span class="text-muted" style="font-size:12px">${escapeHtml(_FQ.pdvs[0].nome)}</span>`
      : `<span class="text-muted" style="font-size:12px">Cozinha</span>
        <select class="select" id="fq-pdv" style="max-width:220px">
          ${_FQ.pdvs.map(p => `<option value="${p.id}"${p.id === pdv ? ' selected' : ''}
            >${escapeHtml(p.nome)}</option>`).join('')}
        </select>`}
      <span class="text-muted" style="font-size:12px">de</span>
      <input class="input" type="date" id="fq-de" style="max-width:160px" value="${de}">
      <span class="text-muted" style="font-size:12px">até</span>
      <input class="input" type="date" id="fq-ate" style="max-width:160px" value="${ate}">
      <button class="btn btn-gold" onclick="_fqGerar()">Gerar</button>
    </div>
    <div class="fq-atalhos">
      <button class="btn btn-sm btn-outline" onclick="_fqAtalho('mes')">Mês inteiro</button>
      <button class="btn btn-sm btn-outline" onclick="_fqAtalho(7)">Últimos 7 dias</button>
      <button class="btn btn-sm btn-outline" onclick="_fqAtalho(15)">Últimos 15 dias</button>
    </div>
    <div id="fq-kpis" class="stats-grid" style="display:none"></div>
    <div id="fqContainer"><div class="empty-text">Escolha o período e clique em Gerar.</div></div>`;
}

async function _fqGerar() {
  if (_FQ.gerando) return;
  const pdvId = document.getElementById('fq-pdv')?.value;
  const de    = document.getElementById('fq-de')?.value;
  const ate   = document.getElementById('fq-ate')?.value;
  if (!pdvId || !de || !ate) { showToast('Escolha o período.', 'error'); return; }
  if (de > ate) { showToast('A data inicial está depois da final.', 'error'); return; }

  const cont = document.getElementById('fqContainer');
  cont.innerHTML = '<div class="loading-text">Gerando...</div>';
  document.getElementById('fq-kpis').style.display = 'none';

  _FQ.gerando = true;
  const { data, error } = await sb.rpc('exportar_planilha_requisicao_grupo',
    { p_pdv_ids: [pdvId], p_de: de, p_ate: ate });
  _FQ.gerando = false;

  if (error) {
    cont.innerHTML = '<div class="empty-text">Não consegui gerar.</div>';
    showToast('Erro: ' + error.message, 'error');
    return;
  }
  _FQ.dados = data;
  _fqRender(data);
}

function _fqRender(d) {
  const r = d.requisicao, c = d.receitas, a = d.avisos;

  const kpis = document.getElementById('fq-kpis');
  kpis.style.display = '';
  kpis.innerHTML = [
    ['Itens com saída', a.itens_movidos],
    ['Células da coluna ' + r.coluna, r.preenchidas],
    ['Produções a digitar', c.preenchidas],
    ['Sem linha na planilha', d.orfaos.length],
  ].map(([t, v]) => `
    <div class="stat-card">
      <div class="stat-label">${t}</div>
      <div class="stat-val">${v}</div>
    </div>`).join('');

  const html = [];

  // Quando a conversao esta ligada o total muda de natureza: passa a ser
  // peso COMPRADO, nao o peso que a Comissaria pesou. Sem dizer isso na
  // tela, ele ve o numero de outubro subir e nao sabe se foi consumo ou
  // conversao. Os meses anteriores ao corte continuam como sempre foram.
  if (a.peso_bruto_desde) {
    html.push(`
      <div class="form-panel" style="display:block;margin-bottom:18px;border-left:3px solid var(--gold,#B8963E)">
        <div class="section-title" style="margin-top:0"><span>Quantidades em peso bruto</span></div>
        <div class="text-muted" style="font-size:12px">
          A partir da competência de <strong>${_ftDataBR(a.peso_bruto_desde)}</strong> as
          quantidades saem convertidas pelo fator de aproveitamento — é o peso
          comprado, que é o número do Cost Controller. Competências anteriores
          saem como sempre saíram.
        </div>
      </div>`);
  }

  // O conteúdo do textarea entra por .value, nunca dentro da tag: o
  // parser de HTML descarta a primeira quebra de linha logo depois de
  // <textarea>, e o bloco quase sempre começa com linha vazia. Escrito no
  // innerHTML, a coluna inteira sobe uma linha e o mês cola desalinhado.
  html.push(`
    <div class="form-panel" style="display:block;margin-bottom:18px">
      <div class="section-title" style="margin-top:0">
        <span>Planilha1 — coluna Retirado</span>
        <button class="btn btn-sm btn-gold" onclick="_fqCopiar('fq-bloco-req')">Copiar</button>
      </div>
      <div class="text-muted" style="font-size:12px;margin-bottom:8px">
        Colar em ${r.coluna}${r.primeira_linha} (até ${r.coluna}${r.ultima_linha})
        · ${r.preenchidas} de ${r.com_item} linhas pareadas
      </div>
      <textarea id="fq-bloco-req" class="input" readonly rows="8" spellcheck="false"
        style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;white-space:pre;resize:vertical"
        ></textarea>
    </div>`);

  // A aba 2 não sai como bloco: as linhas dela são mescladas na planilha
  // do financeiro, e colar em célula mesclada estraga a mescla. Tem que
  // ser digitada — então a tela mostra o total de cada produção e de
  // quais itens ele veio, porque uma linha pode somar dois.
  html.push(`
    <div class="form-panel" style="display:block;margin-bottom:18px">
      <div class="section-title" style="margin-top:0">
        <span>Receitas Açougue — coluna Qtde (KG)</span>
      </div>
      <div class="text-muted" style="font-size:12px;margin-bottom:8px">
        Digitar na coluna ${c.coluna} · ${c.preenchidas} de ${c.com_item} produções mapeadas
      </div>
      ${c.linhas.length ? `
      <table class="data-table">
        <thead><tr><th>Linha</th><th>Produção</th><th style="text-align:right">Total</th></tr></thead>
        <tbody>${c.linhas.map(l => `
          <tr>
            <td data-label="Linha"><strong>${c.coluna}${l.linha}</strong></td>
            <td data-label="Produção">
              ${escapeHtml(l.nome)}
              ${l.itens.length > 1 ? `<div class="pend-item-meta">${
                l.itens.map(i => `${escapeHtml(i.item)} ${_ftFmt(i.qtd)}`).join(' &nbsp;+&nbsp; ')
              }</div>` : ''}
            </td>
            <td data-label="Total" style="text-align:right"><strong>${_ftFmt(l.qtd)}</strong></td>
          </tr>`).join('')}
        </tbody>
      </table>` : '<div class="empty-text">Nenhuma produção com saída no período.</div>'}
    </div>`);

  // Linha da aba 1 que sempre sai vazia porque o item dela entra pela
  // aba 2. Sem este aviso parece célula esquecida.
  const vazias = r.vazias_por_receita || [];
  if (vazias.length) {
    html.push(`
      <div class="form-panel" style="display:block;margin-bottom:18px;border-left:3px solid var(--gold,#B8963E)">
        <div class="section-title" style="margin-top:0"><span>Saem vazias na coluna ${r.coluna}</span></div>
        <div class="text-muted" style="font-size:12px;margin-bottom:8px">
          O consumo delas entra pela aba Receitas Açougue.
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">${vazias.map(l =>
          `<span class="pend-item-meta" style="border:1px solid var(--border-subtle);padding:4px 8px"
            >${r.coluna}${l.linha} · ${escapeHtml(l.nome)}</span>`).join('')}</div>
      </div>`);
  }

  if (c.sem_item.length) {
    html.push(`
      <div class="form-panel" style="display:block;margin-bottom:18px;border-left:3px solid var(--gold,#B8963E)">
        <div class="section-title" style="margin-top:0"><span>Produções sem item no catálogo</span></div>
        <div class="text-muted" style="font-size:12px;margin-bottom:8px">
          Estas linhas saem vazias na coluna ${c.coluna}.
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">${c.sem_item.map(l =>
          `<span class="pend-item-meta" style="border:1px solid var(--border-subtle);padding:4px 8px"
            >${c.coluna}${l.linha} · ${escapeHtml(l.nome)}</span>`).join('')}</div>
      </div>`);
  }

  if (a.linhas_sem_peso) {
    html.push(`
      <div class="form-panel" style="display:block;margin-bottom:18px;border-left:3px solid var(--gold,#B8963E)">
        <div class="section-title" style="margin-top:0">
          <span>${a.linhas_sem_peso} linha(s) de pacote sem peso registrado</span>
        </div>
        <div class="text-muted" style="font-size:12px">
          Entraram como zero. A Comissaria corrige o peso na requisição.
        </div>
      </div>`);
  }

  if (d.orfaos.length) {
    html.push(`
      <div class="form-panel" style="display:block">
        <div class="section-title" style="margin-top:0">
          <span>Não têm linha na planilha (${d.orfaos.length})</span>
          <button class="btn btn-sm btn-outline" onclick="_fqCopiarOrfaos()">Copiar lista</button>
        </div>
        <div class="text-muted" style="font-size:12px;margin-bottom:8px">
          Saíram da câmara no período, mas não existem na planilha do financeiro.
        </div>
        <table class="data-table">
          <thead><tr><th>Item</th><th style="text-align:right">Saída</th><th>Unid.</th></tr></thead>
          <tbody>${d.orfaos.map(o => `
            <tr>
              <td data-label="Item">${escapeHtml(o.nome || '—')}</td>
              <td data-label="Saída" style="text-align:right">${_ftFmt(o.qtd)}</td>
              <td data-label="Unid." class="text-muted">${escapeHtml(o.unidade || '')}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>`);
  }

  document.getElementById('fqContainer').innerHTML = html.join('');

  const el = document.getElementById('fq-bloco-req');
  if (el) el.value = r.bloco || '';

  // Se o bloco não tiver exatamente uma linha por linha da planilha, a
  // colagem sai deslocada e ninguém percebe olhando a tela. Melhor o
  // aviso barulhento que um mês inteiro conferido errado.
  const tem = (el?.value || '').split('\n').length;
  const esperado = r.ultima_linha - r.primeira_linha + 1;
  if (tem !== esperado) {
    showToast(`Bloco da coluna ${r.coluna} com ${tem} linhas, esperava ${esperado}. Não cole.`, 'error');
  }
}

async function _fqCopiar(id) {
  const el = document.getElementById(id);
  if (!el) return;
  try {
    await navigator.clipboard.writeText(el.value);
    showToast('Copiado — cole na planilha.', 'success');
  } catch {
    // Ambiente que bloqueia a área de transferência: seleciona para o usuário.
    el.focus(); el.select();
    showToast('Texto selecionado — use Ctrl+C.', 'info');
  }
}

async function _fqCopiarOrfaos() {
  const lista = (_FQ.dados && _FQ.dados.orfaos) || [];
  if (!lista.length) return;
  const txt = lista.map(o => [o.nome || '', _ftFmt(o.qtd), o.unidade || ''].join('\t')).join('\n');
  try {
    await navigator.clipboard.writeText(txt);
    showToast('Lista copiada.', 'success');
  } catch {
    showToast('Não consegui copiar.', 'error');
  }
}

// =====================================================================
// SEGURANÇA DOS ALIMENTOS — temperatura e inspeção (migration 95)
// =====================================================================
// Mora aqui porque roda em cinco telas: a da nutrição registra, e as da
// cozinha (cozinheiro, chef, Comissária) e do gerente consultam.
//
// TEMPERATURA. A estagiária vai câmara por câmara e digita o que o
// termômetro mostra. Data, hora, turno e quem registrou o banco preenche
// (antes das 14h é manhã). A faixa é do equipamento e fica gravada junto
// com a leitura: mudar a faixa depois não reescreve o passado. Fora da faixa,
// a linha fica vermelha até a nutrição registrar a ação corretiva — e, se
// precisou, o chamado aberto para a engenharia — e encerrar.
//
// INSPEÇÃO. Etiqueta, validade e armazenamento. Cada irregularidade é uma
// linha; a cozinha inspecionada vê, e a liderança dela marca que conversou
// com a equipe. Sem foto: o banco é o plano gratuito (decisão de 08/10).

const _SG = {
  areas: [], equip: [], ultimas: {}, hoje: [], pdvs: [],
  areaSel: null, salvando: false,
  // Lançamento retroativo (migration 105): { data, turno, hora, motivo, obs }
  // e as leituras já gravadas naquele dia. null = aferição na hora.
  retro: null, dia: [],
  insp: { linhas: [], pdvId: null },
  rel: { areaId: null, mes: null },
  eqAreaId: null, eqConferir: false,
};

const _SG_TIPOS = [
  ['refrigerado',   'Refrigerado',          0,    6],
  ['congelado',     'Congelado',            null, -18],
  ['climatizacao',  'Climatização da área', null, 17],
  ['estufa_quente', 'Estufa quente',        60,   null],
  ['outro',         'Outro',                null, null],
];
const _SG_IRREG = [
  ['sem_etiqueta',            'Sem etiqueta'],
  ['etiqueta_vencida',        'Vencido'],
  ['etiqueta_incompleta',     'Etiqueta incompleta'],
  ['armazenamento_incorreto', 'Armazenamento incorreto'],
  ['sem_tampa',               'Sem tampa'],
  ['outro',                   'Outro'],
];
const _sgPerfil = () => window.state && window.state.perfil && window.state.perfil.perfil;
const _sgNutri  = () => ['nutricionista', 'nutri_estagio', 'master_sistema'].includes(_sgPerfil());
const _sgChefe  = () => ['nutricionista', 'master_sistema'].includes(_sgPerfil());
const _sgLidera = () => ['executivo', 'estoque', 'gerente_compras', 'master_sistema'].includes(_sgPerfil());
const _sgNum1 = v => Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const _sgFmtT = v => v == null ? '—' : _sgNum1(v) + ' °C';
const _sgFaixa = (min, max) => min != null && max != null ? `${_sgNum1(min)} a ${_sgNum1(max)} °C`
  : min != null ? `a partir de ${_sgNum1(min)} °C` : max != null ? `até ${_sgNum1(max)} °C` : '—';
const _sgFora = (t, e) => (e.faixa_min != null && t < Number(e.faixa_min)) || (e.faixa_max != null && t > Number(e.faixa_max));
const _sgQuando = d => d ? new Date(d).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
const _sgHora = d => d ? new Date(d).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '';
// Lançamento fora da hora (migration 105). Cada motivo tem selo próprio:
// degelo não é falha de rotina e não pode parecer atraso nos relatórios.
const _SG_MOTIVO = { papel: 'Papel', emergencia: 'Emergência', degelo: 'Degelo' };
const _sgRetroativa = l => !!l && !!l.tipo_lancamento && l.tipo_lancamento !== 'na_hora';
const _sgSelo = l => _sgRetroativa(l)
  ? `<span class="sg-selo sg-selo-${l.tipo_lancamento}" title="Lançado em ${_sgQuando(l.registrada_em)}">${_SG_MOTIVO[l.tipo_lancamento] || l.tipo_lancamento}</span>` : '';
const _sgDiaISO = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const _sgDiaBR = iso => iso ? iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4) : '';
const _sgInicioHoje = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.toISOString(); };
const _sgTurnoAgora = () => new Date().getHours() < 14 ? 'manha' : 'tarde';
const _SG_TURNO = { manha: 'Manhã', tarde: 'Tarde' };
const _sgIrregRot = t => (_SG_IRREG.find(x => x[0] === t) || [t, t])[1];
const _sgArea = id => _SG.areas.find(a => a.id === id);
const _sgEq = id => _SG.equip.find(e => e.id === id);
const _sgEqNome = e => e ? (e.codigo ? e.codigo + ' · ' : '') + e.nome : '—';
// A tela que monta o módulo diz como navegar (ir para ocorrências, fichas...).
const _sgIr = (aba, extra) => { if (typeof window.sgIr === 'function') window.sgIr(aba, extra); };

async function _sgCarregarBase() {
  const [a, e] = await Promise.all([
    sb.from('areas_temperatura').select('id, nome, pdv_id, ordem, ativa, pdvs(nome)').order('ordem'),
    sb.from('equipamentos_temperatura').select('*').order('ordem'),
  ]);
  _SG.areas = a.data || [];
  _SG.equip = e.data || [];
  return !a.error && !e.error;
}
async function _sgCarregarUltimas() {
  const { data } = await sb.from('temperatura_atual').select('*');
  _SG.ultimas = Object.fromEntries((data || []).map(l => [l.equipamento_id, l]));
}
// As leituras MEDIDAS num dia (aferida_em), não as lançadas nele.
async function _sgCarregarDia(iso) {
  const ini = new Date(iso + 'T00:00:00'), fim = new Date(ini); fim.setDate(fim.getDate() + 1);
  const { data } = await sb.from('leituras_temperatura')
    .select('id, equipamento_id, temperatura, turno, aferida_em, registrada_em, tipo_lancamento, observacao, usuario_id, fora_faixa')
    .gte('aferida_em', ini.toISOString()).lt('aferida_em', fim.toISOString()).order('aferida_em');
  return data || [];
}
async function _sgCarregarHoje() { _SG.hoje = await _sgCarregarDia(_sgDiaISO()); }
// Quantos equipamentos da área já foram aferidos no turno (hoje, ou no dia
// escolhido para o lançamento retroativo).
function _sgStatusTurno(areaId, turno, leituras = _SG.hoje) {
  const eqs = _SG.equip.filter(e => e.area_id === areaId && e.ativo).map(e => e.id);
  const lidas = leituras.filter(l => l.turno === turno && eqs.includes(l.equipamento_id));
  const feitos = new Set(lidas.map(l => l.equipamento_id)).size;
  const ultima = lidas.sort((a, b) => String(b.aferida_em).localeCompare(String(a.aferida_em)))[0];
  return { total: eqs.length, feitos, ultima, fora: lidas.some(l => l.fora_faixa) };
}
// A leitura que vale para o equipamento naquele turno: a última medida.
const _sgLeituraDoTurno = (eqId, turno, leituras) => leituras
  .filter(l => l.equipamento_id === eqId && l.turno === turno)
  .sort((a, b) => String(b.aferida_em).localeCompare(String(a.aferida_em)))[0];
function _sgStatusHtml(s) {
  if (!s.total) return '<span class="text-muted">—</span>';
  if (!s.feitos) return '<span class="sg-pend">pendente</span>';
  const cls = s.fora ? 'sg-ruim' : s.feitos < s.total ? 'sg-parcial' : 'sg-ok';
  return `<span class="${cls}">${s.feitos < s.total ? s.feitos + '/' + s.total : '✓'} ${_sgHora(s.ultima.aferida_em)}</span>`;
}

// ---------------------------------------------------------------------
// AFERIR — a tela da estagiária no celular
// ---------------------------------------------------------------------
async function montarAfericao(seletor) {
  const raiz = typeof seletor === 'string' ? document.querySelector(seletor) : seletor;
  if (!raiz) return;
  _SG.raizAfericao = raiz;
  raiz.innerHTML = '<div class="loading-text">Carregando equipamentos...</div>';
  if (!await _sgCarregarBase()) { raiz.innerHTML = '<div class="empty-text">Não consegui carregar as áreas.</div>'; return; }
  await Promise.all([_sgCarregarUltimas(), _sgCarregarHoje(), carregarAutores(sb)]);
  if (_SG.retro && _SG.retro.data) _SG.dia = await _sgCarregarDia(_SG.retro.data);
  _sgRenderAfericao();
}

// ---- Lançamento retroativo (migration 105) — só a nutricionista ----------
// Papel (dias medidos fora do sistema), emergência e degelo (o turno que a
// câmara não deixou medir, preenchido no mesmo dia). O banco confere o perfil.
function _sgRetroAbrir() {
  _SG.retro = { data: _sgDiaISO(), turno: 'manha', hora: '', motivo: '', obs: '' };
  _sgRetroCampo('data', _SG.retro.data);
}
function _sgRetroFechar() { _SG.retro = null; _SG.dia = []; _SG.areaSel = null; _sgRenderAfericao(); }
async function _sgRetroCampo(campo, valor) {
  if (!_SG.retro) return;
  _SG.retro[campo] = valor;
  if (campo === 'data') _SG.dia = valor ? await _sgCarregarDia(valor) : [];
  if (campo === 'data' || campo === 'turno') _sgRenderAfericao();
}
const _sgOpcoes = (pares, sel, vazio) => (vazio ? `<option value="">${vazio}</option>` : '')
  + pares.map(([v, t]) => `<option value="${v}"${v === sel ? ' selected' : ''}>${t}</option>`).join('');

function _sgHtmlRetro(naArea) {
  if (!_sgChefe()) return '';
  const r = _SG.retro;
  if (!r) return naArea ? '' : `<div class="sg-retro-abrir">
      <button class="btn btn-outline btn-sm" onclick="_sgRetroAbrir()">Lançar outro dia ou turno</button></div>`;
  // Na área, data e turno ficam fixos (mudam a lista); hora e observação
  // podem variar de uma área para outra.
  const fixo = naArea
    ? `<div class="sg-retro-fixo">${_sgDiaBR(r.data)} · ${_SG_TURNO[r.turno]} · <span class="sg-selo sg-selo-${r.motivo}">${_SG_MOTIVO[r.motivo] || 'sem motivo'}</span></div>`
    : `<div class="form-group"><label>Data</label>
         <input class="input" type="date" max="${_sgDiaISO()}" value="${r.data || ''}" onchange="_sgRetroCampo('data', this.value)"></div>
       <div class="form-group"><label>Turno</label>
         <select class="select" onchange="_sgRetroCampo('turno', this.value)">${_sgOpcoes([['manha', 'Manhã'], ['tarde', 'Tarde']], r.turno)}</select></div>
       <div class="form-group"><label>Motivo</label>
         <select class="select" onchange="_SG.retro.motivo = this.value">${_sgOpcoes(Object.entries(_SG_MOTIVO), r.motivo, 'Escolha')}</select></div>`;
  return `<div class="sg-retro">
    <div class="sg-retro-tit"><span>Lançamento retroativo</span>
      <button class="btn btn-secondary btn-sm" onclick="_sgRetroFechar()">Voltar ao turno atual</button></div>
    <div class="sg-retro-campos">${fixo}
      <div class="form-group"><label>Hora da medição</label>
        <input class="input" type="time" value="${r.hora || ''}" onchange="_SG.retro.hora = this.value"></div>
      <div class="form-group sg-retro-obs"><label>Observação</label>
        <input class="input" maxlength="200" placeholder="opcional" value="${escapeHtml(r.obs || '')}" oninput="_SG.retro.obs = this.value"></div>
    </div>
  </div>`;
}

function _sgRenderAfericao() {
  const raiz = _SG.raizAfericao;
  const r = _SG.retro;
  const turno = r ? r.turno : _sgTurnoAgora();
  const leituras = r ? _SG.dia : _SG.hoje;
  const area = _SG.areaSel && _sgArea(_SG.areaSel);
  if (!area) {
    const ativas = _SG.areas.filter(a => a.ativa);
    raiz.innerHTML = `
      ${_sgHtmlRetro(false)}
      <div class="sg-turno">Turno da ${_SG_TURNO[turno].toLowerCase()} · ${r ? _sgDiaBR(r.data) : new Date().toLocaleDateString('pt-BR')}</div>
      <div class="sg-areas">${ativas.map(a => {
        const s = _sgStatusTurno(a.id, turno, leituras);
        return `<button class="sg-area-btn${s.feitos && s.feitos === s.total ? ' feita' : ''}" onclick="_sgEscolherArea('${a.id}')">
          <span class="sg-area-nome">${escapeHtml(a.nome)}</span>
          <span class="sg-area-sub">${escapeHtml(a.pdvs?.nome || 'sem cozinha')} · ${s.total} equip.</span>
          <span class="sg-area-st">${_sgStatusHtml(s)}</span>
        </button>`; }).join('')}</div>`;
    return;
  }
  const eqs = _SG.equip.filter(e => e.area_id === area.id && e.ativo);
  raiz.innerHTML = `
    <div class="sg-topo">
      <button class="btn btn-secondary btn-sm" onclick="_sgEscolherArea(null)">← Áreas</button>
      <div><div class="sg-area-titulo">${escapeHtml(area.nome)}</div>
        <div class="text-muted" style="font-size:12px">${escapeHtml(area.pdvs?.nome || 'sem cozinha')} · turno da ${_SG_TURNO[turno].toLowerCase()}${r ? ' · ' + _sgDiaBR(r.data) : ''}</div></div>
    </div>
    ${_sgHtmlRetro(true)}
    <div class="sg-eqs">${eqs.map(e => {
      const u = _SG.ultimas[e.id];
      // No retroativo, o que já existe naquele dia e turno: a feita na hora
      // não se mexe; a retroativa abre preenchida para corrigir.
      const ja = r ? _sgLeituraDoTurno(e.id, turno, leituras) : null;
      const neg = ja ? Number(ja.temperatura) < 0 : e.tipo === 'congelado';
      const sub = ja ? ` · ${_sgRetroativa(ja) ? 'lançada' : 'aferida na hora'} às ${_sgHora(ja.aferida_em)} ${_sgSelo(ja)}`
        : u ? ` · última ${_sgFmtT(u.temperatura)} às ${_sgQuando(u.aferida_em)}` : '';
      const entrada = ja && !_sgRetroativa(ja)
        ? `<div class="sg-ja">${_sgFmtT(ja.temperatura)}</div>`
        : `<button class="sg-sinal" data-neg="${neg ? 1 : 0}" onclick="_sgTrocarSinal('${e.id}', this)" title="Trocar o sinal">${neg ? '−' : '+'}</button>
          <input class="input sg-temp" id="sg-t-${e.id}" inputmode="decimal" autocomplete="off" placeholder="°C"
                 ${ja ? `data-id="${ja.id}" data-orig="${Number(ja.temperatura)}" value="${_sgNum1(Math.abs(Number(ja.temperatura)))}"` : ''}
                 oninput="_sgConferirLinha('${e.id}')">`;
      return `<div class="sg-eq" id="sg-eq-${e.id}">
        <div class="sg-eq-info">
          <div class="sg-eq-nome">${escapeHtml(_sgEqNome(e))}${e.patrimonio ? ` <span class="text-muted">#${escapeHtml(e.patrimonio)}</span>` : ''}</div>
          <div class="sg-eq-sub">${_sgFaixa(e.faixa_min, e.faixa_max)}${sub}</div>
        </div>
        <div class="sg-eq-input">${entrada}</div>
        <div class="sg-eq-acao" id="sg-a-${e.id}" style="display:none">
          <div class="sg-fora-rot">Fora da faixa</div>
          <input class="input" id="sg-ac-${e.id}" placeholder="Ação corretiva">
        </div>
      </div>`; }).join('')}</div>
    <div class="sg-salvar">
      <button class="btn btn-primary btn-lg" style="width:100%" onclick="_sgSalvarAfericao()">Salvar aferições</button>
    </div>`;
}

function _sgEscolherArea(id) { _SG.areaSel = id; _sgRenderAfericao(); window.scrollTo({ top: 0 }); }

function _sgTrocarSinal(id, btn) {
  const neg = btn.dataset.neg === '1' ? 0 : 1;
  btn.dataset.neg = String(neg);
  btn.textContent = neg ? '−' : '+';
  _sgConferirLinha(id);
}

// O valor digitado com o sinal do botão. Quem digita "-5" manda no sinal.
function _sgValor(id) {
  const el = document.getElementById('sg-t-' + id);
  const n = numBR(el && el.value);
  if (n == null) return null;
  if (String(el.value).trim().startsWith('-')) return n;
  const neg = document.querySelector(`#sg-eq-${id} .sg-sinal`)?.dataset.neg === '1';
  return neg ? -Math.abs(n) : Math.abs(n);
}

function _sgConferirLinha(id) {
  const e = _sgEq(id);
  const v = _sgValor(id);
  const fora = v != null && _sgFora(v, e);
  document.getElementById('sg-eq-' + id)?.classList.toggle('sg-eq-fora', fora);
  const cx = document.getElementById('sg-a-' + id);
  if (cx) cx.style.display = fora ? '' : 'none';
}

async function _sgSalvarAfericao() {
  if (_SG.salvando) return;
  const r = _SG.retro;
  let aferida = null;
  if (r) {
    if (!r.data || !r.turno || !r.motivo) { showToast('Preencha data, turno e motivo.', 'error'); return; }
    if (!r.hora) { showToast('Informe a hora da medição.', 'error'); return; }
    aferida = new Date(`${r.data}T${r.hora}:00`);
    if (isNaN(aferida) || aferida > new Date()) { showToast('A medição não pode ser no futuro.', 'error'); return; }
  }
  const eqs = _SG.equip.filter(e => e.area_id === _SG.areaSel && e.ativo);
  const linhas = [], correcoes = [];
  for (const e of eqs) {
    const el = document.getElementById('sg-t-' + e.id);
    if (!el) continue;
    const v = _sgValor(e.id);
    if (v == null) continue;
    if (v < -60 || v > 150) { showToast(`${_sgEqNome(e)}: temperatura inválida.`, 'error'); return; }
    const t = Math.round(v * 10) / 10;
    const ac = (document.getElementById('sg-ac-' + e.id)?.value || '').trim();
    if (el.dataset.id) {                       // retroativa já lançada: correção
      if (t !== Number(el.dataset.orig)) correcoes.push({ id: el.dataset.id, equipamento_id: e.id, temperatura: t,
                                                         acao_corretiva: _sgFora(t, e) && ac ? ac : undefined });
      continue;
    }
    const l = { equipamento_id: e.id, temperatura: t, acao_corretiva: _sgFora(v, e) && ac ? ac : null };
    if (r) Object.assign(l, { tipo_lancamento: r.motivo, turno: r.turno, aferida_em: aferida.toISOString(),
                              observacao: (r.obs || '').trim() || null });
    linhas.push(l);
  }
  if (!linhas.length && !correcoes.length) { showToast('Digite a temperatura de pelo menos um equipamento.', 'error'); return; }
  _SG.salvando = true;
  let erro = null;
  if (linhas.length) ({ error: erro } = await sb.from('leituras_temperatura').insert(linhas));
  for (const c of correcoes) {
    if (erro) break;
    const upd = { temperatura: c.temperatura };
    if (c.acao_corretiva) upd.acao_corretiva = c.acao_corretiva;
    const { data, error } = await sb.from('leituras_temperatura').update(upd).eq('id', c.id).select('id').maybeSingle();
    erro = error || (!data ? { message: 'seu perfil não pode corrigir esta leitura.' } : null);
  }
  _SG.salvando = false;
  if (erro) { showToast('Não salvou: ' + erro.message, 'error'); return; }
  const fora = [...linhas, ...correcoes].filter(l => _sgFora(l.temperatura, _sgEq(l.equipamento_id))).length;
  const partes = [linhas.length ? `${linhas.length} aferição(ões) salva(s)` : '',
                  correcoes.length ? `${correcoes.length} corrigida(s)` : '',
                  fora ? `${fora} fora da faixa` : ''].filter(Boolean);
  showToast(partes.join(' · ') + '.', fora ? 'error' : 'success');
  _SG.areaSel = null;
  await montarAfericao(_SG.raizAfericao);
  if (typeof window.sgAtualizarBadge === 'function') window.sgAtualizarBadge();
}

// ---------------------------------------------------------------------
// OCORRÊNCIAS — o que ficou fora da faixa
// ---------------------------------------------------------------------
async function contarOcorrenciasAbertas() {
  const { count } = await sb.from('leituras_temperatura').select('id', { count: 'exact', head: true })
    .eq('fora_faixa', true).is('resolvida_em', null);
  return count || 0;
}

async function montarOcorrencias(seletor) {
  const raiz = typeof seletor === 'string' ? document.querySelector(seletor) : seletor;
  if (!raiz) return;
  _SG.raizOcorr = raiz;
  raiz.innerHTML = '<div class="loading-text">Carregando...</div>';
  const desde = new Date(); desde.setDate(desde.getDate() - 60);
  const [, lst] = await Promise.all([
    _sgCarregarBase(),
    sb.from('leituras_temperatura').select('*').eq('fora_faixa', true)
      .gte('aferida_em', desde.toISOString()).order('aferida_em', { ascending: false }),
    carregarAutores(sb),
  ]);
  if (lst.error) { raiz.innerHTML = '<div class="empty-text">Não consegui carregar.</div>'; return; }
  const todas = lst.data || [];
  const abertas = todas.filter(l => !l.resolvida_em);
  const fechadas = todas.filter(l => l.resolvida_em);
  const pode = _sgNutri();
  const loc = l => { const e = _sgEq(l.equipamento_id); const a = e && _sgArea(e.area_id);
    return `${escapeHtml(a?.nome || '')} · ${escapeHtml(_sgEqNome(e))}`; };
  raiz.innerHTML = `
    <div class="section-title" style="margin-top:0"><span>Abertas</span><span class="text-muted">${abertas.length}</span></div>
    ${abertas.length ? abertas.map(l => `
      <div class="sg-ocorr" id="sg-oc-${l.id}">
        <div class="sg-ocorr-topo">
          <div><div class="sg-ocorr-loc">${loc(l)}</div>
            <div class="text-muted" style="font-size:12px">${_sgQuando(l.aferida_em)} · ${_SG_TURNO[l.turno]} · ${escapeHtml(autorComPerfil(l.usuario_id) || nomeAutor(l.usuario_id) || '—')} ${_sgSelo(l)}</div>
            ${l.observacao ? `<div class="ft-linha-obs">${escapeHtml(l.observacao)}</div>` : ''}</div>
          <div class="sg-ocorr-temp">${_sgFmtT(l.temperatura)}<div class="sg-ocorr-faixa">faixa ${_sgFaixa(l.faixa_min, l.faixa_max)}</div></div>
        </div>
        ${pode ? `
          <div class="form-group"><label>Ação corretiva</label>
            <input class="input" id="sg-oa-${l.id}" value="${escapeHtml(l.acao_corretiva || '')}"></div>
          <div class="sg-chamado">
            <label class="ft-alerg-item"><input type="checkbox" id="sg-oe-${l.id}"${l.chamado_engenharia ? ' checked' : ''}> Chamado aberto para a engenharia</label>
            <input class="input" id="sg-on-${l.id}" placeholder="Nº do chamado" value="${escapeHtml(l.chamado_numero || '')}">
          </div>
          <div class="ft-rodape">
            <button class="btn btn-outline btn-sm" onclick="_sgSalvarOcorr('${l.id}', false)">Salvar</button>
            <button class="btn btn-gold btn-sm" onclick="_sgSalvarOcorr('${l.id}', true)">Encerrar</button>
          </div>`
        : `${l.acao_corretiva ? `<div class="sg-ocorr-acao">Ação: ${escapeHtml(l.acao_corretiva)}</div>` : ''}
           ${l.chamado_engenharia ? `<div class="sg-ocorr-acao">Chamado para a engenharia${l.chamado_numero ? ' nº ' + escapeHtml(l.chamado_numero) : ''}</div>` : ''}`}
      </div>`).join('') : '<div class="empty-text">Nenhuma ocorrência aberta.</div>'}

    <div class="section-title mt-3"><span>Encerradas · 60 dias</span><span class="text-muted">${fechadas.length}</span></div>
    ${fechadas.length ? `<div class="table-wrap"><table class="data-table tabela-cards">
      <thead><tr><th>Quando</th><th>Equipamento</th><th class="num">Temp.</th><th>Ação corretiva</th><th>Encerrada</th>${_sgChefe() ? '<th></th>' : ''}</tr></thead>
      <tbody>${fechadas.map(l => `<tr>
        <td data-label="Quando">${_sgQuando(l.aferida_em)} ${_sgSelo(l)}</td>
        <td class="td-titulo">${loc(l)}</td>
        <td class="num" data-label="Temp.">${_sgFmtT(l.temperatura)}</td>
        <td data-label="Ação">${escapeHtml(l.acao_corretiva || '')}${l.chamado_engenharia ? ` <span class="ft-tag">engenharia${l.chamado_numero ? ' ' + escapeHtml(l.chamado_numero) : ''}</span>` : ''}</td>
        <td data-label="Encerrada" class="text-muted">${_sgQuando(l.resolvida_em)} · ${escapeHtml(nomeAutor(l.resolvida_por) || '—')}</td>
        ${_sgChefe() ? `<td class="td-acoes"><button class="btn btn-sm btn-secondary" onclick="_sgReabrir('${l.id}')">Reabrir</button></td>` : ''}
      </tr>`).join('')}</tbody></table></div>` : '<div class="empty-text">Nenhuma no período.</div>'}`;
}

async function _sgSalvarOcorr(id, encerrar) {
  const acao = (document.getElementById('sg-oa-' + id)?.value || '').trim();
  if (encerrar && !acao) { showToast('Registre a ação corretiva antes de encerrar.', 'error'); return; }
  const upd = {
    acao_corretiva: acao || null,
    chamado_engenharia: !!document.getElementById('sg-oe-' + id)?.checked,
    chamado_numero: (document.getElementById('sg-on-' + id)?.value || '').trim() || null,
  };
  if (encerrar) upd.resolvida_em = new Date().toISOString();
  const { data, error } = await sb.from('leituras_temperatura').update(upd).eq('id', id).select('id').maybeSingle();
  if (error) { showToast('Não salvou: ' + error.message, 'error'); return; }
  if (!data) { showToast('Seu perfil não pode alterar esta ocorrência.', 'error'); return; }
  showToast(encerrar ? 'Ocorrência encerrada.' : 'Ação registrada.', 'success');
  await montarOcorrencias(_SG.raizOcorr);
  if (typeof window.sgAtualizarBadge === 'function') window.sgAtualizarBadge();
}

async function _sgReabrir(id) {
  const { error } = await sb.from('leituras_temperatura').update({ resolvida_em: null }).eq('id', id);
  if (error) { showToast('Não reabriu: ' + error.message, 'error'); return; }
  await montarOcorrencias(_SG.raizOcorr);
  if (typeof window.sgAtualizarBadge === 'function') window.sgAtualizarBadge();
}

// ---------------------------------------------------------------------
// INSPEÇÃO — etiqueta, validade, armazenamento
// ---------------------------------------------------------------------
// modo 'nutri': registra e vê todas; modo 'cozinha': vê a da cozinha e a
// liderança marca que conversou com a equipe.
async function montarInspecoes(seletor, opts = {}) {
  const raiz = typeof seletor === 'string' ? document.querySelector(seletor) : seletor;
  if (!raiz) return;
  _SG.raizInsp = raiz;
  _SG.inspOpts = opts;
  if (opts.pdvs) _SG.pdvs = opts.pdvs;
  raiz.innerHTML = '<div class="loading-text">Carregando inspeções...</div>';
  const desde = new Date(); desde.setDate(desde.getDate() - 90);
  let q = sb.from('inspecoes').select('*, pdvs(nome), inspecao_itens(id, tipo, descricao, ordem)')
    .gte('realizada_em', desde.toISOString()).order('realizada_em', { ascending: false });
  const filtro = opts.modo === 'cozinha' ? opts.pdvId : _SG.insp.filtroPdv;
  if (filtro) q = q.eq('pdv_id', filtro);
  const [{ data, error }] = await Promise.all([q, carregarAutores(sb)]);
  if (error) { raiz.innerHTML = '<div class="empty-text">Não consegui carregar as inspeções.</div>'; return; }
  _SG.inspecoes = data || [];
  if (opts.modo !== 'cozinha' && !_SG.insp.linhas.length) _SG.insp.linhas = [{ tipo: 'sem_etiqueta', descricao: '' }];
  _sgRenderInspecoes();
}

function _sgRenderInspecoes() {
  const opts = _SG.inspOpts || {};
  const nutri = opts.modo !== 'cozinha' && _sgNutri();
  _SG.raizInsp.innerHTML = `
    ${nutri ? `<div class="form-panel" style="display:block">
      <div class="section-title" style="margin-top:0"><span>Nova inspeção</span></div>
      <div class="form-row col2">
        <div class="form-group"><label>PDV</label>
          <select class="select" id="sg-i-pdv">
            <option value="">Escolha...</option>
            ${_sgOpcoesPdv(_SG.insp.pdvId)}
          </select></div>
        <div class="form-group"><label>Local</label>
          <input class="input" id="sg-i-local" placeholder="opcional — ex.: câmara 2, garde manger"></div>
      </div>
      <div class="uppercase-label" style="margin:6px 0">Irregularidades</div>
      <div id="sg-i-linhas">${_sgLinhasInspHtml()}</div>
      <button class="btn btn-outline btn-sm" onclick="_sgInspAddLinha()">+ Irregularidade</button>
      <div class="form-group" style="margin-top:10px"><label>Observação</label>
        <input class="input" id="sg-i-obs" placeholder="opcional"></div>
      <div class="ft-rodape" style="margin-top:6px">
        <button class="btn btn-primary" onclick="_sgRegistrarInspecao()">Registrar inspeção</button>
      </div>
    </div>
    <div class="ds-topo ds-filtro">
      <select class="select ft-pdv" onchange="_sgInspFiltrar(this.value)">
        <option value="">Todos os PDVs</option>
        ${_sgOpcoesPdv(_SG.insp.filtroPdv)}
      </select>
    </div>` : ''}
    ${_SG.inspecoes.length ? _SG.inspecoes.map(i => {
      const itens = (i.inspecao_itens || []).sort((a, b) => a.ordem - b.ordem);
      return `<div class="sg-insp${itens.length ? '' : ' sg-insp-ok'}">
        <div class="sg-insp-topo">
          <div><div class="sg-insp-titulo">${escapeHtml(i.pdvs?.nome || '')}${i.local ? ' · ' + escapeHtml(i.local) : ''}</div>
            <div class="text-muted" style="font-size:12px">${_sgQuando(i.realizada_em)} · ${escapeHtml(autorComPerfil(i.usuario_id) || nomeAutor(i.usuario_id) || '—')}</div></div>
          <div class="sg-insp-n">${itens.length ? itens.length + ' irregularidade' + (itens.length > 1 ? 's' : '') : 'sem irregularidade'}</div>
        </div>
        ${itens.length ? `<ul class="sg-insp-itens">${itens.map(x => `<li><span class="ft-tag ft-tag-alerg">${escapeHtml(_sgIrregRot(x.tipo))}</span> ${escapeHtml(x.descricao)}</li>`).join('')}</ul>` : ''}
        ${i.observacao ? `<div class="ft-linha-obs">${escapeHtml(i.observacao)}</div>` : ''}
        <div class="sg-insp-rodape">
          ${i.ciente_em ? `<span class="sg-ok">✓ Equipe orientada · ${escapeHtml(nomeAutor(i.ciente_por) || '')} · ${_sgQuando(i.ciente_em)}</span>`
            : itens.length ? (opts.modo === 'cozinha' && _sgLidera()
              ? `<button class="btn btn-sm btn-gold" onclick="_sgInspCiente('${i.id}')">Equipe orientada</button>`
              : '<span class="sg-pend">aguardando a equipe</span>') : ''}
          ${nutri && _sgChefe() ? `<button class="btn btn-sm btn-secondary" onclick="_sgInspRemover('${i.id}')">Remover</button>` : ''}
        </div>
      </div>`; }).join('') : '<div class="empty-text">Nenhuma inspeção nos últimos 90 dias.</div>'}`;
}

// A nutrição inspeciona cozinhas e bares (pedido de 09/10/2026): o seletor
// separa os dois grupos para o bar não se perder no meio das cozinhas.
function _sgOpcoesPdv(sel) {
  const op = p => `<option value="${p.id}"${p.id === sel ? ' selected' : ''}>${escapeHtml(p.nome)}</option>`;
  const bares = _SG.pdvs.filter(p => p.tipo === 'bar'), outros = _SG.pdvs.filter(p => p.tipo !== 'bar');
  return bares.length ? `<optgroup label="Cozinhas">${outros.map(op).join('')}</optgroup><optgroup label="Bares">${bares.map(op).join('')}</optgroup>`
                      : _SG.pdvs.map(op).join('');
}

function _sgLinhasInspHtml() {
  return _SG.insp.linhas.map((l, k) => `<div class="sg-i-linha">
    <select class="select" onchange="_SG.insp.linhas[${k}].tipo = this.value">
      ${_SG_IRREG.map(([v, r]) => `<option value="${v}"${v === l.tipo ? ' selected' : ''}>${r}</option>`).join('')}
    </select>
    <input class="input" placeholder="O que foi encontrado — ex.: creme de leite aberto" value="${escapeHtml(l.descricao)}"
           oninput="_SG.insp.linhas[${k}].descricao = this.value">
    <button class="ft-del" onclick="_sgInspRemLinha(${k})" title="Tirar">×</button>
  </div>`).join('');
}
function _sgInspAddLinha() {
  _SG.insp.linhas.push({ tipo: 'sem_etiqueta', descricao: '' });
  document.getElementById('sg-i-linhas').innerHTML = _sgLinhasInspHtml();
  const ins = document.querySelectorAll('#sg-i-linhas input');
  ins[ins.length - 1]?.focus();
}
function _sgInspRemLinha(k) {
  _SG.insp.linhas.splice(k, 1);
  document.getElementById('sg-i-linhas').innerHTML = _sgLinhasInspHtml();
}
function _sgInspFiltrar(v) { _SG.insp.filtroPdv = v || null; montarInspecoes(_SG.raizInsp, _SG.inspOpts); }

async function _sgRegistrarInspecao() {
  if (_SG.salvando) return;
  const pdvId = document.getElementById('sg-i-pdv')?.value;
  if (!pdvId) { showToast('Escolha o PDV.', 'error'); return; }
  const itens = _SG.insp.linhas.filter(l => l.descricao.trim());
  if (!itens.length && !confirm('Registrar a inspeção sem nenhuma irregularidade?')) return;
  _SG.salvando = true;
  const { data: ins, error } = await sb.from('inspecoes').insert({
    pdv_id: pdvId,
    local: (document.getElementById('sg-i-local')?.value || '').trim() || null,
    observacao: (document.getElementById('sg-i-obs')?.value || '').trim() || null,
  }).select('id').single();
  if (error) { _SG.salvando = false; showToast('Não registrou: ' + error.message, 'error'); return; }
  if (itens.length) {
    const { error: e2 } = await sb.from('inspecao_itens').insert(itens.map((l, k) => ({
      inspecao_id: ins.id, tipo: l.tipo, descricao: l.descricao.trim(), ordem: k + 1 })));
    if (e2) {
      // Sem os itens a inspeção diria "sem irregularidade" — desfaz.
      await sb.from('inspecoes').delete().eq('id', ins.id);
      _SG.salvando = false;
      showToast('Não registrou as irregularidades: ' + e2.message, 'error');
      return;
    }
  }
  _SG.salvando = false;
  showToast('Inspeção registrada.', 'success');
  _SG.insp = { linhas: [], pdvId, filtroPdv: _SG.insp.filtroPdv };
  await montarInspecoes(_SG.raizInsp, _SG.inspOpts);
}

async function _sgInspCiente(id) {
  const { error } = await sb.rpc('inspecao_ciente', { p_inspecao: id });
  if (error) { showToast('Não marcou: ' + error.message, 'error'); return; }
  showToast('Marcado: equipe orientada.', 'success');
  await montarInspecoes(_SG.raizInsp, _SG.inspOpts);
}

async function _sgInspRemover(id) {
  if (!confirm('Remover esta inspeção?')) return;
  const { error } = await sb.from('inspecoes').delete().eq('id', id);
  if (error) { showToast('Não removeu: ' + error.message, 'error'); return; }
  await montarInspecoes(_SG.raizInsp, _SG.inspOpts);
}

// ---------------------------------------------------------------------
// PAINEL DA NUTRIÇÃO
// ---------------------------------------------------------------------
async function montarPainelNutri(seletor) {
  const raiz = typeof seletor === 'string' ? document.querySelector(seletor) : seletor;
  if (!raiz) return;
  raiz.innerHTML = '<div class="loading-text">Carregando...</div>';
  const sete = new Date(); sete.setDate(sete.getDate() - 7);
  const chefe = _sgChefe();
  const [ok, abertas, insp] = await Promise.all([
    _sgCarregarBase(), contarOcorrenciasAbertas(),
    sb.from('inspecoes').select('id, ciente_em, inspecao_itens(id)').gte('realizada_em', sete.toISOString()),
    _sgCarregarHoje(),
  ]);
  if (!ok) { raiz.innerHTML = '<div class="empty-text">Não consegui carregar.</div>'; return; }
  const ativas = _SG.areas.filter(a => a.ativa);
  const sm = ativas.filter(a => { const s = _sgStatusTurno(a.id, 'manha'); return s.total && s.feitos === s.total; }).length;
  const st = ativas.filter(a => { const s = _sgStatusTurno(a.id, 'tarde'); return s.total && s.feitos === s.total; }).length;
  const conferir = _SG.equip.filter(e => e.ativo && e.conferir).length;
  const is = insp.data || [];
  const semCiencia = is.filter(i => (i.inspecao_itens || []).length && !i.ciente_em).length;

  // Fichas por cozinha, para a fila de revisão da nutricionista.
  let fichasHtml = '';
  if (chefe) {
    let fichas = [];
    for (let i = 0; ; i += 1000) {
      const { data } = await sb.from('fichas_tecnicas').select('id, versao, pdv_id, pdvs(nome)').eq('ativa', true).range(i, i + 999);
      fichas = fichas.concat(data || []);
      if (!data || data.length < 1000) break;
    }
    const rev = {};
    for (let i = 0; i < fichas.length; i += 150) {
      const { data } = await sb.from('ficha_revisao_nutri').select('ficha_id, versao').in('ficha_id', fichas.slice(i, i + 150).map(f => f.id));
      (data || []).forEach(r => { rev[r.ficha_id] = r.versao; });
    }
    const por = {};
    fichas.forEach(f => {
      const k = f.pdv_id; por[k] = por[k] || { nome: f.pdvs?.nome || '', total: 0, ok: 0 };
      por[k].total++; if (rev[f.id] === f.versao) por[k].ok++;
    });
    const tot = fichas.length, okT = Object.values(por).reduce((s, x) => s + x.ok, 0);
    fichasHtml = `
      <div class="section-title mt-3"><span>Revisão das fichas</span><span class="text-muted">${okT} de ${tot}</span></div>
      <div class="table-wrap"><table class="data-table tabela-cards">
        <thead><tr><th>Cozinha</th><th class="num">Fichas</th><th class="num">Revisadas</th><th class="num">Pendentes</th><th></th></tr></thead>
        <tbody>${Object.entries(por).sort((a, b) => (b[1].total - b[1].ok) - (a[1].total - a[1].ok)).map(([id, x]) => `<tr>
          <td class="td-titulo">${escapeHtml(x.nome)}</td>
          <td class="num" data-label="Fichas">${x.total}</td>
          <td class="num" data-label="Revisadas">${x.ok}</td>
          <td class="num" data-label="Pendentes">${x.total - x.ok}</td>
          <td class="td-acoes">${x.total - x.ok ? `<button class="btn btn-sm btn-outline" onclick="_sgIr('fichas', '${id}')">Revisar</button>` : '<span class="sg-ok">✓</span>'}</td>
        </tr>`).join('')}</tbody></table></div>`;
  }

  raiz.innerHTML = `
    <div class="stats-grid">
      <div class="stat-card clicavel" onclick="_sgIr('ocorrencias')">
        <div class="stat-label">Fora da faixa</div>
        <div class="stat-value${abertas ? ' text-error' : ''}">${abertas}</div>
        <div class="stat-sub">ocorrências abertas</div></div>
      <div class="stat-card clicavel" onclick="_sgIr('afericao')">
        <div class="stat-label">Aferição de hoje</div>
        <div class="stat-value">${sm}/${ativas.length} · ${st}/${ativas.length}</div>
        <div class="stat-sub">áreas completas · manhã · tarde</div></div>
      <div class="stat-card clicavel" onclick="_sgIr('inspecoes')">
        <div class="stat-label">Inspeções · 7 dias</div>
        <div class="stat-value">${is.length}</div>
        <div class="stat-sub">${semCiencia ? semCiencia + ' aguardando a cozinha' : 'todas com ciência'}</div></div>
      ${chefe && conferir ? `<div class="stat-card clicavel" onclick="_sgIr('equipamentos')">
        <div class="stat-label">Equipamentos</div>
        <div class="stat-value text-orange">${conferir}</div>
        <div class="stat-sub">a conferir</div></div>` : ''}
    </div>

    <div class="section-title mt-3"><span>Aferição de hoje</span></div>
    <div class="table-wrap"><table class="data-table tabela-cards">
      <thead><tr><th>Área</th><th>Cozinha</th><th>Manhã</th><th>Tarde</th></tr></thead>
      <tbody>${ativas.map(a => `<tr>
        <td class="td-titulo">${escapeHtml(a.nome)}</td>
        <td data-label="Cozinha" class="text-muted">${escapeHtml(a.pdvs?.nome || 'sem cozinha')}</td>
        <td data-label="Manhã">${_sgStatusHtml(_sgStatusTurno(a.id, 'manha'))}</td>
        <td data-label="Tarde">${_sgStatusHtml(_sgStatusTurno(a.id, 'tarde'))}</td>
      </tr>`).join('')}</tbody></table></div>
    ${fichasHtml}`;
}

// ---------------------------------------------------------------------
// SEGURANÇA DOS ALIMENTOS NA TELA DA COZINHA
// ---------------------------------------------------------------------
// A cozinha vê a última temperatura de cada equipamento dela — é o que
// avisa o cozinheiro que não estava no turno de que uma produção pode ter
// passado por temperatura errada — e as inspeções que recebeu.
async function montarSegurancaCozinha(seletor, opts = {}) {
  const raiz = typeof seletor === 'string' ? document.querySelector(seletor) : seletor;
  if (!raiz) return;
  _SG.raizCoz = raiz;
  _SG.cozOpts = opts;
  raiz.innerHTML = '<div class="loading-text">Carregando...</div>';
  await Promise.all([_sgCarregarBase(), _sgCarregarUltimas(), carregarAutores(sb)]);
  const pdvId = opts.pdvId || null;
  // Gerente e chef executivo escolhem a cozinha; vazio = todas as áreas.
  const areas = _SG.areas.filter(a => a.ativa && (!pdvId || a.pdv_id === pdvId));
  const linha = e => {
    const u = _SG.ultimas[e.id];
    const aberta = u && u.fora_faixa && !u.resolvida_em;
    return `<tr class="${aberta ? 'sg-linha-fora' : ''}">
      <td class="td-titulo">${escapeHtml(_sgEqNome(e))}</td>
      <td data-label="Faixa" class="text-muted">${_sgFaixa(e.faixa_min, e.faixa_max)}</td>
      <td class="num" data-label="Última">${u ? `<strong>${_sgFmtT(u.temperatura)}</strong>` : '<span class="text-muted">sem aferição</span>'}</td>
      <td data-label="Quando" class="text-muted">${u ? _sgQuando(u.aferida_em) + ' · ' + escapeHtml(nomeAutor(u.usuario_id) || '') + ' ' + _sgSelo(u) : ''}</td>
      <td data-label="Situação">${!u ? '' : aberta ? `<span class="sg-ruim">fora da faixa</span>${u.acao_corretiva ? `<div class="ft-linha-obs">Ação: ${escapeHtml(u.acao_corretiva)}</div>` : ''}`
        : u.fora_faixa ? `<span class="sg-ok">encerrada</span>${u.acao_corretiva ? `<div class="ft-linha-obs">Ação: ${escapeHtml(u.acao_corretiva)}</div>` : ''}`
        : '<span class="sg-ok">ok</span>'}</td>
    </tr>`;
  };
  const nAbertas = areas.reduce((n, a) => n + _SG.equip.filter(e => e.area_id === a.id && e.ativo)
    .filter(e => { const u = _SG.ultimas[e.id]; return u && u.fora_faixa && !u.resolvida_em; }).length, 0);
  raiz.innerHTML = `
    ${opts.pdvs && opts.pdvs.length > 1 ? `<div class="ds-topo">
      <select class="select ft-pdv" onchange="_sgCozTrocar(this.value)">
        ${opts.permitirTodas ? `<option value="">Todas as áreas</option>` : ''}
        ${opts.pdvs.map(p => `<option value="${p.id}"${p.id === pdvId ? ' selected' : ''}>${escapeHtml(p.nome)}</option>`).join('')}
      </select></div>` : ''}
    ${nAbertas ? `<div class="aviso aviso-error">${nAbertas} equipamento(s) com a última aferição fora da faixa.</div>` : ''}
    ${!areas.length && pdvId ? '' : `<div class="section-title" style="margin-top:0"><span>Temperatura dos equipamentos</span></div>`}
    ${!areas.length && pdvId ? '' : areas.length ? areas.map(a => `
      <div class="sg-coz-area">${escapeHtml(a.nome)}${!pdvId && a.pdvs?.nome ? ` <span class="text-muted">· ${escapeHtml(a.pdvs.nome)}</span>` : ''}</div>
      <div class="table-wrap"><table class="data-table tabela-cards sg-coz-tabela">
        <thead><tr><th>Equipamento</th><th>Faixa</th><th class="num">Última</th><th>Quando</th><th>Situação</th></tr></thead>
        <tbody>${_SG.equip.filter(e => e.area_id === a.id && e.ativo).map(linha).join('')}</tbody>
      </table></div>`).join('') : '<div class="empty-text">Nenhum equipamento cadastrado para esta cozinha.</div>'}
    <div class="section-title mt-3"><span>Inspeções · 90 dias</span></div>
    <div id="sg-coz-insp"></div>`;
  await montarInspecoes('#sg-coz-insp', { modo: 'cozinha', pdvId });
}

function _sgCozTrocar(id) {
  montarSegurancaCozinha(_SG.raizCoz, { ..._SG.cozOpts, pdvId: id || null });
}

// Quantos equipamentos da cozinha estão com a última aferição fora da faixa.
// O início da tela da cozinha usa para o aviso.
async function contarForaDaFaixaCozinha(pdvId) {
  await _sgCarregarBase();
  await _sgCarregarUltimas();
  const ids = new Set(_SG.areas.filter(a => a.ativa && (!pdvId || a.pdv_id === pdvId)).map(a => a.id));
  return _SG.equip.filter(e => e.ativo && ids.has(e.area_id))
    .filter(e => { const u = _SG.ultimas[e.id]; return u && u.fora_faixa && !u.resolvida_em; }).length;
}

// ---------------------------------------------------------------------
// RELATÓRIO MENSAL — substitui a planilha arquivada
// ---------------------------------------------------------------------
async function montarRelatorioTemperatura(seletor) {
  const raiz = typeof seletor === 'string' ? document.querySelector(seletor) : seletor;
  if (!raiz) return;
  _SG.raizRel = raiz;
  if (!_SG.areas.length) await _sgCarregarBase();
  if (!_SG.rel.mes) { const d = new Date(); _SG.rel.mes = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); }
  if (!_SG.rel.areaId) _SG.rel.areaId = _SG.areas[0]?.id || null;
  raiz.innerHTML = `
    <div class="ds-topo ds-filtro sg-nao-imprime">
      <select class="select ft-pdv" onchange="_SG.rel.areaId = this.value; _sgGerarRelatorio()">
        ${_SG.areas.map(a => `<option value="${a.id}"${a.id === _SG.rel.areaId ? ' selected' : ''}>${escapeHtml(a.nome)}</option>`).join('')}
      </select>
      <input class="input" type="month" value="${_SG.rel.mes}" onchange="_SG.rel.mes = this.value; _sgGerarRelatorio()" style="max-width:170px">
      <button class="btn btn-outline" onclick="_sgImprimir()">Imprimir</button>
    </div>
    <div id="sg-rel"></div>`;
  await _sgGerarRelatorio();
}

async function _sgGerarRelatorio() {
  const cx = document.getElementById('sg-rel');
  if (!cx) return;
  const area = _sgArea(_SG.rel.areaId);
  if (!area) { cx.innerHTML = '<div class="empty-text">Escolha a área.</div>'; return; }
  cx.innerHTML = '<div class="loading-text">Montando...</div>';
  const [ano, mes] = _SG.rel.mes.split('-').map(Number);
  const ini = new Date(ano, mes - 1, 1), fim = new Date(ano, mes, 1);
  const eqs = _SG.equip.filter(e => e.area_id === area.id);
  let leit = [];
  if (eqs.length) {
    for (let i = 0; ; i += 1000) {
      const { data } = await sb.from('leituras_temperatura').select('*').in('equipamento_id', eqs.map(e => e.id))
        .gte('aferida_em', ini.toISOString()).lt('aferida_em', fim.toISOString())
        .order('aferida_em').range(i, i + 999);
      leit = leit.concat(data || []);
      if (!data || data.length < 1000) break;
    }
  }
  await carregarAutores(sb);
  // Só aparece na planilha o equipamento ativo ou que teve leitura no mês.
  const cols = eqs.filter(e => e.ativo || leit.some(l => l.equipamento_id === e.id));
  const dias = new Date(ano, mes, 0).getDate();
  const linhas = [];
  for (let d = 1; d <= dias; d++) {
    for (const turno of ['manha', 'tarde']) {
      const doTurno = leit.filter(l => new Date(l.aferida_em).getDate() === d && l.turno === turno);
      const porEq = {};
      doTurno.forEach(l => { porEq[l.equipamento_id] = l; });   // a última do turno vale
      const quem = [...new Set(doTurno.map(l => nomeAutor(l.usuario_id)).filter(Boolean))].join(', ');
      const hora = doTurno.length ? _sgHora(doTurno[0].aferida_em) : '';
      const acoes = doTurno.filter(l => l.fora_faixa).map(l => `${_sgEqNome(_sgEq(l.equipamento_id))}: ${l.acao_corretiva || 'sem ação registrada'}`).join(' · ');
      // Lançado depois (migration 105): selo, quando e observação, para
      // ninguém confundir com medição feita na hora.
      const valem = Object.values(porEq);
      const retro = valem.filter(_sgRetroativa);
      const registro = [...new Set(retro.map(l => l.tipo_lancamento))].map(t => {
        const ls = retro.filter(l => l.tipo_lancamento === t);
        const quando = [...new Set(ls.map(l => _sgQuando(l.registrada_em).split(',')[0]))].join(', ');
        const obs = [...new Set(ls.map(l => (l.observacao || '').trim()).filter(Boolean))].join('; ');
        return `<span class="sg-selo sg-selo-${t}">${_SG_MOTIVO[t] || t}</span> lançado em ${quando}${obs ? ' · ' + escapeHtml(obs) : ''}`;
      });
      const nCorr = valem.filter(l => (l.correcoes || []).length).length;
      if (nCorr) registro.push(`${nCorr} corrigida(s)`);
      linhas.push({ d, turno, porEq, quem, hora, acoes, registro: registro.join('<br>'), tem: doTurno.length > 0 });
    }
  }
  const nomeMes = ini.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  cx.innerHTML = `
    <div class="sg-rel-cab">
      <div class="sg-rel-titulo">Planilha de temperatura de equipamentos</div>
      <div>${escapeHtml(area.nome)}${area.pdvs?.nome ? ' · ' + escapeHtml(area.pdvs.nome) : ''} · ${escapeHtml(nomeMes)}</div>
    </div>
    <div class="table-wrap"><table class="data-table sg-rel-tabela">
      <thead><tr><th>Dia</th><th>Turno</th><th>Hora</th>
        ${cols.map(e => `<th class="num" title="${escapeHtml(e.nome)}">${escapeHtml(e.codigo || e.patrimonio || e.nome)}<div class="sg-rel-faixa">${_sgFaixa(e.faixa_min, e.faixa_max)}</div></th>`).join('')}
        <th>Responsável</th><th>Ação corretiva</th><th>Registro</th></tr></thead>
      <tbody>${linhas.map(l => `<tr class="${l.turno === 'manha' ? 'sg-rel-m' : 'sg-rel-t'}">
        <td>${l.turno === 'manha' ? l.d : ''}</td><td>${_SG_TURNO[l.turno]}</td><td>${l.hora}</td>
        ${cols.map(e => { const x = l.porEq[e.id]; return `<td class="num${x && x.fora_faixa ? ' sg-rel-fora' : ''}">${x ? _sgNum1(x.temperatura) : ''}</td>`; }).join('')}
        <td>${escapeHtml(l.quem)}</td><td class="sg-rel-acao">${escapeHtml(l.acoes)}</td>
        <td class="sg-rel-acao">${l.registro}</td>
      </tr>`).join('')}</tbody>
    </table></div>
    <div class="sg-rel-legenda">${cols.map(e => `<span><strong>${escapeHtml(e.codigo || e.patrimonio || '')}</strong> ${escapeHtml(e.nome)}${e.patrimonio && e.codigo ? ' #' + escapeHtml(e.patrimonio) : ''}</span>`).join('')}</div>`;
}

// ---------------------------------------------------------------------
// EQUIPAMENTOS — cadastro e faixas (nutricionista-chefe)
// ---------------------------------------------------------------------
async function montarEquipamentos(seletor, opts = {}) {
  const raiz = typeof seletor === 'string' ? document.querySelector(seletor) : seletor;
  if (!raiz) return;
  _SG.raizEq = raiz;
  if (opts.pdvs) _SG.pdvs = opts.pdvs;
  raiz.innerHTML = '<div class="loading-text">Carregando...</div>';
  await _sgCarregarBase();
  if (!_SG.eqAreaId || !_sgArea(_SG.eqAreaId)) _SG.eqAreaId = _SG.areas[0]?.id || null;
  _sgRenderEquipamentos();
}

function _sgRenderEquipamentos() {
  const area = _sgArea(_SG.eqAreaId);
  const nConf = _SG.equip.filter(e => e.ativo && e.conferir).length;
  const lista = _SG.eqConferir ? _SG.equip.filter(e => e.ativo && e.conferir)
    : _SG.equip.filter(e => area && e.area_id === area.id);
  const pdvOpts = sel => `<option value="">Sem cozinha</option>` + _SG.pdvs.map(p =>
    `<option value="${p.id}"${p.id === sel ? ' selected' : ''}>${escapeHtml(p.nome)}</option>`).join('');
  _SG.raizEq.innerHTML = `
    <div class="ds-topo ds-filtro">
      <select class="select ft-pdv" onchange="_SG.eqAreaId = this.value; _SG.eqConferir = false; _sgRenderEquipamentos()">
        ${_SG.areas.map(a => `<option value="${a.id}"${a.id === _SG.eqAreaId ? ' selected' : ''}>${escapeHtml(a.nome)}${a.ativa ? '' : ' (inativa)'}</option>`).join('')}
      </select>
      ${nConf ? `<button class="filter-chip${_SG.eqConferir ? ' active' : ''}" onclick="_SG.eqConferir = !_SG.eqConferir; _sgRenderEquipamentos()">A conferir <span class="text-muted">${nConf}</span></button>` : ''}
      <button class="btn btn-outline btn-sm" onclick="_sgNovaArea()">+ Área</button>
    </div>
    ${area && !_SG.eqConferir ? `<div class="form-panel" style="display:block">
      <div class="form-row col3">
        <div class="form-group"><label>Área</label><input class="input" id="sg-ar-nome" value="${escapeHtml(area.nome)}"></div>
        <div class="form-group"><label>Cozinha</label><select class="select" id="sg-ar-pdv">${pdvOpts(area.pdv_id)}</select></div>
        <div class="form-group"><label>Situação</label><select class="select" id="sg-ar-ativa">
          <option value="1"${area.ativa ? ' selected' : ''}>Ativa</option><option value="0"${area.ativa ? '' : ' selected'}>Inativa</option></select></div>
      </div>
      <div class="ft-rodape"><button class="btn btn-outline btn-sm" onclick="_sgSalvarArea('${area.id}')">Salvar área</button></div>
    </div>` : ''}
    <div class="sg-eq-lista">${lista.map(e => _sgEqFormHtml(e)).join('')}</div>
    ${area && !_SG.eqConferir ? `<button class="btn btn-outline" onclick="_sgNovoEquip()">+ Equipamento</button>` : ''}`;
}

function _sgEqFormHtml(e) {
  const a = _sgArea(e.area_id);
  const v = x => x == null ? '' : String(x).replace('.', ',');
  return `<div class="sg-eq-form${e.conferir ? ' sg-conferir' : ''}${e.ativo ? '' : ' sg-inativo'}" id="sg-ef-${e.id}">
    ${_SG.eqConferir ? `<div class="uppercase-label">${escapeHtml(a?.nome || '')}</div>` : ''}
    ${e.conferir ? `<div class="sg-conferir-nota">${escapeHtml(e.conferir)}</div>` : ''}
    <div class="sg-eq-grid">
      <div class="form-group"><label>Código</label><input class="input" data-c="codigo" value="${escapeHtml(e.codigo || '')}"></div>
      <div class="form-group sg-eq-g-nome"><label>Nome</label><input class="input" data-c="nome" value="${escapeHtml(e.nome)}"></div>
      <div class="form-group"><label>Patrimônio</label><input class="input" data-c="patrimonio" value="${escapeHtml(e.patrimonio || '')}"></div>
      <div class="form-group"><label>Tipo</label><select class="select" data-c="tipo" onchange="_sgTipoPadrao('${e.id}', this.value)">
        ${_SG_TIPOS.map(([t, r]) => `<option value="${t}"${t === e.tipo ? ' selected' : ''}>${r}</option>`).join('')}</select></div>
      <div class="form-group"><label>Mín. °C</label><input class="input" data-c="faixa_min" inputmode="decimal" value="${v(e.faixa_min)}"></div>
      <div class="form-group"><label>Máx. °C</label><input class="input" data-c="faixa_max" inputmode="decimal" value="${v(e.faixa_max)}"></div>
      <div class="form-group"><label>Situação</label><select class="select" data-c="ativo">
        <option value="1"${e.ativo ? ' selected' : ''}>Ativo</option><option value="0"${e.ativo ? '' : ' selected'}>Inativo</option></select></div>
    </div>
    <div class="ft-rodape"><button class="btn btn-sm btn-primary" onclick="_sgSalvarEquip('${e.id}')">${e.conferir ? 'Conferido · salvar' : 'Salvar'}</button></div>
  </div>`;
}

function _sgTipoPadrao(id, tipo) {
  const t = _SG_TIPOS.find(x => x[0] === tipo);
  const f = document.getElementById('sg-ef-' + id);
  if (!t || !f) return;
  f.querySelector('[data-c="faixa_min"]').value = t[2] == null ? '' : String(t[2]);
  f.querySelector('[data-c="faixa_max"]').value = t[3] == null ? '' : String(t[3]);
}

async function _sgSalvarEquip(id) {
  const f = document.getElementById('sg-ef-' + id);
  const g = c => f.querySelector(`[data-c="${c}"]`).value;
  const num = c => { const t = String(g(c)).trim(); return t === '' ? null : numBR(t); };
  const reg = {
    codigo: g('codigo').trim() || null, nome: g('nome').trim(), patrimonio: g('patrimonio').trim() || null,
    tipo: g('tipo'), faixa_min: num('faixa_min'), faixa_max: num('faixa_max'), ativo: g('ativo') === '1', conferir: null,
  };
  if (!reg.nome) { showToast('Informe o nome.', 'error'); return; }
  if (reg.faixa_min == null && reg.faixa_max == null) { showToast('Informe a faixa (mínima, máxima ou as duas).', 'error'); return; }
  if (reg.faixa_min != null && reg.faixa_max != null && reg.faixa_min > reg.faixa_max) { showToast('A mínima é maior que a máxima.', 'error'); return; }
  const { error } = await sb.from('equipamentos_temperatura').update(reg).eq('id', id);
  if (error) { showToast('Não salvou: ' + error.message, 'error'); return; }
  showToast('Equipamento salvo.', 'success');
  await montarEquipamentos(_SG.raizEq);
}

async function _sgNovoEquip() {
  const ordem = Math.max(0, ..._SG.equip.filter(e => e.area_id === _SG.eqAreaId).map(e => e.ordem)) + 10;
  const { error } = await sb.from('equipamentos_temperatura').insert({
    area_id: _SG.eqAreaId, nome: 'Novo equipamento', tipo: 'refrigerado', faixa_min: 0, faixa_max: 6,
    ordem, conferir: 'Equipamento novo: preencha nome, código e patrimônio.' });
  if (error) { showToast('Não criou: ' + error.message, 'error'); return; }
  await montarEquipamentos(_SG.raizEq);
}

async function _sgSalvarArea(id) {
  const nome = (document.getElementById('sg-ar-nome')?.value || '').trim();
  if (!nome) { showToast('Informe o nome da área.', 'error'); return; }
  const { error } = await sb.from('areas_temperatura').update({
    nome, pdv_id: document.getElementById('sg-ar-pdv')?.value || null,
    ativa: document.getElementById('sg-ar-ativa')?.value === '1' }).eq('id', id);
  if (error) { showToast('Não salvou: ' + error.message, 'error'); return; }
  showToast('Área salva.', 'success');
  await montarEquipamentos(_SG.raizEq);
}

async function _sgNovaArea() {
  const nome = (prompt('Nome da nova área') || '').trim();
  if (!nome) return;
  const ordem = Math.max(0, ..._SG.areas.map(a => a.ordem)) + 10;
  const { data, error } = await sb.from('areas_temperatura').insert({ nome, ordem }).select('id').single();
  if (error) { showToast('Não criou: ' + error.message, 'error'); return; }
  _SG.eqAreaId = data.id; _SG.eqConferir = false;
  await montarEquipamentos(_SG.raizEq);
}

// Imprime só a planilha: o resto da tela some enquanto o diálogo está aberto.
function _sgImprimir() {
  document.body.classList.add('imprimindo-temp');
  const tirar = () => { document.body.classList.remove('imprimindo-temp'); window.removeEventListener('afterprint', tirar); };
  window.addEventListener('afterprint', tirar);
  window.print();
  setTimeout(tirar, 1500);
}

// =====================================================================
// CONTAGEM DA CÂMARA (migration 108, 19/12/2026)
// =====================================================================
// Hortifruti é contado todo dia antes das entregas; com a contagem de
// ontem e o que chegou, sai o consumo do dia (base para mínimo, máximo e
// frequência de compra). Laticínios usa a mesma tela, sem ser diário.
// Quem conta: Comissaria, ou a Gestão quando a Comissaria não contar.
// No começo a Gestão confere cada contagem.
//
// A lista é dos nomes que a pessoa conhece, na ordem em que a câmara
// está arrumada — a ordem é o que deixa a contagem rápida. O vínculo com
// o catálogo e o peso da caixa ficam por baixo e não travam nada.
//
// Cada número é gravado na hora (upsert por dia e linha): se a internet
// cair no meio, o que já foi contado está salvo. Caixa conta com fração
// de 1/3 e 1/2; unidade e pacote, inteiro; kg, decimal.

const _CC = {
  raiz: null, lista: 'hortifruti', data: null, linhas: [], cont: {}, ontem: {},
  dia: null, gestao: false, editando: false, aberto: null, buf: '', frac: 0, salvando: {},
};
const _CC_UN = { cx: 'cx', un: 'un', pct: 'pct', camada: 'camada', kg: 'kg' };
const _CC_FRAC = [[0, '—'], [1 / 3, '⅓'], [0.5, '½']];   // ⅔ não: arredonda para ½ ou 1 (20/12)
const _ccHoje = () => { const d = new Date(); return d.getFullYear() + '-'
  + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const _ccFracional = u => u === 'cx' || u === 'camada';

function _ccFmt(q, un) {
  if (q == null) return '';
  q = Number(q);
  if (un === 'kg') return q.toLocaleString('pt-BR', { maximumFractionDigits: 3 }) + ' kg';
  const int = Math.floor(q + 1e-6), f = q - int;
  const fr = _CC_FRAC.find(x => x[0] && Math.abs(x[0] - f) < 0.02);
  let txt = f < 0.02 ? String(int) : fr ? (int ? int : '') + fr[1] : q.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
  return txt + ' ' + (_CC_UN[un] || un);
}

async function montarContagemCamara(seletor, opts = {}) {
  const raiz = typeof seletor === 'string' ? document.querySelector(seletor) : seletor;
  if (!raiz) return;
  _CC.raiz = raiz;
  _CC.gestao = !!opts.gestao;
  if (!_CC.data) _CC.data = _ccHoje();
  raiz.innerHTML = '<div class="loading-text">Carregando a contagem...</div>';
  await _ccCarregar();
}

async function _ccCarregar() {
  const ontem = new Date(_CC.data + 'T12:00:00'); ontem.setDate(ontem.getDate() - 1);
  const dOntem = ontem.getFullYear() + '-' + String(ontem.getMonth() + 1).padStart(2, '0') + '-' + String(ontem.getDate()).padStart(2, '0');
  const [lin, cont, ant, dia] = await Promise.all([
    sb.from('camara_linhas').select('*').eq('lista', _CC.lista).order('ordem'),
    sb.from('camara_contagens').select('linha_id, quantidade, contado_por, contado_em').eq('data', _CC.data),
    // "Última contagem" = a mais recente antes do dia; para laticínios não é ontem.
    sb.from('camara_contagens').select('linha_id, quantidade, data').lt('data', _CC.data)
      .gte('data', _CC.lista === 'hortifruti' ? dOntem : '2026-01-01').order('data', { ascending: false }).limit(1000),
    sb.from('camara_dias').select('*').eq('data', _CC.data).eq('lista', _CC.lista).maybeSingle(),
  ]);
  if (lin.error) {
    _CC.raiz.innerHTML = '<div class="empty-text">Não consegui carregar a lista.</div>'
      + '<div class="text-muted" style="font-size:11px;text-align:center;margin-top:6px">' + escapeHtml(lin.error.message) + '</div>';
    return;
  }
  _CC.linhas = lin.data || [];
  const ids = new Set(_CC.linhas.map(l => l.id));
  _CC.cont = {}; (cont.data || []).forEach(c => { if (ids.has(c.linha_id)) _CC.cont[c.linha_id] = c; });
  _CC.ontem = {}; (ant.data || []).forEach(c => { if (!(c.linha_id in _CC.ontem)) _CC.ontem[c.linha_id] = c; });
  _CC.dia = dia.data || null;
  if (typeof carregarAutores === 'function') await carregarAutores(sb);
  _ccRender();
}

function _ccAtivas() { return _CC.linhas.filter(l => l.ativo); }

function _ccRender() {
  const ativas = _ccAtivas();
  const feitos = ativas.filter(l => _CC.cont[l.id]).length;
  const pct = ativas.length ? Math.round(feitos / ativas.length * 100) : 0;
  const d = _CC.dia;
  const autor = id => (typeof nomeAutor === 'function' && id) ? nomeAutor(id) : '';
  const hora = t => t ? new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '';
  let estado = '';
  if (d && d.concluido_em) estado += `<span class="cc-tag ok">Concluída${autor(d.concluido_por) ? ' por ' + escapeHtml(autor(d.concluido_por)) : ''} às ${hora(d.concluido_em)}</span>`;
  if (d && d.conferido_em) estado += `<span class="cc-tag conf">Conferida${autor(d.conferido_por) ? ' por ' + escapeHtml(autor(d.conferido_por)) : ''}</span>`;

  const lista = _CC.editando ? _CC.linhas : ativas;
  let html = `
  <div class="cc-topo">
    <div class="seg" role="tablist">
      <button class="${_CC.lista === 'hortifruti' ? 'on' : ''}" onclick="_ccLista('hortifruti')">Hortifruti</button>
      <button class="${_CC.lista === 'laticinios' ? 'on' : ''}" onclick="_ccLista('laticinios')">Laticínios</button>
    </div>
    <input class="input cc-data" type="date" value="${_CC.data}" max="${_ccHoje()}" onchange="_ccData(this.value)">
    ${_CC.gestao ? `<button class="btn btn-sm ${_CC.editando ? 'btn-primary' : 'btn-secondary'}" onclick="_ccEditar()">${_CC.editando ? 'Pronto' : 'Editar lista'}</button>` : ''}
  </div>
  <div class="cc-prog"><div class="cc-prog-bar"><span style="width:${pct}%"></span></div>
    <div class="cc-prog-txt"><strong>${feitos}</strong> de ${ativas.length} contados ${estado}</div></div>`;

  let secao = null;
  html += '<div class="cc-lista">';
  lista.forEach(l => {
    if (l.secao !== secao) {
      if (secao !== null) html += '</div>';
      secao = l.secao;
      html += `<div class="cc-sec"><div class="cc-sec-t">${escapeHtml(secao || '')}</div>`;
    }
    html += _CC.editando ? _ccLinhaEdit(l) : _ccLinha(l);
  });
  if (secao !== null) html += '</div>';
  html += '</div>';

  if (_CC.editando) {
    html += `<div class="cc-add"><input class="input" id="ccNovoNome" placeholder="Nome do item na câmara">
      <select class="select" id="ccNovaSec">${[...new Set(_CC.linhas.map(l => l.secao))].map(s => `<option>${escapeHtml(s || '')}</option>`).join('')}</select>
      <button class="btn btn-secondary btn-sm" onclick="_ccAdicionar()">Adicionar</button></div>`;
  } else {
    const falta = ativas.length - feitos;
    html += `<div class="cc-fim">
      ${!(d && d.concluido_em) ? `<button class="btn btn-primary" onclick="_ccConcluir()">Concluir contagem${falta ? ` (faltam ${falta})` : ''}</button>` : ''}
      ${_CC.gestao && d && d.concluido_em && !d.conferido_em ? `<button class="btn btn-primary" onclick="_ccConferir()">Marcar como conferida</button>` : ''}
    </div>`;
  }
  _CC.raiz.innerHTML = html;
}

function _ccLinha(l) {
  const c = _CC.cont[l.id], o = _CC.ontem[l.id];
  const sal = _CC.salvando[l.id];
  return `<button class="cc-row ${c ? 'feito' : ''} ${sal === 'erro' ? 'erro' : ''}" onclick="_ccAbrir('${l.id}')">
    <span class="cc-nome">${escapeHtml(l.nome)}${o ? `<small>${_CC.lista === 'hortifruti' ? 'ontem' : 'última'} ${_ccFmt(o.quantidade, l.unidade)}</small>` : ''}</span>
    <span class="cc-val">${sal === 'erro' ? 'não salvou' : c ? _ccFmt(c.quantidade, l.unidade) : '<em>contar</em>'}</span>
  </button>`;
}

function _ccLinhaEdit(l) {
  return `<div class="cc-row-ed ${l.ativo ? '' : 'off'}">
    <span class="cc-ord"><button class="btn-icon" title="Subir" onclick="_ccMover('${l.id}',-1)">▲</button><button class="btn-icon" title="Descer" onclick="_ccMover('${l.id}',1)">▼</button></span>
    <input class="input" value="${escapeHtml(l.nome)}" onchange="_ccMudar('${l.id}','nome',this.value)">
    <select class="select" onchange="_ccMudar('${l.id}','unidade',this.value)">${Object.keys(_CC_UN).map(u => `<option value="${u}" ${u === l.unidade ? 'selected' : ''}>${u}</option>`).join('')}</select>
    <label class="cc-on"><input type="checkbox" ${l.ativo ? 'checked' : ''} onchange="_ccMudar('${l.id}','ativo',this.checked)"> conta</label>
  </div>`;
}

function _ccLista(l) { if (_CC.lista === l) return; _CC.lista = l; _CC.editando = false; _ccCarregar(); }
function _ccData(v) { if (!v) return; _CC.data = v; _ccCarregar(); }
function _ccEditar() { _CC.editando = !_CC.editando; _ccRender(); }

// ---------- teclado de contagem ----------
function _ccAbrir(id) {
  const l = _CC.linhas.find(x => x.id === id); if (!l) return;
  _CC.aberto = id;
  const c = _CC.cont[id];
  if (c) {
    const q = Number(c.quantidade);
    if (_ccFracional(l.unidade)) {
      const int = Math.floor(q + 1e-6), f = q - int;
      const fr = _CC_FRAC.find(x => Math.abs(x[0] - f) < 0.02);
      _CC.buf = int ? String(int) : (fr && fr[0] ? '' : '0'); _CC.frac = fr ? fr[0] : 0;
    } else { _CC.buf = String(q).replace('.', ','); _CC.frac = 0; }
  } else { _CC.buf = ''; _CC.frac = 0; }
  _ccSheet();
}

function _ccValor(l) {
  const n = parseFloat((_CC.buf || '').replace(',', '.'));
  const base = isNaN(n) ? 0 : n;
  if (!_CC.buf && !_CC.frac) return null;
  return _ccFracional(l.unidade) ? base + _CC.frac : base;
}

function _ccSheet() {
  let el = document.getElementById('ccSheet');
  if (!_CC.aberto) { if (el) el.remove(); return; }
  const l = _CC.linhas.find(x => x.id === _CC.aberto);
  if (!el) { el = document.createElement('div'); el.id = 'ccSheet'; el.className = 'cc-sheet-bg';
    el.onclick = e => { if (e.target === el) _ccFechar(); }; document.body.appendChild(el); }
  const v = _ccValor(l), o = _CC.ontem[l.id];
  const teclas = ['1','2','3','4','5','6','7','8','9', l.unidade === 'kg' ? ',' : '', '0', '⌫'];
  el.innerHTML = `<div class="cc-sheet" role="dialog" aria-label="${escapeHtml(l.nome)}">
    <div class="cc-sh-top"><div><div class="cc-sh-nome">${escapeHtml(l.nome)}</div>
      ${o ? `<div class="cc-sh-ontem">${_CC.lista === 'hortifruti' ? 'Ontem' : 'Última'}: ${_ccFmt(o.quantidade, l.unidade)}</div>` : ''}</div>
      <button class="btn-icon" onclick="_ccFechar()" aria-label="Fechar">✕</button></div>
    <div class="cc-sh-vis">${v == null ? '<span class="cc-ph">—</span>' : _ccFmt(v, l.unidade)}</div>
    ${_ccFracional(l.unidade) ? `<div class="cc-fr">${_CC_FRAC.map(f => `<button class="${Math.abs(_CC.frac - f[0]) < 0.01 ? 'on' : ''}" onclick="_ccFrac(${f[0]})">${f[1]}</button>`).join('')}</div>` : ''}
    <div class="cc-kp">${teclas.map(t => t ? `<button onclick="_ccTecla('${t}')">${t}</button>` : '<span></span>').join('')}</div>
    <div class="cc-sh-acoes">
      <button class="btn btn-secondary" onclick="_ccSalvar(0)">Zero</button>
      <button class="btn btn-primary" onclick="_ccSalvar()" ${v == null ? 'disabled' : ''}>Salvar e próximo</button>
    </div></div>`;
}

function _ccTecla(t) {
  if (t === '⌫') _CC.buf = _CC.buf.slice(0, -1);
  else if (t === ',') { if (!_CC.buf.includes(',')) _CC.buf = (_CC.buf || '0') + ','; }
  else if (_CC.buf.replace(',', '').length < 5) _CC.buf = (_CC.buf === '0' ? '' : _CC.buf) + t;
  _ccSheet();
}
function _ccFrac(f) { _CC.frac = f; _ccSheet(); }
function _ccFechar() { _CC.aberto = null; _ccSheet(); }

async function _ccSalvar(forcar) {
  const l = _CC.linhas.find(x => x.id === _CC.aberto); if (!l) return;
  const q = forcar === 0 ? 0 : _ccValor(l);
  if (q == null || isNaN(q)) return;
  const id = l.id;
  const qtd = Math.round(q * 1000) / 1000;
  // Mostra na hora e grava por trás: a pessoa já está no próximo item.
  _CC.cont[id] = { linha_id: id, quantidade: qtd };
  _CC.salvando[id] = 'ok';
  const ativas = _ccAtivas();
  const i = ativas.findIndex(x => x.id === id);
  const prox = ativas.slice(i + 1).find(x => !_CC.cont[x.id]) || null;
  _CC.aberto = prox ? prox.id : null;
  if (prox) { _CC.buf = ''; _CC.frac = 0; }
  _ccRender(); _ccSheet();
  const { error } = await sb.from('camara_contagens')
    .upsert({ data: _CC.data, linha_id: id, quantidade: qtd, contado_em: new Date().toISOString() }, { onConflict: 'data,linha_id' });
  if (error) {
    _CC.salvando[id] = 'erro'; delete _CC.cont[id];
    showToast('Não salvou "' + l.nome + '". Toque no item para contar de novo.', 'error');
    _ccRender();
  }
}

async function _ccConcluir() {
  const falta = _ccAtivas().filter(l => !_CC.cont[l.id]);
  if (falta.length && !confirm(`Faltam ${falta.length} itens sem contagem. Concluir mesmo assim?`)) return;
  const reg = { data: _CC.data, lista: _CC.lista, concluido_por: (window.state && state.perfil && state.perfil.id) || null,
    concluido_em: new Date().toISOString() };
  const { error } = await sb.from('camara_dias').upsert(reg, { onConflict: 'data,lista' });
  if (error) { showToast('Não consegui concluir: ' + error.message, 'error'); return; }
  showToast('Contagem concluída.', 'success');
  _ccCarregar();
}

async function _ccConferir() {
  const { error } = await sb.from('camara_dias').update({
    conferido_por: (window.state && state.perfil && state.perfil.id) || null, conferido_em: new Date().toISOString(),
  }).eq('data', _CC.data).eq('lista', _CC.lista);
  if (error) { showToast('Não consegui marcar: ' + error.message, 'error'); return; }
  showToast('Contagem conferida.', 'success');
  _ccCarregar();
}

// ---------- edição da lista (Gestão) ----------
async function _ccMudar(id, campo, valor) {
  if (campo === 'nome') { valor = (valor || '').trim(); if (!valor) { _ccRender(); return; } }
  const { error } = await sb.from('camara_linhas').update({ [campo]: valor }).eq('id', id);
  if (error) { showToast('Não salvou: ' + error.message, 'error'); return; }
  const l = _CC.linhas.find(x => x.id === id); if (l) l[campo] = valor;
  _ccRender();
}

async function _ccMover(id, dir) {
  const i = _CC.linhas.findIndex(x => x.id === id), j = i + dir;
  if (i < 0 || j < 0 || j >= _CC.linhas.length) return;
  const a = _CC.linhas[i], b = _CC.linhas[j];
  let r;
  if (a.secao !== b.secao) {
    // Na divisa entre seções, a linha só muda de seção: vira a última/primeira da vizinha.
    r = [await sb.from('camara_linhas').update({ secao: b.secao }).eq('id', a.id)];
    if (!r[0].error) a.secao = b.secao;
  } else {
    const ordA = a.ordem;
    r = await Promise.all([
      sb.from('camara_linhas').update({ ordem: b.ordem }).eq('id', a.id),
      sb.from('camara_linhas').update({ ordem: ordA }).eq('id', b.id),
    ]);
    if (!r.find(x => x.error)) { a.ordem = b.ordem; b.ordem = ordA; }
  }
  const err = r.find(x => x.error); if (err) { showToast('Não salvou: ' + err.error.message, 'error'); return; }
  _CC.linhas.sort((x, y) => x.ordem - y.ordem);
  _ccRender();
}

async function _ccAdicionar() {
  const nome = (document.getElementById('ccNovoNome').value || '').trim();
  const secao = document.getElementById('ccNovaSec').value;
  if (!nome) return;
  const daSec = _CC.linhas.filter(l => l.secao === secao);
  const ordem = (daSec.length ? Math.max(...daSec.map(l => l.ordem)) : Math.max(0, ..._CC.linhas.map(l => l.ordem))) + 5;
  // Abre espaço: as linhas depois dessa ordem andam 10.
  const depois = _CC.linhas.filter(l => l.ordem >= ordem);
  for (const l of depois) { await sb.from('camara_linhas').update({ ordem: l.ordem + 10 }).eq('id', l.id); }
  const { error } = await sb.from('camara_linhas').insert({ lista: _CC.lista, secao, ordem, nome,
    unidade: _CC.lista === 'hortifruti' ? 'cx' : 'un' });
  if (error) { showToast('Não salvou: ' + error.message, 'error'); return; }
  await _ccCarregar();
}
