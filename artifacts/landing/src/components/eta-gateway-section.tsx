import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  Globe,
  KeyRound,
  Landmark,
  Lock,
  Send,
  Server,
  User,
  Usb,
  X,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const GROUP = { name: "ATEB Group", logo: "/logos/ateb-group.png" };

// The group's companies, all working from the same head office.
const COMPANIES = [
  { name: "ATEB Ltd", logo: "/logos/ateb-ltd.png", scale: "scale-[2.4]" },
  { name: "Orient", logo: "/logos/orient.png", scale: "scale-[2.4]" },
  { name: "Egypt Reefer", logo: "/logos/egypt-reference.png", scale: "scale-[1.3]" },
];

// Every accountant in the group uses the same ERP; it switches each round.
const ERPS: { name: string; logo?: string }[] = [
  { name: "Odoo", logo: "/logos/erp/odoo.svg" },
  { name: "SAP", logo: "/logos/erp/sap.svg" },
  { name: "Dynamics 365" },
];

/*
 * One invoice runs through these phases:
 * 0 posted in the ERP · 1 travelling to the gateway · 2 authenticated
 * 3 company detected · 4 signed with its token · 5 travelling to ETA · 6 accepted
 */
const LAST_PHASE = 6;
const PHASE_MS = 750;

const STATS = [
  { value: "0", label: "USB tokens on desks" },
  { value: "0", label: "invoices signed by hand" },
  { value: "LAN", label: "only, no outside access" },
  { value: "1", label: "server for the whole group" },
];

const invoiceNo = (round: number, company: number) =>
  `INV-${1040 + round * COMPANIES.length + company}`;

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

function CompanyLogo({ index, className = "" }: { index: number; className?: string }) {
  const c = COMPANIES[index];
  return (
    <span
      className={`flex-shrink-0 overflow-hidden rounded-md bg-white flex items-center justify-center ${className}`}
    >
      <img src={c.logo} alt={c.name} className={`h-full w-full object-contain ${c.scale}`} />
    </span>
  );
}

function ErpBadge({ erp }: { erp: number }) {
  const e = ERPS[erp];
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={e.name}
        initial={{ opacity: 0, rotateX: 90 }}
        animate={{ opacity: 1, rotateX: 0 }}
        exit={{ opacity: 0, rotateX: -90 }}
        transition={{ duration: 0.3 }}
        className="flex items-center gap-1.5 rounded-md bg-white px-2 py-1 text-[11px] font-semibold text-neutral-800 whitespace-nowrap"
      >
        {e.logo ? (
          <img src={e.logo} alt="" className="h-3.5 w-auto" />
        ) : (
          <span className="grid grid-cols-2 gap-px">
            <span className="h-1.5 w-1.5 bg-[#0078D4]" />
            <span className="h-1.5 w-1.5 bg-[#0078D4]/70" />
            <span className="h-1.5 w-1.5 bg-[#0078D4]/70" />
            <span className="h-1.5 w-1.5 bg-[#0078D4]" />
          </span>
        )}
        {e.name}
      </motion.span>
    </AnimatePresence>
  );
}

/** A line with a glowing dot that runs along it while `active`. */
function Track({
  active,
  vertical = false,
  className = "",
}: {
  active: boolean;
  vertical?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative bg-border ${vertical ? "w-px h-8" : "h-px"} ${className}`}
    >
      {active && (
        <motion.span
          className={`absolute h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_rgba(99,102,241,0.9)] ${
            vertical ? "-left-1" : "-top-1"
          }`}
          initial={vertical ? { top: "0%" } : { left: "0%" }}
          animate={vertical ? { top: "100%" } : { left: "100%" }}
          transition={{ duration: PHASE_MS / 1000, ease: "easeInOut" }}
        />
      )}
    </div>
  );
}

function AccountantRow({
  index,
  erp,
  active,
  phase,
  invoice,
}: {
  index: number;
  erp: number;
  active: boolean;
  phase: number;
  invoice: string;
}) {
  return (
    <div className="flex items-center">
      <div
        className={`flex-1 min-w-0 rounded-xl border bg-card p-3 transition-all duration-300 ${
          active
            ? "border-primary/50 shadow-[0_0_30px_rgba(99,102,241,0.15)]"
            : "border-border"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center flex-shrink-0">
            <User className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-white leading-tight">Accountant</p>
            <p className="text-[11px] text-muted-foreground truncate">
              {COMPANIES[index].name}
            </p>
          </div>
          <CompanyLogo index={index} className="h-7 w-12" />
          <ErpBadge erp={erp} />
        </div>
        <div className="mt-2 h-6">
          <AnimatePresence>
            {active && (
              <motion.div
                key={invoice}
                initial={{ opacity: 0, y: 6, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-1.5 rounded-lg rounded-bl-none bg-primary/15 border border-primary/30 px-2.5 py-1 text-[11px] text-white"
              >
                <span className="font-mono">{invoice}</span>
                <span className="text-muted-foreground">·</span>
                {phase >= 1 ? (
                  <span className="text-primary">Sent to gateway</span>
                ) : (
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Check className="w-3 h-3" /> Posted
                  </span>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Track active={active && phase === 1} className="hidden lg:block w-10 flex-shrink-0" />
    </div>
  );
}

function GatewayStep({
  icon,
  label,
  done,
  current,
}: {
  icon: React.ReactNode;
  label: React.ReactNode;
  done: boolean;
  current: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs transition-colors ${
        current ? "bg-primary/10" : ""
      }`}
    >
      <span
        className={`w-6 h-6 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors ${
          done
            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
            : current
              ? "border-primary/50 bg-primary/15 text-primary"
              : "border-border text-muted-foreground"
        }`}
      >
        {done ? <Check className="w-3.5 h-3.5" /> : icon}
      </span>
      <span className={`min-w-0 ${done ? "text-white" : "text-muted-foreground"}`}>
        {label}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The animated diagram                                                */
/* ------------------------------------------------------------------ */

type LogRow = { invoice: string; company: number; id: number };

function GatewayDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-120px" });
  const reduce = useReducedMotion();
  const playing = inView && !reduce;

  const [round, setRound] = useState(0);
  const [company, setCompany] = useState(0);
  const [phase, setPhase] = useState(reduce ? LAST_PHASE : 0);
  const [log, setLog] = useState<LogRow[]>([]);
  const erp = round % ERPS.length;
  const invoice = invoiceNo(round, company);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (phase === LAST_PHASE - 1) {
        setLog((l) =>
          [{ invoice, company, id: round * COMPANIES.length + company }, ...l].slice(0, 4),
        );
      }
      if (phase < LAST_PHASE) {
        setPhase(phase + 1);
        return;
      }
      setPhase(0);
      if (company === COMPANIES.length - 1) {
        setCompany(0);
        setRound((r) => r + 1);
      } else {
        setCompany(company + 1);
      }
    }, PHASE_MS);
    return () => clearTimeout(t);
  }, [phase, company, round, invoice, playing]);

  const steps = [
    { icon: <Lock className="w-3.5 h-3.5" />, label: "Authenticated", at: 2 },
    {
      icon: <Building2 className="w-3.5 h-3.5" />,
      label:
        phase >= 3 ? (
          <span className="flex items-center gap-1.5">
            Company: <span className="text-white">{COMPANIES[company].name}</span>
          </span>
        ) : (
          "Detect company"
        ),
      at: 3,
    },
    { icon: <KeyRound className="w-3.5 h-3.5" />, label: "Signed with its token", at: 4 },
    { icon: <Send className="w-3.5 h-3.5" />, label: "Sent to ETA", at: 5 },
  ];

  return (
    <div ref={ref} className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-0">
      {/* Office network: accountants + gateway */}
      <div className="relative flex-1 rounded-3xl border border-dashed border-primary/30 bg-primary/[0.02] p-4 pt-20 sm:p-6 sm:pt-16">
        <div className="absolute top-3 inset-x-4 sm:inset-x-6 flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2.5">
            <span className="h-7 w-16 rounded-md bg-white px-1.5 flex items-center justify-center">
              <img src={GROUP.logo} alt={GROUP.name} className="h-full w-full object-contain" />
            </span>
            <span className="text-[11px] uppercase tracking-widest text-white font-medium">
              {GROUP.name} · Head office
            </span>
          </span>
          <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-primary font-medium">
            <Lock className="w-3 h-3" /> Office network (LAN)
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-0">
          <div className="flex-1 min-w-0 rounded-2xl border border-border bg-background/40 p-3 lg:mr-0 space-y-3">
            <p className="flex items-center gap-1.5 px-1 text-[11px] text-muted-foreground">
              <Building2 className="w-3.5 h-3.5" /> {COMPANIES.length} companies · 1 office
            </p>
            {COMPANIES.map((_, i) => (
              <AccountantRow
                key={i}
                index={i}
                erp={erp}
                active={i === company}
                phase={phase}
                invoice={invoiceNo(round, i)}
              />
            ))}
          </div>

          <Track active={playing && phase === 1} vertical className="lg:hidden mx-auto" />

          {/* Gateway */}
          <div className="lg:w-64 flex-shrink-0 rounded-2xl border border-primary/40 bg-card p-4 shadow-[0_0_50px_rgba(99,102,241,0.12)]">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center">
                <Server className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-display font-semibold text-white">ETA Gateway API</p>
                <p className="text-[11px] text-muted-foreground">One server for the whole group</p>
              </div>
            </div>
            <div className="space-y-0.5">
              {steps.map((s) => (
                <GatewayStep
                  key={s.at}
                  icon={s.icon}
                  label={s.label}
                  done={phase >= s.at}
                  current={phase === s.at - 1 && phase >= 1}
                />
              ))}
            </div>
            <p className="mt-3 pt-3 border-t border-border text-[11px] text-muted-foreground mb-2">
              {COMPANIES.length} company tokens · 1 server
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {COMPANIES.map((c, i) => {
                const lit = i === company && phase >= 4;
                return (
                  <div
                    key={c.name}
                    title={`${c.name} token`}
                    className={`flex flex-col items-center gap-1 rounded-md border p-1 transition-all duration-300 ${
                      lit
                        ? "border-primary/60 bg-primary/15 shadow-[0_0_12px_rgba(99,102,241,0.4)]"
                        : "border-border"
                    }`}
                  >
                    <Usb className={`w-3 h-3 ${lit ? "text-primary" : "text-muted-foreground"}`} />
                    <CompanyLogo index={i} className="h-4 w-full" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Outside request bouncing off the network edge */}
        <div className="mt-5 flex items-center justify-end gap-2 text-[11px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={round}
              className="flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Globe className="w-3.5 h-3.5" /> Request from the internet
              </span>
              <motion.span
                className="h-1.5 w-1.5 rounded-full bg-red-400"
                initial={{ x: 0, opacity: 1 }}
                animate={{ x: [0, 18, 0], opacity: [1, 1, 0] }}
                transition={{ duration: 1.2, delay: 0.4 }}
              />
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
                className="flex items-center gap-1 rounded-full border border-red-500/30 bg-red-500/10 px-2 py-0.5 text-red-300"
              >
                <X className="w-3 h-3" /> Blocked
              </motion.span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <Track active={playing && phase === 5} vertical className="lg:hidden mx-auto" />
      <Track active={playing && phase === 5} className="hidden lg:block w-12 flex-shrink-0" />

      {/* ETA */}
      <div className="lg:w-60 flex-shrink-0 rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
            <Landmark className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <p className="text-sm font-display font-semibold text-white">ETA</p>
            <p className="text-[11px] text-muted-foreground">Egyptian Tax Authority</p>
          </div>
        </div>
        <div className="space-y-1.5 min-h-[152px]">
          <AnimatePresence initial={false}>
            {log.map((row) => (
              <motion.div
                key={row.id}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 rounded-lg border border-border bg-background px-2 py-1.5 text-[11px]"
              >
                <CompanyLogo index={row.company} className="h-5 w-8" />
                <span className="font-mono text-white">{row.invoice}</span>
                <span className="ml-auto flex items-center gap-1 text-emerald-400">
                  <Check className="w-3 h-3" /> Valid
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
          {log.length === 0 && (
            <p className="text-[11px] text-muted-foreground pt-2">Waiting for invoices…</p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function EtaGatewaySection({ onContact }: { onContact: () => void }) {
  return (
    <section
      id="eta-gateway"
      className="py-24 md:py-32 px-6 bg-card/30 border-y border-border relative overflow-hidden"
    >
      <div className="absolute left-1/2 -translate-x-1/2 top-10 w-[40rem] h-[26rem] rounded-full bg-primary/10 blur-[140px]" />
      <div className="container mx-auto max-w-6xl relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <p className="text-sm uppercase tracking-widest text-primary font-medium mb-3">
            Built by us · ETA Signing Gateway
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
            Post the invoice in your ERP.
            <br />
            We sign it.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Every company in the group works from the same head office, so one
            gateway on the office network serves them all. Accountants post
            invoices in Odoo, SAP or Dynamics as usual; the gateway checks
            who&apos;s sending, signs with that company&apos;s own token and
            submits to ETA. No USB on anyone&apos;s desk.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <GatewayDiagram />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 text-center">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
            >
              <p className="text-3xl md:text-4xl font-display font-bold text-white">
                {s.value}
              </p>
              <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
            </motion.div>
          ))}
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
