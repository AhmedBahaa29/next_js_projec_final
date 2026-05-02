import ProductManager from "@/components/ProductManager";

export default function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">Next.js App Router</p>
        <h1>Simple ITI CRUD Project</h1>
        <p className="description">
          This project uses a local backend built with Next.js API route handlers.
          No external API is used.
        </p>
      </section>

      <ProductManager />
    </main>
  );
}

