import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, Redirect, useParams } from "wouter";
import {
  ArrowRight,
  Briefcase,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Factory,
  MapPin,
  Package,
  ScanBarcode,
  ShoppingCart,
  Store,
  Target,
  Truck,
  Users,
} from "lucide-react";
import { SiteFooter, SiteNav, useGoToHomeSection } from "@/components/site-layout";
import { RequestDemoDialog } from "@/components/request-demo-dialog";
import {
  getCategory,
  PRODUCT_CATEGORIES,
  type Product,
  type ProductCategory,
  type ProductIcon,
} from "@/data/products";

const ICONS: Record<ProductIcon, typeof ShoppingCart> = {
  sales: Target,
  inventory: Package,
  purchasing: ShoppingCart,
  accounting: Calculator,
  hr: Users,
  manufacturing: Factory,
  attendance: MapPin,
  field: Briefcase,
  selfservice: ClipboardList,
  warehouse: ScanBarcode,
  customer: Store,
  delivery: Truck,
};

function ProductImage({
  product,
  mobile,
}: {
  product: Product;
  mobile: boolean;
}) {
  const Icon = ICONS[product.icon];

  if (product.image) {
    return (
      <div className="relative aspect-video overflow-hidden bg-background">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
      </div>
    );
  }

  // Placeholder until a real image is added in src/data/products.ts.
  return (
    <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-primary/25 via-card to-background">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-primary/25 blur-[80px]" />
      <div className="absolute inset-0 flex items-center justify-center">
        {mobile ? (
          <div className="w-28 h-48 rounded-[1.4rem] border-[5px] border-neutral-800 bg-background shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_30px_rgba(99,102,241,0.25)] flex flex-col items-center justify-center gap-3 group-hover:-translate-y-1 transition-transform duration-500">
            <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center">
              <Icon className="w-6 h-6 text-primary" />
            </div>
            <div className="w-14 h-1.5 rounded-full bg-muted" />
            <div className="w-10 h-1.5 rounded-full bg-muted/70" />
            <div className="w-16 h-5 rounded-md bg-primary/80" />
          </div>
        ) : (
          <div className="w-[62%] h-[62%] rounded-lg border border-border/70 bg-card/90 shadow-[0_20px_50px_rgba(0,0,0,0.45)] overflow-hidden group-hover:-translate-y-1 transition-transform duration-500">
            <div className="h-5 flex items-center gap-1.5 px-2 border-b border-border/60">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/70" />
              <span className="w-1.5 h-1.5 rounded-full bg-primary/30" />
              <span className="w-1.5 h-1.5 rounded-full bg-muted" />
            </div>
            <div className="flex h-[calc(100%-1.25rem)]">
              <div className="w-1/4 border-r border-border/50 flex items-start justify-center pt-3">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 p-2.5 flex flex-col gap-2">
                <div className="grid grid-cols-3 gap-1.5">
                  <div className="h-6 rounded bg-background/70 border border-border/50" />
                  <div className="h-6 rounded bg-background/70 border border-border/50" />
                  <div className="h-6 rounded bg-background/70 border border-border/50" />
                </div>
                <div className="flex-1 flex items-end gap-1">
                  {[45, 70, 55, 85, 65, 95].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm bg-gradient-to-t from-primary/30 to-primary/90"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ProductCard({
  product,
  mobile,
  index,
  onDemo,
}: {
  product: Product;
  mobile: boolean;
  index: number;
  onDemo: () => void;
}) {
  const Icon = ICONS[product.icon];
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
      className="group flex flex-col rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors overflow-hidden"
    >
      <ProductImage product={product} mobile={mobile} />

      <div className="flex flex-col flex-1 p-7 md:p-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl font-display font-bold text-white">
            {product.name}
          </h2>
        </div>
        <p className="text-primary font-medium mb-4">{product.tagline}</p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          {product.description}
        </p>

        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mb-6">
          {product.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/90">
              <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            <span className="text-xs uppercase tracking-widest text-foreground/70 mr-2">
              Best for
            </span>
            {product.bestFor}
          </p>
          <button
            onClick={onDemo}
            className="group/btn inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full border border-primary/40 text-white hover:bg-primary transition-colors flex-shrink-0"
          >
            Request a Demo
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function CategorySwitch({ current }: { current: ProductCategory }) {
  return (
    <div className="inline-flex p-1 rounded-full border border-border bg-card/70 backdrop-blur-sm">
      {PRODUCT_CATEGORIES.map((cat) => (
        <Link
          key={cat.slug}
          href={`/products/${cat.slug}`}
          className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
            cat.slug === current.slug
              ? "bg-primary text-white"
              : "text-muted-foreground hover:text-white"
          }`}
        >
          {cat.navLabel}
        </Link>
      ))}
    </div>
  );
}

function Products() {
  const { category: slug = "" } = useParams<{ category: string }>();
  const category = getCategory(slug);
  const [demoOpen, setDemoOpen] = useState(false);
  const goTo = useGoToHomeSection();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!category) return <Redirect to="/products/systems" />;
  const mobile = category.slug === "mobile";

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary-foreground">
      <RequestDemoDialog open={demoOpen} onOpenChange={setDemoOpen} />
      <SiteNav onDemoOpen={() => setDemoOpen(true)} />

      <header className="relative pt-36 pb-16 md:pt-44 md:pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute -left-40 -top-32 w-[34rem] h-[34rem] rounded-full bg-primary/20 blur-[120px] animate-drift" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        <motion.div
          key={category.slug}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 container mx-auto max-w-4xl text-center flex flex-col items-center"
        >
          <p className="text-sm uppercase tracking-widest text-primary font-medium mb-4">
            {category.eyebrow}
          </p>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white leading-[1.08] mb-6">
            {category.title}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed mb-10">
            {category.intro}
          </p>
          <CategorySwitch current={category} />
        </motion.div>
      </header>

      <main className="px-6 pb-24 md:pb-32">
        <div
          key={category.slug}
          className="container mx-auto max-w-7xl grid lg:grid-cols-2 gap-8"
        >
          {category.items.map((p, i) => (
            <ProductCard
              key={p.name}
              product={p}
              mobile={mobile}
              index={i}
              onDemo={() => setDemoOpen(true)}
            />
          ))}
        </div>

        <div className="container mx-auto max-w-7xl mt-16">
          <div className="relative rounded-2xl border border-primary/30 bg-primary/5 p-10 md:p-14 overflow-hidden text-center">
            <div className="absolute -right-24 -bottom-24 w-80 h-80 rounded-full bg-primary/20 blur-[100px]" />
            <h2 className="relative text-2xl md:text-4xl font-display font-bold text-white mb-4">
              Need something that isn&apos;t listed?
            </h2>
            <p className="relative text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
              Every company runs differently. Tell us how yours works and
              we&apos;ll build the system or app around it.
            </p>
            <button
              onClick={() => goTo("contact")}
              className="relative group px-8 py-4 bg-primary text-white font-medium rounded-md hover:bg-primary/90 transition-all inline-flex items-center gap-3 shadow-[0_0_40px_rgba(99,102,241,0.35)]"
            >
              Tell Us What You Need
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

export default Products;
