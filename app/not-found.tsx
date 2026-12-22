import Link from "next/link";
import type { Metadata } from "next";
import { T } from "@/components/i18n";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found — XuXuClassMate" };

export default function NotFound() {
  return (
    <section className="container-ap pt-[calc(var(--nav-h)+120px)] pb-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display-1 mx-auto mt-3 max-w-[18ch]">
        <T en="This page is not here." zh="这个页面不在了。" ar="هذه الصفحة غير موجودة." fr="Cette page n'est pas là." ru="Этой страницы здесь нет." es="Esta página no está aquí." />
      </h1>
      <p className="lead mx-auto mt-5 max-w-[42ch]">
        <T
          en="The site was rebuilt and some old addresses are gone. What you were after is probably in one of these."
          zh="网站重建过，有些旧地址已经下线。你要找的内容多半在下面这几处。"
          ar="أُعيد بناء الموقع واختفت بعض العناوين القديمة. ما تبحث عنه موجود غالباً في أحد هذه الأقسام."
          fr="Le site a été reconstruit et d'anciennes adresses ont disparu. Ce que vous cherchez est sans doute dans l'une de ces pages."
          ru="Сайт был перестроен, и часть старых адресов исчезла. Скорее всего, нужное найдётся в одном из этих разделов."
          es="El sitio se rehízo y algunas direcciones antiguas ya no existen. Lo que buscas probablemente esté en una de estas páginas."
        />
      </p>
      <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link href="/products" className={buttonVariants({ size: "lg" })}>
          <T en="Products" zh="产品" ar="المنتجات" fr="Produits" ru="Продукты" es="Productos" />
        </Link>
        <Link href="/notes" className={buttonVariants({ size: "lg", variant: "secondary" })}>
          <T en="Engineering notes" zh="工程笔记" ar="الملاحظات الهندسية" fr="Notes d'ingénierie" ru="Инженерные заметки" es="Notas de ingeniería" />
        </Link>
        <Link href="/" className={buttonVariants({ size: "lg", variant: "secondary" })}>
          <T en="Home" zh="首页" ar="الرئيسية" fr="Accueil" ru="Главная" es="Inicio" />
        </Link>
      </div>
    </section>
  );
}
