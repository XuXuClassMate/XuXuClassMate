"use client";

import { useTx, type Localized } from "@/components/i18n";
import { Icon, type IconName } from "@/components/icons";

type Service = {
  title: string;
  host: string;
  href: string;
  icon: IconName;
  color: string;
  detail: Localized;
};

const SERVICES: Service[] = [
  {
    title: "NAS",
    host: "nas.xuxuclassmate.com",
    href: "https://nas.xuxuclassmate.com",
    icon: "nas",
    color: "var(--c-teal)",
    detail: {
      en: "Self-hosted storage.",
      zh: "自托管存储。",
      ar: "تخزين ذاتي الاستضافة.",
      fr: "Stockage auto-hébergé.",
      ru: "Собственное хранилище.",
      es: "Almacenamiento autoalojado.",
    },
  },
  {
    title: "Mail",
    host: "mail.xuxuclassmate.com",
    href: "https://mail.xuxuclassmate.com",
    icon: "mail",
    color: "var(--c-blue)",
    detail: {
      en: "Compose, attachments, and history.",
      zh: "撰写、附件、发送记录。",
      ar: "الإنشاء والمرفقات والسجلّ.",
      fr: "Rédaction, pièces jointes et historique.",
      ru: "Письма, вложения и история.",
      es: "Redacción, adjuntos e historial.",
    },
  },
  {
    title: "SSH",
    host: "ssh.xuxuclassmate.com",
    href: "https://ssh.xuxuclassmate.com/",
    icon: "ssh",
    color: "var(--c-purple)",
    detail: {
      en: "Secure shell for the server.",
      zh: "服务器安全终端。",
      ar: "صدفة آمنة للخادم.",
      fr: "Shell sécurisé pour le serveur.",
      ru: "Защищённый доступ к серверу.",
      es: "Shell seguro para el servidor.",
    },
  },
  {
    title: "Watch",
    host: "watch.xuxuclassmate.com",
    href: "https://watch.xuxuclassmate.com/",
    icon: "watch",
    color: "var(--c-pink)",
    detail: {
      en: "Traffic and security monitor.",
      zh: "站点流量与安全监控。",
      ar: "مراقبة حركة المرور والأمان.",
      fr: "Surveillance du trafic et de la sécurité.",
      ru: "Мониторинг трафика и безопасности.",
      es: "Monitor de tráfico y seguridad.",
    },
  },
  {
    // 卡片标题保持短名 Data，和 NAS / Watch 一排对齐
    title: "Data",
    host: "data.xuxuclassmate.com",
    href: "https://data.xuxuclassmate.com/",
    icon: "analytics",
    color: "var(--c-indigo)",
    detail: {
      en: "From traffic trends to user behavior.",
      zh: "从流量趋势到用户行为。",
      ar: "من اتجاهات الزيارات إلى سلوك المستخدم.",
      fr: "Des tendances de trafic au comportement des visiteurs.",
      ru: "От трендов трафика к поведению посетителей.",
      es: "De las tendencias de tráfico al comportamiento de los visitantes.",
    },
  },
  {
    title: "GlobalPulse",
    host: "pulse.xuxuclassmate.com",
    href: "https://pulse.xuxuclassmate.com/",
    icon: "pulse",
    color: "var(--c-amber)",
    detail: {
      en: "Scheduled market briefings and console.",
      zh: "定时市场简报与控制台。",
      ar: "إحاطات سوق مجدولة ولوحة تحكم.",
      fr: "Briefings de marché planifiés et console.",
      ru: "Запланированные брифинги и консоль.",
      es: "Briefings de mercado programados y consola.",
    },
  },
];

const TITLE: Localized = {
  en: "Services",
  zh: "在线服务",
  ar: "الخدمات",
  fr: "Services",
  ru: "Сервисы",
  es: "Servicios",
};
const LEAD: Localized = { en: "The servers and dashboards behind this site. Several are private and ask for a login.", zh: "支撑本站的服务器与后台。其中有几个是私有的，需要登录才能进入。", ar: "الخوادم ولوحات التحكم التي تقف خلف هذا الموقع. بعضها خاص ويطلب تسجيل الدخول.", fr: "Les serveurs et tableaux de bord derrière ce site. Plusieurs sont privés et demandent une connexion.", ru: "Серверы и панели, на которых держится этот сайт. Некоторые закрыты и требуют входа.", es: "Los servidores y paneles que hay detrás de este sitio. Varios son privados y piden iniciar sesión." };
const OPEN: Localized = {
  en: "Open",
  zh: "打开",
  ar: "افتح",
  fr: "Ouvrir",
  ru: "Открыть",
  es: "Abrir",
};

export function Services() {
  const tx = useTx();
  return (
    <section id="services" className="bg-[var(--color-surface)]">
      <div className="container-ap py-20 sm:py-24">
        <h2 className="display-2 max-w-[18ch]">{tx(TITLE)}</h2>
        <p className="lead mt-4 max-w-[46ch]">{tx(LEAD)}</p>

        <div className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <a
              key={s.title}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card-ap group flex min-h-[44px] flex-col rounded-[var(--radius-ap)] border border-[var(--color-line)] bg-[var(--color-bg)] p-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-10 w-10 place-items-center rounded-xl"
                    style={{ backgroundColor: `color-mix(in srgb, ${s.color} 15%, transparent)`, color: s.color }}
                  >
                    <Icon name={s.icon} />
                  </span>
                  <h3 className="text-[20px] font-semibold tracking-tight" dir="ltr">
                    {s.title}
                  </h3>
                </div>
                <span className="link-ap text-[15px]">{tx(OPEN)}</span>
              </div>
              <p className="mt-3 font-mono text-[12px] text-muted" dir="ltr">
                {s.host}
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                {tx(s.detail)}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
