import Link from "next/link";

const links = [
  { label: "Сообщество", href: "#community" },
  { label: "Планы", href: "#plans" },
  { label: "Ресурсы", href: "#resources" },
  { label: "Отзывы", href: "#voices" }
];

export function Navigation() {
  return (
    <nav className="flex w-full items-center justify-between rounded-full border border-white/40 bg-white/60 px-6 py-3 shadow-card backdrop-blur">
      <Link href="#" className="font-display text-xl text-gold">
        Свет Слова
      </Link>
      <ul className="hidden items-center gap-8 text-sm font-medium text-grape/70 sm:flex">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="transition-colors hover:text-gold">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="#newsletter"
        className="rounded-full bg-sage/20 px-4 py-2 text-sm font-semibold text-sage transition-colors hover:bg-sage/30"
      >
        Войти
      </Link>
    </nav>
  );
}
