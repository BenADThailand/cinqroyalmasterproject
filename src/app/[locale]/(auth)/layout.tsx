export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center bg-noir text-ivory">
      {/* Logo */}
      <div className="mt-12 mb-8 flex flex-col items-center gap-2">
        <h1 className="font-heading text-2xl font-bold tracking-[0.2em] text-gold-500">
          CINQ ROYAL
        </h1>
        <div className="h-px w-12 bg-gold-500/30" aria-hidden="true" />
      </div>

      {/* Main content — centered */}
      <main className="flex w-full max-w-xl flex-1 flex-col items-center px-6 pb-16 animate-fade-in">
        {children}
      </main>

      {/* Footer accent */}
      <div className="pb-8 text-center">
        <p className="font-body text-[11px] tracking-wider text-charcoal-600">
          18 Families. One Golf Legacy.
        </p>
      </div>
    </div>
  );
}
