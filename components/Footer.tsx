export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 rounded-3xl border border-white/50 bg-white/70 px-8 py-6 text-center text-sm text-grape/60 backdrop-blur">
      <p>© {year} Свет Слова. Мир, свет и глубина Писания.</p>
    </footer>
  );
}
