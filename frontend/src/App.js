import { useEffect, useState } from "react";
import "@/App.css";
import {
  Phone,
  MapPin,
  Star,
  Clock,
  Heart,
  Sparkles,
  Gift,
  Users,
  Flame,
  Leaf,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  Navigation2,
  CalendarHeart,
} from "lucide-react";

/* SVG product illustrations — on-brand decorative cards (no external photos). */
const SHAPE_PALETTE = {
  saffron: { fill: "#F2A23C", stroke: "#A95416", deep: "#A95416" },
  rose:    { fill: "#E9B7C2", stroke: "#9A2A3D", deep: "#7A1F30" },
  cream:   { fill: "#F6E7CB", stroke: "#B98B45", deep: "#7B5A22" },
  pistachio: { fill: "#B7C77A", stroke: "#5C7029", deep: "#3F4F1B" },
};

const Circles = ({ count = 6, color = SHAPE_PALETTE.cream, dot = "#FFFFFF", glaze = false }) => {
  const slots = Array.from({ length: count }, (_, i) => i);
  const cols = Math.ceil(Math.sqrt(count));
  const rows = Math.ceil(count / cols);
  const cellW = 100 / cols;
  const cellH = 100 / rows;
  const r = Math.min(cellW, cellH) * 0.36;
  return (
    <>
      {slots.map((i) => {
        const r0 = Math.floor(i / cols), c0 = i % cols;
        const cx = cellW * (c0 + 0.5);
        const cy = cellH * (r0 + 0.5) + (i % 2 ? 1.5 : -1.5);
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} fill={color.fill} stroke={color.stroke} strokeWidth="0.6" />
            {glaze && (
              <ellipse cx={cx - r * 0.35} cy={cy - r * 0.4} rx={r * 0.42} ry={r * 0.22} fill={dot} opacity="0.55" />
            )}
          </g>
        );
      })}
    </>
  );
};

const Diamonds = ({ count = 9, color = SHAPE_PALETTE.cream }) => {
  const cols = Math.ceil(Math.sqrt(count));
  const rows = Math.ceil(count / cols);
  const cellW = 100 / cols;
  const cellH = 100 / rows;
  const size = Math.min(cellW, cellH) * 0.42;
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const r0 = Math.floor(i / cols), c0 = i % cols;
        const cx = cellW * (c0 + 0.5);
        const cy = cellH * (r0 + 0.5);
        return (
          <g key={i} transform={`rotate(45 ${cx} ${cy})`}>
            <rect x={cx - size} y={cy - size} width={size * 2} height={size * 2}
              rx="1" fill={color.fill} stroke={color.stroke} strokeWidth="0.6" />
          </g>
        );
      })}
    </>
  );
};

const Triangles = ({ count = 4, color = SHAPE_PALETTE.saffron }) => {
  const items = [];
  const cols = Math.ceil(Math.sqrt(count));
  const cellW = 100 / cols;
  const rows = Math.ceil(count / cols);
  const cellH = 100 / rows;
  const w = Math.min(cellW, cellH) * 0.65;
  for (let i = 0; i < count; i++) {
    const r0 = Math.floor(i / cols), c0 = i % cols;
    const cx = cellW * (c0 + 0.5);
    const cy = cellH * (r0 + 0.5);
    const p = `M ${cx} ${cy - w * 0.55} L ${cx - w * 0.55} ${cy + w * 0.4} L ${cx + w * 0.55} ${cy + w * 0.4} Z`;
    items.push(
      <path key={i} d={p} fill={color.fill} stroke={color.stroke} strokeWidth="0.7" strokeLinejoin="round" />,
    );
  }
  return <>{items}</>;
};

const Squares = ({ count = 6, color = SHAPE_PALETTE.pistachio }) => {
  const cols = Math.ceil(Math.sqrt(count));
  const cellW = 100 / cols;
  const rows = Math.ceil(count / cols);
  const cellH = 100 / rows;
  const w = Math.min(cellW, cellH) * 0.55;
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const r0 = Math.floor(i / cols), c0 = i % cols;
        const cx = cellW * (c0 + 0.5);
        const cy = cellH * (r0 + 0.5);
        return (
          <rect key={i} x={cx - w / 2} y={cy - w / 2} width={w} height={w}
            rx="1.2" fill={color.fill} stroke={color.stroke} strokeWidth="0.6" />
        );
      })}
    </>
  );
};

const Crumbles = ({ count = 22 }) => {
  const items = [];
  const seed = 31;
  for (let i = 0; i < count; i++) {
    const x = ((i * seed * 7) % 90) + 5;
    const y = ((i * seed * 11) % 80) + 10;
    const r = ((i * 13) % 22) / 10 + 0.6;
    const cols = [SHAPE_PALETTE.saffron, SHAPE_PALETTE.rose, SHAPE_PALETTE.pistachio, SHAPE_PALETTE.cream];
    const c = cols[i % cols.length];
    items.push(
      <circle key={i} cx={x} cy={y} r={r}
        fill={c.fill} stroke={c.stroke} strokeWidth="0.3" />
    );
  }
  return <>{items}</>;
};

const BowlSvg = () => (
  <g>
    <ellipse cx="50" cy="58" rx="34" ry="9" fill="#fff" stroke="#B98B45" strokeWidth="0.8" />
    <path d="M16 58 Q 50 92 84 58 Z" fill="#FBF5E9" stroke="#B98B45" strokeWidth="0.8" />
    <ellipse cx="50" cy="58" rx="29" ry="6" fill="#F6E7CB" />
    <ellipse cx="44" cy="56" rx="6" ry="1.4" fill="#fff" opacity="0.7" />
  </g>
);

const SCENES = {
  rasgulla: (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <Circles count={6} color={SHAPE_PALETTE.cream} glaze />
    </svg>
  ),
  rajbhog: (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <Circles count={4} color={SHAPE_PALETTE.saffron} glaze />
    </svg>
  ),
  doi: (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <BowlSvg />
      <circle cx="22" cy="22" r="2" fill="#9A2A3D" opacity="0.4" />
      <circle cx="80" cy="30" r="1.5" fill="#5C7029" opacity="0.5" />
    </svg>
  ),
  sandesh: (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <Diamonds count={9} color={SHAPE_PALETTE.cream} />
    </svg>
  ),
  kaju: (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <Diamonds count={9} color={SHAPE_PALETTE.saffron} />
    </svg>
  ),
  jamun: (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <Circles count={6} color={{ fill: "#7A3A12", stroke: "#3A1A06" }} glaze />
    </svg>
  ),
  laddoo: (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <Circles count={6} color={SHAPE_PALETTE.saffron} />
    </svg>
  ),
  chamcham: (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <g>
        {[0,1,2,3].map((i) => {
          const cx = 25 + (i % 2) * 50;
          const cy = 32 + Math.floor(i / 2) * 36;
          return (
            <g key={i}>
              <rect x={cx-18} y={cy-7} width="36" height="14" rx="7" fill="#E9B7C2" stroke="#9A2A3D" strokeWidth="0.6" />
              <ellipse cx={cx-7} cy={cy-3} rx="5" ry="1.4" fill="#fff" opacity="0.6" />
            </g>
          );
        })}
      </g>
    </svg>
  ),
  samosa: (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <Triangles count={4} color={SHAPE_PALETTE.saffron} />
    </svg>
  ),
  kachori: (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <Circles count={4} color={{ fill: "#D6A24C", stroke: "#7B5A22" }} glaze />
    </svg>
  ),
  dhokla: (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <Squares count={9} color={SHAPE_PALETTE.pistachio} />
    </svg>
  ),
  namkeen: (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <Crumbles count={36} />
    </svg>
  ),
  tray: (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <Circles count={4} color={SHAPE_PALETTE.cream} glaze />
      <Diamonds count={4} color={SHAPE_PALETTE.saffron} />
    </svg>
  ),
};

const ProductScene = ({ kind, label }) => {
  const scene = SCENES[kind] || SCENES.tray;
  return (
    <div
      role="img"
      aria-label={label}
      className="w-full h-full relative"
      style={{
        background:
          "radial-gradient(circle at 30% 22%, hsl(var(--saffron) / 0.35), transparent 60%), radial-gradient(circle at 78% 82%, hsl(var(--rose) / 0.28), transparent 65%), hsl(var(--cream-deep))",
      }}
    >
      {/* Decorative ornaments corners */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <circle cx="6" cy="6" r="1.2" fill="hsl(var(--rose))" />
        <circle cx="94" cy="6" r="1.2" fill="hsl(var(--rose))" />
        <circle cx="6" cy="94" r="1.2" fill="hsl(var(--rose))" />
        <circle cx="94" cy="94" r="1.2" fill="hsl(var(--rose))" />
      </svg>
      <div className="absolute inset-4 sm:inset-5 rounded-2xl overflow-hidden border border-[hsla(22,60%,30%,0.12)] bg-[hsla(40,60%,98%,0.4)]">
        {scene}
      </div>
      <div className="absolute bottom-3 left-0 right-0 text-center">
        <div className="font-bangla text-[0.7rem] tracking-[0.18em] uppercase text-[hsl(var(--rose-deep))]">
          ✦ {label} ✦
        </div>
      </div>
    </div>
  );
};

const SweetImage = ({ src, alt, label, kind, className = "" }) => {
  const [failed, setFailed] = useState(false);
  // Always use illustrated scene if kind is provided; guaranteed polished visual.
  if (kind) {
    return (
      <div className={`w-full h-full ${className}`}>
        <ProductScene kind={kind} label={label} />
      </div>
    );
  }
  if (failed) {
    return <ProductScene kind="tray" label={label || alt} />;
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
};

/* ----------------------------- Data ----------------------------- */

const PHONE_DISPLAY = "+91 91085 69431";
const PHONE_TEL = "tel:+919108569431";
const MAPS_URL =
  "https://www.google.com/maps/place/Kolkata+Sweets/@12.9410126,77.6277297,17z/data=!4m6!3m5!1s0x3bae156b83f953e7:0x39d79bafa535ee13!8m2!3d12.9410126!4d77.6277297!16s%2Fg%2F11jkz9j4kj";
const ADDRESS =
  "Sri Rama Temple Rd, Ashwini Layout, Ejipura, Bengaluru, Karnataka 560047";

const SIGNATURE_SWEETS = [
  {
    name: "Rasgulla",
    bn: "রসগোল্লা",
    note: "Spongy chhena dumplings in light cardamom syrup",
    qty: "Box of 6 pcs",
    price: "₹150",
    tag: "Bengali signature",
    kind: "rasgulla",
  },
  {
    name: "Rajbhog",
    bn: "রাজভোগ",
    note: "Saffron-kesar chhena, stuffed with dry fruits",
    qty: "Box of 4 pcs",
    price: "₹180",
    tag: "Festive",
    kind: "rajbhog",
  },
  {
    name: "Mishti Doi",
    bn: "মিষ্টি দই",
    note: "Slow-set sweet yogurt in earthen cup",
    qty: "Single cup",
    price: "₹70",
    tag: "Daily fresh",
    kind: "doi",
  },
  {
    name: "Sandesh Assorted",
    bn: "সন্দেশ",
    note: "Soft chhena patties — saffron, pista, nolen gur",
    qty: "Box, 250 g",
    price: "₹220",
    tag: "House favourite",
    kind: "sandesh",
  },
  {
    name: "Kaju Katli",
    bn: "কাজু কাটলি",
    note: "Silver-leaf cashew diamonds, melt-in-mouth",
    qty: "250 g",
    price: "₹320",
    tag: "Premium",
    kind: "kaju",
  },
  {
    name: "Gulab Jamun",
    bn: "গোলাপ জামুন",
    note: "Warm khoya dumplings soaked in rose syrup",
    qty: "6 pcs",
    price: "₹160",
    tag: "Crowd pleaser",
    kind: "jamun",
  },
  {
    name: "Motichoor Laddoo",
    bn: "মতিচূর লাড্ডু",
    note: "Tiny boondi pearls bound in saffron ghee",
    qty: "250 g",
    price: "₹180",
    tag: "Pooja special",
    kind: "laddoo",
  },
  {
    name: "Cham Cham",
    bn: "চমচম",
    note: "Pink-gold chhena rolls, coconut snow finish",
    qty: "4 pcs",
    price: "₹170",
    tag: "Bengali classic",
    kind: "chamcham",
  },
];

const SAVOURY = [
  {
    name: "Fresh Samosa",
    note: "Crisp shell, spiced potato-pea filling",
    qty: "2 pcs",
    price: "₹50",
    kind: "samosa",
  },
  {
    name: "Khasta Kachori",
    note: "Flaky moong-dal kachori, sweet-sour chutney",
    qty: "2 pcs",
    price: "₹60",
    kind: "kachori",
  },
  {
    name: "Dhokla Plate",
    note: "Steamed gram-flour squares, mustard tempering",
    qty: "1 plate",
    price: "₹80",
    kind: "dhokla",
  },
  {
    name: "Namkeen Mix",
    note: "House-blended sev, peanuts, curry leaves",
    qty: "250 g",
    price: "₹120",
    kind: "namkeen",
  },
];

const BULK = [
  {
    title: "Festival Mithai Box",
    sub: "Diwali · Durga Puja · Eid · weddings",
    price: "from ₹499",
    desc:
      "Curated mixed boxes — kaju katli, sandesh, kesar peda, motichoor. Custom labels for return-gifts.",
    icon: Gift,
  },
  {
    title: "Office Snack Box",
    sub: "Team meetings, client visits, birthdays",
    price: "from ₹149 / person",
    desc:
      "Samosa + kachori + 2 sweets + namkeen, packed neat. Free delivery in 2 km on bulk orders.",
    icon: Users,
  },
  {
    title: "Family Function Tray",
    sub: "Annaprashan, mukhe-bhaat, housewarming",
    price: "Call for pricing",
    desc:
      "Large brass-style trays of assorted mithai &amp; savouries, made the day of your function.",
    icon: CalendarHeart,
  },
];

const REGULARS = [
  {
    quote:
      "The Sunday morning kachori + mishti doi run. Aunty remembers my order before I say it.",
    who: "Ananya · regular since 2022",
  },
  {
    quote:
      "We ordered four festival boxes for office. Packed beautifully, kaju katli was the talk of the floor.",
    who: "Vikram · 8th Block, Koramangala",
  },
  {
    quote:
      "Genuine Bengali rasgulla in Bangalore is rare. This is the closest I’ve had to home.",
    who: "Rohini · Ejipura resident",
  },
];

const WHY = [
  {
    icon: Flame,
    title: "Made in small fresh batches",
    body:
      "Chhena set every morning, syrups simmered on counter. Nothing sits on the shelf longer than a day.",
  },
  {
    icon: Leaf,
    title: "Genuine Bengali favourites",
    body:
      "Rasgulla, sandesh, cham cham, mishti doi — recipes brought from Kolkata, made the way they should taste.",
  },
  {
    icon: Heart,
    title: "Women-owned, neighbourhood-run",
    body:
      "A family shop on Sri Rama Temple Road. We know our regulars, their pooja days and their kids’ birthdays.",
  },
  {
    icon: Sparkles,
    title: "Call-ahead, quick pickup",
    body:
      "Ring us 30 minutes in advance for big orders — your box will be ready and packed when you arrive.",
  },
];

/* ---------------------- Reusable bits ---------------------- */

const Stars = ({ value = 4.5, count = 562, compact = false }) => (
  <div
    className="flex items-center gap-2"
    data-testid="google-rating-badge"
  >
    <div className="flex items-center">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          className="w-4 h-4"
          style={{
            color: "hsl(var(--saffron))",
            fill: i < Math.floor(value) ? "hsl(var(--saffron))" : "transparent",
            stroke: "hsl(var(--saffron))",
          }}
        />
      ))}
    </div>
    <span className="text-sm font-semibold text-ink">
      {value.toFixed(1)}
      {!compact && (
        <span className="text-ink-soft font-medium">
          {" "}· {count}+ Google reviews
        </span>
      )}
    </span>
  </div>
);

const Pill = ({ children, className = "" }) => (
  <span
    className={`inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase px-3 py-1 rounded-full ${className}`}
  >
    {children}
  </span>
);

const PrimaryCTA = ({ href, children, testId, dataAttr }) => (
  <a
    href={href}
    data-testid={testId}
    {...dataAttr}
    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-saffron-deep hover:bg-rose-brand text-cream font-semibold cta-shadow transition-colors duration-300"
  >
    {children}
  </a>
);

const SecondaryCTA = ({ href, children, testId, target }) => (
  <a
    href={href}
    target={target}
    rel={target === "_blank" ? "noopener noreferrer" : undefined}
    data-testid={testId}
    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-cream hover:bg-cream-deep text-ink font-semibold border border-[hsl(var(--border))] transition-colors duration-300"
  >
    {children}
  </a>
);

/* --------------------------- Sections --------------------------- */

const TopBar = () => (
  <header
    className="sticky top-0 z-40 backdrop-blur-md bg-[hsla(40,50%,98%,0.85)] border-b border-[hsl(var(--border))]"
    data-testid="top-bar"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
      <a href="#top" className="flex items-center gap-2.5" data-testid="brand-logo">
        <div className="w-9 h-9 rounded-full bg-saffron-deep flex items-center justify-center ring-2 ring-[hsl(var(--cream-deep))]">
          <span className="font-display font-bold text-cream text-lg leading-none">K</span>
        </div>
        <div className="leading-tight">
          <div className="font-display text-[1.05rem] font-bold text-ink">
            Kolkata Sweets
          </div>
          <div className="font-bangla text-[0.72rem] text-rose-brand -mt-0.5">
            ಕೋಲ್ಕತಾ ಸ್ವೀಟ್ಸ್
          </div>
        </div>
      </a>

      <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-ink-soft">
        <a href="#sweets" className="hover:text-rose-brand transition-colors">Sweets</a>
        <a href="#snacks" className="hover:text-rose-brand transition-colors">Snacks</a>
        <a href="#bulk" className="hover:text-rose-brand transition-colors">Festival &amp; Bulk</a>
        <a href="#why" className="hover:text-rose-brand transition-colors">Why us</a>
        <a href="#visit" className="hover:text-rose-brand transition-colors">Visit</a>
      </nav>

      <div className="flex items-center gap-2">
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="topbar-directions-btn"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-ink px-3.5 py-2 rounded-full hover:bg-cream-deep transition-colors"
        >
          <Navigation2 className="w-4 h-4" /> Directions
        </a>
        <a
          href={PHONE_TEL}
          data-testid="topbar-call-btn"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-cream bg-rose-brand hover:bg-rose-deep px-4 py-2 rounded-full transition-colors"
        >
          <Phone className="w-4 h-4" /> Call shop
        </a>
      </div>
    </div>
  </header>
);

const Hero = () => (
  <section id="top" className="relative" data-testid="hero-section">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-24">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Copy */}
        <div className="lg:col-span-6 fade-up">
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <Pill className="bg-cream-deep text-rose-deep border border-[hsl(var(--border))]">
              <Heart className="w-3.5 h-3.5" /> Women-owned · Ejipura
            </Pill>
            <Pill className="bg-pistachio-deep text-cream">
              <Leaf className="w-3.5 h-3.5" /> Daily fresh batches
            </Pill>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-ink leading-[1.02] tracking-tight">
            Bengali sweets, <br className="hidden sm:block" />
            <span className="text-rose-brand">made the way</span>
            <br className="hidden sm:block" /> they should taste.
          </h1>

          <p className="mt-6 text-lg text-ink-soft max-w-xl leading-relaxed">
            Fresh rasgulla, sandesh, kaju katli, hot samosa and festival mithai
            boxes — a neighbourhood mithai shop on{" "}
            <span className="font-semibold text-ink">Sri Rama Temple Road</span>,
            serving Koramangala &amp; Ejipura since the early mornings.
          </p>

          <div className="mt-6 flex items-center gap-5">
            <Stars />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryCTA
              href={PHONE_TEL}
              testId="hero-call-cta"
            >
              <Phone className="w-5 h-5" /> Call {PHONE_DISPLAY}
            </PrimaryCTA>
            <SecondaryCTA
              href={MAPS_URL}
              target="_blank"
              testId="hero-directions-cta"
            >
              <MapPin className="w-5 h-5 text-rose-brand" /> Get directions
            </SecondaryCTA>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-ink-soft">
            <Clock className="w-4 h-4 text-saffron-deep" />
            Open daily around 9:30 AM – 9:00 PM · call to confirm today
          </div>
        </div>

        {/* Visual */}
        <div className="lg:col-span-6 fade-up">
          <div className="relative">
            <div
              className="hero-image aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] relative overflow-hidden"
              data-testid="hero-illustration"
              style={{
                background:
                  "radial-gradient(circle at 30% 22%, hsl(var(--saffron) / 0.55), transparent 60%), radial-gradient(circle at 78% 78%, hsl(var(--rose) / 0.45), transparent 60%), hsl(var(--cream-deep))",
              }}
            >
              {/* Counter scene — mixed shapes for a mithai counter feel */}
              <svg
                viewBox="0 0 400 500"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 w-full h-full"
                aria-label="Illustrated Bengali sweets counter — rasgulla, sandesh, kaju katli, laddoo"
                role="img"
              >
                <defs>
                  <radialGradient id="syrup" cx="50%" cy="40%" r="60%">
                    <stop offset="0%" stopColor="#FFF6DC" />
                    <stop offset="100%" stopColor="#F0D88A" />
                  </radialGradient>
                  <linearGradient id="tray" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C58B3A" />
                    <stop offset="100%" stopColor="#8C5A1E" />
                  </linearGradient>
                </defs>

                {/* Brass tray */}
                <ellipse cx="200" cy="380" rx="180" ry="34" fill="url(#tray)" opacity="0.55" />
                <ellipse cx="200" cy="372" rx="170" ry="26" fill="#E5C58A" />
                <ellipse cx="200" cy="370" rx="160" ry="22" fill="url(#syrup)" />

                {/* Rasgulla row */}
                {[80, 130, 180, 230, 280, 330].map((cx, i) => (
                  <g key={`r-${i}`}>
                    <circle cx={cx} cy={358} r="20" fill="#FBF5E9" stroke="#A95416" strokeWidth="1.2" />
                    <ellipse cx={cx - 6} cy={352} rx="7" ry="3" fill="#FFFFFF" opacity="0.7" />
                  </g>
                ))}

                {/* Sandesh / kaju diamond row */}
                {[60, 110, 160, 210, 260, 310, 360].map((cx, i) => (
                  <g key={`d-${i}`} transform={`rotate(45 ${cx} 280)`}>
                    <rect x={cx - 15} y={265} width="30" height="30" rx="2"
                      fill={i % 2 ? "#F2A23C" : "#FBF5E9"}
                      stroke={i % 2 ? "#A95416" : "#B98B45"}
                      strokeWidth="1" />
                  </g>
                ))}

                {/* Laddoo top tier */}
                {[100, 165, 230, 295].map((cx, i) => (
                  <g key={`l-${i}`}>
                    <circle cx={cx} cy={205} r="22" fill="#F2A23C" stroke="#A95416" strokeWidth="1.2" />
                    <circle cx={cx - 7} cy={198} r="3" fill="#FFE3B0" opacity="0.85" />
                    <circle cx={cx + 6} cy={210} r="2.2" fill="#A95416" opacity="0.6" />
                  </g>
                ))}

                {/* Cham cham logs at top */}
                {[0, 1, 2].map((i) => {
                  const cx = 110 + i * 90;
                  return (
                    <g key={`c-${i}`}>
                      <rect x={cx - 30} y={130} width="60" height="22" rx="11" fill="#E9B7C2" stroke="#9A2A3D" strokeWidth="1" />
                      <ellipse cx={cx - 8} cy={138} rx="9" ry="2" fill="#FFFFFF" opacity="0.6" />
                    </g>
                  );
                })}

                {/* Garland of mango leaves up top */}
                {Array.from({ length: 12 }).map((_, i) => {
                  const x = 30 + i * 30;
                  const y = 70 + (i % 2 === 0 ? -6 : 6);
                  return (
                    <path
                      key={`leaf-${i}`}
                      d={`M ${x} ${y} Q ${x + 8} ${y - 18} ${x + 16} ${y} Q ${x + 8} ${y + 6} ${x} ${y}`}
                      fill="#5C7029"
                      opacity="0.85"
                    />
                  );
                })}

                {/* Hanging string */}
                <path d="M 10 60 Q 200 50 390 60" stroke="#9A2A3D" strokeWidth="1.4" fill="none" opacity="0.7" />

                {/* Sparkles */}
                {[
                  [50, 250], [350, 240], [200, 90], [60, 320], [340, 320],
                ].map(([x, y], i) => (
                  <g key={`s-${i}`}>
                    <path d={`M ${x} ${y - 6} L ${x} ${y + 6} M ${x - 6} ${y} L ${x + 6} ${y}`}
                      stroke="#A95416" strokeWidth="1.4" strokeLinecap="round" />
                  </g>
                ))}

                {/* Bottom label */}
                <text x="200" y="455" textAnchor="middle"
                  fontFamily="Fraunces, serif" fontSize="20" fontStyle="italic"
                  fill="#7A1F30" opacity="0.85">
                  মিষ্টি · made fresh today
                </text>
              </svg>
            </div>

            {/* Floating rating card */}
            <div className="absolute -bottom-6 -left-2 sm:-left-6 bg-paper border border-[hsl(var(--border))] rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3 max-w-xs">
              <div className="w-10 h-10 rounded-full bg-saffron flex items-center justify-center">
                <Star className="w-5 h-5 text-cream fill-cream" />
              </div>
              <div className="leading-tight">
                <div className="font-display font-bold text-ink text-base">4.5 on Google</div>
                <div className="text-xs text-ink-soft">562+ neighbourhood reviews</div>
              </div>
            </div>

            {/* Floating mithai chip */}
            <div className="hidden sm:flex absolute -top-4 right-4 bg-rose-brand text-cream rounded-full px-4 py-2 items-center gap-2 cta-shadow">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">Festival boxes open</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Decorative scallop strip */}
    <div className="relative">
      <div className="divider-mithai max-w-6xl mx-auto" />
    </div>
  </section>
);

const TickerStrip = () => {
  const items = [
    "Rasgulla set fresh every morning",
    "Kaju katli with real cashew",
    "Hot samosa from 4 PM",
    "Diwali boxes — pre-order open",
    "Office snack boxes from ₹149/person",
    "Women-owned · Ejipura",
  ];
  const row = [...items, ...items];
  return (
    <div className="bg-saffron-deep text-cream overflow-hidden border-y border-[hsl(var(--rose))]/30">
      <div className="flex whitespace-nowrap animate-strip py-3" data-testid="ticker-strip">
        {row.map((t, i) => (
          <div key={i} className="flex items-center gap-3 px-6">
            <span className="w-1.5 h-1.5 rounded-full bg-cream/80" />
            <span className="text-sm font-medium tracking-wide">{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const SectionHeader = ({ eyebrow, title, sub, id }) => (
  <div className="max-w-3xl">
    <div className="mb-3 text-xs uppercase tracking-[0.18em] font-semibold text-rose-brand">
      <span className="eyebrow-dot" />
      {eyebrow}
    </div>
    <h2
      id={id}
      className="font-display text-4xl sm:text-5xl font-bold text-ink leading-tight"
    >
      {title}
    </h2>
    {sub && <p className="mt-4 text-base sm:text-lg text-ink-soft leading-relaxed">{sub}</p>}
  </div>
);

const SweetCard = ({ s, idx }) => (
  <article
    className="lift-card group rounded-3xl overflow-hidden bg-card border border-[hsl(var(--border))] product-glow"
    data-testid={`sweet-card-${idx}`}
  >
    <div className="aspect-[5/4] overflow-hidden bg-cream-deep relative">
      <SweetImage
        kind={s.kind}
        alt={`${s.name} — ${s.note}`}
        label={s.name}
        className="group-hover:scale-[1.04] transition-transform duration-700"
      />
      <div className="absolute top-3 left-3">
        <Pill className="bg-paper/95 text-rose-deep border border-[hsl(var(--border))]">
          {s.tag}
        </Pill>
      </div>
    </div>
    <div className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display font-bold text-xl text-ink leading-tight">
            {s.name}
          </h3>
          <div className="font-bangla text-sm text-rose-brand">{s.bn}</div>
        </div>
        <span className="price-chip">{s.price}</span>
      </div>
      <p className="mt-2 text-sm text-ink-soft leading-relaxed">{s.note}</p>
      <div className="mt-4 flex items-center justify-between text-xs">
        <span className="text-ink-soft">{s.qty}</span>
        <a
          href={PHONE_TEL}
          data-testid={`sweet-order-${idx}`}
          className="inline-flex items-center gap-1 font-semibold text-saffron-deep hover:text-rose-brand transition-colors"
        >
          Order on call <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  </article>
);

const SignatureSweets = () => (
  <section id="sweets" className="py-16 sm:py-24" data-testid="sweets-section">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
        <SectionHeader
          eyebrow="Signature mithai"
          title="Sweets the regulars come back for"
          sub="Hand-made every morning. Chhena set fresh, syrups simmered to order. Prices in INR, packed the moment you ask."
        />
        <a
          href={PHONE_TEL}
          data-testid="sweets-call-cta"
          className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-rose-brand hover:text-rose-deep"
        >
          <Phone className="w-4 h-4" /> Reserve a box · {PHONE_DISPLAY}
        </a>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {SIGNATURE_SWEETS.map((s, i) => (
          <SweetCard s={s} idx={i} key={s.name} />
        ))}
      </div>
    </div>
  </section>
);

const SavourySection = () => (
  <section
    id="snacks"
    className="py-16 sm:py-24 bg-cream"
    data-testid="snacks-section"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Hot &amp; savoury"
        title="Quick bites for the 5 PM craving"
        sub="Samosa, kachori and dhokla fried &amp; steamed through the day. Grab a plate from the counter or call ahead for a packed box."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mt-10">
        {SAVOURY.map((s, i) => (
          <article
            key={s.name}
            className="lift-card bg-card rounded-3xl overflow-hidden border border-[hsl(var(--border))] product-glow"
            data-testid={`savoury-card-${i}`}
          >
            <div className="aspect-[5/4] overflow-hidden bg-cream-deep">
              <SweetImage
                src={s.img}
                alt={`${s.name} — ${s.note}`}
                label={s.name}
              />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display font-bold text-xl text-ink">{s.name}</h3>
                <span className="price-chip">{s.price}</span>
              </div>
              <p className="mt-2 text-sm text-ink-soft leading-relaxed">{s.note}</p>
              <div className="mt-3 text-xs text-ink-soft">{s.qty}</div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <PrimaryCTA href={PHONE_TEL} testId="snacks-call-cta">
          <Phone className="w-5 h-5" /> Call to pre-order snacks
        </PrimaryCTA>
        <span className="text-sm text-ink-soft">
          Best to ring 20–30 minutes before pickup for hot batches.
        </span>
      </div>
    </div>
  </section>
);

const BulkSection = () => (
  <section
    id="bulk"
    className="py-16 sm:py-24"
    data-testid="bulk-section"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Festivals &amp; bulk orders"
        title="From Durga Puja trays to your office Diwali run"
        sub="We pack for the moments that matter — religious festivals, return gifts, weddings, baby showers and corporate boxes. Tell us the headcount and the budget; we’ll do the rest."
      />

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        {BULK.map(({ icon: Icon, ...b }, i) => (
          <div
            key={b.title}
            className="rounded-3xl bg-card border border-[hsl(var(--border))] p-6 sm:p-7 product-glow lift-card flex flex-col"
            data-testid={`bulk-card-${i}`}
          >
            <div className="w-12 h-12 rounded-2xl bg-rose-brand/10 text-rose-brand flex items-center justify-center mb-5">
              <Icon className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl font-bold text-ink leading-tight">
              {b.title}
            </h3>
            <div className="text-sm text-ink-soft mt-1">{b.sub}</div>
            <p className="mt-4 text-sm text-ink-soft leading-relaxed flex-1">
              {b.desc}
            </p>
            <div className="mt-6 flex items-center justify-between border-t border-[hsl(var(--border))] pt-4">
              <span className="font-display font-bold text-lg text-rose-deep">
                {b.price}
              </span>
              <a
                href={PHONE_TEL}
                data-testid={`bulk-call-${i}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-deep hover:text-rose-brand"
              >
                Discuss order <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Highlight strip */}
      <div className="mt-12 rounded-3xl bg-pistachio-deep text-cream p-6 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.18em] text-cream/80 font-semibold mb-2">
            Pre-orders open
          </div>
          <h3 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
            Planning Diwali or a family function?
          </h3>
          <p className="mt-3 text-cream/85 leading-relaxed">
            Book your trays 3–4 days in advance so we can hand-make the festival
            sweets fresh on your day. Custom labels and brass-style trays available.
          </p>
        </div>
        <a
          href={PHONE_TEL}
          data-testid="festival-call-cta"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-cream text-rose-deep font-semibold cta-shadow hover:bg-saffron hover:text-cream transition-colors"
        >
          <Phone className="w-5 h-5" /> Pre-order on {PHONE_DISPLAY}
        </a>
      </div>
    </div>
  </section>
);

const WhyUs = () => (
  <section
    id="why"
    className="py-16 sm:py-24 bg-cream"
    data-testid="why-section"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Why locals choose us"
            title="A small shop that takes mithai seriously."
            sub="We’re not a chain. We make a small list of sweets every day, sell out by evening, and start again the next morning. That’s the whole secret."
          />

          <div className="mt-8 grid grid-cols-2 gap-4 max-w-md">
            <Stat label="Years on this lane" value="9+" />
            <Stat label="Google reviews" value="562+" />
            <Stat label="Bengali sweets daily" value="20+" />
            <Stat label="Festival orders / season" value="300+" />
          </div>
        </div>

        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
          {WHY.map(({ icon: Icon, ...w }, i) => (
            <div
              key={w.title}
              className="rounded-3xl bg-card border border-[hsl(var(--border))] p-6 product-glow lift-card"
              data-testid={`why-card-${i}`}
            >
              <div className="w-11 h-11 rounded-xl bg-saffron text-cream flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-ink leading-tight">
                {w.title}
              </h3>
              <p className="mt-2 text-sm text-ink-soft leading-relaxed">{w.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Regulars quotes */}
      <div className="mt-16">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-6">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            What regulars come in for
          </h3>
          <span className="text-xs uppercase tracking-[0.18em] text-ink-soft font-semibold">
            Neighbourhood voices, not exact reviews
          </span>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {REGULARS.map((r, i) => (
            <figure
              key={i}
              className="rounded-3xl bg-card border border-[hsl(var(--border))] p-6 product-glow"
              data-testid={`regular-quote-${i}`}
            >
              <div className="flex items-center gap-2 mb-3 text-saffron-deep">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <blockquote className="font-display text-lg leading-snug text-ink">
                “{r.quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm text-ink-soft">{r.who}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Stat = ({ label, value }) => (
  <div className="rounded-2xl bg-card border border-[hsl(var(--border))] px-4 py-4">
    <div className="font-display text-3xl font-bold text-rose-deep leading-none">{value}</div>
    <div className="mt-1 text-xs uppercase tracking-wider text-ink-soft">{label}</div>
  </div>
);

const VisitSection = () => (
  <section id="visit" className="py-16 sm:py-24" data-testid="visit-section">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Visit us"
            title="On Sri Rama Temple Road, Ejipura."
            sub="A two-minute walk from the temple. Look for the saffron board and the queue at the kachori counter around 5 PM."
          />

          <div className="mt-8 space-y-5">
            <InfoRow icon={MapPin} title="Address">
              {ADDRESS}
              <div className="text-sm text-ink-soft mt-1">Plus code: WJRH+C3 Bengaluru</div>
            </InfoRow>
            <InfoRow icon={Phone} title="Phone">
              <a
                href={PHONE_TEL}
                data-testid="visit-phone-link"
                className="text-rose-brand hover:text-rose-deep font-semibold"
              >
                {PHONE_DISPLAY}
              </a>
              <div className="text-sm text-ink-soft mt-1">
                Best for: pre-orders, festival boxes, today’s availability
              </div>
            </InfoRow>
            <InfoRow icon={Clock} title="Hours">
              Open daily around 9:30 AM – 9:00 PM
              <div className="text-sm text-ink-soft mt-1">
                Holiday hours may vary — call to confirm today’s availability.
              </div>
            </InfoRow>
            <InfoRow icon={Users} title="Service area">
              Koramangala, Ejipura, Adugodi, Viveknagar &amp; nearby.
              <div className="text-sm text-ink-soft mt-1">
                Walk-in counter · phone pickup · bulk drop-offs by arrangement.
              </div>
            </InfoRow>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryCTA href={PHONE_TEL} testId="visit-call-cta">
              <Phone className="w-5 h-5" /> Call shop
            </PrimaryCTA>
            <SecondaryCTA href={MAPS_URL} target="_blank" testId="visit-directions-cta">
              <Navigation2 className="w-5 h-5 text-rose-brand" /> Open in Google Maps
            </SecondaryCTA>
          </div>
        </div>

        {/* "Inquiry" panel — call/maps only, no backend */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-card border border-[hsl(var(--border))] p-6 sm:p-8 product-glow">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <Pill className="bg-cream-deep text-rose-deep border border-[hsl(var(--border))] mb-3">
                  <ShoppingBag className="w-3.5 h-3.5" /> Quick inquiry
                </Pill>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight">
                  Tell us what you’re planning — we’ll handle the rest on the phone.
                </h3>
                <p className="mt-3 text-ink-soft text-sm sm:text-base leading-relaxed">
                  Quickest way to book a tray or a custom box is a 60-second call.
                  Mention pickup date, headcount and any dietary notes — we’ll pack
                  accordingly.
                </p>
              </div>
            </div>

            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {[
                "Festival mithai box · from ₹499",
                "Office snack box · from ₹149 per person",
                "Family function tray · call for pricing",
                "Same-day small orders welcome",
              ].map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-2 text-sm text-ink-soft bg-cream rounded-2xl px-4 py-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-pistachio mt-0.5 shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              <a
                href={PHONE_TEL}
                data-testid="inquiry-call-cta"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-rose-brand hover:bg-rose-deep text-cream font-semibold cta-shadow transition-colors"
              >
                <Phone className="w-5 h-5" /> Call {PHONE_DISPLAY}
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="inquiry-directions-cta"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-cream-deep hover:bg-cream text-ink font-semibold border border-[hsl(var(--border))] transition-colors"
              >
                <Navigation2 className="w-5 h-5 text-rose-brand" /> Show me on the map
              </a>
            </div>

            <div className="mt-6 text-xs text-ink-soft leading-relaxed">
              We don’t take orders by form — everything goes through the shop phone
              so we can confirm pickup time and pack fresh. Women-owned and LGBTQ+
              friendly. No wheelchair-accessible entrance at the moment; let us know
              over the phone and we’ll bring your order out to the kerb.
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const InfoRow = ({ icon: Icon, title, children }) => (
  <div className="flex items-start gap-4">
    <div className="w-11 h-11 rounded-xl bg-saffron/15 text-saffron-deep flex items-center justify-center shrink-0">
      <Icon className="w-5 h-5" />
    </div>
    <div>
      <div className="font-display font-bold text-ink text-lg leading-tight">{title}</div>
      <div className="mt-1 text-ink-soft leading-relaxed">{children}</div>
    </div>
  </div>
);

const Footer = () => (
  <footer
    className="bg-ink text-cream pt-14 pb-28 sm:pb-14"
    data-testid="footer"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-saffron flex items-center justify-center">
              <span className="font-display font-bold text-ink text-xl leading-none">K</span>
            </div>
            <div>
              <div className="font-display text-xl font-bold">Kolkata Sweets</div>
              <div className="font-bangla text-sm text-saffron">ಕೋಲ್ಕತಾ ಸ್ವೀಟ್ಸ್</div>
            </div>
          </div>
          <p className="mt-5 text-cream/75 leading-relaxed max-w-md">
            A women-owned neighbourhood mithai &amp; snacks shop on Sri Rama Temple
            Road, Ejipura. Bengali sweets made fresh every morning for families,
            festivals and office runs across Koramangala.
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="text-xs uppercase tracking-[0.18em] text-saffron font-semibold mb-3">
            Visit
          </div>
          <div className="text-cream/85 leading-relaxed">{ADDRESS}</div>
          <div className="mt-2 text-cream/70 text-sm">Plus code: WJRH+C3 Bengaluru</div>
          <div className="mt-2 text-cream/70 text-sm">
            Open daily ~9:30 AM – 9:00 PM
          </div>
        </div>

        <div className="md:col-span-4">
          <div className="text-xs uppercase tracking-[0.18em] text-saffron font-semibold mb-3">
            Direct actions
          </div>
          <div className="flex flex-col gap-3">
            <a
              href={PHONE_TEL}
              data-testid="footer-call-cta"
              className="inline-flex items-center gap-2 font-semibold text-cream hover:text-saffron"
            >
              <Phone className="w-4 h-4" /> {PHONE_DISPLAY}
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-directions-cta"
              className="inline-flex items-center gap-2 font-semibold text-cream hover:text-saffron"
            >
              <Navigation2 className="w-4 h-4" /> Directions on Google Maps
            </a>
            <a
              href="#sweets"
              className="inline-flex items-center gap-2 font-semibold text-cream/80 hover:text-saffron"
            >
              <ShoppingBag className="w-4 h-4" /> Today’s mithai list
            </a>
            <a
              href="#bulk"
              className="inline-flex items-center gap-2 font-semibold text-cream/80 hover:text-saffron"
            >
              <Gift className="w-4 h-4" /> Festival &amp; bulk orders
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-cream/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-cream/60">
        <div>© {new Date().getFullYear()} Kolkata Sweets · Ejipura, Bengaluru</div>
        <div className="flex items-center gap-4">
          <span>Women-owned</span>
          <span className="w-1 h-1 rounded-full bg-cream/40" />
          <span>LGBTQ+ friendly</span>
          <span className="w-1 h-1 rounded-full bg-cream/40" />
          <span>Cash · UPI</span>
        </div>
      </div>
    </div>
  </footer>
);

const MobileCallBar = () => (
  <div
    className="sm:hidden fixed bottom-0 inset-x-0 z-50 bg-paper border-t border-[hsl(var(--border))] mobile-call-bar p-3 flex gap-2"
    data-testid="mobile-call-bar"
  >
    <a
      href={PHONE_TEL}
      data-testid="mobile-call-cta"
      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-saffron-deep text-cream font-semibold"
    >
      <Phone className="w-5 h-5" /> Call shop
    </a>
    <a
      href={MAPS_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="mobile-directions-cta"
      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-cream-deep text-ink font-semibold border border-[hsl(var(--border))]"
    >
      <Navigation2 className="w-5 h-5 text-rose-brand" /> Directions
    </a>
  </div>
);

/* --------------------------- App --------------------------- */

function App() {
  useEffect(() => {
    document.title =
      "Kolkata Sweets — Fresh Bengali Sweets & Snacks in Koramangala / Ejipura, Bengaluru";
  }, []);

  return (
    <div className="App bg-paper" data-testid="kolkata-sweets-home">
      <TopBar />
      <Hero />
      <TickerStrip />
      <SignatureSweets />
      <SavourySection />
      <BulkSection />
      <WhyUs />
      <VisitSection />
      <Footer />
      <MobileCallBar />
    </div>
  );
}

export default App;
