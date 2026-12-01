import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RequestDemoDialog } from "@/components/request-demo-dialog";
import { ProjectDiscoveryForm } from "@/components/project-discovery-form";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  Code,
  FileCode2,
  Globe,
  BarChart3,
  Bell,
  Layers,
  Linkedin,
  MapPin,
  Users,
  LifeBuoy,
  PencilRuler,
  Plug,
  RefreshCw,
  Search,
  Smartphone,
  Workflow,
  Fingerprint,
  Tablet,
} from "lucide-react";

const LOGOS = [
  { src: "/logos/ateb-group.png", alt: "ATEB Group", scale: "scale-100" },
  { src: "/logos/ateb-ltd.png", alt: "ATEB Ltd", scale: "scale-250" },
  { src: "/logos/orient.png", alt: "Orient for Transformation", scale: "scale-250" },
  { src: "/logos/egypt-reference.png", alt: "Egypt Reference", scale: "scale-100" },
];

function Nav({
  isScrolled,
  onDemoOpen,
  scrollToContact,
}: {
  isScrolled: boolean;
  onDemoOpen: () => void;
  scrollToContact: () => void;
}) {
  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-border/50 py-4"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.4)]">
            <Boxes className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display font-bold text-lg tracking-tight text-white">
              P2P Technologies
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Business Systems Engineering
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#mobile"
            className="hidden lg:inline-flex text-sm font-medium px-3 py-2.5 text-muted-foreground hover:text-white transition-colors"
          >
            Mobile Apps
          </a>
          <a
            href="http://54.145.72.107"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex text-sm font-medium px-4 py-2.5 rounded-full border border-border/60 text-muted-foreground hover:text-white hover:border-border transition-colors"
          >
            View Demo
          </a>
          <button
            onClick={scrollToContact}
            className="hidden md:inline-flex text-sm font-medium px-4 py-2.5 rounded-full border border-border/60 text-muted-foreground hover:text-white hover:border-border transition-colors"
          >
            Tell Us What You Need
          </button>
          <button
            onClick={onDemoOpen}
            className="text-sm font-medium px-5 py-2.5 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors flex items-center gap-2"
          >
            Request a Demo
          </button>
        </div>
      </div>
    </nav>
  );
}

function Hero({
  onDemoOpen,
  scrollToContact,
}: {
  onDemoOpen: () => void;
  scrollToContact: () => void;
}) {
  const points = [
    "ERP systems built around how your business runs",
    "Mobile apps connected to your business systems",
    "Integrations & automation that remove manual work",
  ];
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden px-6">
      <div className="absolute inset-0 z-0 bg-grid opacity-20" />
      <div className="absolute -left-40 -top-32 w-[34rem] h-[34rem] rounded-full bg-primary/20 blur-[120px] animate-drift" />
      <div className="absolute -right-48 top-1/3 w-[30rem] h-[30rem] rounded-full bg-primary/10 blur-[140px] animate-drift-slow" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-background" />

      <div className="relative z-10 container mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 lg:gap-12 items-center">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            ERP · Mobile Apps · Custom Software
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white leading-[1.08] mb-6"
          >
            ERP Systems &amp; Mobile Apps,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-primary to-gray-400">
              Built Around How You Work.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed"
          >
            From the back office to your team&apos;s phones — we design, build,
            and connect the software your company runs on.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center gap-4 mb-10"
          >
            <button
              onClick={onDemoOpen}
              className="group px-8 py-4 bg-primary text-white font-medium rounded-md hover:bg-primary/90 transition-all flex items-center gap-3 shadow-[0_0_40px_rgba(99,102,241,0.35)] hover:shadow-[0_0_60px_rgba(99,102,241,0.5)]"
            >
              Request a Demo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={scrollToContact}
              className="px-8 py-4 rounded-md border border-border/60 text-muted-foreground hover:text-white hover:border-white/40 transition-colors font-medium"
            >
              Tell Us What You Need
            </button>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="space-y-3 text-left"
          >
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm md:text-base text-foreground/90">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                {p}
              </li>
            ))}
          </motion.ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  const bars = [40, 65, 50, 80, 60, 90, 72];
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[34rem] h-[24rem] sm:h-[28rem] select-none"
    >
      {/* ERP dashboard */}
      <div className="absolute left-0 top-6 w-[85%] h-[80%] rounded-xl border border-border/70 bg-card/90 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.45)] overflow-hidden">
        <div className="h-9 flex items-center gap-2 px-4 border-b border-border/60">
          <span className="w-2 h-2 rounded-full bg-primary/70 animate-pulse-soft" />
          <span className="w-2 h-2 rounded-full bg-primary/30" />
          <span className="w-2 h-2 rounded-full bg-muted" />
          <span className="ml-2 text-[10px] text-muted-foreground tracking-wide">ERP · Operations Overview</span>
        </div>
        <div className="flex h-[calc(100%-2.25rem)]">
          <div className="w-11 border-r border-border/50 flex flex-col items-center gap-4 pt-4">
            <Boxes className="w-4 h-4 text-primary" />
            <BarChart3 className="w-4 h-4 text-muted-foreground/60" />
            <Users className="w-4 h-4 text-muted-foreground/60" />
            <Workflow className="w-4 h-4 text-muted-foreground/60" />
          </div>
          <div className="flex-1 p-4 space-y-4">
            <div className="grid grid-cols-3 gap-3">
              {[
                ["Orders", "1,284"],
                ["Stock", "98%"],
                ["On site", "42"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-md border border-border/60 bg-background/60 p-2.5">
                  <p className="text-[9px] uppercase tracking-wider text-muted-foreground">{k}</p>
                  <p className="text-sm font-display font-semibold text-white">{v}</p>
                </div>
              ))}
            </div>
            <div className="rounded-md border border-border/60 bg-background/60 p-3 h-28 sm:h-36 flex items-end gap-2">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm bg-gradient-to-t from-primary/40 to-primary"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="space-y-2">
              <div className="h-2 w-3/4 rounded-full bg-muted" />
              <div className="h-2 w-1/2 rounded-full bg-muted/70" />
            </div>
          </div>
        </div>
      </div>

      {/* Phone */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-0 bottom-0 w-[11rem] sm:w-[12.5rem] h-[21rem] sm:h-[24rem] rounded-[2rem] border-[6px] border-neutral-800 bg-background shadow-[0_30px_80px_rgba(0,0,0,0.6),0_0_40px_rgba(99,102,241,0.25)] overflow-hidden"
      >
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-4 rounded-full bg-neutral-800" />
        <div className="pt-9 px-4 flex flex-col h-full">
          <p className="text-[10px] text-muted-foreground">Good morning,</p>
          <p className="text-sm font-display font-semibold text-white mb-4">Field Team</p>

          <div className="rounded-xl border border-border/60 bg-card p-3 mb-3">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] text-white">Approved location</span>
            </div>
            <div className="h-16 rounded-md bg-grid bg-primary/5 relative overflow-hidden">
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary/20 animate-ping" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary" />
            </div>
          </div>

          <div className="rounded-xl bg-primary text-white flex items-center justify-center gap-2 py-3 mb-3 shadow-[0_0_20px_rgba(99,102,241,0.5)]">
            <Fingerprint className="w-4 h-4" />
            <span className="text-xs font-medium">Check In</span>
          </div>

          <div className="rounded-xl border border-border/60 bg-card p-2.5 flex items-center gap-2">
            <Bell className="w-3.5 h-3.5 text-primary flex-shrink-0" />
            <span className="text-[10px] text-muted-foreground leading-tight">Synced with ERP · just now</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function TrustedBy() {
  return (
    <section className="py-12 border-y border-border/50 bg-card/30 relative overflow-hidden flex flex-col items-center">
      <p className="text-sm text-muted-foreground uppercase tracking-widest mb-8 font-medium">
        Trusted by
      </p>
      <div className="w-full max-w-7xl mx-auto mask-edges overflow-hidden relative">
        <div className="flex w-[200%] animate-marquee hover-pause items-center">
          <div className="flex w-1/2 justify-around items-center px-8">
            {LOGOS.map((logo) => (
              <div
                key={logo.alt}
                className="w-48 h-20 flex items-center justify-center overflow-visible"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className={`${logo.scale} max-w-full max-h-full object-contain opacity-60 hover:opacity-100 transition-all duration-300`}
                />
              </div>
            ))}
          </div>
          <div className="flex w-1/2 justify-around items-center px-8">
            {LOGOS.map((logo) => (
              <div
                key={`${logo.alt}-2`}
                className="w-48 h-20 flex items-center justify-center overflow-visible"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className={`${logo.scale} max-w-full max-h-full object-contain opacity-60 hover:opacity-100 transition-all duration-300`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileApps() {
  const builds = [
    {
      icon: <MapPin className="w-5 h-5 text-primary" />,
      title: "Attendance & field teams",
      text: "GPS check-in from approved locations, field visits, and tasks — straight from the phone.",
    },
    {
      icon: <Users className="w-5 h-5 text-primary" />,
      title: "Employee self-service",
      text: "Leave requests, approvals, payslips, and requests your staff can handle on the go.",
    },
    {
      icon: <Tablet className="w-5 h-5 text-primary" />,
      title: "Sales, inventory & operations",
      text: "Orders, stock checks, and warehouse requests that update your ERP in real time.",
    },
    {
      icon: <Smartphone className="w-5 h-5 text-primary" />,
      title: "Customer-facing apps",
      text: "Branded apps and portals that let your customers order, track, and stay in touch.",
    },
  ];
  return (
    <section id="mobile" className="py-24 md:py-32 px-6 relative overflow-hidden">
      <div className="absolute -right-32 top-10 w-[28rem] h-[28rem] rounded-full bg-primary/10 blur-[120px]" />
      <div className="container mx-auto max-w-7xl relative grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <div>
          <p className="text-sm uppercase tracking-widest text-primary font-medium mb-3">
            Mobile Applications
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
            Your business,
            <br />
            in your team&apos;s pocket.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            We build iOS and Android apps that plug directly into your ERP and
            business systems — so the people on the floor, on the road, and at
            the customer&apos;s door work with the same live data as the office.
          </p>
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-6">
            <p className="text-xs uppercase tracking-widest text-primary font-medium mb-2">
              Recent project
            </p>
            <h3 className="font-display font-semibold text-white text-lg mb-2">
              Mobile attendance with GPS geolocation
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Employees check in and out from their phones, only from approved
              locations — integrated with the client&apos;s existing system, so
              attendance flows straight into HR and payroll.
            </p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {builds.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 * (i + 1) }}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                {b.icon}
              </div>
              <h3 className="font-display font-semibold text-white mb-2">{b.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{b.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section id="capabilities" className="py-24 md:py-32 px-6 container mx-auto max-w-7xl">
      <div className="mb-16 md:mb-24">
        <p className="text-sm uppercase tracking-widest text-primary font-medium mb-3">
          Capabilities
        </p>
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-white">
          What We Build
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          We turn business processes into software. From ERP platforms and
          mobile apps to completely custom systems, we build around how your
          company actually operates.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ServiceCard
          icon={<Boxes className="w-6 h-6 text-primary" />}
          title="Business Systems &amp; ERP"
          description="Implement, customize, and extend ERP platforms to match real operational workflows."
          delay={0.1}
        />
        <ServiceCard
          icon={<FileCode2 className="w-6 h-6 text-primary" />}
          title="Custom Software"
          description="Build purpose-designed business systems when off-the-shelf software isn't enough."
          delay={0.2}
        />
        <ServiceCard
          icon={<Workflow className="w-6 h-6 text-primary" />}
          title="Automation &amp; Integrations"
          description="Connect systems, eliminate repetitive work, and automate business processes through APIs, webhooks, and custom middleware."
          delay={0.3}
        />
        <ServiceCard
          icon={<Globe className="w-6 h-6 text-primary" />}
          title="Websites &amp; Web Platforms"
          description="Modern, high-performance websites, portals, and web applications for your company and your customers."
          delay={0.4}
        />
        <ServiceCard
          icon={<Smartphone className="w-6 h-6 text-primary" />}
          title="Mobile Applications"
          description="iOS and Android apps for employees, field teams, and customers — connected live to your ERP and business systems."
          delay={0.5}
        />
        <ServiceCard
          icon={<LifeBuoy className="w-6 h-6 text-primary" />}
          title="Ongoing Engineering"
          description="Continue improving, maintaining, scaling, and supporting the systems we build."
          delay={0.6}
        />
      </div>
    </section>
  );
}

function Positioning() {
  return (
    <section className="py-24 md:py-32 px-6 bg-card border-y border-border relative overflow-hidden">
      <div className="absolute -right-32 -top-32 w-[26rem] h-[26rem] rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute -left-32 -bottom-32 w-[22rem] h-[22rem] rounded-full bg-primary/5 blur-[110px]" />
      <div className="container mx-auto max-w-6xl relative">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          <div>
            <p className="text-sm uppercase tracking-widest text-primary font-medium mb-3">
              Platform-Agnostic Engineering
            </p>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
              ERP when it fits.
              <br />
              Custom when it doesn't.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              An off-the-shelf ERP is one of the tools we use to build business
              systems — not the answer to every problem. If it&apos;s the right
              solution, we implement and engineer it into your operations. If it
              isn&apos;t, we build something better suited to the business.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>No product agenda — we recommend what actually fits the business.</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Clean, documented, portable code — you own the system and the data.</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Built for the day you outgrow the tool, not just the day you adopt it.</span>
              </li>
            </ul>
          </div>
          <div className="grid gap-4">
            <PositioningCard
              icon={<Boxes className="w-5 h-5 text-primary" />}
              title="ERP platforms, engineered properly"
            >
              From ERP implementation and customization to enterprise-level
              business workflows — configured around how your teams actually work.
            </PositioningCard>
            <PositioningCard
              icon={<Layers className="w-5 h-5 text-primary" />}
              title="Custom systems, built from scratch"
            >
              When off-the-shelf software force-fits your process, we design and
              build a purpose-specific system around your operations.
            </PositioningCard>
            <PositioningCard
              icon={<Plug className="w-5 h-5 text-primary" />}
              title="Everything connected, always"
            >
              REST APIs, webhooks, middleware, and mobile apps close the gaps
              between the systems you run on and the work your teams do.
            </PositioningCard>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowWeWork() {
  return (
    <section className="py-24 md:py-32 px-6 container mx-auto max-w-7xl">
      <div className="text-center mb-16 md:mb-20">
        <p className="text-sm uppercase tracking-widest text-primary font-medium mb-3">
          How We Work
        </p>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
          From problem to production.
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          We don&apos;t sell software licenses. We sell engineering and
          operational leverage — delivered through a disciplined build sequence.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <ProcessStep
          num="01"
          icon={<Search className="w-5 h-5 text-primary" />}
          title="Understand"
          description="We map your processes, constraints, and goals before a line of code is written."
          delay={0.1}
        />
        <ProcessStep
          num="02"
          icon={<PencilRuler className="w-5 h-5 text-primary" />}
          title="Design"
          description="We architect data models, workflows, and integrations around how you operate."
          delay={0.2}
        />
        <ProcessStep
          num="03"
          icon={<Code className="w-5 h-5 text-primary" />}
          title="Build"
          description="We engineer the software — web and mobile — in focused, testable increments. No black boxes."
          delay={0.3}
        />
        <ProcessStep
          num="04"
          icon={<Plug className="w-5 h-5 text-primary" />}
          title="Integrate"
          description="We connect everything through APIs, webhooks, and middleware into one workflow."
          delay={0.4}
        />
        <ProcessStep
          num="05"
          icon={<RefreshCw className="w-5 h-5 text-primary" />}
          title="Support &amp; Evolve"
          description="We maintain, scale, and improve the systems as your company grows."
          delay={0.5}
        />
      </div>
    </section>
  );
}

function EngineeringEdge() {
  return (
    <section className="py-24 md:py-32 px-6 bg-card border-y border-border">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-primary font-medium mb-3">
            Why Work With Us
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            The Engineering Edge
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We approach business software as an engineering discipline — not a
            configuration exercise.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <FeatureItem
            title="Engineering, not configuration"
            description="Every system we deliver is treated as a software product: designed, documented, and maintained with engineering rigor."
          />
          <FeatureItem
            title="Built around your operations"
            description="We don't force your business to fit the software. We engineer the software to fit your operational realities."
          />
          <FeatureItem
            title="No lock-in, ever"
            description="Open standards and clean, documented code. Your codebase, data, and architecture stay yours — from day one."
          />
          <FeatureItem
            title="Enterprise-grade reliability"
            description="Robust architectures with redundant backups, high availability, monitoring, and proactive support."
          />
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 container mx-auto max-w-3xl">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
          Tell Us What You Need
        </h2>
        <p className="text-muted-foreground text-lg">
          We don&apos;t just implement software. We build the systems companies
          run on.
        </p>
      </div>
      <ProjectDiscoveryForm />
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6 bg-background">
      <div className="container mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-md bg-primary/20 flex items-center justify-center border border-primary/30">
            <Boxes className="w-4 h-4 text-primary" />
          </div>
          <span className="font-display font-semibold tracking-tight text-white">
            P2P Technologies Inc
          </span>
        </div>
        <p className="text-sm font-medium tracking-wide text-muted-foreground">
          Business Systems, Engineered.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/company/perfectus-technologies-inc"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="P2P Technologies on LinkedIn"
            className="text-muted-foreground hover:text-white transition-colors"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} P2P Technologies Inc. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function ServiceCard({
  icon,
  title,
  description,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
      className="group relative p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-lg bg-background border border-border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-display font-semibold text-white mb-3">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

function FeatureItem({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 mt-1">
        <CheckCircle2 className="w-6 h-6 text-primary" />
      </div>
      <div>
        <h4 className="text-lg font-display font-semibold text-white mb-2">
          {title}
        </h4>
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

function ProcessStep({
  num,
  icon,
  title,
  description,
  delay,
}: {
  num: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center text-center"
    >
      <div className="relative mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
          {icon}
        </div>
        <span className="absolute -top-1 -right-2 text-[9px] font-mono font-medium text-muted-foreground">
          #{num}
        </span>
      </div>
      <h3 className="text-lg font-display font-semibold text-white mb-2">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
        {description}
      </p>
    </motion.div>
  );
}

function PositioningCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="p-6 rounded-xl bg-background border border-border">
      <div className="flex items-start gap-3 mb-2">
        <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
        <h3 className="font-display font-semibold text-white">{title}</h3>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {children}
      </p>
    </div>
  );
}

function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary-foreground">
      <RequestDemoDialog open={demoOpen} onOpenChange={setDemoOpen} />
      <Nav
        isScrolled={isScrolled}
        onDemoOpen={() => setDemoOpen(true)}
        scrollToContact={scrollToContact}
      />
      <Hero onDemoOpen={() => setDemoOpen(true)} scrollToContact={scrollToContact} />
      <TrustedBy />
      <MobileApps />
      <Capabilities />
      <Positioning />
      <HowWeWork />
      <EngineeringEdge />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default Home;




