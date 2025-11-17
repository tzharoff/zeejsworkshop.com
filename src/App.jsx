import React from "react";
import { motion } from "framer-motion";

/**
 * Zeej's Workshop — Single-file React site
 * -------------------------------------------------------
 * • Neon 80s toy-shop aesthetic to match your banner
 * • Tailwind 3-friendly (no Tailwind 4 CLI weirdness)
 * • Sections: Hero, Process, Pricing, Gallery, Season 1, Order CTA, FAQ, Footer
 * • Framer Motion for soft animations + animated logo
 */

const COLORS = {
  bg: "#2A0D3B", // deep purple
  brick: "#3A114F",
  cyan: "#18C3E0",
  magenta: "#FF4F9A",
  orange: "#F49B21",
  yellow: "#F6DF39",
  ink: "#0B0512",
  paper: "#F5EEDB",
};

// TODO: Replace with your real Tally / Google Form URL
const ORDER_FORM_URL = "https://example.com/zeej-order-form";

const GradientText = ({ children }) => (
  <span
    className="font-black"
    style={{
      background: `linear-gradient(90deg, ${COLORS.orange}, ${COLORS.cyan})`,
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      color: "transparent",
    }}
  >
    {children}
  </span>
);

const BrickBG = ({ children }) => (
  <div className="relative">
    <div
      aria-hidden
      className="absolute inset-0 opacity-30"
      style={{
        backgroundColor: COLORS.bg,
        backgroundImage:
          "linear-gradient(0deg, transparent 23px, rgba(0,0,0,0.18) 24px), linear-gradient(90deg, transparent 83px, rgba(0,0,0,0.18) 84px)",
        backgroundSize: "84px 24px",
      }}
    />
    <div className="relative">{children}</div>
  </div>
);

const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-2xl shadow-xl p-6 border border-black/20 ${className}`}
    style={{
      background: `linear-gradient(180deg, rgba(255,255,255,0.04), rgba(0,0,0,0.25))`,
      boxShadow:
        "0 10px 30px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.08)",
    }}
  >
    {children}
  </div>
);

const Badge = ({ color = COLORS.magenta, children }) => (
  <span
    className="text-xs tracking-wide px-3 py-1 rounded-full border font-semibold"
    style={{
      background: `${color}22`,
      color,
      borderColor: `${color}66`,
    }}
  >
    {children}
  </span>
);

const IconPrinter = ({ size = 72 }) => (
  <svg
    width={size}
    height={(size * 4) / 5}
    viewBox="0 0 256 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="8"
      y="8"
      width="240"
      height="160"
      rx="18"
      fill="#0E0A17"
      stroke={COLORS.cyan}
      strokeWidth="8"
    />
    <rect
      x="20"
      y="24"
      width="216"
      height="120"
      rx="8"
      fill="#101022"
      stroke={COLORS.magenta}
      strokeWidth="6"
    />
    <circle cx="228" cy="20" r="6" fill={COLORS.orange} />
    <rect x="56" y="156" width="144" height="10" rx="5" fill={COLORS.orange} />
    <path
      d="M160 48h-24v20l-8 6v24h16V74l8-6V48z"
      fill={COLORS.cyan}
    />
    {/* Little hero silhouette */}
    <path
      d="M116 116h24v-10l8-6-6-12h-10l-6-8-6 8h-10l-6 12 8 6v10z"
      fill={COLORS.orange}
    />
  </svg>
);

const Section = ({ id, title, kicker, children }) => (
  <section id={id} className="py-16 md:py-24">
    <div className="max-w-6xl mx-auto px-6">
      <div className="mb-8 flex items-center gap-4">
        {kicker && <Badge>{kicker}</Badge>}
        <h2 className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-[0_2px_0_rgba(0,0,0,.6)]">
          {title}
        </h2>
      </div>
      {children}
    </div>
  </section>
);

const tiers = [
  {
    name: "Unpainted Figure",
    price: "$70",
    blurb:
      "8\" custom print (cleaned/sanded). Perfect for display or DIY painting.",
    color: COLORS.cyan,
    features: ["8\" tall", "Cleaned & sanded", "Simple stand/base", "2–4 week queue"],
  },
  {
    name: "Painted Figure",
    price: "$150",
    blurb:
      "Hand-painted finish with protective clear coat. Ready for your shelf.",
    color: COLORS.orange,
    features: [
      "Flat + metallic colors",
      "Armor/weapon details",
      "Clear-coat sealed",
      "2–4 week queue",
    ],
  },
  {
    name: "Painted + 30s Retro Ad",
    price: "$300",
    blurb:
      "Collector spotlight package: your figure plus a Saturday-morning style ad.",
    color: COLORS.magenta,
    features: [
      "Painted figure included",
      "Custom 30s ad",
      "Logo/jingle sting",
      "Social-ready export",
    ],
  },
];

const Feature = ({ text }) => (
  <li className="flex items-start gap-3 text-[15px] leading-relaxed text-white/90">
    <span
      className="mt-1 inline-block h-2.5 w-2.5 rounded-sm"
      style={{
        background: `linear-gradient(90deg, ${COLORS.magenta}, ${COLORS.cyan})`,
      }}
    />
    {text}
  </li>
);

const GalleryItem = ({ title, note, image }) => (
  <Card>
    <div className="flex flex-col gap-3">
      {image && (
        <div className="relative overflow-hidden rounded-xl border border-black/40 bg-black/40 aspect-[4/3]">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover hover:scale-[1.03] transition-transform duration-300"
          />
        </div>
      )}
      <div className="flex items-center gap-4">
        <div className="shrink-0">
          <IconPrinter size={48} />
        </div>
        <div>
          <div className="text-white font-bold">{title}</div>
          <div className="text-white/70 text-sm">{note}</div>
        </div>
      </div>
    </div>
  </Card>
);

const Navbar = () => (
  <nav
    className="sticky top-0 z-40 border-b border-black/30 backdrop-blur"
    style={{ background: "rgba(9,6,18,0.7)" }}
  >
    <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <motion.div
        className="flex items-center gap-3"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={{ scale: 1.03 }}
      >
        <motion.div
          animate={{
            y: [0, -2, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <IconPrinter size={36} />
        </motion.div>
        <div className="text-white font-extrabold tracking-wide">
          ZEEJ'S <span style={{ color: COLORS.cyan }}>WORKSHOP</span>
        </div>
      </motion.div>
      <div className="hidden md:flex items-center gap-6 text-white/90 text-sm">
        <a href="#pricing" className="hover:text-white">Pricing</a>
        <a href="#process" className="hover:text-white">Process</a>
        <a href="#gallery" className="hover:text-white">Gallery</a>
        <a href="#season1" className="hover:text-white">Season 1</a>
        <a href="#order" className="hover:text-white">Order</a>
      </div>
      <a
        href="#order"
        className="md:inline-flex hidden px-4 py-2 rounded-xl font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(255,79,154,0.6)]"
        style={{ background: COLORS.magenta, color: COLORS.ink }}
      >
        Start a Commission
      </a>
    </div>
  </nav>
);

const Hero = () => (
  <BrickBG>
    <div className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white"
          >
            <div className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-[0_3px_0_rgba(0,0,0,.7)]">
              <span className="block">Bring your</span>
              <GradientText>GAME CHARACTER</GradientText>
              <span className="block">to the 80s shelf.</span>
            </div>
            <p className="mt-5 text-white/80 max-w-prose">
              Custom 8-inch action figures — 3D printed, hand-painted, and packaged with Saturday-morning energy.
            </p>
            <div className="mt-7 flex items-center gap-4 flex-wrap">
              <a
                href="#order"
                className="px-5 py-3 rounded-xl font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(24,195,224,0.7)]"
                style={{ background: COLORS.cyan, color: COLORS.ink }}
              >
                Start a Commission
              </a>
              <a
                href="#pricing"
                className="px-5 py-3 rounded-xl font-bold border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(245,238,219,0.35)]"
                style={{ color: COLORS.paper, borderColor: COLORS.paper + "55" }}
              >
                See Pricing
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="justify-self-center"
          >
            <Card className="p-8">
              <div className="flex items-center gap-6">
                <IconPrinter size={120} />
                <div>
                  <div className="text-white text-2xl font-black">
                    ZEEJ'S <span style={{ color: COLORS.orange }}>WORKSHOP</span>
                  </div>
                  <div className="text-white/70 font-semibold">Custom Collectibles</div>
                  <div className="text-xs text-white/60 mt-2">
                    Season 1: Workshop Origins — Saturday-morning toy energy.
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  </BrickBG>
);

const Process = () => (
  <Section id="process" title="How it works" kicker="Process">
    <div className="grid md:grid-cols-3 gap-6">
      {[
        {
          t: "Send References",
          d: "Screenshots or concept art (front/back/side) + pose preference.",
        },
        {
          t: "We Model & Print",
          d: "We prep, slice, and print your 8\" figure in our neon workshop.",
        },
        {
          t: "Finish & Deliver",
          d: "Sanded, painted (optional), sealed — ready for your shelf.",
        },
      ].map((s, i) => (
        <Card key={i}>
          <div className="flex items-start gap-4">
            <Badge color={[COLORS.cyan, COLORS.orange, COLORS.magenta][i]}>
              STEP {i + 1}
            </Badge>
            <div>
              <div className="text-white font-bold text-lg">{s.t}</div>
              <div className="text-white/70 text-sm mt-1">{s.d}</div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  </Section>
);

const Pricing = () => (
  <Section id="pricing" title="Pricing" kicker="Commissions">
    <div className="grid md:grid-cols-3 gap-6">
      {tiers.map((tier) => (
        <Card key={tier.name}>
          <div className="flex items-center justify-between">
            <div className="text-white font-extrabold text-xl">{tier.name}</div>
            <Badge color={tier.color}>Most Popular</Badge>
          </div>
          <div className="mt-3 text-4xl font-black" style={{ color: tier.color }}>
            {tier.price}
          </div>
          <p className="text-white/80 mt-2">{tier.blurb}</p>
          <ul className="mt-4 space-y-2">
            {tier.features.map((f) => (
              <Feature key={f} text={f} />
            ))}
          </ul>
          <a
            href="#order"
            className="mt-6 inline-flex w-full justify-center rounded-xl px-4 py-3 font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_26px_rgba(0,0,0,0.65)]"
            style={{ background: tier.color, color: COLORS.ink }}
          >
            Choose {tier.name.split(" ")[0]}
          </a>
        </Card>
      ))}
    </div>
    <p className="text-center text-white/70 text-sm mt-6">
      * Fan-made collectibles. Zeej's Workshop is not affiliated with any game studio or publisher.
    </p>
  </Section>
);

// Placeholder gallery data — replace image paths once you shoot photos
const GALLERY_ITEMS = [
  {
    title: "Paladin — Hero Pose",
    note: "Painted prototype from Season 1.",
    image: "/images/paladin-hero.jpg",
  },
  {
    title: "Space Rogue",
    note: "Unpainted print • 0.16mm layer height.",
    image: "/images/space-rogue.jpg",
  },
  {
    title: "Arcane Knight",
    note: "Commission preview — WIP paint.",
    image: "/images/arcane-knight.jpg",
  },
];

const Gallery = () => (
  <Section id="gallery" title="Gallery & WIPs" kicker="Showcase">
    <div className="grid md:grid-cols-3 gap-6">
      {GALLERY_ITEMS.map((item) => (
        <GalleryItem key={item.title} {...item} />
      ))}
    </div>
    <p className="text-white/60 text-xs mt-4">
      * Images are placeholders — swap with your real figure photos in GALLERY_ITEMS.
    </p>
  </Section>
);

const SeasonOne = () => (
  <Section
    id="season1"
    title="Season 1: Workshop Origins"
    kicker="Current Season"
  >
    <div className="grid md:grid-cols-3 gap-6">
      <Card>
        <Badge color={COLORS.cyan}>Episode 1</Badge>
        <div className="text-white font-bold mt-2">The First Hero</div>
        <p className="text-white/80 text-sm mt-1">
          A classic paladin-style character gets the full 80s treatment — chunky armor, bold colors, and a retro toy ad.
        </p>
      </Card>
      <Card>
        <Badge color={COLORS.orange}>Episode 2</Badge>
        <div className="text-white font-bold mt-2">Rogue in the Void</div>
        <p className="text-white/80 text-sm mt-1">
          A space rogue steps off the screen and onto the shelf with neon accents and a moody starfield backdrop.
        </p>
      </Card>
      <Card>
        <Badge color={COLORS.magenta}>Episode 3</Badge>
        <div className="text-white font-bold mt-2">Arcane Awakening</div>
        <p className="text-white/80 text-sm mt-1">
          An arcane knight commission showcases spell effects, glowing weapons, and your Saturday-morning jingle.
        </p>
      </Card>
    </div>
    <p className="text-white/70 text-sm mt-6">
      New episodes drop on <span className="font-semibold">Saturday mornings</span> — just like the cartoons.
    </p>
  </Section>
);

const OrderCTA = () => (
  <Section id="order" title="Ready to make yours?" kicker="Commissions Open">
    <Card>
      <div className="grid md:grid-cols-3 gap-6 items-center">
        <div className="md:col-span-2">
          <div className="text-white text-xl font-bold">Start your custom figure</div>
          <p className="text-white/80 mt-1">
            Tap the button to open the order form. You'll upload references and pick your tier. We'll confirm timeline & deposit (50%).
          </p>
        </div>
        <div className="text-right">
          <a
            href={ORDER_FORM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex px-6 py-3 rounded-xl font-extrabold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(255,79,154,0.7)]"
            style={{ background: COLORS.magenta, color: COLORS.ink }}
          >
            Open Order Form
          </a>
        </div>
      </div>
    </Card>
  </Section>
);

const FAQ = () => (
  <Section id="faq" title="FAQ" kicker="Good to know">
    <div className="grid md:grid-cols-2 gap-6">
      {[
        [
          "How long does it take?",
          "Most figures are completed in 2–4 weeks depending on paint detail and queue size.",
        ],
        [
          "What size are the figures?",
          "Standard height is 8 inches. Larger scales or bases are available as add-ons.",
        ],
        [
          "Do you ship?",
          "Yes, safely packed. Local pickup available in the Pacific Northwest.",
        ],
        [
          "Is this official merch?",
          "No — these are fan-made collectibles created on commission.",
        ],
      ].map(([q, a]) => (
        <Card key={q}>
          <div className="text-white font-bold mb-1">{q}</div>
          <div className="text-white/80 text-sm">{a}</div>
        </Card>
      ))}
    </div>
  </Section>
);

const Footer = () => (
  <footer className="border-t border-black/30 mt-12">
    <div className="max-w-6xl mx-auto px-6 py-10 text-white/70 text-sm flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <IconPrinter size={30} />
        <span>
          © {new Date().getFullYear()} Zeej's Workshop — Custom Collectibles
        </span>
      </div>
      <div className="flex items-center gap-4">
        <a href="#pricing" className="hover:text-white">
          Pricing
        </a>
        <a href="#order" className="hover:text-white">
          Order
        </a>
        <a href="#faq" className="hover:text-white">
          FAQ
        </a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh" }}>
      <style>{`
        html, body, #root { height: 100%; background: ${COLORS.bg}; }
        * { box-sizing: border-box; }
        .shadow-xl { box-shadow: 0 10px 30px rgba(0,0,0,.35); }
      `}</style>
      <Navbar />
      <Hero />
      <Process />
      <Pricing />
      <Gallery />
      <SeasonOne />
      <OrderCTA />
      <FAQ />
      <Footer />
    </div>
  );
}
