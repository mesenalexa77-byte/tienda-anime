export default function Producto1Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="w-full flex flex-col items-center justify-center gap-4 py-8 md:py-10">
      <div className="w-full max-w-7xl mx-auto px-4">
        {children}
      </div>
    </section>
  );
}