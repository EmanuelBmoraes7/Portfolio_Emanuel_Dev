/* ============================================================================
 * NEON GRID — Portfólio de Emanuel Borges Moraes
 * Script principal (JavaScript vanilla, ES6+)
 * ----------------------------------------------------------------------------
 * Organização:
 *   1. Constantes e paleta            — cores, WhatsApp, helper esc()
 *   2. i18n                           — dicionário EN/PT e função t()
 *   3. Dados                          — SKILLS, PROJECTS, JOURNEY, CERTS
 *   4. Boot & fundo                   — sequência de boot, Matrix, cursor
 *   5. Render                         — monta seções a partir dos dados
 *   6. Interações                     — modal, contato, navegação, idioma
 *   7. Three.js                       — holograma WebGL do hero
 *
 * Para atualizar conteúdo, edite os objetos da seção 3 (Dados).
 * ========================================================================== */

const C={cyan:"#38bdf8",magenta:"#2563eb",purple:"#3b82f6",lime:"#22d3ee",pink:"#1e6fff",dim:"#5f7a86",muted:"#8aacb8"};
const WHATSAPP="5563999570506";
const esc=s=>(s||"").replace(/[<>&]/g,m=>({"<":"&lt;",">":"&gt;","&":"&amp;"}[m]));

/* ============ i18n ============ */
const I18N={
  en:{
    enter:"⛧ ENTER THE GRID ⛧",status:"SYSTEM ONLINE · PALMAS_TO // BR",
    nav_home:"HOME",nav_about:"ABOUT",nav_projects:"PROJECTS",nav_journey:"JOURNEY",nav_certs:"CERTS",nav_contact:"CONTACT",
    cta_projects:"View Projects",cta_cv:"⬇ Download CV",cta_contact:"Contact",
    m_projects:"PROJECTS",m_certs:"CERTIFICATIONS",m_grad:"GRADUATION",
    ab_eyebrow:"01 · About",ab_title:'Complex problems into <span class="a">clean</span>, <span class="b">tested</span> code.',
    ab_p1:"I'm a Software Engineering student and <b>Development Intern at ATI</b> (State of Tocantins IT Agency), where I build <b>REST APIs with FastAPI</b> and Python automations over public data at state scale.",
    ab_p2:"I work with <b>PostgreSQL, Docker and automated tests (BDD/TDD)</b> integrated into CI/CD, plus applied data structures — binary trees, simulations and recommendation systems. I turn complex problems into <b>readable, tested and maintainable code</b>.",
    pr_eyebrow:"02 · Mission archive",pr_title:'Featured <span class="a">projects</span>.',
    pr_lead:"REST APIs, data automation and applied data structures. Click any card for the full dossier.",
    jr_eyebrow:"03 · Journey",jr_title:'Experience & <span class="b">Education</span>.',
    ce_eyebrow:"04 · Credentials",ce_title:"Certifications.",
    co_eyebrow:"05 · Transmission",co_title:'Let\'s <span class="a">connect</span>.',
    co_lead:"Open to internships, projects and collaborations. Send a message straight to my WhatsApp.",
    co_send:"Send via WhatsApp →",ph_name:"Your name",ph_msg:"Your message...",
    nw_cat:"Networks · AWS Cloud",dz_flow:"How it works",dz_feats:"Highlights",dz_run:"How to run",nw_title:"Cloud networking on AWS",
    nw_lead:"Final project for the Networks course: a news portal on three EC2 machines (database, reverse proxy and application) in the same VPC, talking only over private IPs and exposed to the internet through HTTPS alone.",
    nw_dec:"Technical decisions",nw_shot:"The portal live on the 3-VM infrastructure.",
    nw_note:"The whole infrastructure is provisioned by a single script in AWS CloudShell, with no containers, and a second script removes everything to stop billing.",
    nw_repo:"Code on GitHub ↗",nw_guide:"Step-by-step guide ↗",nw_inbound:"Inbound",
    foot_by:"Developed by",foot_hint:"psst — try",coding:"coding",
    filt_all:"All",
    live:"● LIVE",open_dossier:"> open dossier",view_live:"View live ↗",view_repo:"Code on GitHub ↗",private_repo:"Private repository",
    st_available:"Available"
  },
  pt:{
    enter:"⛧ ENTRAR NA GRID ⛧",status:"SISTEMA ONLINE · PALMAS_TO // BR",
    nav_home:"INÍCIO",nav_about:"SOBRE",nav_projects:"PROJETOS",nav_journey:"TRAJETÓRIA",nav_certs:"CERTIFICAÇÕES",nav_contact:"CONTATO",
    cta_projects:"Ver Projetos",cta_cv:"⬇ Baixar CV",cta_contact:"Contato",
    m_projects:"PROJETOS",m_certs:"CERTIFICAÇÕES",m_grad:"FORMATURA",
    ab_eyebrow:"01 · Sobre",ab_title:'Problemas complexos em código <span class="a">limpo</span> e <span class="b">testado</span>.',
    ab_p1:"Sou estudante de Engenharia de Software e <b>estagiário de desenvolvimento na ATI</b> (Agência de Tecnologia da Informação do Tocantins), onde construo <b>APIs REST em FastAPI</b> e automações em Python sobre dados públicos em escala estadual.",
    ab_p2:"Trabalho com <b>PostgreSQL, Docker e testes automatizados (BDD/TDD)</b> integrados a CI/CD, além de estruturas de dados aplicadas — árvores binárias, simulações e sistemas de recomendação. Transformo problemas complexos em <b>código legível, testado e fácil de manter</b>.",
    pr_eyebrow:"02 · Arquivo de missões",pr_title:'Projetos em <span class="a">destaque</span>.',
    pr_lead:"APIs REST, automação de dados e estruturas de dados aplicadas. Clique num card para o dossiê completo.",
    jr_eyebrow:"03 · Trajetória",jr_title:'Experiência & <span class="b">Educação</span>.',
    ce_eyebrow:"04 · Credenciais",ce_title:"Certificações.",
    co_eyebrow:"05 · Transmissão",co_title:'Vamos <span class="a">conectar</span>.',
    co_lead:"Aberto a estágios, projetos e colaborações. Envie uma mensagem direto pro meu WhatsApp.",
    co_send:"Enviar via WhatsApp →",ph_name:"Seu nome",ph_msg:"Sua mensagem...",
    nw_cat:"Redes · Nuvem AWS",dz_flow:"Como funciona",dz_feats:"Destaques",dz_run:"Como rodar",nw_title:"Redes em nuvem na AWS",
    nw_lead:"Projeto final da disciplina de Redes: um portal de notícias em três máquinas EC2 (banco de dados, proxy reverso e aplicação) na mesma VPC, conversando só por IP privado e exposto à internet apenas por HTTPS.",
    nw_dec:"Decisões técnicas",nw_shot:"O portal no ar sobre a infraestrutura de 3 VMs.",
    nw_note:"Toda a infraestrutura sobe com um único script no AWS CloudShell, sem containers, e um segundo script remove tudo para parar a cobrança.",
    nw_repo:"Código no GitHub ↗",nw_guide:"Passo a passo ↗",nw_inbound:"Entrada",
    foot_by:"Desenvolvido por",foot_hint:"psst — experimente",coding:"codando",
    filt_all:"Todos",
    live:"● LIVE",open_dossier:"> abrir dossiê",view_live:"Ver ao vivo ↗",view_repo:"Código no GitHub ↗",private_repo:"Repositório privado",
    st_available:"Disponível"
  }
};
let LANG="en";
function t(k){return (I18N[LANG][k]!==undefined?I18N[LANG][k]:I18N.en[k])||k;}

/* ============ DADOS ============ */
const SKILLS=["Python","FastAPI","PostgreSQL","Docker","AWS","REST APIs","Pydantic","JWT","Clean Architecture","pytest / BDD","Playwright","Git & CI/CD","React","TypeScript"];

const PROJECTS=[
  {type:"Backend",accent:C.pink,live:false,dz:"rotina",repo:"https://github.com/EmanuelBmoraes7/rotina-plus",demo:null,
   stack:["FastAPI","SQLite","WhatsApp","Google Calendar"],
   cat:{en:"Full-stack · Productivity",pt:"Full-stack · Produtividade"},
   name:{en:"Rotina+ (Routine Planner)",pt:"Rotina+ (Planejador de Rotina)"},
   desc:{en:"Paste the month's commitments and get a day-by-day, hour-by-hour routine, with WhatsApp alerts and calendar sync.",pt:"Cole os compromissos do mês e receba a rotina dia a dia, hora a hora, com avisos no WhatsApp e sincronização com o calendário."},
   detail:{en:"A routine planner: you paste the month's events, fixed routines and tasks with deadlines in plain text, and the app builds the schedule day by day, hour by hour. Tasks are fitted into free slots automatically, alerts go out on WhatsApp before each block ends, and the plan syncs with Google Calendar or exports as .ics.",pt:"Um planejador de rotina: você cola em texto simples os eventos do mês, as rotinas fixas e as tarefas com prazo, e o app monta a agenda dia a dia, hora a hora. As tarefas são encaixadas sozinhas nos horários livres, os avisos chegam no WhatsApp antes de cada bloco acabar, e a rotina sincroniza com o Google Agenda ou sai em .ics."}},
  {type:"Cloud",accent:C.lime,live:false,net:true,repo:"https://github.com/EmanuelBmoraes7/projeto-redes-aws",demo:null,
   stack:["AWS EC2","VPC","Nginx + TLS","PostgreSQL"],
   cat:{en:"Networks · AWS Cloud",pt:"Redes · Nuvem AWS"},
   name:{en:"News Portal on AWS (3 VMs)",pt:"Portal de Notícias na AWS (3 VMs)"},
   desc:{en:"Networks final project: proxy, app and database on 3 EC2 VMs in one VPC, HTTPS only, chained Security Groups.",pt:"Projeto final de Redes: proxy, aplicação e banco em 3 VMs EC2 na mesma VPC, só HTTPS, Security Groups encadeados."},
   detail:{en:"",pt:""}},
  {type:"Backend",accent:C.cyan,live:false,dz:"weather",repo:"https://github.com/EmanuelBmoraes7/api-previsao-tempo",demo:null,
   stack:["FastAPI","pytest","Docker","GitHub Actions"],
   cat:{en:"Backend · API",pt:"Backend · API"},
   name:{en:"Weather Forecast API",pt:"API de Previsão do Tempo"},
   desc:{en:"REST API with PostgreSQL, unit, E2E and mutation tests, and a CI pipeline running on every push.",pt:"API REST com PostgreSQL, testes unitários, E2E e de mutação, e pipeline de CI a cada push."},
   detail:{en:"A REST API that fetches the current weather in Palmas (TO) from Open-Meteo and stores each reading in PostgreSQL. Covered by unit, end-to-end and mutation tests, with a GitHub Actions pipeline that runs the suite on every push.",pt:"API REST que busca o clima atual de Palmas (TO) na Open-Meteo e guarda cada leitura no PostgreSQL. Tem testes unitários, end-to-end e de mutação, com um pipeline no GitHub Actions que roda a suíte a cada push."}},
  {type:"AI",accent:C.purple,live:false,dz:"llm",repo:"https://github.com/EmanuelBmoraes7/LLMlocal_com_chat_e_FastAPI",demo:null,
   stack:["Python","FastAPI","Ollama","LLM"],
   cat:{en:"AI · LLM",pt:"IA · LLM"},
   name:{en:"Local LLM Chat",pt:"Chat com LLM Local"},
   desc:{en:"Chat app wired to a language model running locally via Ollama, with a layered backend.",pt:"App de chat integrado a um modelo de linguagem executado localmente via Ollama, com backend em camadas."},
   detail:{en:"A chat application connected to a large language model running fully locally through Ollama. Structured, layered FastAPI backend — a hands-on exploration of integrating LLMs into real applications without relying on external APIs.",pt:"Aplicação de chat conectada a um modelo de linguagem rodando 100% localmente via Ollama. Backend em FastAPI estruturado em camadas — uma exploração prática de como integrar LLMs em aplicações reais sem depender de APIs externas."}},
  {type:"Game",accent:C.magenta,live:false,dz:"game",private:true,repo:null,demo:null,
   stack:["Java","JGames2D","AWT/Swing","2D Game"],
   cat:{en:"Java · 2D Game (collab)",pt:"Java · Jogo 2D (colab)"},
   name:{en:"MakeMeDev",pt:"MakeMeDev"},
   desc:{en:"2D game that teaches programming, built in pure Java on the JGames2D engine. One of 2 contributors, 117+ commits.",pt:"Jogo 2D que ensina programação, feito em Java puro sobre o motor JGames2D. Um dos 2 contribuidores, 117+ commits."},
   detail:{en:"A 2D game designed to teach programming, built in pure Java (AWT/Swing) on top of the JGames2D engine. I'm one of two contributors on a repository with 117+ commits — working on scenes, game logic, level editing and the distributable jar build. Structured with a real game architecture (engine, images, sounds, tools). Private repo — code and full walkthrough available on request.",pt:"Um jogo 2D criado para ensinar programação, feito em Java puro (AWT/Swing) sobre o motor JGames2D. Sou um dos dois contribuidores em um repositório com mais de 117 commits — atuando em cenas, lógica de jogo, edição de fases e no build do jar distribuível. Estruturado com arquitetura real de jogo (motor, imagens, sons, ferramentas). Repositório privado — código e demonstração completa disponíveis mediante solicitação."}},
  {type:"Backend",accent:C.pink,live:true,dz:"fiat",repo:"https://github.com/EmanuelBmoraes7/LandingPage-da-Fiat",demo:"https://autoviasitefinal.netlify.app/",
   stack:["FastAPI","Clean Arch","Behave","NLP"],
   cat:{en:"Full-stack · Chatbot",pt:"Full-stack · Chatbot"},
   name:{en:"Fiat Dealership + Chatbot",pt:"Concessionária Fiat + Chatbot"},
   desc:{en:"Published institutional landing page + a layered conversational backend with NLP built on the standard library only, and BDD integration tests.",pt:"Landing page institucional publicada + backend conversacional em camadas, com NLP feito só com a biblioteca padrão e testes de integração em BDD."},
   detail:{en:"A real dealership project: a published institutional landing page plus a conversational backend structured in clean architecture. The NLP intent layer was built using only Python's standard library, and the whole thing is covered by BDD integration tests with Behave.",pt:"Projeto de uma concessionária real: landing page institucional publicada mais um backend conversacional estruturado em Clean Architecture. A camada de NLP foi construída usando apenas a biblioteca padrão do Python, e tudo é coberto por testes de integração em BDD com Behave."}},
  {type:"DSA",accent:C.magenta,live:false,dz:"ucl",repo:"https://github.com/EmanuelBmoraes7/Arvore-playoff-championsleague",demo:null,
   stack:["Python","Binary Tree","DSA"],
   cat:{en:"Python · Binary Tree",pt:"Python · Árvore Binária"},
   name:{en:"Champions League Bracket",pt:"Mata-Mata da Champions League"},
   desc:{en:"Knockout bracket simulator modeled with a binary tree, walking through the ties to the champion.",pt:"Simulador de chaveamento eliminatório modelado com árvore binária, percorrendo os confrontos até o campeão."},
   detail:{en:"A knockout-stage simulator where each tie is a node in a binary tree. The tree models the full bracket and the simulation traverses the matchups until it crowns a champion — a tangible way to show tree construction and traversal.",pt:"Simulador de fase eliminatória onde cada confronto é um nó de uma árvore binária. A árvore modela o chaveamento completo e a simulação percorre os confrontos até coroar um campeão — uma forma tangível de mostrar construção e travessia de árvores."}},
  {type:"DSA",accent:C.cyan,live:false,dz:"phone",repo:"https://github.com/EmanuelBmoraes7/Lista-telefonica",demo:null,
   stack:["Python","ArrayList","DSA"],
   cat:{en:"Python · Data Structures",pt:"Python · Estruturas de Dados"},
   name:{en:"Phone Book (ArrayList)",pt:"Lista Telefônica (ArrayList)"},
   desc:{en:"Interactive phone book built on a custom ArrayList implemented from scratch in Python.",pt:"Lista telefônica interativa construída sobre uma ArrayList própria, implementada do zero em Python."},
   detail:{en:"An interactive phone book where the underlying ArrayList was implemented from scratch in Python, with dynamic resizing. Add, search, list and remove contacts — a hands-on data structures exercise.",pt:"Lista telefônica interativa onde a ArrayList por baixo foi implementada do zero em Python, com redimensionamento dinâmico. Adicionar, buscar, listar e remover contatos — um exercício prático de estruturas de dados."}},
  {type:"Backend",accent:C.purple,live:false,dz:"fastapi",repo:"https://github.com/EmanuelBmoraes7/FastAPI",demo:null,
   stack:["Python","FastAPI","REST"],
   cat:{en:"Backend · Python",pt:"Backend · Python"},
   name:{en:"FastAPI Studies",pt:"Estudos com FastAPI"},
   desc:{en:"Hands-on repository exploring FastAPI: routes, validation and REST API fundamentals in Python.",pt:"Repositório prático explorando FastAPI: rotas, validação e fundamentos de APIs REST em Python."},
   detail:{en:"A study and practice repository focused on FastAPI — building routes, handling request validation and structuring REST endpoints. The foundation behind the more complete backends in this portfolio.",pt:"Repositório de estudo e prática focado em FastAPI — construção de rotas, validação de requisições e estruturação de endpoints REST. A base por trás dos backends mais completos deste portfólio."}},
  {type:"Web",accent:C.cyan,live:true,dz:"news",repo:"https://github.com/EmanuelBmoraes7/Projeto-Portal-de-noticias",demo:"https://emanuelbmoraes7.github.io/Projeto-Portal-de-noticias/",
   stack:["HTML","CSS","JavaScript"],
   cat:{en:"Web · Front-end",pt:"Web · Front-end"},
   name:{en:"News Portal",pt:"Portal de Notícias"},
   desc:{en:"Responsive news portal with a modern layout, published and live.",pt:"Portal de notícias responsivo com layout moderno, publicado e no ar."},
   detail:{en:"A responsive news portal with organized headlines and a modern layout. Focus on semantic structure and responsiveness across screens.",pt:"Portal de notícias responsivo com manchetes organizadas e layout moderno. Foco em estrutura semântica e responsividade em várias telas."}},
  {type:"Web",accent:C.magenta,live:true,dz:"travel",repo:"https://github.com/EmanuelBmoraes7/Projeto-Travelgram",demo:"https://emanuelbmoraes7.github.io/Projeto-Travelgram/",
   stack:["HTML","CSS","JavaScript"],
   cat:{en:"Web · Front-end",pt:"Web · Front-end"},
   name:{en:"Travelgram",pt:"Travelgram"},
   desc:{en:"Social-style travel page with a visual feed, published and live.",pt:"Página de viagens estilo rede social com feed visual, publicada e no ar."},
   detail:{en:"A travel page inspired by social networks, with a photo feed and an attractive visual layout. A front-end and responsiveness practice project — published and live.",pt:"Página de viagens inspirada em redes sociais, com feed de fotos e layout visual atraente. Projeto de prática de front-end e responsividade — publicado e no ar."}},
  {type:"Web",accent:C.lime,live:true,dz:"recipe",repo:"https://github.com/EmanuelBmoraes7/Projeto-Pagina-de-receita",demo:"https://emanuelbmoraes7.github.io/Projeto-Pagina-de-receita/",
   stack:["HTML","CSS","JavaScript"],
   cat:{en:"Web · Front-end",pt:"Web · Front-end"},
   name:{en:"Recipe Page",pt:"Página de Receita"},
   desc:{en:"Culinary recipe page with a clean, responsive layout, published and live.",pt:"Página de receita culinária com layout limpo e responsivo, publicada e no ar."},
   detail:{en:"A responsive recipe page with an organized presentation of ingredients and preparation steps. A clean front-end layout — published and live.",pt:"Página de receita responsiva com apresentação organizada de ingredientes e modo de preparo. Layout de front-end limpo — publicada e no ar."}},
  {type:"Web",accent:C.pink,live:false,dz:"form",repo:"https://github.com/EmanuelBmoraes7/Formulario-de-matricula",demo:null,
   stack:["HTML","CSS"],
   cat:{en:"Web · Front-end",pt:"Web · Front-end"},
   name:{en:"Enrollment Form",pt:"Formulário de Matrícula"},
   desc:{en:"Enrollment form with organized fields, basic validation and a clean layout in HTML/CSS.",pt:"Formulário de matrícula com campos organizados, validação básica e layout limpo em HTML/CSS."},
   detail:{en:"An enrollment form with well-organized fields, basic validation and a clean visual layout. A practice project on forms and usability in front-end.",pt:"Formulário de matrícula com campos bem organizados, validação básica e layout visual limpo. Projeto de prática de formulários e usabilidade em front-end."}},
  {type:"Other",accent:C.purple,live:false,dz:"poo",repo:"https://github.com/EmanuelBmoraes7/poo-strategy-futebol",demo:null,
   stack:["Python","OOP","Strategy","ABC"],
   cat:{en:"Python · Design Patterns",pt:"Python · Design Patterns"},
   name:{en:"Football Simulator (Strategy)",pt:"Simulador de Futebol (Strategy)"},
   desc:{en:"Match simulator where the coach swaps tactics mid-game, built with OOP and the Strategy pattern.",pt:"Simulador de partida em que o técnico troca a tática durante o jogo, feito com POO e o padrão Strategy."},
   detail:{en:"A Botafogo vs Grêmio match simulator built to practice object-oriented programming. Tactics are interchangeable Strategy classes, so the coach can switch from defensive to counter-attack in the middle of the game without a single conditional.",pt:"Simulador de Botafogo x Grêmio feito para praticar orientação a objetos. As táticas são classes Strategy intercambiáveis, então o técnico troca de defensiva para contra-ataque no meio do jogo sem nenhum condicional."}},
];

/* ---- Repositórios automáticos ------------------------------------------------
 * assets/data/repos.json é regenerado todo dia pelo GitHub Actions
 * (scripts/update_repos.py). Repositórios que ainda não estão em PROJECTS
 * entram sozinhos como cards. Para dar destaque/texto próprio a um deles,
 * basta criar o objeto em PROJECTS acima — ele passa a ter prioridade.
 * Para esconder um repo: adicione em scripts/repos-config.json ("exclude")
 * ou ponha o tópico "portfolio-hide" no repositório do GitHub.
 * ----------------------------------------------------------------------- */
const AUTO_ACCENTS=[C.cyan,C.purple,C.magenta,C.lime,C.pink];
const WEB_LANGS=["HTML","CSS","SCSS","JavaScript","TypeScript","Vue"];
function repoType(r){
  const tp=(r.topics||[]).map(x=>x.toLowerCase());
  const has=a=>tp.some(x=>a.includes(x));
  if(has(["game","games","jogo"]))return "Game";
  if(has(["ai","ia","llm","machine-learning"]))return "AI";
  if(has(["dsa","data-structures","algorithms","estrutura-de-dados"]))return "DSA";
  if(has(["web","frontend","front-end"]))return "Web";
  if(has(["backend","api","fastapi"]))return "Backend";
  if(WEB_LANGS.includes(r.language))return "Web";
  if(r.language==="Jupyter Notebook")return "AI";
  if(r.language==="Python")return "Backend";
  return "Other";
}
function repoToProject(r,i){
  const lang=r.language||"";
  const name=r.name.replace(/[-_]+/g," ").replace(/\s+/g," ").trim().replace(/^./,c=>c.toUpperCase());
  const d=r.description||"";
  const desc=d?{en:d,pt:d}:{en:`${lang||"Code"} repository on GitHub.`,pt:`Repositório ${lang?"em "+lang+" ":""}no GitHub.`};
  const cat=lang?`${lang} · GitHub`:"GitHub";
  const demo=/^https?:\/\//i.test(r.homepage||"")?r.homepage:null;
  return {type:repoType(r),accent:AUTO_ACCENTS[i%AUTO_ACCENTS.length],live:!!demo,auto:true,repo:r.url,demo,
    stack:[lang,...(r.topics||[])].filter(Boolean).slice(0,4),
    cat:{en:cat,pt:cat},name:{en:name,pt:name},desc,detail:desc};
}
function updateProjectCount(){const el=document.getElementById("m-projects");if(el)el.textContent=PROJECTS.length;}
async function loadAutoRepos(){
  try{
    const res=await fetch("assets/data/repos.json",{cache:"no-cache"});
    if(!res.ok)return;
    const repos=await res.json();
    const known=new Set(PROJECTS.map(p=>(p.repo||"").toLowerCase()));
    const fresh=repos.filter(r=>r&&r.url&&r.name&&!known.has(r.url.toLowerCase()));
    fresh.forEach((r,i)=>PROJECTS.push(repoToProject(r,i)));
    if(fresh.length){updateProjectCount();renderFilters();paint(window.__f||"__all");}
  }catch(e){console.warn("repos.json indisponível:",e);}
}

const LOCKED={accent:C.lime};

const JOURNEY=[
  {kind:"exp",when:{en:"May 2026 — present",pt:"mai/2026 — atual"},
   title:{en:"Systems Development Intern",pt:"Estagiário de Desenvolvimento de Sistemas"},
   org:"ATI — Agência de Tecnologia do Estado do Tocantins",
   note:{en:"Build REST APIs (FastAPI + PostgreSQL, containerized with Docker), automate manual data-collection routines in Python, and built an async Playwright crawler for Tocantins Government portals. Cleaned and enriched the CNPJ registry of all 139 municipalities in the state.",pt:"Construo APIs REST (FastAPI + PostgreSQL, containerizadas com Docker), automatizo rotinas manuais de coleta de dados em Python e criei um coletor assíncrono em Playwright para portais do Governo do Tocantins. Higienizei e enriqueci a base cadastral (CNPJ) das 139 prefeituras do estado."}},
  {kind:"edu",when:{en:"2023 — 2028",pt:"2023 — 2028"},
   title:{en:"B.Sc. Software Engineering",pt:"Bacharelado em Engenharia de Software"},
   org:"UniCatólica — Centro Universitário Católica do Tocantins",
   note:{en:"Focus on data structures, algorithms and software engineering. Graduation expected 2028.",pt:"Foco em estruturas de dados, algoritmos e engenharia de software. Conclusão prevista para 2028."}},
  {kind:"edu",when:{en:"2019 — 2022",pt:"2019 — 2022"},
   title:{en:"Environmental Technician",pt:"Técnico em Meio Ambiente"},
   org:"IFTO — Instituto Federal do Tocantins",
   note:{en:"Technical high-school diploma.",pt:"Curso técnico integrado ao ensino médio."}}
];

const CERTS=[
  {ico:"☁️",name:{en:"AWS Technical Essentials",pt:"AWS Technical Essentials"},by:"Amazon Web Services · 2026",file:"assets/certs/aws-technical-essentials.pdf"},
  {ico:"☁️",name:{en:"Introduction to AWS",pt:"Introdução à AWS"},by:"Rocketseat · 2026",file:"assets/certs/introducao-aws.pdf"},
  {ico:"⚡",name:{en:"FastAPI",pt:"FastAPI"},by:"Rocketseat · 2026",file:"assets/certs/fastapi.pdf"},
  {ico:"🧠",name:{en:"Prompt Engineering",pt:"Engenharia de Prompt"},by:"Rocketseat · 2026",file:"assets/certs/prompt-engineering.pdf"},
  {ico:"🤖",name:{en:"Generative AI from Scratch",pt:"IA Generativa do Zero"},by:"Rocketseat · 2026",file:"assets/certs/ia-generativa.pdf"},
  {ico:"🔧",name:{en:"Git & GitHub",pt:"Git e GitHub"},by:"Rocketseat · 2026",file:"assets/certs/git-github.pdf"},
  {ico:"🐍",name:{en:"Python",pt:"Python"},by:"Santander · 2026",file:"assets/certs/python-santander.pdf"},
  {ico:"🚀",name:{en:"AI Masterclass",pt:"Masterclass de IA"},by:"Rocketseat · 2026",file:"assets/certs/masterclass-ia.pdf"}
];

const ABOUT_SIDE=[
  {k:{en:"Name",pt:"Nome"},v:"Emanuel B. Moraes"},
  {k:{en:"Location",pt:"Local"},v:"Palmas — TO, BR"},
  {k:{en:"Role",pt:"Cargo"},v:{en:"Dev Intern · ATI-TO",pt:"Estagiário · ATI-TO"}},
  {k:{en:"Focus",pt:"Foco"},v:{en:"Back-end · Python · Data",pt:"Back-end · Python · Dados"}},
  {k:{en:"Degree",pt:"Formação"},v:{en:"Software Engineering",pt:"Eng. de Software"}},
  {k:{en:"Graduation",pt:"Conclusão"},v:"2028"},
  {k:{en:"English",pt:"Inglês"},v:{en:"Technical reading",pt:"Leitura técnica"}},
  {k:{en:"Status",pt:"Status"},v:{en:"Available",pt:"Disponível"},lime:true}
];

/* ============ BOOT ============ */
const BOOT=["[0.00] neon_grid kernel booting...","[0.14] loading identity: EMANUEL_B_MORAES .. OK",
"[0.41] mounting /projects ................. OK","[0.77] decrypting skill matrix ............ OK",
"[1.02] linking ATI-TO intern node ......... OK","[1.30] rendering holographic UI ........... OK"];
(function(){const el=document.getElementById("boot");if(!el)return;let i=0;
  const iv=setInterval(()=>{
    if(i<BOOT.length){const d=document.createElement("div");d.className="l";d.innerHTML=esc(BOOT[i]).replace("OK",'<span class="ok">OK</span>');el.appendChild(d);i++;}
    else{clearInterval(iv);const g=document.createElement("div");g.className="grant";g.textContent="ACCESS GRANTED";el.appendChild(g);document.getElementById("enterBtn")?.classList.remove("hidden");}
  },230);})();
document.getElementById("enterBtn")?.addEventListener("click",()=>{document.body.classList.add("entered");const g=document.getElementById("gate");if(g){g.style.opacity="0";setTimeout(()=>g.style.display="none",600);}startTyping();});

/* ============ MATRIX bg ============ */
(function(){const cv=document.getElementById("matrix");if(!cv)return;const ctx=cv.getContext("2d");
  const rs=()=>{cv.width=innerWidth;cv.height=innerHeight};rs();addEventListener("resize",rs);
  let drops=Array(Math.floor(cv.width/16)).fill(1).map(()=>Math.random()*-50);const ch="アカサ01ｦｧ<>{}#EM";
  (function d(){ctx.fillStyle="rgba(10,10,15,.13)";ctx.fillRect(0,0,cv.width,cv.height);ctx.font="14px monospace";
    drops.forEach((y,i)=>{ctx.fillStyle=Math.random()>.97?C.magenta:C.cyan;ctx.fillText(ch[Math.random()*ch.length|0],i*16,y*16);
    if(y*16>cv.height&&Math.random()>.975)drops[i]=0;drops[i]++;});requestAnimationFrame(d);})();})();

/* ============ cursor + progress ============ */
(function(){const c=document.querySelector(".cursor");if(!c)return;addEventListener("mousemove",e=>c.style.transform=`translate(${e.clientX}px,${e.clientY}px)`);})();
addEventListener("scroll",()=>{const h=document.documentElement,bar=document.getElementById("progress");if(!bar)return;const p=h.scrollTop/(h.scrollHeight-h.clientHeight)*100;bar.style.width=p+"%";});

/* ============ NAV ============ */
const nav=document.getElementById("nav"),tog=document.getElementById("navToggle"),scrim=document.getElementById("navScrim");
function toggleNav(o){nav?.classList.toggle("open",o);tog?.classList.toggle("x",o);scrim?.classList.toggle("on",o);}
if(tog)tog.onclick=()=>toggleNav(!nav.classList.contains("open"));
if(scrim)scrim.onclick=()=>toggleNav(false);
nav?.querySelectorAll("a").forEach(a=>a.onclick=()=>toggleNav(false));
/* Rolagem de ancoras sem adicionar #hash na URL */
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{
  const t=document.getElementById(a.getAttribute("href").slice(1));
  if(t){e.preventDefault();toggleNav(false);t.scrollIntoView({behavior:"smooth"});}
}));
if(location.hash)history.replaceState(null,"",location.pathname+location.search);

/* ============ TYPING (bilingue) ============ */
const PHRASES={en:["Back-End Developer","Python · FastAPI · AWS","Data Automation Engineer","Building the Future in Neon"],
               pt:["Desenvolvedor Back-End","Python · FastAPI · AWS","Engenheiro de Automação de Dados","Construindo o Futuro em Neon"]};
let typingStarted=false;
function startTyping(){
  if(typingStarted)return;typingStarted=true;
  const el=document.getElementById("typed");if(!el)return;let p=0,i=0,del=false;
  (function tick(){
    const arr=PHRASES[LANG];const full=arr[p%arr.length];
    el.innerHTML=esc(full.slice(0,i))+'<span class="cur">▌</span>';
    if(!del){
      if(i<full.length){i++;}
      else{del=true;setTimeout(tick,1500);return;}
    }else{
      if(i>0){i--;}
      else{del=false;p++;setTimeout(tick,200);return;}
    }
    setTimeout(tick,del?40:75);
  })();
}

/* ============ RENDER ============ */
function applyI18n(){
  document.documentElement.lang=LANG;
  document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.getAttribute("data-i18n");el.innerHTML=t(k);});
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>el.placeholder=t(el.getAttribute("data-i18n-ph")));
  renderAboutSide();renderChips();renderFilters();paint(window.__f||"__all");renderTimeline();renderCerts();renderNetworks();
  document.querySelectorAll("#lang [data-lang]").forEach(s=>s.classList.toggle("on",s.dataset.lang===LANG));
}
function L(o){return typeof o==="object"?(o[LANG]||o.en):o;}

function renderChips(){document.getElementById("chips").innerHTML=SKILLS.map(s=>`<span class="chip sfx">${s}</span>`).join("");}
function renderAboutSide(){
  document.getElementById("about-side").innerHTML=ABOUT_SIDE.map(r=>
    `<div class="row"><span class="k">${L(r.k)}</span><span class="v" ${r.lime?'style="color:var(--lime)"':""}>${L(r.v)}</span></div>`).join("");
}
function renderFilters(){
  const types=["__all",...new Set(PROJECTS.map(p=>p.type))];
  const labels={"__all":t("filt_all"),Backend:"Backend",AI:"AI",DSA:"DSA",Web:"Web",Game:"Game",Cloud:LANG==="pt"?"Redes":"Cloud",Other:LANG==="pt"?"Outros":"Other"};
  document.getElementById("filters").innerHTML=types.map((c,i)=>`<button data-c="${c}" class="sfx ${(window.__f||"__all")===c?"on":""}">${labels[c]||c}</button>`).join("");
  document.querySelectorAll("#filters button").forEach(b=>b.onclick=()=>{window.__f=b.dataset.c;
    document.querySelectorAll("#filters button").forEach(x=>x.classList.toggle("on",x===b));paint(b.dataset.c);});
}
function paint(f){
  f=f||"__all";
  const list=PROJECTS.filter(p=>f==="__all"||p.type===f);
  let html=list.map((p)=>{
    const idx=PROJECTS.indexOf(p);
    return `<article class="card sfx" data-i="${idx}" style="--accent:${p.accent}">
      <div class="cat">${esc(L(p.cat))}</div><h3>${esc(L(p.name))}</h3>
      <p>${esc(L(p.desc))}</p>
      <div class="stack">${p.stack.map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div>
      <div class="go"><span>${t("open_dossier")}</span>${p.live?`<span class="live">${t("live")}</span>`:p.private?`<span style="color:var(--dim)">🔒 ${LANG==="pt"?"privado":"private"}</span>`:""}</div>
    </article>`;}).join("");
  document.getElementById("projects-grid").innerHTML=html;
  document.querySelectorAll("#projects-grid .card").forEach(c=>{
    c.onclick=()=>openModal(PROJECTS[c.dataset.i]);
  });
}
function renderNetworks(){
  const tiers=document.getElementById("net-tiers");if(!tiers)return;
  tiers.innerHTML=NET_TIERS.map(v=>`<div class="net-tier"><div class="nm">${esc(v.name)}</div><div class="ip">${esc(v.ip)}</div><div class="rl">${esc(L(v.role))}</div><div class="ib"><span>${t("nw_inbound")}</span> ${esc(L(v.inb))}</div></div>`).join("");
  document.getElementById("net-decisions").innerHTML=NET_DECISIONS.map(d=>`<div class="net-dec"><h4>${esc(L(d.h))}</h4><p>${esc(L(d.p))}</p></div>`).join("");
  document.getElementById("net-chips").innerHTML=NET_STACK.map(x=>`<span class="chip sfx">${esc(x)}</span>`).join("");
}
function renderTimeline(){
  document.getElementById("timeline").innerHTML=JOURNEY.map(j=>
    `<div class="tl ${j.kind==="edu"?"edu":""}"><div class="dot"></div>
      <div class="when">${esc(L(j.when))}</div><h4>${esc(L(j.title))}</h4>
      <div class="org">${esc(j.org)}</div><p>${esc(L(j.note))}</p></div>`).join("");
}
function renderCerts(){
  document.getElementById("certs-grid").innerHTML=CERTS.map(c=>{
    const inner=`<div class="ico">${c.ico}</div><div><h4>${esc(L(c.name))}</h4><div class="by">${esc(c.by)}</div></div>`;
    return c.file
      ? `<a class="cert sfx" href="${esc(c.file)}" target="_blank" rel="noreferrer">${inner}</a>`
      : `<div class="cert sfx">${inner}</div>`;
  }).join("");
}

/* ============ REDES (projeto AWS) ============ */
const NET_TIERS=[
  {name:"vm02-proxy",ip:"10.0.1.20 + Elastic IP",role:{en:"Reverse proxy · Nginx terminates TLS",pt:"Proxy reverso · Nginx termina o TLS"},inb:{en:"8443 and 22 from anywhere",pt:"8443 e 22 de qualquer lugar"}},
  {name:"vm03-app",ip:"10.0.1.30",role:{en:"News portal · Flask + Gunicorn",pt:"Portal de notícias · Flask + Gunicorn"},inb:{en:"8000 only from proxy-sg, 22",pt:"8000 só do proxy-sg, 22"}},
  {name:"vm01-db",ip:"10.0.1.10",role:{en:"Database · PostgreSQL",pt:"Banco de dados · PostgreSQL"},inb:{en:"5432 only from app-sg, 22",pt:"5432 só do app-sg, 22"}}
];
const NET_DECISIONS=[
  {h:{en:"Chained Security Groups",pt:"Security Groups encadeados"},p:{en:"Each internal rule uses the previous tier's Security Group as its source, not an IP. The internet only reaches the proxy, and the proxy cannot open a connection to the database (tested).",pt:"A origem de cada regra interna é o Security Group da camada anterior, não um IP. Da internet só se chega ao proxy, e o proxy não consegue abrir conexão com o banco (testado)."}},
  {h:{en:"Defense in depth on the database",pt:"Defesa em profundidade no banco"},p:{en:"Besides the Security Group, pg_hba.conf only accepts the application user from 10.0.1.30/32, with scram-sha-256.",pt:"Além do Security Group, o pg_hba.conf só aceita o usuário da aplicação vindo de 10.0.1.30/32, com scram-sha-256."}},
  {h:{en:"TLS without opening port 80",pt:"TLS sem abrir a porta 80"},p:{en:"Let's Encrypt with DNS-01 validation: Certbot hooks write the TXT record through the DuckDNS API, and renewal is automatic.",pt:"Let's Encrypt com validação DNS-01: hooks do Certbot gravam o registro TXT pela API do DuckDNS, e a renovação é automática."}},
  {h:{en:"Stable public address",pt:"Endereço público estável"},p:{en:"An Elastic IP on the proxy keeps the DNS record valid when the VM restarts. It is attached to a network interface created before the instance.",pt:"Um Elastic IP no proxy mantém o registro DNS válido quando a VM reinicia. Ele fica numa interface de rede criada antes da instância."}},
  {h:{en:"One public subnet, no NAT",pt:"Uma sub-rede pública, sem NAT"},p:{en:"All VMs need apt, and this design avoids the paid NAT Gateway. Isolation comes from the Security Groups.",pt:"Todas as VMs precisam do apt, e esse desenho dispensa o NAT Gateway (pago). O isolamento fica por conta dos Security Groups."}},
  {h:{en:"Hardened SSH and services",pt:"SSH e serviços endurecidos"},p:{en:"Key-only SSH (ed25519), no passwords, no root login. Gunicorn runs under systemd with Restart=always and its own system user; secrets live in a 600-permission .env.",pt:"SSH só com chave (ed25519), sem senha e sem login de root. O Gunicorn roda no systemd com Restart=always e usuário próprio; os segredos ficam num .env com permissão 600."}}
];
const NET_STACK=["AWS EC2","VPC","Security Groups","Elastic IP","Ubuntu Server 26.04","Nginx","Let's Encrypt","PostgreSQL","Flask","Gunicorn","systemd","Bash / AWS CLI"];

/* ============ DOSSIÊS (conteúdo ampliado de cada card) ============ */
const B=(en,pt)=>({en,pt});
const DOSSIERS={
  rotina:{
    flow:[["Text input","month in plain text"],["Parser","events · routines · tasks"],["Planner","fits free slots"],["SQLite","plan"],["Alerts","WhatsApp · Google · .ics"]],
    feats:[
      [B("Write it like you talk","Escreve como fala"),B("A parser understands lines like \"seg-sex 08:00-14:00 Estágio\" or \"tarefa: Estudar | 10h | até 09/12 | alta\".","Um parser entende linhas como \"seg-sex 08:00-14:00 Estágio\" ou \"tarefa: Estudar | 10h | até 09/12 | alta\".")],
      [B("Automatic planner","Planejador automático"),B("Tasks fill the free windows by preferred period, priority and deadline, spread evenly until the due date, respecting lunch, breaks and a daily focus limit.","As tarefas ocupam as janelas livres por período preferido, prioridade e prazo, distribuídas até a data limite, respeitando almoço, intervalos e um limite de foco por dia.")],
      [B("WhatsApp alerts","Avisos no WhatsApp"),B("A background loop in the server sends messages at the start, at 20 and 5 minutes left and at the end, already naming the next activity.","Um loop em segundo plano no servidor manda mensagem no início, quando faltam 20 e 5 minutos e no fim, já dizendo a próxima atividade.")],
      [B("Calendar both ways","Calendário nos dois sentidos"),B("Exports .ics with alarms and syncs with Google Calendar through OAuth: sends the routine and imports existing commitments as fixed events.","Exporta .ics com alarmes e sincroniza com o Google Agenda via OAuth: envia a rotina e importa os compromissos como eventos fixos.")]],
    run:"pip install -r requirements.txt\ncp .env.example .env\nuvicorn app.main:app --reload   # http://localhost:8000\npytest -q   # 20 tests"},
  weather:{
    flow:[["Client","Swagger /docs"],["FastAPI","main.py"],["Open-Meteo","Palmas · TO"],["PostgreSQL","Docker"]],
    feats:[
      [B("Two endpoints","Dois endpoints"),B("POST /api/previsao fetches current temperature and wind for Palmas and saves it; GET /api/previsoes lists everything stored.","POST /api/previsao busca temperatura e vento atuais de Palmas e salva; GET /api/previsoes lista tudo o que foi guardado.")],
      [B("Three kinds of tests","Três tipos de teste"),B("Unit test with mocks (no database or internet), an end-to-end test against the real database and a mutation test run with mutmut.","Teste unitário com mock (sem banco nem internet), teste end-to-end com o banco de verdade e teste de mutação com mutmut.")],
      [B("CI on every push","CI a cada push"),B("GitHub Actions runs the whole suite on Linux with a temporary PostgreSQL service on every push and pull request to main.","O GitHub Actions roda toda a suíte em Linux, com um PostgreSQL temporário, a cada push e pull request na main.")],
      [B("Persistent data","Dados persistentes"),B("PostgreSQL runs in Docker Compose, so forecasts survive server restarts.","O PostgreSQL roda no Docker Compose, então as previsões continuam salvas depois de reiniciar o servidor.")]],
    run:"docker compose up -d\npip install -r requirements.txt\nuvicorn main:app --reload   # http://127.0.0.1:8000/docs\npython -m pytest -v"},
  llm:{
    flow:[["Streamlit","chat UI · :8501"],["FastAPI","POST /generate · :8000"],["Prompt","Python expert"],["Ollama","phi3:mini · :11434"]],
    feats:[
      [B("Fully local","100% local"),B("The model runs on the machine through Ollama: no external API, no key and no data leaving the computer.","O modelo roda na máquina pelo Ollama: sem API externa, sem chave e sem dados saindo do computador.")],
      [B("Orchestrator in the middle","Orquestrador no meio"),B("The FastAPI service wraps the user's message in a Python-expert prompt before sending it to the model.","O serviço FastAPI envolve a mensagem do usuário num prompt de especialista em Python antes de mandar para o modelo.")],
      [B("Separated layers","Camadas separadas"),B("Drivers talk to Ollama, routes expose the API and the Streamlit view only handles the chat, each in its own folder.","Os drivers falam com o Ollama, as rotas expõem a API e a view em Streamlit só cuida do chat, cada um na sua pasta.")],
      [B("Async client","Cliente assíncrono"),B("The Ollama client is async, and errors come back as a JSON 500 instead of crashing the server.","O cliente do Ollama é assíncrono, e os erros voltam como JSON 500 em vez de derrubar o servidor.")]],
    run:"ollama pull phi3:mini\ncd fastApi_orquestrator && pip install -r requirements.txt && python run.py\ncd Projmod3 && pip install -r requirements.txt && streamlit run main.py"},
  game:{
    flow:[["Júnior","1/4"],["Pleno","2/4"],["Sênior","3/4"],["Especialista","4/4"]],
    feats:[
      [B("Career as levels","Carreira em fases"),B("Four maps mirror IT career levels. Missions give points that unlock the next map, each bigger and harder.","Quatro mapas espelham os níveis da carreira em TI. As missões dão pontos que liberam o próximo mapa, cada um maior e mais difícil.")],
      [B("Isometric 2D in pure Java","2D isométrico em Java puro"),B("Built on AWT/Swing with the JGames2D engine, organized as engine, images, sounds and tools.","Feito em AWT/Swing com a engine JGames2D, organizado em engine, imagens, sons e ferramentas.")],
      [B("Procedural maps","Mapas procedurais"),B("A map generator builds the cities, and I worked on map navigation logic and on reshaping the Júnior city.","Um gerador monta as cidades, e trabalhei na lógica de navegação do mapa e na remodelagem da cidade Júnior.")],
      [B("Shown to students","Apresentado a estudantes"),B("Presented at UniCatólica's Universo Católica event to high school students, representing the Software Engineering course.","Apresentado no Universo Católica, da UniCatólica, para alunos do ensino médio, representando o curso de Engenharia de Software.")]],
    run:null},
  fiat:{
    flow:[["Hero","models"],["Services","data-driven"],["Quiz","which Fiat?"],["Chatbot","FAQ"],["Form","test drive lead"]],
    feats:[
      [B("Zero dependencies","Zero dependências"),B("Semantic HTML, modular CSS and vanilla JavaScript: no framework and no build step.","HTML semântico, CSS modular e JavaScript puro: sem framework e sem etapa de build.")],
      [B("Design tokens","Design tokens"),B("Colors, fonts, spacing and motion live in variables.css, and the type scale is fluid with clamp().","Cores, fontes, espaços e animações ficam no variables.css, e a tipografia é fluida com clamp().")],
      [B("Content as data","Conteúdo como dados"),B("Models and services come from models-data.js and services-data.js, so editing the catalog doesn't touch the HTML.","Modelos e serviços vêm de models-data.js e services-data.js, então mudar o catálogo não mexe no HTML.")],
      [B("SEO and performance","SEO e performance"),B("Schema.org JSON-LD, Open Graph, sitemap and robots.txt, with reveals via IntersectionObserver instead of scroll listeners.","Schema.org em JSON-LD, Open Graph, sitemap e robots.txt, com animações por IntersectionObserver em vez de eventos de scroll.")]],
    run:null},
  ucl:{
    flow:[["16 teams","leaves"],["Round of 16","8 nodes"],["Quarters","4 nodes"],["Semis","2 nodes"],["Final","root"]],
    feats:[
      [B("Each match is a node","Cada jogo é um nó"),B("The two opponents are the left and right children, and the winner moves up the tree.","Os dois adversários são os filhos esquerdo e direito, e o vencedor sobe na árvore.")],
      [B("Built bottom-up","Montada de baixo para cima"),B("Leaves (teams) are created first, phase by phase, and the final is the last node, the root.","As folhas (times) nascem primeiro, fase a fase, e a final é o último nó, a raiz.")],
      [B("Overall with upsets","Overall com zebra"),B("Team strength (0–100) raises the goal ceiling, but the score is drawn, so upsets can happen.","A força do time (0–100) aumenta o teto de gols, mas o placar é sorteado, então pode dar zebra.")],
      [B("Validated bracket","Chave validada"),B("Teams can be added or removed by name, and the count must be a power of 2 or the bracket won't close.","Dá para adicionar e remover times pelo nome, e a quantidade precisa ser potência de 2, senão a chave não fecha.")]],
    run:"python main.py   # Python 3, no external libraries"},
  phone:{
    flow:[["Menu","CLI"],["ListaTelefonica","rules"],["ArrayList","from scratch"],["Contato","name + phone"]],
    feats:[
      [B("ArrayList from scratch","ArrayList do zero"),B("A dynamic array that doubles its capacity when full, with add, insertAt, get, remove, removeAt and removeAll.","Um array dinâmico que dobra de capacidade quando enche, com add, insertAt, get, remove, removeAt e removeAll.")],
      [B("Partial search","Busca parcial"),B("Searching by name ignores case and matches part of the name.","A busca por nome ignora maiúsculas e minúsculas e encontra parte do nome.")],
      [B("Safe removal","Remoção segura"),B("When more than one contact matches, the program asks which one to remove.","Quando mais de um contato bate com o nome, o programa pergunta qual remover.")]],
    run:"python lista_telefonica.py   # Python 3.8+, no dependencies"},
  fastapi:{
    flow:[["Route","POST /users"],["View","request/response"],["Controller","business rules"],["Repository","SQLAlchemy async"],["SQLite","users"]],
    feats:[
      [B("Layered architecture","Arquitetura em camadas"),B("Views, controllers, repositories, validators and errors in separate folders, wired by composers (dependency injection).","Views, controllers, repositories, validators e errors em pastas separadas, ligados por composers (injeção de dependência).")],
      [B("Two-step validation","Validação em duas etapas"),B("Pydantic checks the input shape, and the controller checks the rules: valid UF and age between 1 and 120.","O Pydantic confere o formato da entrada, e o controller confere as regras: UF válida e idade entre 1 e 120.")],
      [B("Async all the way","Assíncrono de ponta a ponta"),B("SQLAlchemy 2 with aiosqlite, and tests with pytest-asyncio.","SQLAlchemy 2 com aiosqlite, e testes com pytest-asyncio.")],
      [B("Custom errors","Erros personalizados"),B("Business errors become HTTP 400 responses through HttpBadRequestError.","Erros de negócio viram respostas HTTP 400 pelo HttpBadRequestError.")]],
    run:"pip install -r requirements.txt\nsqlite3 schema.db < init/schema.sql\npython run.py   # http://127.0.0.1:3001/docs\npytest"},
  news:{
    flow:[["Header","logo · menu · search"],["Featured","headline grid"],["Weekly","most read"],["AI","section"],["More","news"]],
    feats:[
      [B("Semantic HTML","HTML semântico"),B("Each block of the portal is its own section, with clear headings for readers and search engines.","Cada bloco do portal é uma seção própria, com títulos claros para leitores e buscadores.")],
      [B("CSS by responsibility","CSS por responsabilidade"),B("global, header, sections and utility files, imported by a single index.css.","Arquivos global, header, sections e utility, importados por um único index.css.")],
      [B("Grid layouts","Layouts em grid"),B("The featured area combines a main headline with smaller stories in a responsive grid.","A área de destaque combina a manchete principal com notícias menores num grid responsivo.")]],
    run:null},
  travel:{
    flow:[["Header","search · nav"],["Profile","photo · bio"],["Gallery","12 photos"],["Footer",""]],
    feats:[
      [B("Social-network layout","Layout de rede social"),B("Profile with photo and bio over a photo grid, inspired by photo-sharing apps.","Perfil com foto e bio sobre uma grade de fotos, inspirado em apps de compartilhamento de imagens.")],
      [B("Modular CSS","CSS modular"),B("One file per region of the page (header, nav, main, footer) plus global styles.","Um arquivo por região da página (header, nav, main, footer), mais os estilos globais.")],
      [B("Published","Publicado"),B("Final front-end project, live on the web.","Projeto final de front-end, publicado na web.")]],
    run:null},
  recipe:{
    flow:[["About","cupcake"],["Ingredients","list"],["Preparation","steps"]],
    feats:[
      [B("Semantic structure","Estrutura semântica"),B("Presentation, ingredients and preparation are separate sections with lists for the content.","Apresentação, ingredientes e modo de preparo são seções separadas, com listas para o conteúdo.")],
      [B("Typography","Tipografia"),B("Google Fonts (Alice) for a cozy recipe-book look.","Google Fonts (Alice) para um visual de livro de receitas.")],
      [B("Published","Publicado"),B("A clean, lightweight page, live on the web.","Uma página limpa e leve, publicada na web.")]],
    run:null},
  form:{
    flow:[["Child","name · birth · health"],["Document","birth certificate upload"],["Address","CEP · street · city"]],
    feats:[
      [B("Custom fields","Campos personalizados"),B("Inputs, radios and selects restyled with CSS, including a drop area for the document upload.","Inputs, radios e selects reestilizados com CSS, incluindo uma área de upload para o documento.")],
      [B("Organized CSS","CSS organizado"),B("global, layout, forms and a fields/ folder, all imported by index.css.","global, layout, forms e uma pasta fields/, todos importados pelo index.css.")],
      [B("Accessible labels","Labels acessíveis"),B("Every field has a label linked to its input, which also enlarges the click area.","Cada campo tem um label ligado ao input, o que também aumenta a área de clique.")]],
    run:null},
  poo:{
    flow:[["Time","Context"],["Estrategia","ABC"],["Ofensiva","concrete"],["Defensiva","concrete"],["ContraAtaque","concrete"]],
    feats:[
      [B("Strategy pattern","Padrão Strategy"),B("Each tactic is a class with its own chance_de_gol(); the team delegates to the current tactic.","Cada tática é uma classe com seu próprio chance_de_gol(); o time delega o cálculo para a tática atual.")],
      [B("Swap without if","Troca sem if"),B("The coach changes tactics mid-match with mudar_estrategia(), with no conditionals.","O técnico troca a tática no meio do jogo com mudar_estrategia(), sem nenhum if.")],
      [B("The four pillars","Os quatro pilares"),B("Abstraction (ABC), inheritance, polymorphism and encapsulation (private goals read via @property).","Abstração (ABC), herança, polimorfismo e encapsulamento (gols privados lidos por @property).")]],
    run:"python futebol.py   # standard library only"}
};
function renderDossier(p,dz){
  const flow=dz.flow.map(([a,b],i)=>`${i?'<span class="dz-arrow">→</span>':""}<div class="dz-node"><b>${esc(a)}</b>${b?`<span>${esc(b)}</span>`:""}</div>`).join("");
  const feats=dz.feats.map(([h,d])=>`<div class="net-dec" style="border-left-color:${p.accent}"><h4>${esc(L(h))}</h4><p>${esc(L(d))}</p></div>`).join("");
  return `
    <div class="net-head"><div><div class="net-cat" style="color:${p.accent}">${esc(L(p.cat))}</div><h2 class="orb net-h">${esc(L(p.name))}</h2></div>
      <button class="sfx net-close" style="border-color:${p.accent};color:${p.accent}" onclick="document.getElementById('modal').style.display='none'" aria-label="Close">✕</button></div>
    <p class="lead" style="max-width:none">${esc(L(p.detail))}</p>
    <h3 class="net-sub">${t("dz_flow")}</h3>
    <div class="dz-flow" style="--accent:${p.accent}">${flow}</div>
    <h3 class="net-sub">${t("dz_feats")}</h3>
    <div class="net-grid${dz.feats.length===4?" two":""}">${feats}</div>
    ${dz.run?`<h3 class="net-sub">${t("dz_run")}</h3><pre class="dz-run"><code>${esc(dz.run)}</code></pre>`:""}
    <div class="dz-foot">
      <div class="chips">${(p.stack||[]).map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div>
      <div class="net-actions">
        ${p.demo?`<a class="btn btn-fill sfx" href="${p.demo}" target="_blank" rel="noreferrer">${t("view_live")}</a>`:""}
        ${p.repo?`<a class="btn btn-ghost sfx" href="${p.repo}" target="_blank" rel="noreferrer">${t("view_repo")}</a>`
          :`<span class="dz-private">🔒 ${t("private_repo")}</span>`}
      </div>
    </div>`;
}

/* ============ MODAL ============ */
function openModal(p){
  if(p.net){
    const box=document.getElementById("modal-box");box.classList.add("wide");
    box.style.borderColor=p.accent;box.style.boxShadow=`0 0 50px ${p.accent}44`;
    box.innerHTML="";box.appendChild(document.getElementById("net-dossier").content.cloneNode(true));
    box.querySelectorAll("[data-i18n]").forEach(el=>el.innerHTML=t(el.getAttribute("data-i18n")));
    renderNetworks();box.scrollTop=0;
    document.getElementById("modal").style.display="flex";return;
  }
  if(p.dz&&DOSSIERS[p.dz]){
    const box=document.getElementById("modal-box");box.classList.add("wide");
    box.style.borderColor=p.accent;box.style.boxShadow=`0 0 50px ${p.accent}44`;
    box.innerHTML=renderDossier(p,DOSSIERS[p.dz]);box.scrollTop=0;
    document.getElementById("modal").style.display="flex";return;
  }
  document.getElementById("modal-box").classList.remove("wide");
  const box=document.getElementById("modal-box");box.style.borderColor=p.accent;box.style.boxShadow=`0 0 50px ${p.accent}44`;
  box.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:start;border-bottom:1px solid ${p.accent}33;padding-bottom:14px">
      <div><div style="font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.1em;color:${p.accent}">${esc(L(p.cat))}</div>
      <h2 class="orb" style="font-size:1.5rem;margin:8px 0 0;font-weight:500">${esc(L(p.name))}</h2></div>
      <button class="sfx" onclick="document.getElementById('modal').style.display='none'" style="background:none;border:1px solid ${p.accent};color:${p.accent};width:34px;height:34px;border-radius:6px;cursor:pointer">✕</button>
    </div>
    <p style="color:var(--muted);line-height:1.7;margin:18px 0">${esc(L(p.detail))}</p>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:24px">${(p.stack||[]).map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
      ${p.demo?`<a class="btn btn-fill sfx" href="${p.demo}" target="_blank" rel="noreferrer">${t("view_live")}</a>`:""}
      ${p.repo?`<a class="btn btn-ghost sfx" href="${p.repo}" target="_blank" rel="noreferrer">${t("view_repo")}</a>`
        :`<span style="font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--dim);border:1px dashed var(--line);padding:11px 18px;border-radius:3px">🔒 ${t("private_repo")}</span>`}
    </div>`;
  document.getElementById("modal").style.display="flex";
}
document.getElementById("modal")?.addEventListener("click",e=>{if(e.target.id==="modal")e.currentTarget.style.display="none";});
addEventListener("keydown",e=>{if(e.key==="Escape"){const m=document.getElementById("modal");if(m)m.style.display="none";}});

/* ============ CONTATO -> WhatsApp ============ */
document.getElementById("send")?.addEventListener("click",()=>{
  const n=(document.getElementById("f-nome")?.value||"").trim();
  const m=(document.getElementById("f-msg")?.value||"").trim();
  const greet=LANG==="pt"?"Olá Emanuel! Vim pelo seu portfólio.":"Hi Emanuel! I came from your portfolio.";
  const txt=`${greet}${n?`\n\n${LANG==="pt"?"Nome":"Name"}: ${n}`:""}${m?`\n\n${m}`:""}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`,"_blank");
});

/* ============ LANG TOGGLE ============ */
document.getElementById("lang")?.addEventListener("click",()=>{LANG=LANG==="en"?"pt":"en";applyI18n();
  if(typingStarted){typingStarted=false;const ty=document.getElementById("typed");if(ty)ty.innerHTML='<span class="cur">▌</span>';startTyping();}});

/* ============ MATRIX FS + KONAMI ============ */
function showMatrix(){const d=document.createElement("div");d.style.cssText="position:fixed;inset:0;z-index:9999;background:#0a0a0f;cursor:pointer";
  d.innerHTML='<canvas style="position:fixed;inset:0"></canvas><div style="position:fixed;bottom:30px;left:0;right:0;text-align:center;color:'+C.lime+';font-family:monospace;letter-spacing:3px">[ click to exit ]</div>';
  document.body.appendChild(d);const cv=d.querySelector("canvas"),ctx=cv.getContext("2d");cv.width=innerWidth;cv.height=innerHeight;
  let drops=Array(Math.floor(cv.width/16)).fill(1);const ch="アカサ01<>#EM";let raf;
  (function dr(){ctx.fillStyle="rgba(10,10,15,.06)";ctx.fillRect(0,0,cv.width,cv.height);ctx.font="15px monospace";
    drops.forEach((y,i)=>{ctx.fillStyle=Math.random()>.97?C.magenta:C.cyan;ctx.fillText(ch[Math.random()*ch.length|0],i*16,y*16);
    if(y*16>cv.height&&Math.random()>.975)drops[i]=0;drops[i]++;});raf=requestAnimationFrame(dr);})();
  d.onclick=()=>{cancelAnimationFrame(raf);d.remove();};}
(function(){const seq=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];let buf=[];
  addEventListener("keydown",e=>{buf.push(e.key);buf=buf.slice(-seq.length);if(buf.join()===seq.join())showMatrix();});})();
window.matrix=showMatrix;

/* ============ REVEAL ============ */
(function(){
  try{
    if(typeof IntersectionObserver==="undefined"){throw new Error("no IO");}
    const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&x.target.classList.add("in")),{threshold:.1});
    document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
  }catch(e){
    // fallback: se IntersectionObserver não existir/falhar, mostra tudo direto
    document.querySelectorAll(".reveal").forEach(el=>el.classList.add("in"));
  }
})();

/* ============ HOLOGRAMA 3D ============ */
(function(){if(!window.THREE)return;const mount=document.getElementById("holo");if(!mount)return;
  const w=mount.clientWidth||320,h=mount.clientHeight||320;
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(55,w/h,.1,100);cam.position.z=6;
  const rn=new THREE.WebGLRenderer({antialias:true,alpha:true});rn.setPixelRatio(Math.min(devicePixelRatio,2));rn.setSize(w,h);rn.setClearColor(0,0);mount.appendChild(rn.domElement);
  const g1=new THREE.Mesh(new THREE.IcosahedronGeometry(2.1,1),new THREE.MeshBasicMaterial({color:0x38bdf8,wireframe:true,transparent:true,opacity:.6}));
  const g2=new THREE.Mesh(new THREE.IcosahedronGeometry(1.3,0),new THREE.MeshBasicMaterial({color:0x2563eb,wireframe:true,transparent:true,opacity:.45}));
  scene.add(g1,g2);
  const pts=new Float32Array(400*3);for(let i=0;i<400;i++){const r=3+Math.random()*1.5,a=Math.random()*6.28,b=Math.random()*3.14;
    pts[i*3]=r*Math.sin(b)*Math.cos(a);pts[i*3+1]=r*Math.sin(b)*Math.sin(a);pts[i*3+2]=r*Math.cos(b);}
  const pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pts,3));
  scene.add(new THREE.Points(pg,new THREE.PointsMaterial({color:0x22d3ee,size:.045,transparent:true,opacity:.8})));
  const clk=new THREE.Clock();let mx=0,my=0;addEventListener("mousemove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;});
  (function loop(){requestAnimationFrame(loop);const tt=clk.getElapsedTime();
    g1.rotation.x=tt*.2+my*.5;g1.rotation.y=tt*.3+mx*.5;g2.rotation.x=-tt*.4;g2.rotation.z=tt*.25;rn.render(scene,cam);})();
  addEventListener("resize",()=>{const nw=mount.clientWidth,nh=mount.clientHeight;if(nw&&nh){cam.aspect=nw/nh;cam.updateProjectionMatrix();rn.setSize(nw,nh);}});
})();

/* ============ CODING STATUS (avatar) ============ */
const CODING={en:["coding","git push","debugging","building API","deploying"],pt:["codando","git push","debugando","criando API","fazendo deploy"]};
(function(){
  const el=()=>document.querySelector(".coding [data-i18n='coding']");
  let k=0;
  setInterval(()=>{const e=el();if(!e)return;const arr=CODING[LANG]||CODING.en;k=(k+1)%arr.length;e.textContent="> "+arr[k];},2600);
})();

/* ============ INIT ============ */
window.__f="__all";
updateProjectCount();
loadAutoRepos();
try{
  applyI18n();
}catch(e){
  // se algo falhar, garante que projetos e certificações apareçam mesmo assim
  console.error("init error:",e);
  try{renderAboutSide();}catch(_){}
  try{renderChips();}catch(_){}
  try{renderFilters();}catch(_){}
  try{paint("__all");}catch(_){}
  try{renderTimeline();}catch(_){}
  try{renderCerts();}catch(_){}
  try{renderNetworks();}catch(_){}
  document.querySelectorAll(".reveal").forEach(el=>el.classList.add("in"));
}