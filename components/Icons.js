const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function Svg({ children, size = 18, className = "" }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export function IconHome(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5z" />
    </Svg>
  );
}

export function IconAbout(props) {
  return (
    <Svg {...props}>
      <circle {...stroke} cx="12" cy="8" r="3.5" />
      <path {...stroke} d="M5.5 19.5c1.6-3.2 4-4.8 6.5-4.8s4.9 1.6 6.5 4.8" />
    </Svg>
  );
}

export function IconProducts(props) {
  return (
    <Svg {...props}>
      <rect {...stroke} x="4" y="4" width="7" height="7" rx="1.5" />
      <rect {...stroke} x="13" y="4" width="7" height="7" rx="1.5" />
      <rect {...stroke} x="4" y="13" width="7" height="7" rx="1.5" />
      <rect {...stroke} x="13" y="13" width="7" height="7" rx="1.5" />
    </Svg>
  );
}

export function IconList(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="M9 7h11M9 12h11M9 17h11M5 7h.01M5 12h.01M5 17h.01" />
    </Svg>
  );
}

export function IconContact(props) {
  return (
    <Svg {...props}>
      <path
        {...stroke}
        d="M5 6.5A2.5 2.5 0 0 1 7.5 4h1.2c.5 0 .9.3 1.1.8l.8 2a1.2 1.2 0 0 1-.3 1.3L9 10a12 12 0 0 0 5 5l1.4-1.3c.4-.3.9-.4 1.3-.3l2 .8c.5.2.8.6.8 1.1v1.2A2.5 2.5 0 0 1 17 19C9.8 19 5 14.2 5 7V6.5z"
      />
    </Svg>
  );
}

export function IconPhone(props) {
  return (
    <Svg {...props}>
      <path
        {...stroke}
        d="M7 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5L16 12.5l4 1.5v3A2 2 0 0 1 18 19C10.5 19 5 13.5 5 6a2 2 0 0 1 2-2z"
      />
    </Svg>
  );
}

export function IconWhatsApp(props) {
  return (
    <Svg {...props}>
      <path
        fill="currentColor"
        stroke="none"
        d="M17.5 14.3c-.3-.1-1.7-.8-2-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5c.2-.2.2-.3.3-.5 0-.2 0-.4 0-.5-.1-.1-.6-1.5-.9-2.1-.2-.5-.4-.5-.6-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.6.2-1.2.1-1.3-.1-.2-.3-.3-.6-.4z"
      />
      <path
        {...stroke}
        d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L4 20.5l4.3-.7A8.5 8.5 0 1 0 12 3.5z"
      />
    </Svg>
  );
}

export function IconMail(props) {
  return (
    <Svg {...props}>
      <rect {...stroke} x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path {...stroke} d="m5 8 7 5 7-5" />
    </Svg>
  );
}

export function IconPin(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
      <circle {...stroke} cx="12" cy="11" r="2.2" />
    </Svg>
  );
}

export function IconSearch(props) {
  return (
    <Svg {...props}>
      <circle {...stroke} cx="11" cy="11" r="6.5" />
      <path {...stroke} d="m16.5 16.5 3.5 3.5" />
    </Svg>
  );
}

export function IconArrow(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  );
}

export function IconCheck(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="M5 13l4 4L19 7" />
    </Svg>
  );
}

export function IconClock(props) {
  return (
    <Svg {...props}>
      <circle {...stroke} cx="12" cy="12" r="8" />
      <path {...stroke} d="M12 8v4.5l3 1.5" />
    </Svg>
  );
}

export function IconGst(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="M7 4h10v16H7z" />
      <path {...stroke} d="M10 8h4M10 12h4M10 16h2" />
    </Svg>
  );
}

export function IconPain(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="M8 14c0-4 2-7 4-9 2 2 4 5 4 9a4 4 0 0 1-8 0z" />
      <path {...stroke} d="M10 14h4" />
    </Svg>
  );
}

export function IconAntibiotic(props) {
  return (
    <Svg {...props}>
      <rect {...stroke} x="8" y="3.5" width="8" height="17" rx="4" />
      <path {...stroke} d="M8 12h8" />
    </Svg>
  );
}

export function IconDerma(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="M8 20c2-6 2-10 4-14 2 4 2 8 4 14" />
      <path {...stroke} d="M9.5 14h5" />
    </Svg>
  );
}

export function IconCold(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="M12 4v16M7 7l10 10M17 7 7 17" />
      <circle {...stroke} cx="12" cy="12" r="2" />
    </Svg>
  );
}

export function IconBaby(props) {
  return (
    <Svg {...props}>
      <circle {...stroke} cx="12" cy="9" r="3.5" />
      <path {...stroke} d="M7 19c1.2-2.5 3-3.7 5-3.7s3.8 1.2 5 3.7" />
      <path {...stroke} d="M9 5.5c.8-.8 1.8-1.2 3-1.2" />
    </Svg>
  );
}

export function IconDevice(props) {
  return (
    <Svg {...props}>
      <rect {...stroke} x="8" y="3" width="8" height="14" rx="2" />
      <path {...stroke} d="M11 20h2M10 7h4" />
    </Svg>
  );
}

export function IconOrs(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="M8 4h8l1 4v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8l1-4z" />
      <path {...stroke} d="M9 10h6" />
    </Svg>
  );
}

export function IconSupp(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="M9 4h6v4l2 2v9a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2v-9l2-2V4z" />
      <path {...stroke} d="M10 14h4" />
    </Svg>
  );
}

export function IconExplore(props) {
  return (
    <Svg {...props}>
      <circle {...stroke} cx="12" cy="12" r="8" />
      <path {...stroke} d="m14.5 9.5-2 5-5 2 2-5 5-2z" />
    </Svg>
  );
}

export function IconCart(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="M4 6h2l2.2 9h9.3l2-6H8" />
      <circle {...stroke} cx="10" cy="19" r="1.2" />
      <circle {...stroke} cx="16.5" cy="19" r="1.2" />
    </Svg>
  );
}

export function IconBox(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7z" />
      <path {...stroke} d="M12 12v8M4 8.5l8 3.5 8-3.5" />
    </Svg>
  );
}

export function IconBuilding(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="M4 20h16M6 20V6.5A1.5 1.5 0 0 1 7.5 5h9A1.5 1.5 0 0 1 18 6.5V20" />
      <path {...stroke} d="M9 9h1.5M13.5 9H15M9 13h1.5M13.5 13H15M9 17h1.5M13.5 17H15" />
    </Svg>
  );
}

export function IconShield(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="M12 3.5 19 6.5v5.2c0 4.2-2.9 7.4-7 8.8-4.1-1.4-7-4.6-7-8.8V6.5L12 3.5z" />
      <path {...stroke} d="m9 12 2 2 4-4" />
    </Svg>
  );
}

export function IconChevronLeft(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="m14.5 6-5 6 5 6" />
    </Svg>
  );
}

export function IconChevronRight(props) {
  return (
    <Svg {...props}>
      <path {...stroke} d="m9.5 6 5 6-5 6" />
    </Svg>
  );
}

export const navIcons = {
  "/": IconHome,
  "/about": IconAbout,
  "/products": IconProducts,
  "/catalog": IconList,
  "/contact": IconContact,
};

export const categoryIcons = {
  "Pain Relief": IconPain,
  Antibiotic: IconAntibiotic,
  Dermatology: IconDerma,
  "Cold & Cough": IconCold,
  "Baby Care": IconBaby,
  "Medical Device": IconDevice,
  "ORS / Electrolytes": IconOrs,
  "Nutritional Supplement": IconSupp,
};
