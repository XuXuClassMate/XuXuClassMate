import type { Metadata } from "next";
import { PRODUCTS, GROUPS, GROUP_COLOR, GROUP_ID, GROUP_LABEL, type ProductGroup } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { Aurora } from "@/components/aurora";
import { T } from "@/components/i18n";
import { Icon, type IconName } from "@/components/icons";
import { pageMeta } from "@/lib/seo";

const GROUP_ICON: Record<ProductGroup, IconName> = {
  "Quality Engineering": "quality",
  "Developer Infrastructure": "infra",
  "AI / Agent": "ai",
};

export const metadata: Metadata = pageMeta({
  title: "AI testing and QA tools you can run — XuXuClassMate",
  description:
    "AI testing tools and developer infrastructure, built to install and run: the test-case generator, a live QA report portal, test-database images, and more.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-[calc(var(--nav-h)+72px)]">
        <Aurora />
        <div className="container-ap pb-14 text-center">
          <Reveal>
            <p className="eyebrow">
              <T en="Products" zh="产品" ar="المنتجات" fr="Produits" ru="Продукты" es="Productos" />
            </p>
            <h1 className="display-1 mx-auto mt-3 max-w-[18ch]">
              <T en="Tools that install and run." zh="装上就能跑的工具。" ar="أدوات تُثبَّت وتعمل." fr="Des outils qui s'installent et tournent." ru="Инструменты, которые ставятся и работают." es="Herramientas que se instalan y funcionan." />
            </h1>
            <p className="lead mx-auto mt-5 max-w-[44ch]">
              <T
                en="A small, opinionated toolbox for quality engineering — each one shipped to be used, not just shown."
                zh="一个有主见的小型质量工程工具箱——每一件都为被使用而交付，而不只是展示。"
                ar="صندوق أدوات صغير وذو رأي لهندسة الجودة — كل أداة صُنعت لتُستخدَم لا لتُعرَض فقط."
                fr="Une petite boîte à outils affirmée pour l'ingénierie qualité — chacune livrée pour être utilisée, pas seulement montrée."
                ru="Небольшой продуманный набор инструментов для инженерии качества — каждый сделан, чтобы им пользовались, а не только показывали."
                es="Una pequeña caja de herramientas con criterio para la ingeniería de calidad — cada una hecha para usarse, no solo para mostrarse."
              />
            </p>
          </Reveal>
        </div>
      </section>

      {GROUPS.map((group) => {
        const items = PRODUCTS.filter((p) => p.group === group);
        if (!items.length) return null;
        return (
          <section key={group} id={GROUP_ID[group]} className="container-ap scroll-mt-[var(--nav-h)] py-12">
            <Reveal>
              <h2 className="flex items-center gap-2.5 text-[21px] font-semibold text-ink">
                <span style={{ color: GROUP_COLOR[group] }}>
                  <Icon name={GROUP_ICON[group]} size={22} />
                </span>
                <T {...GROUP_LABEL[group]} />
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {items.map((p) => (
                <Reveal key={p.slug} className="h-full">
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </section>
        );
      })}

      <div className="h-24" />
    </>
  );
}
