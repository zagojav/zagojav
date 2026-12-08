import { writeFileSync, mkdirSync } from "node:fs";

const config = {
  usuario: "zagojav",
  nome: "GUILHERME ZAGO",
  subtitulo: "CIÊNCIA DA COMPUTAÇÃO  ·  SUSTENTAÇÃO N2  ·  DEVOPS & CYBERSECURITY",
  local: "BARUERI, SP",
  coordenadas: "23.51°S  46.87°W",
  terminal: [
    { cmd: "whoami", saida: ["guilherme zago, desenvolvedor, barueri sp"] },
    { cmd: "cat formacao.txt", saida: ["Ciência da Computação, Mackenzie Alphaville (2026 a 2029)", "Técnico em ADS, ETEC Antônio Furlan"] },
    { cmd: "cat trabalho.txt", saida: ["Estagiário de TI, Sustentação N2 @ InterPlayers"] },
    { cmd: "cat objetivo.txt", saida: ["DevOps e Cybersecurity, engenharia de infraestrutura"] },
  ],
  stack: {
    "EM PRODUÇÃO": ["Next.js", "React", "TypeScript", "Node.js", "Firebase", "Supabase", "Tailwind", "Vercel", "Git"],
    "EM ESTUDO": ["Docker", "Linux", "GitHub Actions", "C"],
  },
  destaque: {
    id: "estudos-mack",
    titulo: "Estudos Mack",
    repo: "ponteiro",
    url: "estudos.zagolabs.com.br",
    linhas: [
      "Plataforma de estudos que eu uso na faculdade, por curso",
      "e matéria. Hoje com Algoritmos em C e Análise de Dados,",
      "exercícios corrigidos na hora, simulados e provas antigas.",
    ],
    tags: ["Next.js", "Vercel", "gcc na nuvem", "Multicurso"],
  },
  projetos: [
    { id: "america-nativa", titulo: "América Nativa", status: "EM PRODUÇÃO", repo: "americanativa", linhas: ["Loja virtual de produtos bolivianos", "feita para um cliente real."], tags: ["Nuvemshop", "E-commerce"] },
    { id: "lifeline", titulo: "Lifeline", status: "EM ANDAMENTO", repo: "lifeline", url: "zagojav.github.io/lifeline", linhas: ["Backup e restauração para lojas Shopify,", "com painel em 5 idiomas e cobrança integrada."], tags: ["Shopify App", "SaaS"] },
    { id: "nina", titulo: "Nina", status: "EM ANDAMENTO", repo: "Nina_AssistenteIA", linhas: ["Assistente que conversa com idosos e gera", "relatórios de indícios para curadores."], tags: ["Next.js", "Firebase", "Groq", "PWA"] },
    { id: "finintell", titulo: "Finintell", status: "CONCLUÍDO", repo: "finintell", linhas: ["Aplicação de finanças pessoais", "com análise por IA."], tags: ["React", "Firebase", "Groq"] },
  ],
};

const cor = {
  fundo: "#050807",
  painel: "#0A0F0C",
  grade: "#173F26",
  verde: "#3FB950",
  verdeEscuro: "#238636",
  branco: "#F0F6FC",
  cinza: "#7D8590",
  ambar: "#D29922",
  ambarEscuro: "#5A4410",
};
const mono = "'JetBrains Mono','Fira Code',Consolas,'Courier New',monospace";
const sans = "'Segoe UI','Helvetica Neue',Helvetica,Arial,sans-serif";

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const larguraMono = (texto, tamanho) => texto.length * tamanho * 0.6;

function cantoneiras(l, a, m = 10, t = 18, c = cor.verde) {
  const s = `stroke="${c}" stroke-width="2" fill="none"`;
  return `
  <path d="M${m} ${m + t}V${m}H${m + t}" ${s}/>
  <path d="M${l - m - t} ${m}H${l - m}V${m + t}" ${s}/>
  <path d="M${m} ${a - m - t}V${a - m}H${m + t}" ${s}/>
  <path d="M${l - m - t} ${a - m}H${l - m}V${a - m - t}" ${s}/>`;
}

function fundoGrade(l, a, passo = 28, id = "g") {
  return `
  <defs>
    <pattern id="${id}p" width="${passo}" height="${passo}" patternUnits="userSpaceOnUse">
      <path d="M${passo} 0H0V${passo}" fill="none" stroke="${cor.grade}" stroke-width="1"/>
    </pattern>
    <radialGradient id="${id}r" cx="50%" cy="50%" r="80%">
      <stop offset="0%" stop-color="#fff" stop-opacity="1"/>
      <stop offset="100%" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <mask id="${id}m"><rect width="${l}" height="${a}" fill="url(#${id}r)"/></mask>
  </defs>
  <rect width="${l}" height="${a}" rx="10" fill="${cor.fundo}"/>
  <rect width="${l}" height="${a}" fill="url(#${id}p)" mask="url(#${id}m)"/>`;
}

const svg = (l, a, corpo, rotulo) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${a}" viewBox="0 0 ${l} ${a}" role="img" aria-label="${esc(rotulo)}">${corpo}</svg>\n`;

function tagsSvg(tags, x0, y, corBorda, corTexto) {
  let x = x0;
  return tags.map((t) => {
    const w = larguraMono(t, 12) + 16;
    const r = `<rect x="${x}" y="${y}" width="${w}" height="22" rx="3" fill="none" stroke="${corBorda}"/><text x="${x + 8}" y="${y + 15}" font-family="${mono}" font-size="12" fill="${corTexto}">${esc(t)}</text>`;
    x += w + 8;
    return r;
  }).join("");
}

function pulso(cx, cy, c = cor.verde) {
  return `
  <circle cx="${cx}" cy="${cy}" r="4" fill="${c}"/>
  <circle cx="${cx}" cy="${cy}" r="4" fill="none" stroke="${c}" stroke-width="1.5">
    <animate attributeName="r" values="4;13" dur="1.8s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values=".9;0" dur="1.8s" repeatCount="indefinite"/>
  </circle>`;
}

function cabecalho() {
  const l = 1200, a = 320;
  const larguraNome = config.nome.length * 50;
  return svg(l, a, `
  <style>
    .pisca{animation:p 1.2s steps(1) infinite}
    @keyframes p{50%{opacity:0}}
    .varre{animation:v 6s linear infinite}
    @keyframes v{0%{transform:translateY(-20px)}100%{transform:translateY(340px)}}
    .surge{opacity:0;animation:s .8s ease-out forwards}
    @keyframes s{to{opacity:1}}
    .linha{stroke-dasharray:${larguraNome};stroke-dashoffset:${larguraNome};animation:d 1.6s .6s ease-out forwards}
    @keyframes d{to{stroke-dashoffset:0}}
  </style>
  ${fundoGrade(l, a, 30, "cab")}
  ${cantoneiras(l, a, 14, 26)}
  <text x="44" y="52" font-family="${mono}" font-size="13" fill="${cor.cinza}" letter-spacing="2">SYS://${esc(config.usuario.toUpperCase())}</text>
  <text x="44" y="72" font-family="${mono}" font-size="13" fill="${cor.cinza}" letter-spacing="2">${esc(config.local)}  ${esc(config.coordenadas)}</text>
  <circle class="pisca" cx="${l - 170}" cy="48" r="5" fill="${cor.verde}"/>
  <text x="${l - 156}" y="53" font-family="${mono}" font-size="13" fill="${cor.verde}" letter-spacing="2">ONLINE</text>
  <text x="${l - 44}" y="72" text-anchor="end" font-family="${mono}" font-size="13" fill="${cor.cinza}" letter-spacing="2">BUILD ${new Date().toISOString().slice(0, 10)}</text>
  <text class="surge" x="${l / 2}" y="172" text-anchor="middle" font-family="${sans}" font-weight="700" font-size="78" fill="${cor.branco}" letter-spacing="10">${esc(config.nome)}</text>
  <line class="linha" x1="${(l - larguraNome) / 2}" y1="200" x2="${(l + larguraNome) / 2}" y2="200" stroke="${cor.verde}" stroke-width="2"/>
  <text class="surge" style="animation-delay:1.2s" x="${l / 2}" y="238" text-anchor="middle" font-family="${mono}" font-size="17" fill="${cor.verde}" letter-spacing="3">${esc(config.subtitulo)}</text>
  <text x="44" y="${a - 36}" font-family="${mono}" font-size="12" fill="${cor.verdeEscuro}" letter-spacing="2">GITHUB.COM/ZAGOJAV</text>
  <text x="${l - 44}" y="${a - 36}" text-anchor="end" font-family="${mono}" font-size="12" fill="${cor.verdeEscuro}" letter-spacing="2">FUSO UTC-3  ·  PT-BR / EN</text>
  <rect class="varre" x="0" y="0" width="${l}" height="2" fill="${cor.verde}" opacity=".18"/>
  `, `${config.nome}, ${config.subtitulo}`);
}

function terminal() {
  const l = 900, alturaLinha = 26, topo = 74;
  const linhas = [];
  let tempo = 0.4;
  for (const bloco of config.terminal) {
    linhas.push({ tipo: "cmd", texto: bloco.cmd, inicio: tempo });
    tempo += bloco.cmd.length * 0.05 + 0.3;
    for (const s of bloco.saida) {
      linhas.push({ tipo: "saida", texto: s, inicio: tempo });
      tempo += 0.15;
    }
    tempo += 0.35;
  }
  const a = topo + (linhas.length + 1) * alturaLinha + 30;
  let corpo = "";
  linhas.forEach((ln, i) => {
    const y = topo + i * alturaLinha;
    if (ln.tipo === "cmd") {
      const dur = (ln.texto.length * 0.05).toFixed(2);
      const largura = larguraMono(ln.texto, 15) + 4;
      corpo += `
  <clipPath id="c${i}"><rect x="86" y="${y - 18}" height="24" width="0">
    <animate attributeName="width" from="0" to="${largura}" begin="${ln.inicio}s" dur="${dur}s" fill="freeze" calcMode="discrete" values="${Array.from({ length: ln.texto.length + 1 }, (_, k) => (k * largura / ln.texto.length).toFixed(1)).join(";")}"/>
  </rect></clipPath>
  <text x="40" y="${y}" font-family="${mono}" font-size="15" fill="${cor.verde}" opacity="0">zago<tspan fill="${cor.cinza}">$</tspan>
    <animate attributeName="opacity" to="1" begin="${(ln.inicio - 0.1).toFixed(2)}s" dur=".01s" fill="freeze"/></text>
  <text x="90" y="${y}" font-family="${mono}" font-size="15" fill="${cor.branco}" clip-path="url(#c${i})">${esc(ln.texto)}</text>`;
    } else {
      corpo += `
  <text x="40" y="${y}" font-family="${mono}" font-size="15" fill="${cor.cinza}" opacity="0">${esc(ln.texto)}
    <animate attributeName="opacity" to="1" begin="${ln.inicio.toFixed(2)}s" dur=".2s" fill="freeze"/></text>`;
    }
  });
  const yFinal = topo + linhas.length * alturaLinha;
  corpo += `
  <text x="40" y="${yFinal}" font-family="${mono}" font-size="15" fill="${cor.verde}" opacity="0">zago<tspan fill="${cor.cinza}">$</tspan>
    <animate attributeName="opacity" to="1" begin="${tempo.toFixed(2)}s" dur=".01s" fill="freeze"/></text>
  <rect x="90" y="${yFinal - 15}" width="9" height="18" fill="${cor.verde}" opacity="0">
    <animate attributeName="opacity" values="0;1;0" keyTimes="0;.5;1" calcMode="discrete" begin="${tempo.toFixed(2)}s" dur="1s" repeatCount="indefinite"/></rect>`;

  return svg(l, a, `
  <rect width="${l}" height="${a}" rx="10" fill="${cor.painel}" stroke="${cor.grade}" stroke-width="1.5"/>
  <rect width="${l}" height="38" rx="10" fill="${cor.fundo}"/>
  <rect y="28" width="${l}" height="10" fill="${cor.fundo}"/>
  <line x1="0" y1="38" x2="${l}" y2="38" stroke="${cor.grade}"/>
  <rect x="18" y="14" width="10" height="10" fill="${cor.verde}"/>
  <text x="40" y="24" font-family="${mono}" font-size="12" fill="${cor.cinza}" letter-spacing="1">${esc(config.usuario)}@perfil: ~</text>
  <text x="${l - 18}" y="24" text-anchor="end" font-family="${mono}" font-size="12" fill="${cor.verdeEscuro}" letter-spacing="1">bash  ·  utf-8</text>
  ${corpo}`, "Terminal com informações sobre Guilherme Zago");
}

function stack() {
  const l = 900, tam = 14, altChip = 32, espaco = 10;
  let y = 30, corpo = "", indice = 0;
  for (const [grupo, itens] of Object.entries(config.stack)) {
    const destaque = grupo === "EM PRODUÇÃO";
    corpo += `<text x="30" y="${y + 6}" font-family="${mono}" font-size="12" fill="${destaque ? cor.verde : cor.ambar}" letter-spacing="2">// ${esc(grupo)}</text>`;
    y += 22;
    let x = 30;
    for (const item of itens) {
      const w = larguraMono(item, tam) + 28;
      if (x + w > l - 30) { x = 30; y += altChip + espaco; }
      const atraso = (indice * 0.08).toFixed(2);
      corpo += `
  <g opacity="0"><animate attributeName="opacity" to="1" begin="${atraso}s" dur=".3s" fill="freeze"/>
    <rect x="${x}" y="${y}" width="${w}" height="${altChip}" rx="4" fill="${cor.fundo}" stroke="${destaque ? cor.verdeEscuro : cor.ambarEscuro}"/>
    <rect x="${x}" y="${y}" width="3" height="${altChip}" fill="${destaque ? cor.verde : cor.ambar}"/>
    <text x="${x + 15}" y="${y + 21}" font-family="${mono}" font-size="${tam}" fill="${cor.branco}">${esc(item)}</text>
  </g>`;
      x += w + espaco;
      indice++;
    }
    y += altChip + 30;
  }
  const a = y - 4;
  return svg(l, a, `<rect width="${l}" height="${a}" rx="10" fill="${cor.painel}" stroke="${cor.grade}" stroke-width="1.5"/>${corpo}`, "Tecnologias que Guilherme Zago usa e estuda");
}

function destaque(p) {
  const l = 900, a = 290;
  const ciclo = 9;
  const px = 540, py = 56, pw = 330, ph = 206;

  const saidaConsole = [
    { t: "$ estudos --curso computacao", c: cor.branco, em: 0.04 },
    { t: "> Algoritmos e Programação II", c: cor.cinza, em: 0.14 },
    { t: "> Análise de Dados e IA", c: cor.cinza, em: 0.22 },
    { t: "$ gcc main.c -o main", c: cor.branco, em: 0.34 },
    { t: "✓ 0 erros, 0 avisos", c: cor.verde, em: 0.46 },
    { t: "✓ exercício aprovado", c: cor.ambar, em: 0.56 },
  ];
  let linhasConsole = "";
  saidaConsole.forEach((ln, i) => {
    linhasConsole += `
  <text x="${px + 18}" y="${py + 62 + i * 22}" font-family="${mono}" font-size="13" fill="${ln.c}" opacity="0">${esc(ln.t)}
    <animate attributeName="opacity" values="0;1;0" keyTimes="0;${ln.em};.94" calcMode="discrete" dur="${ciclo}s" repeatCount="indefinite"/></text>`;
  });

  const wBarra = pw - 36;
  const urlLarg = larguraMono(p.url, 14);

  return svg(l, a, `
  <style>
    .borda{animation:b 7s linear infinite}
    @keyframes b{to{stroke-dashoffset:-100}}
    .cursor{animation:c 1s steps(1) infinite}
    @keyframes c{50%{opacity:0}}
  </style>
  ${fundoGrade(l, a, 24, "dq")}
  <rect x="1" y="1" width="${l - 2}" height="${a - 2}" rx="10" fill="none" stroke="${cor.ambarEscuro}" stroke-width="1.5"/>
  <rect class="borda" x="1" y="1" width="${l - 2}" height="${a - 2}" rx="10" fill="none" stroke="${cor.ambar}" stroke-width="2" pathLength="100" stroke-dasharray="14 36"/>
  ${cantoneiras(l, a, 8, 16, cor.ambar)}

  <text x="30" y="38" font-family="${mono}" font-size="12" fill="${cor.ambar}" letter-spacing="3">// PROJETO EM DESTAQUE</text>
  ${pulso(l - 226, 33)}
  <text x="${l - 212}" y="38" font-family="${mono}" font-size="12" fill="${cor.verde}" letter-spacing="2">NO AR  ·  EM USO REAL</text>

  <rect x="30" y="56" width="480" height="32" rx="4" fill="${cor.fundo}" stroke="${cor.grade}"/>
  <rect x="42" y="70" width="10" height="8" rx="1" fill="${cor.verde}"/>
  <path d="M44 70v-3a3 3 0 0 1 6 0v3" fill="none" stroke="${cor.verde}" stroke-width="1.6"/>
  <text x="62" y="77" font-family="${mono}" font-size="14" fill="${cor.cinza}">https://</text>
  <clipPath id="dqu"><rect x="129" y="60" height="24" width="0">
    <animate attributeName="width" values="0;${urlLarg + 4}" dur="1.4s" begin=".4s" fill="freeze"/>
  </rect></clipPath>
  <text x="130" y="77" font-family="${mono}" font-size="14" fill="${cor.branco}" clip-path="url(#dqu)">${esc(p.url)}</text>
  <rect class="cursor" x="${132 + urlLarg}" y="65" width="8" height="15" fill="${cor.ambar}"/>
  <text x="496" y="77" text-anchor="end" font-family="${mono}" font-size="13" fill="${cor.ambar}">↗</text>

  <text x="30" y="136" font-family="${sans}" font-weight="700" font-size="36" fill="${cor.branco}">${esc(p.titulo)}</text>
  <text x="510" y="136" text-anchor="end" font-family="${mono}" font-size="12" fill="${cor.cinza}">repo/${esc(p.repo)}</text>
  ${p.linhas.map((t, i) => `<text x="30" y="${170 + i * 22}" font-family="${sans}" font-size="15" fill="${cor.cinza}">${esc(t)}</text>`).join("")}
  ${tagsSvg(p.tags, 30, 238, cor.ambarEscuro, cor.ambar)}

  <rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="6" fill="${cor.fundo}" stroke="${cor.grade}"/>
  <line x1="${px}" y1="${py + 28}" x2="${px + pw}" y2="${py + 28}" stroke="${cor.grade}"/>
  <rect x="${px + 14}" y="${py + 10}" width="8" height="8" fill="${cor.ambar}"/>
  <text x="${px + 30}" y="${py + 18}" font-family="${mono}" font-size="11" fill="${cor.cinza}" letter-spacing="1">sessão de estudo  ·  ao vivo</text>
  ${linhasConsole}
  <rect x="${px + 18}" y="${py + ph - 22}" width="${wBarra}" height="6" rx="2" fill="${cor.grade}"/>
  <rect x="${px + 18}" y="${py + ph - 22}" width="0" height="6" rx="2" fill="${cor.ambar}">
    <animate attributeName="width" values="0;0;${wBarra};${wBarra};0" keyTimes="0;.04;.6;.94;1" dur="${ciclo}s" repeatCount="indefinite"/>
  </rect>
  `, `${p.titulo}, projeto em destaque: ${p.linhas.join(" ")} Disponível em ${p.url}`);
}

function cartao(p) {
  const l = 440, a = 190;
  const corStatus = p.status === "EM PRODUÇÃO" ? cor.verde : p.status === "EM ANDAMENTO" ? cor.ambar : cor.cinza;
  const wStatus = larguraMono(p.status, 11) + 20;
  const link = p.url
    ? `${pulso(30, 124)}<text x="44" y="129" font-family="${mono}" font-size="12" fill="${cor.verde}">${esc(p.url)}  ↗</text>`
    : `<text x="24" y="129" font-family="${mono}" font-size="12" fill="${cor.cinza}">&gt; github.com/${esc(config.usuario)}/${esc(p.repo)}</text>`;
  return svg(l, a, `
  <style>.varre{animation:v 4s ease-in-out infinite}@keyframes v{0%{transform:translateX(-120px)}100%{transform:translateX(560px)}}</style>
  <defs><linearGradient id="f"><stop offset="0" stop-color="${cor.verde}" stop-opacity="0"/><stop offset=".5" stop-color="${cor.verde}" stop-opacity=".08"/><stop offset="1" stop-color="${cor.verde}" stop-opacity="0"/></linearGradient>
  <clipPath id="k"><rect width="${l}" height="${a}" rx="10"/></clipPath></defs>
  <rect width="${l}" height="${a}" rx="10" fill="${cor.painel}" stroke="${cor.grade}" stroke-width="1.5"/>
  <g clip-path="url(#k)"><rect class="varre" width="120" height="${a}" fill="url(#f)"/></g>
  ${cantoneiras(l, a, 6, 12)}
  <text x="24" y="44" font-family="${sans}" font-weight="700" font-size="22" fill="${cor.branco}">${esc(p.titulo)}</text>
  <rect x="${l - 24 - wStatus}" y="26" width="${wStatus}" height="22" rx="3" fill="none" stroke="${corStatus}"/>
  <text x="${l - 24 - wStatus / 2}" y="41" text-anchor="middle" font-family="${mono}" font-size="11" fill="${corStatus}" letter-spacing="1">${esc(p.status)}</text>
  <text x="24" y="78" font-family="${sans}" font-size="15" fill="${cor.cinza}">${esc(p.linhas[0])}</text>
  <text x="24" y="100" font-family="${sans}" font-size="15" fill="${cor.cinza}">${esc(p.linhas[1] || "")}</text>
  ${link}
  ${tagsSvg(p.tags, 24, 148, cor.verdeEscuro, cor.verde)}`, `${p.titulo}: ${p.linhas.join(" ")}`);
}

async function buscarDados() {
  const token = process.env.GITHUB_TOKEN;
  if (!token || process.argv.includes("--exemplo")) return dadosExemplo();
  const consulta = `query($u:String!){user(login:$u){
    contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{contributionCount date}}}}
    repositories(ownerAffiliations:OWNER,isFork:false,first:100,privacy:PUBLIC){totalCount nodes{stargazerCount languages(first:10,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}}}}`;
  const r = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: consulta, variables: { u: config.usuario } }),
  });
  const json = await r.json();
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  const u = json.data.user;
  const linguagens = {};
  let estrelas = 0;
  for (const repo of u.repositories.nodes) {
    estrelas += repo.stargazerCount;
    for (const e of repo.languages.edges) linguagens[e.node.name] = (linguagens[e.node.name] || 0) + e.size;
  }
  const cal = u.contributionsCollection.contributionCalendar;
  return {
    total: cal.totalContributions,
    repos: u.repositories.totalCount,
    estrelas,
    linguagens,
    semanas: cal.weeks.map((w) => w.contributionDays.map((d) => d.contributionCount)),
  };
}

function dadosExemplo() {
  const semanas = Array.from({ length: 53 }, (_, i) => Array.from({ length: 7 }, (_, j) => Math.max(0, Math.round(Math.sin(i * 0.4 + j) * 4 + (i > 30 ? 4 : 1) - Math.random() * 3))));
  return { total: 642, repos: 18, estrelas: 7, linguagens: { TypeScript: 900, JavaScript: 400, CSS: 200, C: 150, HTML: 80 }, semanas };
}

function atividade(d) {
  const l = 900, a = 300;
  const metricas = [["CONTRIBUIÇÕES NO ANO", d.total], ["REPOSITÓRIOS PÚBLICOS", d.repos], ["ESTRELAS", d.estrelas]];
  let corpo = metricas.map(([rot, val], i) => {
    const x = 30 + i * 200;
    return `<text x="${x}" y="40" font-family="${mono}" font-size="11" fill="${cor.cinza}" letter-spacing="2">${rot}</text>
    <text x="${x}" y="78" font-family="${sans}" font-weight="700" font-size="34" fill="${cor.branco}">${val}</text>`;
  }).join("");

  const semanas = d.semanas.slice(-26);
  const max = Math.max(1, ...semanas.flat());
  const tons = [cor.grade, "#0E4429", "#006D32", "#26A641", cor.verde];
  const q = 13, gap = 3, x0 = 30, y0 = 112;
  semanas.forEach((sem, i) => {
    sem.forEach((n, j) => {
      const nivel = n === 0 ? 0 : Math.min(4, Math.ceil((n / max) * 4));
      corpo += `<rect x="${x0 + i * (q + gap)}" y="${y0 + j * (q + gap)}" width="${q}" height="${q}" rx="2" fill="${tons[nivel]}" opacity="0"><animate attributeName="opacity" to="1" begin="${(i * 0.04).toFixed(2)}s" dur=".25s" fill="freeze"/></rect>`;
    });
  });
  corpo += `<text x="${x0}" y="${y0 + 7 * (q + gap) + 22}" font-family="${mono}" font-size="11" fill="${cor.cinza}" letter-spacing="2">ÚLTIMAS 26 SEMANAS</text>`;

  const totalBytes = Object.values(d.linguagens).reduce((s, v) => s + v, 0) || 1;
  const top = Object.entries(d.linguagens).sort((x, y) => y[1] - x[1]).slice(0, 5);
  const xl = 480, wBarra = 225;
  corpo += `<text x="${xl}" y="112" font-family="${mono}" font-size="11" fill="${cor.cinza}" letter-spacing="2">LINGUAGENS</text>`;
  top.forEach(([nome, bytes], i) => {
    const pct = (bytes / totalBytes) * 100;
    const y = 138 + i * 28;
    const w = Math.max(4, (pct / 100) * wBarra);
    corpo += `<text x="${xl}" y="${y + 4}" font-family="${mono}" font-size="13" fill="${cor.branco}">${esc(nome)}</text>
    <rect x="${xl + 110}" y="${y - 7}" width="${wBarra}" height="8" rx="2" fill="${cor.grade}"/>
    <rect x="${xl + 110}" y="${y - 7}" width="0" height="8" rx="2" fill="${i === 0 ? cor.verde : cor.verdeEscuro}"><animate attributeName="width" to="${w.toFixed(1)}" begin="${(0.3 + i * 0.15).toFixed(2)}s" dur=".9s" fill="freeze"/></rect>
    <text x="${l - 30}" y="${y + 4}" text-anchor="end" font-family="${mono}" font-size="12" fill="${cor.cinza}">${pct.toFixed(1)}%</text>`;
  });
  corpo += `<text x="${l - 30}" y="${a - 18}" text-anchor="end" font-family="${mono}" font-size="11" fill="${cor.verdeEscuro}" letter-spacing="1">atualizado em ${new Date().toISOString().slice(0, 10)} via GitHub Actions</text>`;

  return svg(l, a, `<rect width="${l}" height="${a}" rx="10" fill="${cor.painel}" stroke="${cor.grade}" stroke-width="1.5"/>${corpo}`, `Atividade no GitHub: ${d.total} contribuições no último ano`);
}

function rodape() {
  const l = 1200, a = 70;
  return svg(l, a, `
  <style>.pisca{animation:p 1.2s steps(1) infinite}@keyframes p{50%{opacity:0}}</style>
  <rect width="${l}" height="${a}" rx="10" fill="${cor.fundo}"/>
  <line x1="40" y1="35" x2="${l / 2 - 170}" y2="35" stroke="${cor.grade}"/>
  <line x1="${l / 2 + 170}" y1="35" x2="${l - 40}" y2="35" stroke="${cor.grade}"/>
  <text x="${l / 2}" y="40" text-anchor="middle" font-family="${mono}" font-size="13" fill="${cor.cinza}" letter-spacing="3">FIM DA TRANSMISSÃO<tspan class="pisca" fill="${cor.verde}"> _</tspan></text>`, "Rodapé");
}

mkdirSync("assets", { recursive: true });
const salvar = (nome, conteudo) => { writeFileSync(`assets/${nome}`, conteudo); console.log("gerado", nome); };

salvar("cabecalho.svg", cabecalho());
salvar("terminal.svg", terminal());
salvar("stack.svg", stack());
salvar(`destaque-${config.destaque.id}.svg`, destaque(config.destaque));
for (const p of config.projetos) salvar(`projeto-${p.id}.svg`, cartao(p));
salvar("rodape.svg", rodape());
try {
  salvar("atividade.svg", atividade(await buscarDados()));
} catch (e) {
  console.error("Falha ao buscar dados, atividade.svg não foi alterado:", e.message);
}
