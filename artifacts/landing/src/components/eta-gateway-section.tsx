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
  Lock,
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
  { label: "The old way", hint: "Tokens passed desk to desk" },
  { label: "Send", hint: "One call over your LAN" },
  { label: "Route & sign", hint: "Right token, automatically" },
  { label: "Submitted", hint: "Accepted by ETA" },
];
const STEP_MS = 5500;

/* ------------------------------------------------------------------ */
/* Scenes                                                              */
/* ------------------------------------------------------------------ */

function SceneOldWay() {
  const queue = [
    { text: `${COMPANIES[0].name} invoice`, state: "Signing — token in use", active: true },
    { text: `${COMPANIES[1].name} invoice`, state: "Waiting for token", active: false },
    { text: `${COMPANIES[2].name} invoice`, state: "Waiting for token", active: false },
  ];
  return (
    <div className="h-full flex flex-col items-center justify-center gap-8 px-4 sm:px-8">
      <div className="relative w-full max-w-md pt-14">
        <motion.div
          className="absolute top-0 flex items-center gap-1.5 rounded-md border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5"
          style={{ x: "-50%" }}
          initial={{ left: "16.67%" }}
          animate={{ left: ["16.67%", "50%", "83.33%", "50%", "16.67%"] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Usb className="w-4 h-4 text-amber-400" />
          <span className="text-[10px] font-mono text-amber-300">TOKEN</span>
        </motion.div>
        <div className="grid grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-background border border-border flex items-center justify-center">
                <User className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground" />
              </div>
              <span className="text-[11px] sm:text-xs text-muted-foreground">
                Accountant {n}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full max-w-md space-y-2">
        {queue.map((q, i) => (
          <motion.div
            key={q.text}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.15 }}
            className="flex items-center justify-between gap-3 rounded-md border border-border bg-background/60 px-3 py-2"
          >
            <span className="text-xs sm:text-sm text-white truncate">{q.text}</span>
            <span
              className={`flex items-center gap-1.5 text-[11px] sm:text-xs whitespace-nowrap ${
                q.active ? "text-amber-300" : "text-muted-foreground"
              }`}
            >
              {q.active ? (
                <Usb className="w-3.5 h-3.5" />
              ) : (
                <motion.span
                  animate={{ opacity: [1, 0.35, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                >
                  <Clock className="w-3.5 h-3.5" />
                </motion.span>
              )}
              {q.state}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SceneSend() {
  const lines: React.ReactNode[] = [
    <>
      <span className="text-emerald-400">POST</span>{" "}
      <span className="text-white">http://gateway.local/sign</span>
    </>,
    <>
      <span className="text-muted-foreground">Authorization:</span>{" "}
      <span className="text-white">Bearer ••••••••</span>
    </>,
    <span className="text-muted-foreground">{"{"}</span>,
    <>
      {"  "}
      <span className="text-sky-300">"tax_id"</span>
      <span className="text-muted-foreground">: </span>
      <span className="rounded bg-primary/20 px-1 text-primary">
        "{COMPANIES[TARGET].taxId}"
      </span>
      <span className="text-muted-foreground">,</span>
    </>,
    <>
      {"  "}
      <span className="text-sky-300">"document"</span>
      <span className="text-muted-foreground">: {"{ "}</span>
      <span className="text-sky-300">"internalID"</span>
      <span className="text-muted-foreground">: </span>
      <span className="text-amber-200">"{INVOICE}"</span>
      <span className="text-muted-foreground">, … {"}"}</span>
    </>,
    <span className="text-muted-foreground">{"}"}</span>,
  ];

  return (
    <div className="h-full flex flex-col justify-center gap-5 px-4 sm:px-8">
      <div className="grid md:grid-cols-[1fr_auto_auto] items-center gap-4 md:gap-5">
        <div className="rounded-lg border border-border bg-background p-4 font-mono text-[11px] sm:text-xs leading-relaxed overflow-hidden">
          {lines.map((l, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.22 }}
              className="whitespace-pre"
            >
              {l}
            </motion.div>
          ))}
        </div>

        <div className="hidden md:flex flex-col items-center gap-2 w-28">
          <div className="relative h-px w-full bg-border">
            <motion.div
              className="absolute -top-1 h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]"
              initial={{ left: "0%" }}
              animate={{ left: ["0%", "100%"] }}
              transition={{ delay: 1.6, duration: 1, repeat: Infinity, repeatDelay: 0.4 }}
            />
          </div>
          <span className="text-[10px] uppercase tracking-widest text-primary">
            Local network
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="flex md:flex-col items-center gap-3 rounded-lg border border-primary/40 bg-primary/5 p-4 md:w-40"
        >
          <div className="w-11 h-11 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center flex-shrink-0">
            <Server className="w-5 h-5 text-primary" />
          </div>
          <div className="md:text-center">
            <p className="text-sm font-display font-semibold text-white">ETA Gateway</p>
            <p className="text-[11px] font-mono text-muted-foreground">192.168.1.20</p>
          </div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="ml-auto md:ml-0 flex items-center gap-1 text-[11px] text-emerald-400"
          >
            <Lock className="w-3 h-3" /> Authenticated
          </motion.span>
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
        <span className="text-muted-foreground">Incoming</span>
        <span className="font-mono text-primary whitespace-nowrap">tax_id {COMPANIES[TARGET].taxId}</span>
        <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
        <span className={phase >= 1 ? "text-white" : "text-muted-foreground"}>
          {phase >= 1 ? COMPANIES[TARGET].name : "matching…"}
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
        The tokens never leave the server. No one needs to know which USB is which.
      </p>
    </div>
  );
}

function SceneSubmitted() {
  const rows = [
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
            <p className="text-xs text-muted-foreground">Signed and delivered automatically</p>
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
          No USB touched. Nobody waited.
        </motion.p>
      </motion.div>
    </div>
  );
}

const SCENES = [SceneOldWay, SceneSend, SceneSign, SceneSubmitted];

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
            Built by us · ETA E-Invoicing Gateway
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
            Many companies. Many tokens.
            <br />
            One gateway.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Running a group of companies means one ETA signing USB token per
            company, and accountants passing them around to sign invoices. Our
            gateway keeps every token in one server on your local network. Send
            the invoice with the company&apos;s tax ID, and it handles the rest.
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
            eyebrow="Centralized"
            title="Every token, one server"
            text="All your companies' USB tokens stay plugged into the gateway. Nobody has to track who has which token."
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
            eyebrow="Simple"
            title="One call from any system"
            text="Your ERP or accounting system sends one request with the company's tax ID. The gateway picks the right token and signs."
            delay={0.3}
            visual={
              <code className="text-[11px] font-mono leading-relaxed">
                <span className="text-emerald-400">POST</span>{" "}
                <span className="text-white">/sign</span>
                <br />
                <span className="text-muted-foreground">{"{ "}</span>
                <span className="text-sky-300">tax_id</span>
                <span className="text-muted-foreground">, </span>
                <span className="text-sky-300">document</span>
                <span className="text-muted-foreground">{" }"}</span>
              </code>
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
