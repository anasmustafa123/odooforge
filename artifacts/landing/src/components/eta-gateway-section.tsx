import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  Clock,
  FileCheck2,
  Globe,
  KeyRound,
  Lock,
  Send,
  Server,
  ShieldCheck,
  Usb,
  User,
  X,
} from "lucide-react";

// Illustrative data only: fictional companies and tax IDs.
const COMPANIES = [
  { name: "Nile Foods", taxId: "100-234-561" },
  { name: "Delta Logistics", taxId: "100-234-562" },
  { name: "Cairo Trading", taxId: "100-234-563" },
];
const TARGET = 1;
const INVOICE = "INV-2026-0142";

const STEPS = [
  { label: "The old way", hint: "USB on desk, signed by hand" },
  { label: "Post in Odoo", hint: "Invoice leaves Odoo by itself" },
  { label: "Route & sign", hint: "Right token, no USB in hand" },
  { label: "Submitted", hint: "Accepted by ETA" },
];
const STEP_MS = 5500;

/** Steps through `delays` (ms from mount) and returns how many have passed. */
function usePhase(delays: number[]) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const timers = delays.map((d, i) => setTimeout(() => setPhase(i + 1), d));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return phase;
}

/* ------------------------------------------------------------------ */
/* Scenes                                                              */
/* ------------------------------------------------------------------ */

function SceneOldWay() {
  const invoices = ["INV-2026-0139", "INV-2026-0140", "INV-2026-0141", "INV-2026-0142"];
  // Index of the invoice currently being signed by hand.
  const current = usePhase([1200, 2400, 3600, 4800]);

  return (
    <div className="h-full flex flex-col items-center justify-center gap-5 px-4 sm:px-8">
      <div className="w-full max-w-md rounded-lg border border-border bg-background overflow-hidden">
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <div className="w-9 h-9 rounded-md bg-card border border-border flex items-center justify-center">
            <User className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-sm text-white">Accountant&apos;s desk</p>
            <p className="text-[11px] text-muted-foreground">Signing invoices one by one</p>
          </div>
          <motion.div
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            className="flex items-center gap-1.5 rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-1"
          >
            <Usb className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[10px] font-mono text-amber-300">PLUGGED IN</span>
          </motion.div>
        </div>
        {invoices.map((inv, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <div
              key={inv}
              className={`flex items-center justify-between gap-3 px-4 py-2.5 border-b border-border last:border-b-0 transition-colors ${
                active ? "bg-amber-500/5" : ""
              }`}
            >
              <span className="text-xs sm:text-sm font-mono text-white">{inv}</span>
              <span
                className={`flex items-center gap-1.5 text-[11px] sm:text-xs whitespace-nowrap ${
                  done ? "text-muted-foreground" : active ? "text-amber-300" : "text-muted-foreground/60"
                }`}
              >
                {done ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Signed by hand
                  </>
                ) : active ? (
                  <>
                    <KeyRound className="w-3.5 h-3.5" /> Enter PIN, sign…
                  </>
                ) : (
                  <>
                    <Clock className="w-3.5 h-3.5" /> Waiting
                  </>
                )}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap justify-center gap-2 text-[11px] sm:text-xs">
        {[
          "USB must be on your desk",
          "Every invoice signed manually",
          "More companies, more USBs to pass around",
        ].map((t, i) => (
          <motion.span
            key={t}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.2 }}
            className="rounded-full border border-border bg-background/60 px-3 py-1 text-muted-foreground"
          >
            {t}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function SceneOdoo() {
  // 1: invoice posted, 2: handed to the gateway
  const phase = usePhase([900, 1900]);
  const fields = [
    ["Customer", "Al Amal Pharmacy"],
    ["Company", COMPANIES[TARGET].name],
    ["Total", "EGP 48,750.00"],
  ];

  return (
    <div className="h-full flex flex-col justify-center gap-5 px-4 sm:px-8">
      <div className="grid md:grid-cols-[1fr_auto_auto] items-center gap-4 md:gap-5">
        <div className="rounded-lg border border-border bg-background overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
            <span className="flex items-center gap-2 text-[11px] sm:text-xs text-muted-foreground">
              <span className="rounded bg-[#714B67] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                Odoo
              </span>
              Accounting › Invoices
            </span>
            <div className="flex text-[10px] sm:text-[11px]">
              <span
                className={`rounded-l-full border border-border px-2 py-0.5 ${
                  phase === 0 ? "bg-primary/15 text-white" : "text-muted-foreground"
                }`}
              >
                Draft
              </span>
              <span
                className={`rounded-r-full border border-l-0 border-border px-2 py-0.5 transition-colors ${
                  phase >= 1 ? "bg-primary/15 text-white" : "text-muted-foreground"
                }`}
              >
                Posted
              </span>
            </div>
          </div>
          <div className="px-4 py-3 space-y-2">
            <p className="font-display font-semibold text-white">{INVOICE}</p>
            {fields.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 text-xs sm:text-sm">
                <span className="text-muted-foreground">{k}</span>
                <span className="text-white">{v}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-2.5 text-[11px] sm:text-xs">
            <span className="text-muted-foreground">ETA e-invoice</span>
            {phase < 2 ? (
              <span className="text-muted-foreground/60">Not sent</span>
            ) : (
              <motion.span
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-1.5 text-primary"
              >
                <Send className="w-3.5 h-3.5" /> Sent to gateway automatically
              </motion.span>
            )}
          </div>
        </div>

        <div className="hidden md:flex flex-col items-center gap-2 w-28">
          <div className="relative h-px w-full bg-border">
            {phase >= 2 && (
              <motion.div
                className="absolute -top-1 h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]"
                initial={{ left: "0%" }}
                animate={{ left: ["0%", "100%"] }}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.4 }}
              />
            )}
          </div>
          <span className="text-[10px] uppercase tracking-widest text-primary">
            Local network
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex md:flex-col items-center gap-3 rounded-lg border border-primary/40 bg-primary/5 p-4 md:w-40"
        >
          <div className="w-11 h-11 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center flex-shrink-0">
            <Server className="w-5 h-5 text-primary" />
          </div>
          <div className="md:text-center">
            <p className="text-sm font-display font-semibold text-white">ETA Gateway</p>
            <p className="text-[11px] text-muted-foreground">In your office</p>
          </div>
          <span
            className={`ml-auto md:ml-0 flex items-center gap-1 text-[11px] transition-opacity ${
              phase >= 2 ? "text-emerald-400 opacity-100" : "opacity-0"
            }`}
          >
            <Lock className="w-3 h-3" /> Authenticated
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.4 }}
        className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs"
      >
        <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-300">
          <Check className="w-3.5 h-3.5" /> Office network
        </span>
        <span className="flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-red-300">
          <Globe className="w-3.5 h-3.5" /> Internet <X className="w-3.5 h-3.5" /> blocked
        </span>
      </motion.div>
    </div>
  );
}

function SceneSign() {
  // 0: request arrives, 1: token matched, 2: signed
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const a = setTimeout(() => setPhase(1), 800);
    const b = setTimeout(() => setPhase(2), 3000);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  return (
    <div className="h-full flex flex-col justify-center gap-4 px-4 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="self-start flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-[11px] sm:text-xs"
      >
        <span className="text-muted-foreground">From Odoo</span>
        <span className="font-mono text-primary whitespace-nowrap">{INVOICE}</span>
        <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
        <span className={phase >= 1 ? "text-white" : "text-muted-foreground"}>
          {phase >= 1 ? `${COMPANIES[TARGET].name} token` : "finding token…"}
        </span>
      </motion.div>

      <div className="rounded-lg border border-border bg-background overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
          <span className="flex items-center gap-2 text-xs sm:text-sm font-display font-semibold text-white">
            <Server className="w-4 h-4 text-primary" /> ETA Gateway
          </span>
          <span className="text-[11px] text-muted-foreground">
            {COMPANIES.length} tokens connected
          </span>
        </div>
        {COMPANIES.map((c, i) => {
          const isTarget = i === TARGET;
          const lit = isTarget && phase >= 1;
          return (
            <motion.div
              key={c.taxId}
              animate={{
                backgroundColor: lit ? "hsl(230 100% 65% / 0.08)" : "hsl(0 0% 0% / 0)",
              }}
              className="relative flex items-center gap-3 px-4 py-3 border-b border-border last:border-b-0"
            >
              <div
                className={`w-9 h-9 rounded-md border flex items-center justify-center transition-colors ${
                  lit ? "border-primary/50 bg-primary/15" : "border-border bg-card"
                }`}
              >
                <Usb className={`w-4 h-4 ${lit ? "text-primary" : "text-muted-foreground"}`} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm text-white truncate">{c.name}</p>
                <p className="text-[11px] font-mono text-muted-foreground">{c.taxId}</p>
              </div>
              <div className="w-28 sm:w-36 text-right text-[11px] sm:text-xs">
                {!isTarget || phase === 0 ? (
                  <span className="text-muted-foreground">Ready</span>
                ) : phase === 1 ? (
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-primary">Signing…</span>
                    <div className="h-1 w-full rounded-full bg-border overflow-hidden">
                      <motion.div
                        className="h-full bg-primary"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2.1, ease: "easeInOut" }}
                      />
                    </div>
                  </div>
                ) : (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-1 text-emerald-400"
                  >
                    <Check className="w-3.5 h-3.5" /> Signed
                  </motion.span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
      <p className="text-[11px] sm:text-xs text-muted-foreground">
        One company or many: the tokens stay in the server, never on anyone&apos;s desk.
      </p>
    </div>
  );
}

function SceneSubmitted() {
  const rows = [
    ["Source", "Odoo"],
    ["Document", INVOICE],
    ["Issuer", COMPANIES[TARGET].name],
    ["Tax ID", COMPANIES[TARGET].taxId],
    ["Signed with", `${COMPANIES[TARGET].name} token`],
  ];
  return (
    <div className="h-full flex items-center justify-center px-4 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm rounded-lg border border-emerald-500/30 bg-background p-5"
      >
        <div className="flex items-center gap-3 mb-5">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.2 }}
            className="w-11 h-11 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center"
          >
            <FileCheck2 className="w-5 h-5 text-emerald-400" />
          </motion.div>
          <div>
            <p className="font-display font-semibold text-white">Submitted to ETA</p>
            <p className="text-xs text-muted-foreground">Signed and sent without anyone touching it</p>
          </div>
        </div>
        <div className="space-y-2.5">
          {rows.map(([k, v], i) => (
            <motion.div
              key={k}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.12 }}
              className="flex justify-between gap-4 text-xs sm:text-sm"
            >
              <span className="text-muted-foreground">{k}</span>
              <span className="text-white font-mono text-right">{v}</span>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex justify-between gap-4 pt-3 border-t border-border text-xs sm:text-sm"
          >
            <span className="text-muted-foreground">Status</span>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-emerald-300 text-xs">
              Valid
            </span>
          </motion.div>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-5 text-center text-xs text-muted-foreground"
        >
          No USB in hand. No invoice signed by hand.
        </motion.p>
      </motion.div>
    </div>
  );
}

const SCENES = [SceneOldWay, SceneOdoo, SceneSign, SceneSubmitted];

/* ------------------------------------------------------------------ */
/* Animated mockup                                                     */
/* ------------------------------------------------------------------ */

function GatewayDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-120px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0); // bumps on manual selection to restart the timer
  const autoplay = inView && !reduce;

  useEffect(() => {
    if (!autoplay) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % STEPS.length), STEP_MS);
    return () => clearTimeout(t);
  }, [step, run, autoplay]);

  const Scene = SCENES[step];

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-border bg-card shadow-2xl shadow-primary/5 overflow-hidden"
    >
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
        <span className="ml-3 text-xs font-mono text-muted-foreground">
          ETA Signing Gateway
        </span>
      </div>

      <div className="grid grid-cols-4 border-b border-border" role="tablist">
        {STEPS.map((s, i) => {
          const active = i === step;
          return (
            <button
              key={s.label}
              role="tab"
              aria-selected={active}
              onClick={() => {
                setStep(i);
                setRun((r) => r + 1);
              }}
              className={`relative px-2 sm:px-4 py-3 text-left transition-colors border-r border-border last:border-r-0 ${
                active ? "bg-background/60" : "hover:bg-background/30"
              }`}
            >
              <span className="block text-[10px] font-mono text-muted-foreground">
                0{i + 1}
              </span>
              <span
                className={`block text-xs sm:text-sm font-display font-semibold ${
                  active ? "text-white" : "text-muted-foreground"
                }`}
              >
                {s.label}
              </span>
              <span className="hidden md:block text-[11px] text-muted-foreground truncate">
                {s.hint}
              </span>
              {active && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-border">
                  <motion.span
                    key={`${step}-${run}-${autoplay}`}
                    className="block h-full bg-primary"
                    initial={{ width: autoplay ? "0%" : "100%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: autoplay ? STEP_MS / 1000 : 0, ease: "linear" }}
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="relative h-[440px] sm:h-[400px] bg-[radial-gradient(ellipse_at_top,hsl(230_100%_65%/0.06),transparent_60%)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${step}-${run}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <Scene />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Feature cards                                                       */
/* ------------------------------------------------------------------ */

function FeatureCard({
  eyebrow,
  title,
  text,
  visual,
  delay,
}: {
  eyebrow: string;
  title: string;
  text: string;
  visual: React.ReactNode;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col rounded-xl border border-border bg-card p-6 hover:border-primary/50 transition-colors"
    >
      <div className="mb-6 h-24 rounded-lg border border-border bg-background flex items-center justify-center px-4">
        {visual}
      </div>
      <p className="text-xs uppercase tracking-widest text-primary font-medium mb-2">{eyebrow}</p>
      <h3 className="font-display font-semibold text-white text-lg mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
    </motion.div>
  );
}

export function EtaGatewaySection({ onContact }: { onContact: () => void }) {
  return (
    <section
      id="eta-gateway"
      className="py-24 md:py-32 px-6 bg-card/30 border-y border-border relative overflow-hidden"
    >
      <div className="absolute -left-40 top-20 w-[30rem] h-[30rem] rounded-full bg-primary/10 blur-[130px]" />
      <div className="container mx-auto max-w-6xl relative">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-sm uppercase tracking-widest text-primary font-medium mb-3">
            Built by us · Odoo to ETA Signing Gateway
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
            Post the invoice in Odoo.
            <br />
            The gateway signs it.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            No more signing every invoice yourself, and no more keeping the ETA
            USB token on your desk. Our gateway holds the token on a server in
            your office, and invoices go from Odoo to ETA signed, automatically.
            Useful for a single company, and even more for a group where every
            company has its own token.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <GatewayDemo />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <FeatureCard
            eyebrow="No USB in hand"
            title="One company or a whole group"
            text="Your ETA tokens stay plugged into the gateway, not on someone's desk. One token or one per company, nobody has to pass them around."
            delay={0.1}
            visual={
              <div className="flex gap-2">
                {COMPANIES.map((c, i) => (
                  <motion.div
                    key={c.taxId}
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.8 }}
                    className="flex flex-col items-center gap-1 rounded-md border border-primary/30 bg-primary/5 px-3 py-2"
                  >
                    <Usb className="w-4 h-4 text-primary" />
                    <span className="text-[9px] font-mono text-muted-foreground">
                      {c.name.split(" ")[0]}
                    </span>
                  </motion.div>
                ))}
              </div>
            }
          />
          <FeatureCard
            eyebrow="Secure"
            title="Locked to your network"
            text="Reachable only from your local network, never from outside. Every request is authenticated, and the tokens never leave the server."
            delay={0.2}
            visual={
              <div className="flex flex-col gap-2 text-[11px]">
                <span className="flex items-center gap-1.5 text-emerald-300">
                  <ShieldCheck className="w-4 h-4" /> Office LAN · authenticated
                </span>
                <span className="flex items-center gap-1.5 text-red-300/80 line-through decoration-red-400/60">
                  <Globe className="w-4 h-4" /> Outside network
                </span>
              </div>
            }
          />
          <FeatureCard
            eyebrow="Straight from Odoo"
            title="No signing by hand"
            text="Post the invoice in Odoo as usual. It goes to the gateway, gets signed with the right company's token, and is submitted to ETA."
            delay={0.3}
            visual={
              <div className="flex items-center gap-2 text-[11px]">
                <span className="rounded bg-[#714B67] px-1.5 py-0.5 font-semibold text-white">
                  Odoo
                </span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                >
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
                </motion.span>
                <span className="flex items-center gap-1 text-primary">
                  <Server className="w-3.5 h-3.5" /> Gateway
                </span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, delay: 0.3 }}
                >
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
                </motion.span>
                <span className="text-emerald-300">ETA ✓</span>
              </div>
            }
          />
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={onContact}
            className="group px-8 py-4 bg-primary text-white font-medium rounded-md hover:bg-primary/90 transition-all flex items-center gap-3 shadow-[0_0_40px_rgba(99,102,241,0.35)] hover:shadow-[0_0_60px_rgba(99,102,241,0.5)]"
          >
            Talk to us about the gateway
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
