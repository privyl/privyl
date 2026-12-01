// Text of the legal pages (privacy, terms, security), in English and Portuguese.
// Rule: describe only what the site and the library really do. Never promise "100% secure"
// or "fully LGPD/GDPR compliant".

import { GITHUB_URL, type Locale } from "./dictionaries";

export type LegalSlug = "privacy" | "terms" | "security";

export interface LegalBlock {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export interface LegalDoc {
  title: string;
  kicker: string;
  summary: string;
  /** Three short facts shown as cards at the top. */
  highlights: { title: string; body: string }[];
  blocks: LegalBlock[];
}

const UPDATED = "2026-12-01";
const ADVISORIES = `${GITHUB_URL}/security/advisories/new`;
const ISSUES = `${GITHUB_URL}/issues`;

const en: Record<LegalSlug, LegalDoc> = {
  privacy: {
    title: "Privacy policy",
    kicker: "Legal",
    summary:
      "Short version: this site has no cookies, no analytics and no trackers. Text you type in the demos never leaves your browser. The library makes no network calls.",
    highlights: [
      { title: "0 cookies", body: "We do not set any cookie or use browser storage." },
      { title: "0 trackers", body: "No analytics, ads, pixels or third-party scripts." },
      {
        title: "0 uploads",
        body: "Demos run in your browser. The security policy blocks uploads.",
      },
    ],
    blocks: [
      {
        heading: "Who we are",
        paragraphs: [
          "Privyl is an open-source project (MIT license) maintained by Nycolas Inowe. This policy covers this website and the privyl library.",
        ],
      },
      {
        heading: "What this website collects",
        paragraphs: [
          "We do not ask for, collect or store personal data. There are no accounts, forms, newsletters, cookies or analytics.",
          "Like every website, the server that delivers these pages receives technical data with each request: IP address, browser user agent, the address requested and the time. These logs are kept by our hosting provider for security and operation, under its own policy and retention period. We do not use them to identify or profile visitors.",
        ],
      },
      {
        heading: "Text you type in the demos",
        paragraphs: [
          "The playground, the live scan and the drag-and-drop scan run the real library inside your browser. Your text and your files are not uploaded, stored or logged.",
          "You can verify it: the site's Content Security Policy includes connect-src 'self', so the page cannot send data to any other domain. Open your browser's DevTools, Network tab, while using a demo.",
        ],
      },
      {
        heading: "The privyl library",
        list: [
          "It makes no network calls and has no telemetry.",
          "The vault (placeholder ↔ real value) lives in memory, on your machine, unless you decide to store it.",
          "It has no runtime dependencies.",
        ],
      },
      {
        heading: "Language preference",
        paragraphs: [
          "When you open the site without /en or /pt in the address, we read your browser's Accept-Language header once to choose a language. Nothing is stored.",
        ],
      },
      {
        heading: "Third parties",
        paragraphs: [
          "The GitHub star count is fetched by our server, not by your browser, so GitHub does not see your visit. Links to GitHub, AI providers and other sites open their own pages, with their own privacy policies.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "Laws such as Brazil's LGPD and the EU's GDPR give you rights over your personal data (access, correction, deletion and more). Because this site does not collect personal data, there is usually nothing to access or delete. If you have a question, open an issue on GitHub.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          `If this policy changes, the new version is published on this page and in the public repository, with its full history. Last update: ${UPDATED}.`,
        ],
      },
    ],
  },
  terms: {
    title: "Terms of use",
    kicker: "Legal",
    summary:
      "Privyl is free, open-source software provided as is. It reduces the risk of sending personal data to AI, but no tool detects everything.",
    highlights: [
      { title: "MIT license", body: "Use, copy, change and sell it. Keep the license notice." },
      { title: "As is", body: "No warranty of any kind, as stated in the license." },
      { title: "You decide", body: "You stay responsible for what your app sends to an AI." },
    ],
    blocks: [
      {
        heading: "The software",
        paragraphs: [
          "The privyl library, its command-line tool and its proxy are distributed under the MIT license. The license text in the repository is the only binding document for the software; these terms only summarize it and cover this website.",
        ],
      },
      {
        heading: "No guarantee of detection",
        paragraphs: [
          "Privyl uses patterns and check-digit validation to find personal data. It does not detect everything: names, street addresses, dates of birth, data inside images or PDFs and encoded data are not covered today. The public benchmark shows the measured precision and recall.",
          "Using Privyl does not, by itself, make an application compliant with LGPD, GDPR or any other law. It is one layer of protection, to be combined with good practices and legal advice.",
        ],
      },
      {
        heading: "Your responsibility",
        list: [
          "Test Privyl with your own data formats before relying on it.",
          "Protect the vault: it holds the real values.",
          "Follow the terms of the AI providers you use.",
        ],
      },
      {
        heading: "This website",
        paragraphs: [
          "All examples on this site use fictional data generated for demonstration. Do not paste real personal data from other people into the demos; even though nothing is uploaded, it is a good habit.",
          "Logos of AI models and runtimes are trademarks of their owners. Privyl is not affiliated with or endorsed by them.",
        ],
      },
      {
        heading: "Liability",
        paragraphs: [
          "To the extent allowed by law, the authors are not liable for any damage arising from the use of the software or this website, as stated in the MIT license.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          `These terms may change; the history is public on GitHub. Last update: ${UPDATED}.`,
        ],
      },
    ],
  },
  security: {
    title: "Security",
    kicker: "Trust",
    summary:
      "How this site and the library are protected, and how to report a vulnerability privately.",
    highlights: [
      {
        title: "Strict CSP",
        body: "Scripts need a per-request nonce. No data can leave to other domains.",
      },
      { title: "Pinned CI", body: "GitHub Actions pinned to commit hashes. Tests on every push." },
      { title: "Private reports", body: "Vulnerabilities go through GitHub Security Advisories." },
    ],
    blocks: [
      {
        heading: "Report a vulnerability",
        paragraphs: [
          "Please do not open a public issue. Report it privately through GitHub Security Advisories. Include the version, steps to reproduce and the impact you expect. Use fictional data in your report.",
          "We aim to acknowledge reports within a few days and will credit you in the advisory if you wish.",
        ],
      },
      {
        heading: "How this website is protected",
        list: [
          "Content Security Policy with a fresh random nonce on every request, 'strict-dynamic' and no eval in production.",
          "connect-src 'self': the page cannot send data to any other domain.",
          "frame-ancestors 'none' and X-Frame-Options DENY against clickjacking.",
          "HSTS with preload, nosniff, strict referrer policy and a restrictive Permissions-Policy.",
          "Subresource Integrity hashes on scripts, no source maps and no framework banner.",
          "Fonts are self-hosted: no request to font CDNs.",
        ],
      },
      {
        heading: "How the library is protected",
        list: [
          "No network calls and no runtime dependencies.",
          "Regular expressions are tested against crafted inputs to avoid ReDoS (slow-regex attacks).",
          "Placeholders the user already typed are never reused, and look-alike Unicode characters are normalized before detection.",
          "Findings never include the real value.",
        ],
      },
      {
        heading: "Machine-readable contact",
        paragraphs: [
          "This site publishes /.well-known/security.txt (RFC 9116) with the reporting address and policy.",
        ],
      },
      {
        heading: "Limits",
        paragraphs: [
          "No software is free of bugs. These measures reduce risk; they do not remove it. See the coverage section for what Privyl does not detect.",
        ],
      },
    ],
  },
};

const pt: Record<LegalSlug, LegalDoc> = {
  privacy: {
    title: "Política de privacidade",
    kicker: "Legal",
    summary:
      "Versão curta: este site não usa cookies, analytics nem rastreadores. O texto que você digita nas demos nunca sai do seu navegador. A biblioteca não faz chamadas de rede.",
    highlights: [
      { title: "0 cookies", body: "Não criamos cookies nem usamos armazenamento do navegador." },
      { title: "0 rastreadores", body: "Sem analytics, anúncios, pixels ou scripts de terceiros." },
      {
        title: "0 uploads",
        body: "As demos rodam no seu navegador. A política de segurança bloqueia envios.",
      },
    ],
    blocks: [
      {
        heading: "Quem somos",
        paragraphs: [
          "Privyl é um projeto open source (licença MIT) mantido por Nycolas Inowe. Esta política vale para este site e para a biblioteca privyl.",
        ],
      },
      {
        heading: "O que este site coleta",
        paragraphs: [
          "Não pedimos, não coletamos e não guardamos dados pessoais. Não há contas, formulários, newsletter, cookies ou analytics.",
          "Como todo site, o servidor que entrega estas páginas recebe dados técnicos em cada acesso: endereço IP, user agent do navegador, endereço pedido e horário. Esses registros ficam com nosso provedor de hospedagem, para segurança e operação, conforme a política e o prazo dele. Não usamos esses dados para identificar ou traçar perfil de ninguém.",
        ],
      },
      {
        heading: "Texto digitado nas demos",
        paragraphs: [
          "O playground, o scan ao vivo e o scan de arrastar e soltar rodam a biblioteca de verdade dentro do seu navegador. Seu texto e seus arquivos não são enviados, guardados nem registrados.",
          "Dá para conferir: a Content Security Policy do site inclui connect-src 'self', então a página não consegue enviar dados para nenhum outro domínio. Abra o DevTools do navegador, aba Network, enquanto usa uma demo.",
        ],
      },
      {
        heading: "A biblioteca privyl",
        list: [
          "Não faz chamadas de rede e não tem telemetria.",
          "O vault (substituto ↔ valor real) fica na memória, na sua máquina, a menos que você decida guardá-lo.",
          "Não tem dependências em tempo de execução.",
        ],
      },
      {
        heading: "Preferência de idioma",
        paragraphs: [
          "Quando você abre o site sem /en ou /pt no endereço, lemos uma vez o cabeçalho Accept-Language do navegador para escolher o idioma. Nada é guardado.",
        ],
      },
      {
        heading: "Terceiros",
        paragraphs: [
          "O número de estrelas do GitHub é buscado pelo nosso servidor, não pelo seu navegador, então o GitHub não vê sua visita. Links para GitHub, provedores de IA e outros sites abrem as páginas deles, com suas próprias políticas de privacidade.",
        ],
      },
      {
        heading: "Seus direitos",
        paragraphs: [
          "Leis como a LGPD e o GDPR garantem direitos sobre seus dados pessoais (acesso, correção, exclusão e outros). Como este site não coleta dados pessoais, normalmente não há nada para acessar ou apagar. Se tiver alguma dúvida, abra uma issue no GitHub.",
        ],
      },
      {
        heading: "Mudanças",
        paragraphs: [
          `Se esta política mudar, a nova versão é publicada nesta página e no repositório público, com todo o histórico. Última atualização: ${UPDATED}.`,
        ],
      },
    ],
  },
  terms: {
    title: "Termos de uso",
    kicker: "Legal",
    summary:
      "Privyl é software livre e open source, fornecido como está. Ele reduz o risco de enviar dados pessoais para IA, mas nenhuma ferramenta detecta tudo.",
    highlights: [
      { title: "Licença MIT", body: "Use, copie, altere e venda. Mantenha o aviso de licença." },
      { title: "Como está", body: "Sem garantia de nenhum tipo, como diz a licença." },
      { title: "Você decide", body: "Você continua responsável pelo que seu app envia para a IA." },
    ],
    blocks: [
      {
        heading: "O software",
        paragraphs: [
          "A biblioteca privyl, a ferramenta de linha de comando e o proxy são distribuídos sob a licença MIT. O texto da licença no repositório é o único documento que vale para o software; estes termos só resumem a licença e cobrem este site.",
        ],
      },
      {
        heading: "Sem garantia de detecção",
        paragraphs: [
          "Privyl usa padrões e validação de dígitos verificadores para encontrar dados pessoais. Não detecta tudo: nomes, endereços, datas de nascimento, dados dentro de imagens ou PDFs e dados codificados não são cobertos hoje. O benchmark público mostra a precisão e o recall medidos.",
          "Usar Privyl não deixa, por si só, uma aplicação em conformidade com a LGPD, o GDPR ou qualquer outra lei. É uma camada de proteção, para somar a boas práticas e orientação jurídica.",
        ],
      },
      {
        heading: "Sua responsabilidade",
        list: [
          "Teste a Privyl com os seus formatos de dados antes de depender dela.",
          "Proteja o vault: ele guarda os valores reais.",
          "Siga os termos dos provedores de IA que você usa.",
        ],
      },
      {
        heading: "Este site",
        paragraphs: [
          "Todos os exemplos deste site usam dados fictícios gerados para demonstração. Não cole dados pessoais reais de outras pessoas nas demos; mesmo sem nenhum envio, é um bom hábito.",
          "Logos de modelos de IA e runtimes são marcas dos seus donos. Privyl não é afiliada a eles nem endossada por eles.",
        ],
      },
      {
        heading: "Responsabilidade",
        paragraphs: [
          "Na medida permitida por lei, os autores não respondem por danos causados pelo uso do software ou deste site, como diz a licença MIT.",
        ],
      },
      {
        heading: "Mudanças",
        paragraphs: [
          `Estes termos podem mudar; o histórico é público no GitHub. Última atualização: ${UPDATED}.`,
        ],
      },
    ],
  },
  security: {
    title: "Segurança",
    kicker: "Confiança",
    summary:
      "Como este site e a biblioteca são protegidos, e como reportar uma vulnerabilidade em particular.",
    highlights: [
      {
        title: "CSP rígida",
        body: "Scripts precisam de um nonce novo a cada acesso. Nenhum dado sai para outros domínios.",
      },
      {
        title: "CI fixada",
        body: "GitHub Actions fixadas por hash de commit. Testes em todo push.",
      },
      { title: "Reporte privado", body: "Vulnerabilidades vão pelo GitHub Security Advisories." },
    ],
    blocks: [
      {
        heading: "Reportar uma vulnerabilidade",
        paragraphs: [
          "Por favor, não abra uma issue pública. Reporte em particular pelo GitHub Security Advisories. Informe a versão, os passos para reproduzir e o impacto esperado. Use dados fictícios no relato.",
          "Buscamos responder em poucos dias e damos o crédito no advisory, se você quiser.",
        ],
      },
      {
        heading: "Como este site é protegido",
        list: [
          "Content Security Policy com nonce aleatório novo a cada acesso, 'strict-dynamic' e sem eval em produção.",
          "connect-src 'self': a página não consegue enviar dados para nenhum outro domínio.",
          "frame-ancestors 'none' e X-Frame-Options DENY contra clickjacking.",
          "HSTS com preload, nosniff, referrer policy rígida e Permissions-Policy restritiva.",
          "Hashes de Subresource Integrity nos scripts, sem source maps e sem banner do framework.",
          "Fontes hospedadas no próprio site: nenhuma requisição a CDNs de fontes.",
        ],
      },
      {
        heading: "Como a biblioteca é protegida",
        list: [
          "Nenhuma chamada de rede e nenhuma dependência em tempo de execução.",
          "Expressões regulares testadas com entradas maliciosas para evitar ReDoS (ataques de regex lenta).",
          "Substitutos que o usuário já digitou nunca são reaproveitados, e caracteres Unicode parecidos são normalizados antes da detecção.",
          "Os findings nunca trazem o valor real.",
        ],
      },
      {
        heading: "Contato legível por máquina",
        paragraphs: [
          "Este site publica /.well-known/security.txt (RFC 9116) com o endereço de reporte e a política.",
        ],
      },
      {
        heading: "Limites",
        paragraphs: [
          "Nenhum software é livre de bugs. Essas medidas reduzem o risco; não eliminam. Veja a seção de cobertura para saber o que a Privyl não detecta.",
        ],
      },
    ],
  },
};

export const LEGAL_SLUGS: LegalSlug[] = ["privacy", "terms", "security"];
export const LEGAL_UPDATED = UPDATED;
export const LEGAL_LINKS = { advisories: ADVISORIES, issues: ISSUES };

export const getLegal = (lang: Locale, slug: LegalSlug): LegalDoc =>
  (lang === "pt" ? pt : en)[slug];
