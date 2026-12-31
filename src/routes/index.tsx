import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, Brain, Calculator, Check, ChevronDown, CircleCheck, ClipboardX, Clock, CreditCard, FileQuestion, FileText, Files, Gift, Infinity, Landmark, Layers, Lock, Mail, Minus, Pause, Play, Plus, RefreshCw, Scale, SearchCheck, ShieldCheck, Target, TriangleAlert, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  CHECKOUT_BASICO,
  CHECKOUT_PREMIUM,
  UPGRADE_CHECKOUT_URL,
  UPGRADE_BASIC_PRICE,
  UPGRADE_POPUP_ENABLED,
  UPGRADE_SPECIAL_PRICE,
  TRACKING_CONSENT_STORAGE_KEY,
  captureTrackingParams,
  withTrackingParams,
} from "@/config/links";
import UpgradePopup from "@/components/UpgradePopup";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import heroProduct from "@/assets/uploads/44060.webp";
import preparationBundle from "@/assets/uploads/38746.png";
import basicPlanImage from "@/assets/uploads/39026.png";
import premiumPlanImage from "@/assets/uploads/39017.png";
import map001 from "@/assets/uploads/44856.webp";
import essentialCraseRules from "@/assets/uploads/44093.webp";
import essentialCraseRulesMobile from "@/assets/uploads/44542.webp";
import practicalCraseExample from "@/assets/uploads/44094.webp";
import craseExamTrap from "@/assets/uploads/44095.webp";
import craseReviewTest from "@/assets/uploads/44096.webp";
import craseReviewTestMobile from "@/assets/uploads/44543.webp";
import map017 from "@/assets/uploads/44854.webp";
import map023 from "@/assets/uploads/44852.webp";
import map046 from "@/assets/uploads/44857.webp";
import map063 from "@/assets/uploads/44853.webp";
import map085 from "@/assets/uploads/44855.webp";
import penalCrimesMap from "@/assets/uploads/44858.webp";

import printedReview from "@/assets/uploads/44555.png";
import mobileStudy from "@/assets/uploads/44553.png";

import notebookStudy from "@/assets/uploads/44554.png";

import trainingBonusImage from "@/assets/uploads/44864.webp";
import simulationBonusImage from "@/assets/uploads/38933.png";
import gabaritoBonusImage from "@/assets/uploads/44851.webp";
import reviewPlanBonusImage from "@/assets/uploads/38936.png";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mapa da Aprovação TJ 2027 — +120 mapas mentais" },
      { name: "description", content: "+120 mapas mentais + 4 bônus para concursos de Tribunais de Justiça. Pagamento único de R$ 47,00." },
    ],
  }),
  component: Index,
});

function Cta({ children, href = "#oferta", onClick }: { children: ReactNode; href?: string; onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <a href={href} onClick={onClick} className="mx-auto block w-full max-w-md rounded-xl bg-primary px-6 py-4 text-center text-sm font-bold uppercase tracking-wide text-primary-foreground shadow-(--shadow-cta) transition-transform hover:scale-[1.02]">
      {children}
    </a>
  );
}
function hasCheckoutDestination(destination: string) {
  if (!destination.trim() || destination.trim() === "#" || typeof window === "undefined") return false;

  try {
    const url = new URL(destination, window.location.origin);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}
function Pill({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider ${dark ? "bg-navy text-accent" : "bg-primary text-primary-foreground"}`}>{children}</span>
  );
}
function Section({ children, tone = "bg-background", id, compact }: { children: ReactNode; tone?: string; id?: string; compact?: boolean }) {
  return (
    <section id={id} className={`${tone} px-4 ${compact ? "py-6" : "py-12"} sm:px-5 sm:py-16`}>
      <div className="mx-auto max-w-3xl">{children}</div>
    </section>
  );
}
function H2({ children }: { children: ReactNode }) {
  return <h2 className="text-balance text-center text-2xl font-bold leading-tight text-foreground sm:text-3xl">{children}</h2>;
}
function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3 text-left text-sm">
      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="size-3" strokeWidth={3} /></span>
      <span className="min-w-0">{children}</span>
    </li>
  );
}

function getNextSaoPauloMidnight(now: Date) {
  const timeZone = "America/Sao_Paulo";
  const dateParts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const getPart = (parts: Intl.DateTimeFormatPart[], type: string) =>
    Number(parts.find((part) => part.type === type)?.value);
  const tomorrow = new Date(Date.UTC(
    getPart(dateParts, "year"),
    getPart(dateParts, "month") - 1,
    getPart(dateParts, "day") + 1,
  ));
  const targetUtc = Date.UTC(tomorrow.getUTCFullYear(), tomorrow.getUTCMonth(), tomorrow.getUTCDate());
  const localDateTime = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });

  let timestamp = targetUtc;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const parts = localDateTime.formatToParts(new Date(timestamp));
    const localTimestamp = Date.UTC(
      getPart(parts, "year"),
      getPart(parts, "month") - 1,
      getPart(parts, "day"),
      getPart(parts, "hour"),
      getPart(parts, "minute"),
      getPart(parts, "second"),
    );
    timestamp += targetUtc - localTimestamp;
  }

  return timestamp;
}

function LaunchBanner() {
  const [date, setDate] = useState("");

  useEffect(() => {
    let timeoutId: number;

    const updateDate = () => {
      const now = new Date();
      setDate(new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }).format(now));

      timeoutId = window.setTimeout(
        updateDate,
        Math.max(1, getNextSaoPauloMidnight(now) - now.getTime() + 25),
      );
    };

    updateDate();
    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <div className="bg-navy px-3 py-2 text-center text-[11px] font-semibold leading-tight tracking-wide text-navy-foreground sm:px-4 sm:text-xs">
      ⚡ OFERTA ESPECIAL DE LANÇAMENTO{date && ` • ${date}`}
    </div>
  );
}

const maps = [
  { t: "Mapa 001 — Interpretação de textos", img: map001 },
  { t: "Mapa 017 — Crase", img: map017 },
  { t: "Mapa 023 — Negação de proposições", img: map023 },
  { t: "Mapa 046 — Remédios constitucionais", img: map046 },
  { t: "Mapa 063 — Elementos e atributos dos atos administrativos", img: map063 },
  { t: "Mapa 085 — Atos e prazos processuais", img: map085 },
  { t: "Mapa 105 — Crimes contra a Administração · Direito Penal", img: penalCrimesMap },
];
const modules = [
  {
    n: "01",
    c: 20,
    t: "Língua Portuguesa",
    tags: ["Interpretação de textos", "Gramática", "Sintaxe"],
    s: [
      "001 — Interpretação de textos",
      "002 — Informações explícitas e inferências",
      "003 — Ponto de vista e intenção do autor",
      "004 — Coesão textual",
      "005 — Coerência textual",
      "006 — Sinônimos e antônimos",
      "007 — Sentido literal e figurado",
      "008 — Classes de palavras",
      "009 — Pronomes e seus referentes",
      "010 — Tempos e modos verbais",
      "011 — Conjunções e relações de sentido",
      "012 — Preposições",
      "013 — Concordância verbal",
      "014 — Concordância nominal",
      "015 — Regência verbal",
      "016 — Regência nominal",
      "017 — Crase: quando usar e quando não usar",
      "018 — Colocação pronominal",
      "019 — Pontuação e emprego da vírgula",
      "020 — Reescrita de frases e preservação do sentido",
    ],
  },
  {
    n: "02",
    c: 22,
    t: "Raciocínio Lógico, Matemática e Informática",
    tags: ["Raciocínio Lógico", "Matemática", "Informática"],
    s: [
      "021 — Proposições e valores lógicos",
      "022 — Conectivos e tabelas-verdade",
      "023 — Negação de proposições e leis de De Morgan",
      "024 — Equivalências lógicas",
      "025 — Argumentação lógica",
      "026 — Diagramas e teoria dos conjuntos",
      "027 — Sequências lógicas",
      "028 — Problemas de raciocínio lógico",
      "029 — Frações e operações básicas",
      "030 — Razão, proporção e regra de três",
      "031 — Porcentagem",
      "032 — Equações do primeiro grau",
      "033 — Média aritmética e interpretação de gráficos",
      "034 — Windows: arquivos, pastas e atalhos",
      "035 — Word: edição e formatação",
      "036 — Excel: fórmulas e funções",
      "037 — Excel: referências relativas e absolutas",
      "038 — Internet e navegadores",
      "039 — Correio eletrônico",
      "040 — Computação em nuvem e colaboração",
      "041 — Segurança da informação: tríade CID",
      "042 — LGPD e proteção de dados pessoais",
    ],
  },
  {
    n: "03",
    c: 30,
    t: "Direito Constitucional e Administrativo",
    tags: ["Direito Constitucional", "Direito Administrativo"],
    s: [
      "043 — Princípios fundamentais da Constituição",
      "044 — Direitos e garantias fundamentais",
      "045 — Direitos e deveres individuais e coletivos",
      "046 — Remédios constitucionais",
      "047 — Habeas corpus e mandado de segurança",
      "048 — Direitos sociais",
      "049 — Nacionalidade",
      "050 — Direitos políticos",
      "051 — Organização político-administrativa",
      "052 — Separação dos Poderes",
      "053 — Poder Legislativo e Poder Executivo",
      "054 — Organização do Poder Judiciário",
      "055 — Competências dos órgãos do Judiciário",
      "056 — Conselho Nacional de Justiça — CNJ",
      "057 — Administração Pública e servidores na Constituição",
      "058 — Princípios da Administração Pública — LIMPE",
      "059 — Administração direta e indireta",
      "060 — Centralização, descentralização e desconcentração",
      "061 — Poderes administrativos",
      "062 — Poder de polícia e abuso de poder",
      "063 — Elementos e atributos dos atos administrativos",
      "064 — Atos administrativos: anulação, revogação e convalidação",
      "065 — Agentes públicos: cargo, emprego e função",
      "066 — Responsabilidade civil do Estado",
      "067 — Controle da Administração Pública",
      "068 — Processo administrativo",
      "069 — Improbidade administrativa",
      "070 — Licitações: modalidades e princípios",
      "071 — Dispensa e inexigibilidade de licitação",
      "072 — Contratos administrativos",
    ],
  },
  {
    n: "04",
    c: 23,
    t: "Direito Civil e Processo Civil",
    tags: ["Direito Civil", "CPC", "Juizados Especiais"],
    s: [
      "073 — LINDB: vigência e aplicação das leis",
      "074 — Personalidade e capacidade civil",
      "075 — Pessoas jurídicas",
      "076 — Domicílio e bens",
      "077 — Fatos e negócios jurídicos",
      "078 — Invalidade do negócio jurídico",
      "079 — Prescrição e decadência",
      "080 — Obrigações e inadimplemento",
      "081 — Responsabilidade civil",
      "082 — Jurisdição, ação e competência",
      "083 — Sujeitos do processo",
      "084 — Impedimento e suspeição do juiz",
      "085 — Atos processuais",
      "086 — Prazos processuais no CPC",
      "087 — Citação e intimação",
      "088 — Tutela de urgência e tutela da evidência",
      "089 — Petição inicial e contestação",
      "090 — Revelia",
      "091 — Provas no processo civil",
      "092 — Sentença e coisa julgada",
      "093 — Recursos: apelação, agravos e embargos",
      "094 — Cumprimento de sentença e execução",
      "095 — Juizados Especiais Cíveis e da Fazenda Pública",
    ],
  },
  {
    n: "05",
    c: 20,
    t: "Direito Penal e Processo Penal",
    tags: ["Direito Penal", "Processo Penal", "Legislação Penal"],
    s: [
      "096 — Aplicação da lei penal",
      "097 — Teoria do crime",
      "098 — Dolo e culpa",
      "099 — Consumação e tentativa",
      "100 — Excludentes de ilicitude",
      "101 — Crimes contra a Administração Pública",
      "102 — Peculato, concussão e corrupção",
      "103 — Prevaricação e crimes funcionais",
      "104 — Crimes contra a fé pública",
      "105 — Crimes contra a administração da Justiça",
      "106 — Inquérito policial",
      "107 — Ação penal pública e privada",
      "108 — Sujeitos do processo penal",
      "109 — Citação e intimação no processo penal",
      "110 — Prisão em flagrante, preventiva e temporária",
      "111 — Provas e cadeia de custódia",
      "112 — Procedimentos penais e instrução criminal",
      "113 — Tribunal do Júri",
      "114 — Recursos penais e habeas corpus",
      "115 — Juizados Especiais Criminais",
    ],
  },
  {
    n: "06",
    c: 10,
    t: "Ética, Acessibilidade e Temas Complementares",
    tags: ["Ética", "Acessibilidade", "Direitos Humanos"],
    s: [
      "116 — Ética no serviço público",
      "117 — Deveres e responsabilidades do servidor",
      "118 — Estatuto da Pessoa com Deficiência",
      "119 — Acessibilidade e atendimento prioritário",
      "120 — Direitos humanos e não discriminação",
      "121 — Lei de Acesso à Informação",
      "122 — Processo judicial eletrônico",
      "123 — Direito de acesso à justiça",
      "124 — Estrutura da redação dissertativa",
      "125 — Legislação institucional: organização judiciária e roteiro de estudo das normas locais",
    ],
  },
];
const bonuses = [
  { n: "01", t: "Caderno de Treino TJ 2027", d: "Cada mapa acompanhado de uma questão autoral para testar o que você aprendeu. São 120 questões com a mesma numeração dos mapas.", h: "Errou a questão 074? Abra o mapa 074." },
  { n: "02", t: "Simulado Tribunais 2027", d: "80 questões autorais de múltipla escolha para testar seus conhecimentos, praticar o controle do tempo e identificar os assuntos que precisam de reforço.", h: "Descubra seus pontos fracos antes da prova." },
  { n: "03", t: "Gabarito Comentado TJ 2027", d: "As 240 questões corrigidas, com explicações das alternativas e indicação dos mapas que você precisa revisar.", h: "Transforme cada erro em uma oportunidade de aprendizado." },
  { n: "04", t: "Roteiro de Revisão em 14 Dias", d: "Uma rotina organizada com 12 sessões de revisão de 60 minutos, um simulado no dia 13 e a correção no dia 14.", h: "Sente para estudar sabendo exatamente o que abrir." },
];
const faqs: [string, ReactNode][] = [
  [
    "O material serve para qualquer concurso de TJ?",
    <>O material reúne as principais disciplinas comuns aos concursos de Tribunais de Justiça, especialmente para cargos de técnico e analista judiciário. Recomendamos conferir o edital do seu concurso para identificar os conteúdos específicos exigidos.</>,
  ],
  [
    "Já faço cursinho. Vale a pena adquirir o material?",
    <>Sim. O Mapa da Aprovação TJ 2027 foi desenvolvido como material complementar de revisão. Você pode utilizar os mapas para revisar os assuntos estudados no cursinho, sem precisar produzir todos os seus resumos.</>,
  ],
  [
    "Qual é a diferença entre os dois pacotes?",
    <>O Pacote Básico, de <strong>R$ 27</strong>, inclui os <strong>+120 mapas mentais</strong>. O Pacote Completo, de <strong>R$ 47</strong>, inclui também o Caderno de Treino, o Simulado, o Gabarito Comentado e o Roteiro de Revisão em 14 Dias.</>,
  ],
  [
    "Estou começando a estudar agora. O material serve para mim?",
    <>Sim. Os mapas ajudam a compreender e organizar os principais conteúdos desde o início da preparação, como complemento aos seus estudos teóricos.</>,
  ],
  [
    "Preciso criar meus próprios mapas mentais?",
    <>Não. Os mapas já estão organizados com conceitos, regras, exceções, exemplos e testes de fixação, permitindo que você concentre seu tempo na revisão.</>,
  ],
  [
    "As questões são de provas anteriores?",
    <>O Caderno de Treino e o Simulado contêm questões autorais elaboradas com base nos conteúdos abordados pelo material.</>,
  ],
  [
    "Como vou receber o material?",
    <>Após a confirmação do pagamento, você receberá as instruções de acesso diretamente no e-mail informado durante a compra.</>,
  ],
  [
    "O material é digital ou físico?",
    <>É 100% digital, em formato PDF. Você pode acessar pelo celular, tablet ou computador e imprimir as páginas em A4, se preferir.</>,
  ],
  [
    "Preciso pagar alguma mensalidade?",
    <>Não. O pagamento é único e o acesso aos materiais do pacote adquirido é <strong>vitalício</strong>.</>,
  ],
  [
    "E se eu não gostar do material?",
    <>Você conta com uma garantia de <strong>7 dias</strong>. Caso o material não atenda às suas expectativas, poderá solicitar o <strong>reembolso integral</strong> dentro desse período.</>,
  ],
];

const disciplineGroups: Record<string, { name: string; start: number; count: number }[]> = {
  "01": [{ name: "Língua Portuguesa", start: 1, count: 20 }],
  "02": [
    { name: "Raciocínio Lógico", start: 21, count: 8 },
    { name: "Matemática", start: 29, count: 5 },
    { name: "Informática", start: 34, count: 9 },
  ],
  "03": [
    { name: "Constitucional", start: 43, count: 15 },
    { name: "Administrativo", start: 58, count: 15 },
  ],
  "04": [
    { name: "Direito Civil", start: 73, count: 9 },
    { name: "Processo Civil", start: 82, count: 14 },
  ],
  "05": [
    { name: "Direito Penal", start: 96, count: 10 },
    { name: "Processo Penal", start: 106, count: 10 },
  ],
  "06": [
    { name: "Ética no Serviço Público", start: 116, count: 2 },
    { name: "Acessibilidade", start: 118, count: 2 },
    { name: "Direitos Humanos", start: 120, count: 1 },
    { name: "Temas Complementares", start: 121, count: 5 },
  ],
};

const footerSupplier = {
  fullName: "",
  cpf: "",
  address: "",
};

const footerDocuments = {
  termsUrl: "",
  privacyUrl: "",
};

function Index() {
  const [upgradePopupOpen, setUpgradePopupOpen] = useState(false);
  const upgradeNavigationStartedRef = useRef(false);
  const upgradePopupAvailable = UPGRADE_POPUP_ENABLED && (import.meta.env.DEV || hasCheckoutDestination(UPGRADE_CHECKOUT_URL));

  useEffect(() => {
    const handlePageShow = () => {
      captureTrackingParams();
      upgradeNavigationStartedRef.current = false;
      setUpgradePopupOpen(false);
    };

    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  function trackUpgradeEvent(eventName: string, offer: string, price: number) {
    window.dispatchEvent(new CustomEvent(eventName, {
      detail: { offer, price, currency: "BRL", source: "pacote_basico" },
    }));
  }

  function updateTrackingPreference(granted: boolean) {
    try {
      window.localStorage.setItem(TRACKING_CONSENT_STORAGE_KEY, granted ? "granted" : "denied");
    } catch {
      // A escolha vale durante esta visita, mesmo se o armazenamento estiver indisponível.
    }
    window.dispatchEvent(new CustomEvent("tj2027-tracking-consent-change", { detail: granted }));
  }

  function handleBasicPurchaseClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (upgradeNavigationStartedRef.current) {
      event.preventDefault();
      return;
    }

    if (upgradePopupAvailable) {
      event.preventDefault();
      setUpgradePopupOpen(true);
      trackUpgradeEvent("upgrade_popup_view", "pacote_completo", UPGRADE_SPECIAL_PRICE);
      return;
    }

    if (hasCheckoutDestination(CHECKOUT_BASICO)) {
      event.preventDefault();
      upgradeNavigationStartedRef.current = true;
      window.location.assign(withTrackingParams(CHECKOUT_BASICO));
    }
  }

  function handleUpgradePopupClose(open: boolean) {
    if (!open && upgradePopupOpen) {
      trackUpgradeEvent("upgrade_popup_close", "pacote_completo", UPGRADE_SPECIAL_PRICE);
    }
    setUpgradePopupOpen(open);
  }

  function handleUpgradeAccept() {
    if (upgradeNavigationStartedRef.current || !hasCheckoutDestination(UPGRADE_CHECKOUT_URL)) return;
    upgradeNavigationStartedRef.current = true;
    trackUpgradeEvent("upgrade_popup_accept", "pacote_completo", UPGRADE_SPECIAL_PRICE);
    setUpgradePopupOpen(false);
    window.location.assign(withTrackingParams(UPGRADE_CHECKOUT_URL));
  }

  function handleUpgradeDecline() {
    if (upgradeNavigationStartedRef.current) return;
    trackUpgradeEvent("upgrade_popup_decline", "pacote_basico", UPGRADE_BASIC_PRICE);
    setUpgradePopupOpen(false);

    if (hasCheckoutDestination(CHECKOUT_BASICO)) {
      upgradeNavigationStartedRef.current = true;
      window.location.assign(withTrackingParams(CHECKOUT_BASICO));
    }
  }

  const [mapsCarouselPaused, setMapsCarouselPaused] = useState(false);
  const [carouselMapIndex, setCarouselMapIndex] = useState(0);
  const [activeMapIndex, setActiveMapIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [openModule, setOpenModule] = useState("");
  const [showAllMaps, setShowAllMaps] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<"complete" | "basic">("complete");
  const mapsCarouselViewportRef = useRef<HTMLDivElement>(null);
  const mapsCarouselTrackRef = useRef<HTMLDivElement>(null);
  const mapsCarouselDragRef = useRef<{
    pointerId: number;
    startX: number;
    startTime: number;
    duration: number;
    startScrollLeft: number;
    wasPaused: boolean;
    moved: boolean;
  } | null>(null);
  const suppressMapClickRef = useRef(false);
  const mapViewerTriggerRef = useRef<HTMLButtonElement | null>(null);
  const mapViewerScrollPositionRef = useRef(0);
  const mapViewerPreviousPauseRef = useRef(false);
  const mapViewerPointersRef = useRef(new Map<number, { x: number; y: number }>());
  const mapViewerPinchDistanceRef = useRef<number | null>(null);
  const isMapViewerOpen = activeMapIndex !== null;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!isMapViewerOpen) return;

    const body = document.body;
    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
    };
    mapViewerScrollPositionRef.current = window.scrollY;
    body.style.position = "fixed";
    body.style.top = `-${mapViewerScrollPositionRef.current}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMapIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveMapIndex((index) => index === null ? null : (index + 1) % maps.length);
        setZoom(1);
      } else if (event.key === "ArrowLeft") {
        setActiveMapIndex((index) => index === null ? null : (index - 1 + maps.length) % maps.length);
        setZoom(1);
      } else if (event.key === "+" || event.key === "=") {
        setZoom((current) => Math.min(4, current + 0.5));
      } else if (event.key === "-") {
        setZoom((current) => Math.max(1, current - 0.5));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      body.style.position = previousBodyStyles.position;
      body.style.top = previousBodyStyles.top;
      body.style.width = previousBodyStyles.width;
      body.style.overflow = previousBodyStyles.overflow;
      window.scrollTo(0, mapViewerScrollPositionRef.current);
      setMapsCarouselPaused(mapViewerPreviousPauseRef.current);
      window.requestAnimationFrame(() => {
        const trigger = mapViewerTriggerRef.current;
        if (trigger?.closest('[aria-hidden="true"]')) {
          mapsCarouselViewportRef.current?.focus();
        } else {
          trigger?.focus();
        }
      });
    };
  }, [isMapViewerOpen]);

  function openMapViewer(index: number, trigger: HTMLButtonElement) {
    mapViewerPreviousPauseRef.current = mapsCarouselPaused;
    mapViewerTriggerRef.current = trigger;
    mapViewerPointersRef.current.clear();
    mapViewerPinchDistanceRef.current = null;
    setZoom(1);
    setMapsCarouselPaused(true);
    setActiveMapIndex(index);
  }

  function handleViewerPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "touch") return;
    mapViewerPointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (mapViewerPointersRef.current.size === 2) {
      const [first, second] = Array.from(mapViewerPointersRef.current.values());
      mapViewerPinchDistanceRef.current = Math.hypot(first.x - second.x, first.y - second.y);
    }
  }

  function handleViewerPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "touch" || !mapViewerPointersRef.current.has(event.pointerId)) return;
    mapViewerPointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (mapViewerPointersRef.current.size < 2) return;

    const [first, second] = Array.from(mapViewerPointersRef.current.values());
    const distance = Math.hypot(first.x - second.x, first.y - second.y);
    const previousDistance = mapViewerPinchDistanceRef.current;
    if (previousDistance && distance > 0) {
      setZoom((current) => Math.max(1, Math.min(4, current * distance / previousDistance)));
    }
    mapViewerPinchDistanceRef.current = distance;
  }

  function handleViewerPointerEnd(event: React.PointerEvent<HTMLDivElement>) {
    mapViewerPointersRef.current.delete(event.pointerId);
    if (mapViewerPointersRef.current.size < 2) mapViewerPinchDistanceRef.current = null;
  }

  function moveMapsCarousel(direction: number) {
    const viewport = mapsCarouselViewportRef.current;
    if (viewport && window.matchMedia("(max-width: 1023px)").matches) {
      const step = viewport.clientWidth + 16;
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      const nextPosition = viewport.scrollLeft + direction * step;
      const wrapsToStart = direction > 0 && nextPosition >= maxScroll - 4;
      const wrapsToEnd = direction < 0 && viewport.scrollLeft <= 4;

      viewport.scrollTo({
        left: wrapsToStart ? 0 : wrapsToEnd ? maxScroll : Math.max(0, Math.min(maxScroll, nextPosition)),
        behavior: "smooth",
      });
      setMapsCarouselPaused(true);
      return;
    }

    const animation = mapsCarouselTrackRef.current?.getAnimations()[0];

    if (animation?.effect) {
      const duration = Number(animation.effect.getComputedTiming().duration);
      if (Number.isFinite(duration) && duration > 0) {
        const step = duration / 6;
        const currentTime = Number(animation.currentTime ?? 0);
        animation.currentTime = ((currentTime + direction * step) % duration + duration) % duration;
        return;
      }
    }

    mapsCarouselViewportRef.current?.scrollBy({ left: direction * 260, behavior: "smooth" });
  }

  return (
    <main className="bg-background font-sans text-foreground">
      <LaunchBanner />
      <UpgradePopup
        open={upgradePopupOpen}
        onOpenChange={handleUpgradePopupClose}
        onAccept={handleUpgradeAccept}
        onDecline={handleUpgradeDecline}
      />

      {/* 01 */}
      <Section tone="bg-linear-to-b from-background to-card" compact>
        <div className="-my-1 flex flex-col items-center text-center sm:-my-6 sm:block">
          <div className="order-1 self-center sm:order-none"><Pill>Mapa da Aprovação TJ 2027</Pill></div>
          <h1 className="order-2 mt-2 w-full text-balance text-[26px] font-extrabold leading-[1.12] text-navy sm:order-none sm:mt-3 sm:text-4xl sm:leading-tight">
            <span className="text-primary">+120 mapas mentais</span> para concursos de TJ.
          </h1>
          <p className="order-3 mt-1 w-full text-balance text-base font-medium leading-snug text-navy sm:order-none sm:text-lg">
            Revise as principais matérias e chegue mais preparado à prova.
          </p>
          <div className="order-4 mx-auto mt-2 aspect-[3/2] w-full max-w-[570px] sm:order-none sm:mt-3">
            <img src={heroProduct} alt="Materiais do Mapa da Aprovação TJ 2027 em livro, tablet, celular e mapas mentais" loading="eager" fetchPriority="high" decoding="async" className="block h-full w-full object-contain" width={1536} height={1024} />
          </div>

          <div className="order-5 mt-3 w-full sm:order-none">
            <Cta
              href="#mapas-mentais"
              onClick={(event) => {
                event.preventDefault();
                document.getElementById("mapas-mentais")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              QUERO MEU MAPA DA APROVAÇÃO →
            </Cta>
          </div>
          <p className="order-6 mt-2 w-full text-xs text-muted-foreground sm:order-none">
            Material 100% digital · Acesso imediato · Garantia de 7 dias
          </p>
          <ul className="order-7 mx-auto mt-5 w-full max-w-xl space-y-3 text-left sm:order-none sm:mt-6">
            <CheckItem><strong>Revise sem perder horas criando resumos.</strong> Um tema por página, organizado de forma visual e objetiva.</CheckItem>
            <CheckItem><strong>Domine os detalhes que decidem a questão.</strong> Regras, exceções, exemplos e pegadinhas da banca em destaque.</CheckItem>
            <CheckItem><strong>Estude onde e quando puder.</strong> Acesse pelo celular, computador ou imprima seus mapas.</CheckItem>
          </ul>
        </div>
      </Section>

      {/* 02 */}
      <Section tone="bg-card">
        <div className="mx-auto max-w-[740px]">
          <h2 className="mx-auto max-w-2xl text-balance text-center text-[24px] font-bold leading-tight text-navy sm:text-3xl">
            Você estuda para o TJ, mas sente que nunca consegue estudar o suficiente?
          </h2>
          <div className="mx-auto mt-3 max-w-2xl text-center text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            <p>Você trabalha o dia inteiro, chega em casa cansado e, mesmo assim, encontra forças para estudar.</p>
            <p className="mt-2">Mas a realidade é que...</p>
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex items-start gap-3 rounded-xl border border-destructive/15 bg-background p-4 shadow-sm sm:p-5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive/80">
                <Clock className="size-5" />
              </span>
              <p className="min-w-0 pt-1 text-left text-[15px] leading-relaxed text-foreground sm:text-base">
                <strong>As matérias se acumulam</strong> e o tempo nunca parece suficiente.
              </p>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-destructive/15 bg-background p-4 shadow-sm sm:p-5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive/80">
                <Files className="size-5" />
              </span>
              <p className="min-w-0 pt-1 text-left text-[15px] leading-relaxed text-foreground sm:text-base">
                <strong>Você passa horas fazendo resumos</strong>, mas mal consegue revisá-los.
              </p>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-background p-4 shadow-sm sm:p-5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive/80">
                <ClipboardX className="size-5" />
              </span>
              <p className="min-w-0 pt-1 text-left text-[15px] leading-relaxed text-foreground sm:text-base">
                Na hora de resolver questões, <strong>erra justamente aquilo que já estudou.</strong>
              </p>
            </div>
          </div>

          <p className="mt-5 text-center text-lg font-bold leading-snug text-navy sm:text-xl">
            Seu esforço não deveria se perder em centenas de páginas de apostilas.
          </p>
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-4 text-center sm:p-5">
            <p className="text-[15px] leading-relaxed text-foreground sm:text-base">
              Com o Mapa da Aprovação TJ 2027, você encontra os principais conteúdos organizados em <strong className="text-primary">mapas mentais prontos para revisar</strong>, sempre que precisar.
            </p>
          </div>

          <p className="mt-5 text-center text-base font-bold leading-relaxed text-navy sm:text-lg">
            Menos tempo fazendo resumos. <span className="text-primary">Mais tempo se preparando para conquistar sua vaga.</span>
          </p>
          <div className="mt-5">
            <Cta><span className="whitespace-nowrap text-xs sm:text-sm">QUERO CHEGAR MAIS PREPARADO À PROVA →</span></Cta>
          </div>
        </div>
      </Section>

      {/* 03 */}
      <Section tone="bg-secondary" id="mapas-mentais">
        <H2>Veja alguns dos +120 mapas mentais que você vai receber</H2>
        <p className="mt-3 text-center text-sm text-muted-foreground">Conteúdos organizados para facilitar a compreensão, a memorização e a revisão.</p>
        <div
          ref={mapsCarouselViewportRef}
          className="maps-carousel-viewport mt-8 overflow-x-auto overflow-y-hidden overscroll-x-contain max-lg:px-0 snap-x snap-mandatory touch-pan-y lg:overflow-x-auto lg:overflow-y-hidden lg:px-4"
          tabIndex={0}
          role="region"
          aria-label="Carrossel de sete mapas mentais"
          onPointerDown={(event) => {
            if (event.pointerType === "mouse" && event.button !== 0) return;
            const animation = mapsCarouselTrackRef.current?.getAnimations()[0];
            const duration = Number(animation?.effect?.getComputedTiming().duration);
            const hasAnimation = Boolean(animation?.effect && Number.isFinite(duration) && duration > 0);
            suppressMapClickRef.current = false;
            mapsCarouselDragRef.current = {
              pointerId: event.pointerId,
              startX: event.clientX,
              startTime: Number(animation?.currentTime ?? 0),
              duration: hasAnimation ? duration : 0,
              startScrollLeft: event.currentTarget.scrollLeft,
              wasPaused: mapsCarouselPaused || prefersReducedMotion || !hasAnimation || animation?.playState === "paused",
              moved: false,
            };
            const captureTarget = (event.target as HTMLElement).closest("button") ?? event.currentTarget;
            captureTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            const drag = mapsCarouselDragRef.current;
            if (!drag || drag.pointerId !== event.pointerId) return;
            const delta = event.clientX - drag.startX;
            if (Math.abs(delta) > 4) {
              drag.moved = true;
              event.preventDefault();
              const animation = mapsCarouselTrackRef.current?.getAnimations()[0];
              if (animation?.effect && drag.duration > 0) {
                if (!drag.wasPaused) animation.pause();
                const cycleWidth = Math.max(1, (mapsCarouselTrackRef.current?.scrollWidth ?? 0) / 2);
                const nextTime = drag.startTime - delta * drag.duration / cycleWidth;
                animation.currentTime = nextTime;
                const position = ((nextTime % drag.duration) + drag.duration) % drag.duration;
                setCarouselMapIndex(Math.floor(position / drag.duration * maps.length) % maps.length);
              } else {
                event.currentTarget.scrollLeft = drag.startScrollLeft - delta;
              }
            }
          }}
          onPointerUp={(event) => {
            const drag = mapsCarouselDragRef.current;
            if (!drag || drag.pointerId !== event.pointerId) return;
            suppressMapClickRef.current = drag.moved;
            if (drag.moved) {
              window.setTimeout(() => {
                suppressMapClickRef.current = false;
              }, 0);
            }
            if (!drag.wasPaused) mapsCarouselTrackRef.current?.getAnimations()[0]?.play();
            mapsCarouselDragRef.current = null;
          }}
          onPointerCancel={(event) => {
            const drag = mapsCarouselDragRef.current;
            if (!drag || drag.pointerId !== event.pointerId) return;
            suppressMapClickRef.current = false;
            if (!drag.wasPaused) mapsCarouselTrackRef.current?.getAnimations()[0]?.play();
            mapsCarouselDragRef.current = null;
          }}
          onScroll={(event) => {
            const step = event.currentTarget.clientWidth + 16;
            if (step > 16) {
              setCarouselMapIndex(Math.max(0, Math.min(maps.length - 1, Math.round(event.currentTarget.scrollLeft / step))));
            }
          }}
        >
          <div
            ref={mapsCarouselTrackRef}
            className="maps-carousel-track flex w-max"
            style={{ animationPlayState: mapsCarouselPaused || prefersReducedMotion ? "paused" : "running" }}
          >
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-4 pr-4">
                {maps.map((m, index) => (
                  <Button
                    key={`${copy}-${index}`}
                    type="button"
                    variant="ghost"
                    tabIndex={copy === 1 ? -1 : 0}
                    aria-label={`Ampliar ${m.t}`}
                    onClick={(event) => {
                      if (suppressMapClickRef.current) {
                        suppressMapClickRef.current = false;
                        return;
                      }
                      openMapViewer(index, event.currentTarget);
                    }}
                    className="h-auto w-[min(80vw,340px)] max-lg:w-[calc(100vw-2rem)] shrink-0 snap-center overflow-hidden rounded-xl border border-border/70 bg-card p-0 shadow-(--shadow-card) hover:bg-card focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <img
                      src={m.img}
                      alt={m.t}
                      loading={copy === 0 && index === 0 ? "eager" : "lazy"}
                      fetchPriority={copy === 0 && index === 0 ? "high" : "low"}
                      decoding="async"
                      width={1819}
                      height={2573}
                      sizes="(max-width: 1023px) calc(100vw - 2rem), 340px"
                      className="block aspect-[210/297] h-auto w-full object-contain"
                    />
                  </Button>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 text-center text-xs font-medium text-muted-foreground lg:hidden" aria-live="polite">
          {carouselMapIndex + 1} de {maps.length}
        </p>
        <div className="mt-5 flex items-center justify-center gap-3">
          <Button type="button" variant="ghost" size="icon" aria-label="Voltar um mapa" onClick={() => moveMapsCarousel(-1)} className="size-11 rounded-full bg-background text-primary shadow-md hover:bg-card">
            <ArrowLeft className="size-4" />
          </Button>
          <Button type="button" variant="ghost" aria-pressed={mapsCarouselPaused} onClick={() => setMapsCarouselPaused((paused) => !paused)} className="min-h-11 min-w-16 text-sm font-semibold text-primary hover:bg-transparent">
            {mapsCarouselPaused ? <><Play className="mr-1.5 size-4" />Continuar</> : <><Pause className="mr-1.5 size-4" />Pausar</>}
          </Button>
          <Button type="button" variant="ghost" size="icon" aria-label="Avançar um mapa" onClick={() => moveMapsCarousel(1)} className="size-11 rounded-full bg-background text-primary shadow-md hover:bg-card">
            <ArrowRight className="size-4" />
          </Button>
        </div>
        <p className="mt-2 text-center text-xs font-medium text-muted-foreground">7 mapas mentais no carrossel</p>
        <p className="mt-2 text-center text-xs text-muted-foreground">Toque na imagem para ampliar.</p>

        {activeMapIndex !== null && (
          <div
            className="fixed inset-0 z-[100] flex h-[100dvh] flex-col bg-black/95 px-3 py-3 text-white sm:px-6 sm:py-5"
            role="dialog"
            aria-modal="true"
            aria-label={`Visualização ampliada: ${maps[activeMapIndex].t}`}
            onClick={(event) => {
              if (event.target === event.currentTarget) setActiveMapIndex(null);
            }}
          >
            <div className="flex shrink-0 items-center justify-between gap-3">
              <p className="min-w-0 truncate text-sm font-semibold sm:text-base">{maps[activeMapIndex].t}</p>
              <Button type="button" variant="ghost" size="icon" autoFocus aria-label="Fechar visualização" onClick={() => setActiveMapIndex(null)} className="size-11 shrink-0 rounded-full text-white hover:bg-white/15 hover:text-white">
                <X className="size-5" />
              </Button>
            </div>
            <div className="mt-2 flex shrink-0 items-center justify-center gap-2">
              <Button type="button" variant="ghost" size="icon" aria-label="Mapa anterior" onClick={() => { setActiveMapIndex((index) => index === null ? null : (index - 1 + maps.length) % maps.length); setZoom(1); }} className="size-11 rounded-full text-white hover:bg-white/15 hover:text-white">
                <ArrowLeft className="size-5" />
              </Button>
              <span className="min-w-14 text-center text-xs tabular-nums text-white/75">{activeMapIndex + 1} / {maps.length}</span>
              <Button type="button" variant="ghost" size="icon" aria-label="Próximo mapa" onClick={() => { setActiveMapIndex((index) => index === null ? null : (index + 1) % maps.length); setZoom(1); }} className="size-11 rounded-full text-white hover:bg-white/15 hover:text-white">
                <ArrowRight className="size-5" />
              </Button>
              <span className="mx-1 h-6 w-px bg-white/20" aria-hidden="true" />
              <Button type="button" variant="ghost" size="icon" aria-label="Diminuir zoom" disabled={zoom <= 1} onClick={() => setZoom((current) => Math.max(1, current - 0.5))} className="size-11 rounded-full text-white hover:bg-white/15 hover:text-white">
                <Minus className="size-5" />
              </Button>
              <span className="min-w-10 text-center text-xs tabular-nums text-white/75">{Math.round(zoom * 100)}%</span>
              <Button type="button" variant="ghost" size="icon" aria-label="Aumentar zoom" disabled={zoom >= 4} onClick={() => setZoom((current) => Math.min(4, current + 0.5))} className="size-11 rounded-full text-white hover:bg-white/15 hover:text-white">
                <Plus className="size-5" />
              </Button>
            </div>
            <div
              className={`mt-2 flex min-h-0 flex-1 overflow-auto overscroll-contain ${zoom > 1 ? "items-start justify-start" : "items-center justify-center"}`}
              style={{ touchAction: "none" }}
              onPointerDown={handleViewerPointerDown}
              onPointerMove={handleViewerPointerMove}
              onPointerUp={handleViewerPointerEnd}
              onPointerCancel={handleViewerPointerEnd}
              onWheel={(event) => {
                if (!event.ctrlKey) return;
                event.preventDefault();
                setZoom((current) => Math.max(1, Math.min(4, current + (event.deltaY < 0 ? 0.2 : -0.2))));
              }}
            >
              <img
                src={maps[activeMapIndex].img}
                alt={maps[activeMapIndex].t}
                loading="eager"
                decoding="async"
                width={1819}
                height={2573}
                draggable={false}
                className="h-auto shrink-0 select-none object-contain"
                style={{
                  width: zoom > 1 ? `${zoom * 100}%` : "auto",
                  maxWidth: zoom > 1 ? "none" : "100%",
                  maxHeight: zoom > 1 ? "none" : "calc(100dvh - 150px)",
                }}
              />
            </div>
          </div>
        )}
      </Section>

      {/* 04 */}
      <Section tone="bg-card">
        <h2 className="text-balance text-center text-2xl font-bold leading-tight text-navy sm:text-3xl">
          Cada mapa foi pensado para o momento em que você mais precisa lembrar: <span className="text-primary">a hora da prova.</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground sm:text-base">
          Não basta conhecer o assunto. Você precisa saber aplicar a regra, reconhecer a exceção e identificar a pegadinha que pode fazer você perder um ponto.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            {
              icon: Brain,
              title: "Entenda antes de memorizar",
              description: "Conceitos, regras e exceções organizados visualmente para facilitar a compreensão, sem precisar reler capítulos inteiros.",
              image: essentialCraseRules,
              alt: "Recorte real do Mapa 017 — Crase: regras essenciais",
              highlight: false,
            },
            {
              icon: FileQuestion,
              title: "Aprenda como o conteúdo pode ser cobrado",
              description: "Exemplos práticos que aproximam a teoria das situações que você pode encontrar nas questões do concurso.",
              image: practicalCraseExample,
              alt: "Recorte real do Mapa 017 — Crase: caso prático",
              highlight: false,
            },
            {
              icon: TriangleAlert,
              title: "Não caia nas pegadinhas da banca",
              description: "Regras semelhantes, exceções e erros comuns destacados para ajudar você a não confundir as alternativas.",
              image: craseExamTrap,
              alt: "Recorte real do Mapa 017 — Crase: armadilha da banca",
              highlight: true,
            },
            {
              icon: CircleCheck,
              title: "Descubra se realmente aprendeu",
              description: "Testes de fixação para verificar sua compreensão e identificar o que ainda precisa revisar.",
              image: craseReviewTest,
              alt: "Recorte real do Mapa 017 — Crase: teste de fixação",
              highlight: false,
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className={`flex h-full min-w-0 flex-col rounded-xl border p-4 shadow-sm sm:p-5 ${
                  item.highlight
                    ? "border-accent/60 bg-accent/5"
                    : "border-border/70 bg-background"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                    item.highlight ? "bg-accent/20 text-accent-foreground" : "bg-primary/10 text-primary"
                  }`}>
                    <Icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="min-w-0 pt-1 text-base font-bold leading-snug text-navy sm:text-lg">{item.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                <div className="mt-4 overflow-hidden rounded-lg border border-border/60 bg-secondary">
                  {(index === 0 || index === 3) && (
                    <div className="md:hidden">
                      <img
                        src={index === 0 ? essentialCraseRulesMobile : craseReviewTestMobile}
                        alt={item.alt}
                        loading="lazy"
                        className="block h-auto w-full object-contain"
                      />
                    </div>
                  )}
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className={`${index === 0 || index === 3 ? "hidden md:block" : "block"} h-auto w-full object-contain`}
                  />
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4 text-center sm:p-5">
          <p className="text-sm leading-relaxed text-foreground sm:text-base">
            Você já tem pouco tempo para estudar. Não precisa gastar esse tempo preparando o material que ainda vai estudar.
          </p>
          <p className="mt-2 text-sm font-bold leading-relaxed text-primary sm:text-base">
            Revise. Pratique. Reforce o que precisa lembrar.
          </p>
        </div>
        <div className="mt-5">
          <Cta href="#oferta">QUERO MEU MAPA DA APROVAÇÃO →</Cta>
        </div>
      </Section>

      {/* 05 */}
      <section className="bg-background px-4 py-12 sm:px-5 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mx-auto max-w-3xl text-balance text-center text-2xl font-bold leading-tight text-navy sm:text-3xl">
            Sua rotina é corrida. <span className="text-primary">Seus estudos não precisam parar por isso.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground sm:text-base">
            No intervalo do trabalho, no caminho para casa ou depois do expediente. Aproveite o tempo que você tem para avançar na sua preparação.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {[
              [mobileStudy, "No celular", "Revise nos pequenos intervalos do dia.", "Estudante consultando um mapa mental no celular durante o trajeto"],
              [notebookStudy, "No computador", "Retome seus estudos depois do expediente.", "Estudante estudando pelo notebook em casa"],
              [printedReview, "No papel", "Imprima, destaque e faça suas anotações.", "Estudante destacando informações em um mapa impresso"],
            ].map(([src, title, description, alt]) => (
              <article key={title} className="min-w-0 overflow-hidden rounded-xl border border-border/70 bg-card shadow-(--shadow-card)">
                <img src={src} alt={alt} loading="lazy" className="aspect-video w-full object-cover" width={640} height={360} />
                <div className="p-4 sm:p-5">
                  <h3 className="text-base font-bold text-navy sm:text-lg">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </article>
            ))}
          </div>


          <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-navy sm:text-lg">
            Mesmo quando sobra pouco tempo, você pode dar <strong className="text-primary">mais um passo em direção à sua vaga.</strong>
          </p>
          <div className="mt-5"><Cta href="#oferta">QUERO COMEÇAR MINHA PREPARAÇÃO →</Cta></div>
        </div>
      </section>



      {/* 07 */}
      <Section>
        <div className="mt-4">
          <H2>Revise os assuntos que fazem parte da sua preparação para o TJ.</H2>
        </div>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground sm:text-base">
          Mais de 120 mapas mentais organizados por disciplina, para você encontrar exatamente o conteúdo que precisa revisar.
        </p>
        <Accordion
          type="single"
          collapsible
          value={openModule}
          onValueChange={(value) => {
            setOpenModule(value);
            setShowAllMaps(false);
          }}
          className="mt-6 space-y-3"
        >
          {modules.map((m) => {
            const groups = disciplineGroups[m.n];
            const moduleIcons = {
              "01": BookOpen,
              "02": Calculator,
              "03": Landmark,
              "04": Scale,
              "05": ShieldCheck,
              "06": FileText,
            };
            const Icon = moduleIcons[m.n];
            const previewSelections: Record<string, string[]> = {
              "01": ["001", "013", "015", "017", "019"],
              "02": ["023", "030", "031", "036", "041"],
              "03": ["044", "046", "054", "063", "070"],
              "04": ["079", "081", "Atos e prazos processuais", "087", "093"],
              "05": ["101", "098", "106", "107", "110"],
              "06": ["116", "118", "119", "121", "125"],
            };
            const previewTopics = previewSelections[m.n].map((selection) => {
              if (!/^\d{3}$/.test(selection)) return selection;
              const map = m.s.find((item) => item.startsWith(`${selection} —`));
              return map?.split(" — ").slice(1).join(" — ");
            }).filter((item): item is string => item !== undefined);

            return (
              <AccordionItem
                key={m.n}
                value={`module-${m.n}`}
                className="overflow-hidden rounded-xl border border-border/70 bg-card shadow-none data-[state=open]:border-primary/40"
              >
                <AccordionTrigger className="min-h-20 gap-3 px-4 py-4 text-left hover:no-underline sm:px-5 [&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:text-muted-foreground">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Módulo {Number(m.n)}</span>
                    <span className="mt-0.5 block text-base font-bold leading-snug text-navy sm:text-lg">{m.t}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{m.c} mapas mentais</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-4 sm:px-5">
                  <div className="border-t border-border/60 pb-5 pt-4">
                    <p className="text-sm font-semibold text-navy sm:text-base">Alguns dos temas que você encontrará:</p>
                    <ul className="mt-3 space-y-2.5">
                      {previewTopics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2.5 text-sm leading-relaxed sm:text-base">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={2.5} />
                          <span className="min-w-0 text-foreground">{topic}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      aria-expanded={showAllMaps}
                      onClick={() => setShowAllMaps((showing) => !showing)}
                      className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
                    >
                      {showAllMaps ? "Recolher lista ↑" : `Ver todos os ${m.c} mapas mentais ↓`}
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${showAllMaps ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                      aria-hidden={!showAllMaps}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="mt-5 space-y-6">
                          {groups.map((group) => {
                            const groupMaps = m.s.filter((item) => {
                              const number = Number(item.slice(0, 3));
                              return number >= group.start && number < group.start + group.count;
                            });
                            const renderMap = (item: string) => {
                              const [number, ...title] = item.split(" — ");
                              return (
                                <li key={number} className="flex min-h-11 gap-3 py-3 text-sm leading-relaxed sm:text-base">
                                  <span className="w-9 shrink-0 font-bold tabular-nums text-primary">{number}</span>
                                  <span className="min-w-0 text-foreground">{title.join(" — ")}</span>
                                </li>
                              );
                            };

                            return (
                              <section key={group.name} aria-label={`${group.name}: ${group.count} mapas`}>
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
                                  <h3 className="text-sm font-bold text-navy sm:text-base">{group.name}</h3>
                                  <span className="text-xs font-medium text-muted-foreground">
                                    {group.count} {group.count === 1 ? "mapa" : "mapas"}
                                  </span>
                                </div>
                                <ul className="divide-y divide-border/70">
                                  {groupMaps.map(renderMap)}
                                </ul>
                              </section>
                            );
                          })}
                        </div>

                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
        <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
          120 mapas principais + 5 complementares. Material de revisão dos conteúdos selecionados para concursos de tribunais. Consulte o edital específico do seu concurso para verificar as disciplinas e a legislação local exigidas.
        </p>
        <a
          href="#oferta"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="mx-auto mt-6 block w-full max-w-md rounded-xl bg-primary px-6 py-4 text-center text-sm font-bold uppercase tracking-wide text-primary-foreground shadow-(--shadow-cta) transition-transform hover:scale-[1.02]"
        >
          QUERO MEU MAPA DA APROVAÇÃO →
        </a>
      </Section>

      {/* 08 */}
      <Section tone="bg-card">
        <h2 className="mx-auto max-w-2xl text-balance text-center text-2xl font-bold leading-tight text-navy sm:text-3xl">
          Em qualquer etapa da sua preparação para o TJ, <span className="text-primary">você pode revisar melhor.</span>
        </h2>
        <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2">
          {[
            {
              icon: Clock,
              title: "Trabalha e estuda no tempo que sobra",
              description: "Aproveite suas horas livres para revisar, em vez de gastar esse tempo montando resumos do zero.",
            },
            {
              icon: BookOpen,
              title: "Já faz cursinho, mas não consegue revisar tudo",
              description: "Complemente seus estudos com mapas prontos para consultar antes de resolver questões.",
            },
            {
              icon: Brain,
              title: "Estuda, mas continua errando questões",
              description: "Revise as regras, exceções e pegadinhas que podem estar custando pontos na prova.",
            },
            {
              icon: Target,
              title: "Está começando a preparação para o TJ",
              description: "Conheça as principais matérias e tenha um material organizado para acompanhar sua evolução.",
            },
          ].map(({ icon: Icon, title, description }) => (
            <article key={title} className="h-full rounded-2xl border border-border/70 bg-background p-4 shadow-sm sm:p-5">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>
                <h3 className="text-base font-bold leading-snug text-navy sm:text-lg">{title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground sm:text-[15px]">{description}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* 09 */}
      <Section>
        <h2 id="apresentacao-entregaveis" className="mx-auto max-w-2xl text-balance text-center text-[26px] font-bold leading-tight text-navy sm:text-3xl">
          Menos tempo preparando resumos. <span className="text-primary">Mais tempo revisando para a prova.</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground sm:text-base">
          Tenha as principais matérias dos concursos de TJ organizadas em um único material de revisão.
        </p>

        <article className="mt-6 overflow-hidden rounded-2xl border border-border/70 bg-card p-4 shadow-(--shadow-card) sm:mt-8 sm:p-6">
          <h3 className="text-center text-xl font-extrabold text-navy sm:text-2xl">Mapa da Aprovação TJ 2027</h3>
          <img
            src={preparationBundle}
            alt="Mapa da Aprovação TJ 2027 com +120 mapas mentais em livros, tablet e celular"
            loading="lazy"
            className="-mx-4 mt-3 block h-auto w-[calc(100%+2rem)] object-contain sm:-mx-6 sm:mt-4 sm:w-[calc(100%+3rem)]"
            width={1024}
            height={768}
          />
          <ul className="mx-auto mt-5 max-w-xl space-y-3 border-t border-border/60 pt-5 text-sm leading-relaxed sm:text-base">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="size-3" strokeWidth={3} /></span>
              <span><strong>+120 mapas mentais</strong> organizados em <strong>6 módulos</strong>.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="size-3" strokeWidth={3} /></span>
              <span>Um tema por página, com regras, exceções e pegadinhas.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="size-3" strokeWidth={3} /></span>
              <span>Revisão objetiva, sem precisar criar seus próprios resumos.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="size-3" strokeWidth={3} /></span>
              <span>Estude pelo celular, computador ou imprima em A4.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="size-3" strokeWidth={3} /></span>
              <span>Acesso imediato e vitalício ao material.</span>
            </li>
          </ul>
          <div className="mt-6">
            <Cta href="#oferta">QUERO MEU MATERIAL DE REVISÃO</Cta>
          </div>
        </article>
      </Section>

      {/* 10 */}
      <Section tone="bg-card">
        <div className="text-center">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-primary">
            EXCLUSIVO DO PACOTE COMPLETO
          </span>
        </div>
        <h2 className="mx-auto mt-4 max-w-2xl text-balance text-center text-2xl font-bold leading-tight text-navy sm:text-3xl">
          Revise, <span className="text-primary">pratique</span> e descubra onde você ainda está <span className="text-primary">perdendo pontos.</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground sm:text-base">
          Além dos +120 mapas mentais, você recebe quatro materiais complementares para organizar seus estudos e testar seus conhecimentos.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-5">
          {[
            {
              n: "01",
              title: "Caderno de Treino",
              highlight: "120 questões para colocar a teoria em prática.",
              description: "Resolva questões relacionadas aos mapas e descubra quais conteúdos você ainda precisa dominar.",
              image: trainingBonusImage,
            },
            {
              n: "02",
              title: "Simulado TJ 2027",
              highlight: "80 questões para testar sua preparação.",
              description: "Avalie seu desempenho, identifique seus pontos fracos e saiba onde concentrar seus próximos estudos.",
              image: simulationBonusImage,
            },
            {
              n: "03",
              title: "Gabarito Comentado",
              highlight: "200 questões corrigidas e comentadas.",
              description: "Não descubra apenas qual alternativa está correta. Entenda por que errou e o que precisa revisar para não repetir o mesmo erro.",
              image: gabaritoBonusImage,
            },
            {
              n: "04",
              title: "Roteiro de Revisão em 14 Dias",
              highlight: "Saiba exatamente o que revisar a cada dia.",
              description: "Siga um planejamento organizado de revisão, treino, simulado e correção, sem perder tempo decidindo por onde começar.",
              image: reviewPlanBonusImage,
            },
          ].map((bonus) => (
            <article key={bonus.n} className="overflow-hidden rounded-2xl border border-border/70 bg-background shadow-sm">
              <div className="px-4 pt-4 sm:px-5 sm:pt-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">BÔNUS {bonus.n}</span>
              </div>
              <div>
                <img
                  src={bonus.image}
                  alt={bonus.title}
                  loading="lazy"
                  className={bonus.n === "01" ? "block h-auto w-full object-contain" : "block aspect-[16/10] w-full bg-background object-contain"}
                  width={bonus.n === "01" ? 1100 : 1024}
                  height={bonus.n === "01" ? 900 : 640}
                />
              </div>
              <div className="p-4 pt-2 sm:p-5 sm:pt-2">
                <h3 className="text-lg font-bold leading-snug text-navy sm:text-xl">{bonus.title}</h3>
                <p className="mt-2 text-sm font-bold leading-relaxed text-primary sm:text-base">{bonus.highlight}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{bonus.description}</p>
                <p className="mt-4 inline-block rounded-full bg-primary/5 px-3 py-1 text-[11px] font-semibold text-primary">
                  Incluso no Pacote Completo
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-[20px] border border-[#1E5147] bg-[#0B3830] p-4 shadow-sm sm:mt-8 sm:p-5">
          <h3 className="text-center text-[22px] font-bold leading-tight tracking-tight text-white sm:text-2xl">Um método completo de revisão</h3>
          <div className="mt-4 flex flex-col items-stretch gap-1 lg:flex-row lg:items-stretch lg:gap-1">
            {[
              { icon: BookOpen, number: "01", title: "Revise", description: "Aprenda com os mapas mentais.", iconBg: "#D9EBDD", iconColor: "#217647" },
              { icon: FileQuestion, number: "02", title: "Pratique", description: "Coloque seus conhecimentos à prova.", iconBg: "#F7E9B9", iconColor: "#957013" },
              { icon: SearchCheck, number: "03", title: "Identifique seus erros", description: "Entenda onde você está perdendo pontos.", iconBg: "#DFE9F3", iconColor: "#264C75" },
              { icon: RefreshCw, number: "04", title: "Corrija e evolua", description: "Revise o conteúdo que ainda precisa dominar.", iconBg: "#D9EBDD", iconColor: "#217647" },
            ].map((step, index, steps) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="contents">
                  <article className="flex min-w-0 items-center gap-3 rounded-xl bg-[#FAFAF5] p-3 lg:flex-1 lg:gap-2.5">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: step.iconBg, color: step.iconColor }}>
                      <Icon className="size-5" strokeWidth={1.9} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#957013]">ETAPA {step.number}</p>
                      <h4 className="mt-0.5 text-base font-bold leading-snug text-[#101C2C]">{step.title}</h4>
                      <p className="mt-1 text-sm leading-snug text-[#475569]">{step.description}</p>
                    </div>
                  </article>
                  {index < steps.length - 1 && (
                    <ArrowRight aria-hidden="true" className="mx-auto size-4 rotate-90 text-[#E5BB46] lg:mx-0 lg:my-auto lg:rotate-0" />
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-4 border-t border-[#F5D36C]/25 pt-3.5 text-center">
            <p className="text-sm font-semibold text-[#F5D36C] sm:text-base">Cada erro mostra o que você precisa revisar.</p>
          </div>
        </div>
      </Section>

      {/* 11 */}
      <section id="oferta" className="scroll-mt-4 bg-background px-4 py-8 sm:px-5 sm:py-12">
        <div className="mx-auto max-w-5xl">
          <div className="mb-3 lg:hidden">
            <div className="mb-2.5 text-center">
              <h2 className="text-lg font-bold leading-tight text-navy">Escolha seu pacote</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Toque no pacote para conferir o que está incluso.</p>
            </div>
            <div className="grid grid-cols-2 items-stretch gap-2" role="group" aria-label="Selecione seu pacote">
              {([
                { id: "complete", name: "Pacote Completo", price: "R$ 47,00", detail: "Mapas + 4 bônus" },
                { id: "basic", name: "Pacote Básico", price: "R$ 27,00", detail: "+120 mapas mentais" },
              ] as const).map((offer) => {
                const isSelected = selectedOffer === offer.id;
                const isComplete = offer.id === "complete";
                const OfferIcon = isComplete ? Layers : BookOpen;

                return (
                  <Button
                    key={offer.id}
                    type="button"
                    variant="outline"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedOffer(offer.id)}
                    className={`flex h-[150px] min-w-0 flex-col items-center justify-between overflow-hidden rounded-xl border-2 px-2 pb-2 pt-0 text-center whitespace-normal transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                      isComplete
                        ? isSelected
                          ? "border-[#C9A552] bg-[#0C1D2E] text-white shadow-[0_4px_12px_rgba(12,29,46,0.14)] hover:bg-[#0C1D2E] hover:text-white"
                          : "border-border bg-white text-[#0C1D2E] shadow-sm hover:bg-muted"
                        : isSelected
                          ? "border-[#217548] bg-[#EBF2E9] text-[#0C1D2E] shadow-sm hover:bg-[#EBF2E9]"
                          : "border-border bg-white text-[#0C1D2E] shadow-sm hover:bg-muted"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`-mx-2 flex h-5 w-[calc(100%+1rem)] shrink-0 items-center justify-center text-[9px] font-extrabold tracking-[0.12em] ${
                        isComplete ? "bg-[#E6C575] text-[#0C1D2E]" : "invisible"
                      }`}
                    >
                      ★ RECOMENDADO
                    </span>

                    <span className="flex min-w-0 items-center justify-center gap-1">
                      <OfferIcon
                        aria-hidden="true"
                        className={`size-4 shrink-0 ${isComplete ? "text-[#C9A552]" : "text-[#217548]"}`}
                        strokeWidth={2}
                      />
                      <span className={`min-w-0 text-[11px] font-bold leading-tight ${isComplete && isSelected ? "text-white" : "text-[#0C1D2E]"}`}>
                        {offer.name}
                      </span>
                    </span>

                    <span className={`block text-[20px] font-extrabold leading-tight tracking-tight ${isComplete && isSelected ? "text-white" : "text-[#0C1D2E]"}`}>
                      {offer.price}
                    </span>

                    <span className={`block text-[10px] font-semibold leading-tight ${
                      isComplete
                        ? isSelected ? "text-[#E6C575]" : "text-[#8A6D35]"
                        : "text-muted-foreground"
                    }`}>
                      {offer.detail}
                    </span>

                    <span className={`flex min-h-7 max-w-full items-center justify-center gap-1.5 rounded-full px-2 text-[10px] font-bold leading-none transition-colors duration-200 ${
                      isSelected
                        ? isComplete ? "bg-[#174537] text-white" : "bg-[#217548] text-white"
                        : "bg-muted text-muted-foreground"
                    }`}>
                      <span className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${
                        isSelected ? "border-white/80 bg-white/10" : "border-muted-foreground/50 bg-white"
                      }`} aria-hidden="true">
                        {isSelected && <Check className="size-2.5" strokeWidth={3} />}
                      </span>
                      <span>{isSelected ? "Selecionado" : "Selecionar"}</span>
                    </span>
                  </Button>
                );
              })}
            </div>
            <ChevronDown aria-hidden="true" className="mx-auto mt-1.5 size-4 text-[#217548] transition-colors duration-200" />
          </div>
          <div className="mt-2 grid min-w-0 items-start gap-5 lg:mt-8 lg:grid-cols-2 lg:gap-6">
            <article className={`order-2 ${selectedOffer === "basic" ? "flex" : "hidden"} min-w-0 flex-col rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5 lg:flex`}>
              <p className="text-center text-xs font-bold uppercase tracking-wider text-muted-foreground">PACOTE BÁSICO</p>
              <h3 className="mt-2 text-center text-2xl font-extrabold text-navy">Pacote Básico</h3>
              <p className="mt-1 text-center text-sm leading-relaxed text-muted-foreground">Para quem busca apenas o material de revisão.</p>
              <img src={basicPlanImage} alt="Materiais do Pacote Básico Mapa da Aprovação TJ 2027" loading="lazy" decoding="async" className="mx-auto mt-3 block h-auto w-full object-contain" />
              <div className="mt-3 rounded-xl border border-border bg-secondary p-4 text-center">
                <p className="font-extrabold leading-none text-navy"><span className="text-5xl">R$ 27</span><span className="text-2xl">,00</span></p>
                <p className="mt-2 text-xs text-muted-foreground">Pagamento único · Acesso vitalício</p>
              </div>

              <div className="mt-5">
                <h4 className="text-xs font-extrabold uppercase tracking-wide text-navy">MATERIAL PRINCIPAL</h4>
                <ul className="mt-3 space-y-3 text-sm leading-relaxed sm:text-base">
                  {[
                    <><strong>+120 mapas mentais.</strong></>,
                    <>6 módulos de revisão.</>,
                    <>Material digital e imprimível em A4.</>,
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={3} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-xl border border-border bg-secondary/60 p-4">
                <h4 className="text-xs font-extrabold uppercase tracking-wide text-muted-foreground">NÃO INCLUSOS NESTE PACOTE</h4>
                <ul className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {[
                    "Caderno de Treino.",
                    "Simulado TJ 2027.",
                    "Gabarito Comentado.",
                    "Roteiro de Revisão em 14 Dias.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-[-2px] flex size-4 shrink-0 items-center justify-center text-lg leading-none text-muted-foreground">−</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <a href={CHECKOUT_BASICO} onClick={handleBasicPurchaseClick} className="flex min-h-[52px] w-full items-center justify-center rounded-xl border border-primary bg-background px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-primary transition-colors hover:bg-primary/5">QUERO O PACOTE BÁSICO</a>
                <p className="mt-3 text-center text-xs text-muted-foreground">Compra segura · Garantia de 7 dias</p>
              </div>
            </article>

            <article className={`order-1 ${selectedOffer === "complete" ? "flex" : "hidden"} min-w-0 flex-col overflow-hidden rounded-2xl border-4 border-primary bg-card p-4 shadow-(--shadow-card) sm:p-6 lg:flex`}>
              <div class="-mx-4 -mt-4 mb-5 bg-primary px-4 py-2 text-center text-xs font-bold uppercase tracking-wide text-primary-foreground sm:-mx-6 sm:-mt-6">★ MELHOR CUSTO-BENEFÍCIO</div>
              <h3 className="mt-2 text-center text-2xl font-extrabold text-navy">Pacote Completo</h3>
              <p className="mx-auto mt-2 max-w-sm text-center text-sm leading-relaxed text-muted-foreground">Estude, revise, pratique e corrija seus erros com uma preparação organizada em um único acesso.</p>
              <img src={premiumPlanImage} alt="Pacote completo Mapa da Aprovação TJ 2027 com quatro bônus" loading="lazy" decoding="async" className="mx-auto mt-4 block h-auto w-full object-contain" />
              <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-4 text-center">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">ACESSO VITALÍCIO</p>
                <p className="mt-1 font-extrabold leading-none text-primary"><span className="text-4xl sm:text-5xl">R$ 47</span><span className="text-2xl sm:text-3xl">,00</span></p>
                <p className="mt-2 text-xs text-muted-foreground">Pagamento único. Sem mensalidades.</p>
              </div>

              <div className="mt-5">
                <h4 className="text-xs font-extrabold uppercase tracking-wide text-navy">SEU MATERIAL DE ESTUDO</h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-snug sm:text-base">
                  {[
                    <><strong>+120 mapas mentais</strong> ilustrados</>,
                    <>10 disciplinas principais e temas complementares</>,
                    <>6 módulos de estudo organizados</>,
                    <>Arquivos em PDF prontos para imprimir</>,
                    <>Acesso pelo celular, tablet e computador</>,
                    <><strong>Acesso vitalício</strong> ao material</>,
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={3} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-xl border border-primary/25 bg-primary/5 p-4">
                <div className="text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/30 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-navy">
                    <Gift className="size-3.5" /> 4 BÔNUS EXCLUSIVOS
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Tudo o que você precisa para complementar sua revisão.</p>
                </div>
                <ol className="mt-3 divide-y divide-primary/15">
                  {[
                    ["01", "Caderno de Treino — 120 questões", "Pratique os conteúdos dos mapas e identifique os assuntos que ainda precisa dominar."],
                    ["02", "Simulado Tribunais — 80 questões", "Teste sua preparação e descubra quais matérias precisam de mais atenção."],
                    ["03", "Gabarito Comentado — 200 questões", "Entenda seus erros e saiba exatamente qual conteúdo precisa revisar."],
                    ["04", "Roteiro de Revisão — 14 dias", "Tenha uma rotina de revisão organizada, sem perder tempo decidindo o que estudar."],
                  ].map(([number, title, description]) => (
                    <li key={number} className="flex gap-3 py-3 first:pt-1 last:pb-1">
                      <span className="pt-0.5 text-xs font-extrabold tabular-nums text-primary">{number}</span>
                      <span className="min-w-0">
                        <strong className="block text-sm leading-snug text-navy">{title}</strong>
                        <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{description}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-4 grid grid-cols-3 divide-x divide-border rounded-lg bg-background py-3 text-center">
                {[["+120", "Mapas mentais"], ["200", "Questões para praticar"], ["14 dias", "Revisão organizada"]].map(([number, label]) => (
                  <div key={label} className="min-w-0 px-1.5">
                    <p className="text-base font-extrabold leading-tight text-primary sm:text-lg">{number}</p>
                    <p className="mt-1 text-[10px] leading-tight text-muted-foreground sm:text-xs">{label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-5">
                <a
                  href={CHECKOUT_PREMIUM}
                  onClick={(event) => {
                    event.preventDefault();
                    if (hasCheckoutDestination(CHECKOUT_PREMIUM)) {
                      window.location.assign(withTrackingParams(CHECKOUT_PREMIUM));
                    }
                  }}
                  className="block w-full whitespace-nowrap rounded-xl bg-primary px-3 py-4 text-center text-xs font-bold uppercase tracking-wide text-primary-foreground shadow-(--shadow-cta) transition-transform hover:scale-[1.02] sm:px-5 sm:text-sm"
                >
                  QUERO O PACOTE COMPLETO →
                </a>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground"><Lock className="size-3.5 shrink-0 text-primary" />Compra segura <span aria-hidden="true">•</span><Zap className="size-3.5 shrink-0 text-primary" />Acesso imediato</p>
                <p className="mt-2 text-center text-xs text-muted-foreground">Garantia incondicional de 7 dias.</p>
              </div>
            </article>
          </div>

          <p className="mt-8 text-center text-sm font-semibold">⚡ Acesso imediato · 💳 Pix ou cartão · 🔒 Compra segura</p>
          <p className="mt-2 text-center text-sm font-bold">Pagamento único. Sem mensalidade e sem assinatura.</p>
          <p className="mt-2 text-center text-xs text-muted-foreground">Você recebe o acesso diretamente no seu e-mail.</p>
          <div className="mx-auto mt-5 grid max-w-md grid-cols-3 gap-2 text-center text-[11px] font-semibold">
            <span className="flex flex-col items-center gap-1"><Lock className="size-4 text-primary" />Compra segura</span>
            <span className="flex flex-col items-center gap-1"><ShieldCheck className="size-4 text-primary" />Garantia de 7 dias</span>
            <span className="flex flex-col items-center gap-1"><Zap className="size-4 text-primary" />Acesso imediato</span>
          </div>
        </div>
      </section>

      {/* 12 */}
      <Section tone="bg-secondary">
        <h2 className="mx-auto max-w-2xl text-balance text-center text-[25px] font-bold leading-tight text-navy sm:text-3xl">
          Conheça o material por <span className="text-primary">7 dias, sem risco.</span>
        </h2>

        <div className="mt-5 rounded-2xl border border-border/70 bg-background p-4 shadow-(--shadow-card) sm:p-6">
          <div className="flex flex-col items-center gap-4 sm:grid sm:grid-cols-[120px_minmax(0,1fr)] sm:items-center sm:gap-6">
            <div className="relative flex size-[120px] shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#E5BB46] bg-[#0B3830] text-white">
              <ShieldCheck aria-hidden="true" className="absolute right-[22px] top-[12px] size-5 text-[#E5BB46]" strokeWidth={1.8} />
              <span className="mt-2 text-[42px] font-extrabold leading-none">7</span>
              <span className="mt-1 text-center text-[9px] font-bold leading-tight tracking-[0.12em] text-[#F5D36C]">DIAS DE<br />GARANTIA</span>
            </div>

            <div className="min-w-0 text-center sm:text-left">
              <h3 className="text-xl font-bold leading-tight text-navy sm:text-2xl">Sua satisfação garantida</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Conheça os mapas, explore os conteúdos e veja como o material se encaixa na sua rotina de estudos.
              </p>
              <div className="mt-4 border-t border-border/70 pt-4">
                <p className="text-sm leading-relaxed text-foreground sm:text-base">
                  Se dentro de <strong>7 dias</strong> você perceber que o material não é para você, poderá solicitar o <strong>reembolso integral</strong> do valor pago.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-primary/15 bg-primary/5 px-3 py-3.5 text-center">
            <p className="text-sm font-semibold text-[#0B3830] sm:text-base">Você decide com tranquilidade.</p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border/70 pt-4 sm:gap-5">
            <div className="flex min-w-0 items-start gap-2.5">
              <Lock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="text-sm font-bold leading-snug text-navy">Pagamento seguro</p>
                <p className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">Seus dados protegidos.</p>
              </div>
            </div>
            <div className="flex min-w-0 items-start gap-2.5">
              <CreditCard aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="text-sm font-bold leading-snug text-navy">Pagamento único</p>
                <p className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">Sem mensalidades.</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 13 */}
      <section className="bg-secondary px-4 py-10 sm:px-5 sm:py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="mx-auto max-w-3xl text-balance text-center text-[26px] font-bold leading-tight text-navy sm:text-3xl">
            Em poucos minutos, você já pode <span className="text-primary">começar a estudar.</span>
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-3">
            {[
              {
                number: "01",
                title: "Escolha seu pacote",
                description: "Realize o pagamento por Pix ou cartão, em ambiente seguro.",
                icon: CreditCard,
                iconBg: "#E4EFE5",
                iconColor: "#217647",
              },
              {
                number: "02",
                title: "Receba seu acesso",
                description: "Após a confirmação do pagamento, receba o acesso aos materiais diretamente no seu e-mail.",
                icon: Mail,
                iconBg: "#F8EDD0",
                iconColor: "#98721B",
              },
              {
                number: "03",
                title: "Comece sua revisão",
                description: "Abra seus mapas pelo celular, computador ou imprima em A4. Estude no seu ritmo.",
                icon: BookOpen,
                iconBg: "#E4EFE5",
                iconColor: "#217647",
              },
            ].map((step, index, steps) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="contents">
                  <article className="flex min-w-0 items-start gap-3 rounded-2xl border border-border/70 bg-card p-4 shadow-sm">
                    <span
                      className="flex size-11 shrink-0 items-center justify-center rounded-xl"
                      style={{ backgroundColor: step.iconBg, color: step.iconColor }}
                    >
                      <Icon aria-hidden="true" className="size-5" strokeWidth={1.9} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-primary">PASSO {step.number}</p>
                      <h3 className="mt-1 text-base font-bold leading-snug text-navy sm:text-lg">{step.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                    </div>
                  </article>
                  {index < steps.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="mx-auto my-0.5 size-4 rotate-90 text-[#E5BB46] lg:mx-0 lg:my-0 lg:rotate-0"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6">
            <Cta href="#oferta">
              <span className="flex min-h-[52px] items-center justify-center gap-2">
                QUERO COMEÇAR MINHA PREPARAÇÃO
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </span>
            </Cta>
          </div>
          <p className="mt-3 text-center text-xs font-medium text-muted-foreground sm:text-sm">
            Acesso vitalício · Pagamento único · 100% digital
          </p>
        </div>
      </section>

      {/* 14 */}
      <Section tone="bg-card">
        <h2 className="text-balance text-center text-2xl font-bold leading-tight text-navy sm:text-3xl">
          Ainda tem alguma <span className="text-primary">dúvida</span>?
        </h2>
        <Accordion type="single" collapsible className="mx-auto mt-6 max-w-[780px] space-y-2">
          {faqs.map(([question, answer], index) => (
            <AccordionItem
              key={question}
              value={`faq-${index + 1}`}
              className="overflow-hidden rounded-xl border border-border/70 bg-background shadow-none transition-colors duration-200 data-[state=open]:border-primary/30 data-[state=open]:bg-primary/5"
            >
              <AccordionTrigger className="group min-h-12 gap-3 px-3.5 py-3 text-left text-[15px] font-semibold leading-snug text-navy hover:no-underline sm:px-4 sm:py-3.5 [&>svg]:hidden">
                <span className="min-w-0 flex-1">{question}</span>
                <Plus aria-hidden="true" className="size-4 shrink-0 text-primary group-data-[state=open]:hidden" />
                <Minus aria-hidden="true" className="hidden size-4 shrink-0 text-primary group-data-[state=open]:block" />
              </AccordionTrigger>
              <AccordionContent className="px-3.5 sm:px-4">
                <p className="border-t border-border/70 pt-3.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  {answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      {/* 15 */}
      <section className="bg-[#0B1929] px-4 py-9 text-center sm:px-5 sm:py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="mx-auto max-w-3xl text-balance text-[28px] font-extrabold leading-tight text-white sm:text-4xl">
            Na prova do TJ, cada ponto pode fazer a diferença.
          </h2>
          <p className="mx-auto mt-4 max-w-[600px] text-[15px] leading-relaxed text-[#E6EAF0] sm:text-base">
            Você já sabe onde quer chegar. Agora, tenha um material que ajude a aproveitar melhor cada hora de estudo.
          </p>
          <p className="mt-4 text-[17px] font-semibold leading-snug text-[#F4CE60] sm:text-lg">
            O esforço é seu. A revisão não precisa ser tão complicada.
          </p>
          <a
            href="#oferta"
            className="mx-auto mt-6 flex min-h-14 w-full max-w-[420px] items-center justify-center gap-2 rounded-xl bg-[#217647] px-5 py-4 text-center text-sm font-bold tracking-wide text-white transition-colors hover:bg-[#1b633b] sm:text-base"
          >
            QUERO COMEÇAR MINHA REVISÃO
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </a>
          <p className="mt-3 text-xs font-medium text-[#D4DCE5] sm:text-sm">
            A partir de R$ 27 · Pagamento único
          </p>
          <div className="mx-auto mt-5 max-w-2xl border-t border-[#344250] pt-4">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-[#D4DCE5] sm:gap-x-8 sm:text-sm">
              <li className="inline-flex items-center gap-2 whitespace-nowrap">
                <Zap aria-hidden="true" className="size-4 shrink-0 text-[#F4CE60]" />
                Acesso imediato.
              </li>
              <li className="inline-flex items-center gap-2 whitespace-nowrap">
                <ShieldCheck aria-hidden="true" className="size-4 shrink-0 text-[#F4CE60]" />
                Garantia de 7 dias.
              </li>
              <li className="inline-flex items-center gap-2 whitespace-nowrap">
                <Infinity aria-hidden="true" className="size-4 shrink-0 text-[#F4CE60]" />
                Acesso vitalício.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 16 */}
      <footer className="border-t border-navy-foreground/10 bg-navy px-4 py-7 text-center text-navy-foreground/75 sm:px-5 sm:py-9">
        <div className="mx-auto max-w-4xl">
          <div className="space-y-1">
            <h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-navy-foreground sm:text-base">Mapa da Aprovação TJ 2027</h2>
            <p className="text-sm leading-relaxed">Material de revisão para concursos de Tribunais de Justiça.</p>
          </div>

          <ul className="mx-auto mt-5 grid max-w-2xl grid-cols-3 gap-2 border-y border-navy-foreground/10 py-4 sm:gap-6">
            {[
              { icon: Lock, label: "Compra segura" },
              { icon: Zap, label: "Acesso imediato" },
              { icon: ShieldCheck, label: "7 dias de garantia" },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex min-w-0 flex-col items-center justify-center gap-1.5 px-1 text-[11px] font-medium leading-tight text-navy-foreground sm:flex-row sm:gap-2 sm:text-sm">
                <Icon aria-hidden="true" className="size-4 shrink-0 text-[#F4CE60]" />
                <span>{label}</span>
              </li>
            ))}
          </ul>

          <div className="grid gap-5 py-5 sm:grid-cols-2 sm:gap-8">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-navy-foreground">Precisa de ajuda?</h3>
              <a href="mailto:suporte.mapatj@gmail.com" className="inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-md px-2 text-sm text-navy-foreground underline decoration-[#F4CE60]/60 underline-offset-4 transition-colors hover:text-[#F4CE60]">
                <Mail aria-hidden="true" className="size-4 shrink-0 text-[#F4CE60]" />
                <span className="break-all">suporte.mapatj@gmail.com</span>
              </a>
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-bold text-navy-foreground">Informações institucionais</h3>
              <div className="flex min-h-11 items-center justify-center gap-x-3 gap-y-1 text-sm">
                {footerDocuments.termsUrl ? (
                  <a href={footerDocuments.termsUrl} className="underline decoration-[#F4CE60]/60 underline-offset-4 transition-colors hover:text-[#F4CE60]">Termos de Uso</a>
                ) : (
                  <span>Termos de Uso</span>
                )}
                <span aria-hidden="true" className="text-[#F4CE60]">·</span>
                {footerDocuments.privacyUrl ? (
                  <a href={footerDocuments.privacyUrl} className="underline decoration-[#F4CE60]/60 underline-offset-4 transition-colors hover:text-[#F4CE60]">Política de Privacidade</a>
                ) : (
                  <span>Política de Privacidade</span>
                )}
              </div>
              {footerSupplier.fullName && footerSupplier.cpf && footerSupplier.address && (
                <address aria-label="Identificação do responsável pela oferta" className="pt-1 text-xs not-italic leading-relaxed text-navy-foreground/80">
                  <p className="font-semibold">{footerSupplier.fullName}</p>
                  <p>CPF: {footerSupplier.cpf}</p>
                  <p>{footerSupplier.address}</p>
                </address>
              )}
              <details className="mt-2">
                <summary className="mx-auto flex min-h-10 w-fit cursor-pointer items-center rounded-md px-2 text-xs font-semibold text-navy-foreground/80 underline decoration-[#F4CE60]/60 underline-offset-4 transition-colors hover:text-[#F4CE60]">
                  Preferências de privacidade
                </summary>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateTrackingPreference(false)}
                    className="min-h-9 rounded-md border border-navy-foreground/20 px-3 py-1 text-xs text-navy-foreground/80 transition-colors hover:bg-navy-foreground/10 hover:text-navy-foreground"
                  >
                    Recusar rastreamento
                  </button>
                  <button
                    type="button"
                    onClick={() => updateTrackingPreference(true)}
                    className="min-h-9 rounded-md border border-navy-foreground/20 px-3 py-1 text-xs text-navy-foreground/80 transition-colors hover:bg-navy-foreground/10 hover:text-navy-foreground"
                  >
                    Aceitar rastreamento
                  </button>
                </div>
              </details>
            </div>
          </div>

          <div className="space-y-3 border-t border-navy-foreground/10 pt-5">
            <p className="mx-auto max-w-3xl text-xs leading-relaxed text-navy-foreground/70 sm:text-sm">
              O Mapa da Aprovação TJ 2027 é um material educacional independente, sem vínculo, patrocínio ou endosso dos Tribunais de Justiça, do Conselho Nacional de Justiça ou das bancas organizadoras de concursos públicos. Nenhum material de estudo garante aprovação ou nomeação. Consulte sempre o edital oficial do concurso pretendido.
            </p>

            <p className="text-xs text-navy-foreground/70">© 2026 Mapa da Aprovação TJ 2027. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
