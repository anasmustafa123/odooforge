import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Check, Clock, Usb } from "lucide-react";

// Illustrative data only: fictional companies and invoice number.
const COMPANIES = ["Nile Foods", "Delta Logistics", "Cairo Trading"];
const TARGET = 1;
const INVOICE = "INV-2026-0142";
const ERPS = ["Odoo", "SAP", "Dynamics 365", "Oracle", "Any ERP"];

// Phases of one run: 0 idle, 1 posted in ERP, 2 signed by gateway, 3 accepted by ETA.
const PHASES = 4;
const PHASE_MS = 1400;

const STATS = [
  { value: "0", label: "USB tokens on desks" },
  { value: "0", label: "invoices signed by hand" },
  { value: "LAN", label: "only, no outside access" },
  { value: "1", label: "server for every company" },
];

function Panel({
  label,
  title,
  active,
  children,
}: {
  label: string;
  title: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`flex-1 w-full rounded-2xl border bg-card p-5 transition-all duration-500 ${
        active
          ? "border-primary/50 shadow-[0_0_40px_rgba(99,102,241,0.15)]"
          : "border-border opacity-60"
      }`}
    >
      <p className="text-[11px] uppercase tracking-widest text-primary font-medium mb-1">
        {label}
      </p>
      <p className="font-display font-semibold text-white mb-4">{title}</p>
      <div className="rounded-xl border border-border bg-background px-4 py-3 min-h-[76px] flex flex-col justify-center">
        {children}
      </div>
    </div>
  );
}

function Connector({ active }: { active: boolean }) {
  return (
    <div className="relative flex-shrink-0 w-px h-8 md:w-12 md:h-px md:self-center bg-border">
      {active && (
        <>
          <motion.span
            className="md:hidden absolute -left-1 h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_rgba(99,102,241,0.9)]"
            initial={{ top: "0%" }}
            animate={{ top: "100%" }}
            transition={{ duration: PHASE_MS / 1000, ease: "easeInOut" }}
          />
          <motion.span
            className="hidden md:block absolute -top-1 h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_rgba(99,102,241,0.9)]"
            initial={{ left: "0%" }}
            animate={{ left: "100%" }}
            transition={{ duration: PHASE_MS / 1000, ease: "easeInOut" }}
          />
        </>
      )}
    </div>
  );
}

function Status({
  done,
  doneText,
  waitText,
}: {
  done: boolean;
  doneText: string;
  waitText: string;
}) {
  return done ? (
    <motion.span
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-1.5 text-sm text-emerald-400"
    >
      <Check className="w-4 h-4" /> {doneText}
    </motion.span>
  ) : (
    <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
      <Clock className="w-4 h-4" /> {waitText}
    </span>
  );
}

function GatewayFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-120px" });
  const reduce = useReducedMotion();
  const [group, setGroup] = useState(false);
  const [phase, setPhase] = useState(0);
  const [erp, setErp] = useState(0);
  const playing = inView && !reduce;

  useEffect(() => {
    if (!playing) return;
    const last = phase === PHASES - 1;
    const t = setTimeout(
      () => {
        if (last) {
          setPhase(0);
          setErp((e) => (e + 1) % ERPS.length);
        } else {
          setPhase(phase + 1);
        }
      },
      last ? PHASE_MS * 1.6 : PHASE_MS,
    );
    return () => clearTimeout(t);
  }, [phase, playing]);

  // Without autoplay (reduced motion), show the finished flow.
  const p = reduce ? PHASES - 1 : phase;

  return (
    <div ref={ref}>
      <div className="flex justify-center mb-8">
        <div className="inline-flex rounded-full border border-border bg-card p-1 text-sm">
          {[
            { label: "One company", value: false },
            { label: "Group of companies", value: true },
          ].map((o) => (
            <button
              key={o.label}
              onClick={() => setGroup(o.value)}
              className={`rounded-full px-4 py-1.5 transition-colors ${
                group === o.value
                  ? "bg-primary text-white"
                  : "text-muted-foreground hover:text-white"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-stretch">
        <Panel label="Your ERP" title="Invoice posted" active={p >= 1}>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-xs font-mono text-white">{INVOICE}</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={ERPS[erp]}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground whitespace-nowrap"
              >
                {ERPS[erp]}
              </motion.span>
            </AnimatePresence>
          </div>
          <Status done={p >= 1} doneText="Posted" waitText="Draft" />
        </Panel>

        <Connector active={!reduce && p === 1} />

        <Panel label="Gateway" title="Signed with the right token" active={p >= 2}>
          <div className="flex flex-wrap gap-1.5 mb-1.5">
            {(group ? COMPANIES : ["Your company"]).map((c, i) => {
              const lit = p >= 2 && (!group || i === TARGET);
              return (
                <span
                  key={c}
                  className={`flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[11px] transition-colors ${
                    lit
                      ? "border-primary/50 bg-primary/15 text-white"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  <Usb className="w-3 h-3" /> {group ? c.split(" ")[0] : c}
                </span>
              );
            })}
          </div>
          <Status
            done={p >= 2}
            doneText={group ? `${COMPANIES[TARGET]} · Signed` : "Signed"}
            waitText="Waiting"
          />
        </Panel>

        <Connector active={!reduce && p === 2} />

        <Panel label="ETA" title="Accepted" active={p >= 3}>
          <span className="text-xs text-muted-foreground mb-1.5">Status</span>
          <Status done={p >= 3} doneText="Valid" waitText="Waiting" />
        </Panel>
      </div>
    </div>
  );
}

export function EtaGatewaySection({ onContact }: { onContact: () => void }) {
  return (
    <section
      id="eta-gateway"
      className="py-24 md:py-32 px-6 bg-card/30 border-y border-border relative overflow-hidden"
    >
      <div className="absolute left-1/2 -translate-x-1/2 top-10 w-[36rem] h-[24rem] rounded-full bg-primary/10 blur-[140px]" />
      <div className="container mx-auto max-w-5xl relative">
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
            Works with Odoo, SAP, Microsoft Dynamics or any ERP. No USB token on
            your desk, no signing invoices one by one, for one company or a
            whole group.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <GatewayFlow />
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
