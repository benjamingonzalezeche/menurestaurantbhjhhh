import { createFileRoute } from "@tanstack/react-router";
import heroDish from "@/assets/hero-dish.jpg";
import interior from "@/assets/interior.jpg";
import chef from "@/assets/chef.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Lumière — Modern French Fine Dining" },
      { name: "description", content: "An intimate candlelit table in the heart of the city. Seasonal tasting menus by Chef Étienne Marchand." },
      { property: "og:title", content: "Maison Lumière — Modern French Fine Dining" },
      { property: "og:description", content: "Seasonal tasting menus, rare cellar, and an unforgettable evening." },
    ],
  }),
  component: Index,
});

const menu = [
  { course: "Premier", name: "Oyster & Champagne Mignonette", desc: "Belon No. 3, finger lime, cucumber pearl", price: "32" },
  { course: "Second", name: "Hand-Cut Tuna Tartare", desc: "Bluefin, smoked yolk, sourdough crisp", price: "38" },
  { course: "Troisième", name: "Truffle Agnolotti", desc: "Black winter truffle, brown butter, aged parmesan", price: "46" },
  { course: "Plat", name: "Dover Sole Meunière", desc: "Brown butter, caper, lemon confit, almond", price: "78" },
  { course: "Plat", name: "Wagyu A5, Bordelaise", desc: "Bone marrow, salsify, red wine reduction", price: "120" },
  { course: "Dessert", name: "Soufflé Grand Marnier", desc: "Vanilla bean crème anglaise, candied orange", price: "24" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/60 border-b border-border/50">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 h-20">
          <a href="#top" className="font-display text-2xl tracking-wide">
            Maison <span className="text-gold">Lumière</span>
          </a>
          <div className="hidden md:flex items-center gap-10 text-sm text-muted-foreground">
            <a href="#menu" className="hover:text-foreground transition">Menu</a>
            <a href="#story" className="hover:text-foreground transition">Story</a>
            <a href="#visit" className="hover:text-foreground transition">Visit</a>
          </div>
          <a href="#reserve" className="text-xs tracking-[0.2em] uppercase border border-gold/60 text-gold px-5 py-3 hover:bg-gold hover:text-primary-foreground transition">
            Reserve
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative min-h-screen flex items-center">
        <img src={heroDish} alt="" className="absolute inset-0 w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-20 w-full">
          <p className="eyebrow mb-8">Est. 2014 · Michelin ★★</p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.95] max-w-4xl">
            A quiet table,<br />
            <span className="italic text-gold-soft">an unforgettable</span><br />
            evening.
          </h1>
          <p className="mt-10 max-w-md text-muted-foreground leading-relaxed">
            Modern French cuisine rooted in the seasons, served in an intimate
            twenty-four seat dining room on Rue Saint-Honoré.
          </p>
          <div className="mt-12 flex flex-wrap gap-4">
            <a href="#reserve" className="bg-gold text-primary-foreground px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-gold-soft transition">
              Reserve a Table
            </a>
            <a href="#menu" className="border border-border px-8 py-4 text-xs tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition">
              View Menu
            </a>
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="py-32 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative">
            <img src={chef} alt="Chef Étienne Marchand plating a dish" loading="lazy" className="w-full aspect-[4/5] object-cover" />
            <div className="absolute -bottom-6 -right-6 hidden md:block bg-background border border-gold/30 px-6 py-4">
              <p className="font-display text-xl text-gold">Étienne Marchand</p>
              <p className="text-xs text-muted-foreground tracking-widest uppercase">Chef Propriétaire</p>
            </div>
          </div>
          <div>
            <p className="eyebrow mb-6">Our Philosophy</p>
            <h2 className="text-4xl md:text-5xl leading-tight mb-8">
              Cooking is an act of <span className="italic text-gold-soft">memory</span> — and of generosity.
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p>
                Trained in the kitchens of Pic and Ducasse, Chef Marchand returned home
                in 2014 to open Maison Lumière — a love letter to the producers, foragers,
                and fishermen of the French countryside.
              </p>
              <p>
                Every plate that leaves the pass is the product of long mornings at the
                market and longer conversations at the table. We change the menu with the
                light, never with the trend.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-10">
              <Stat n="24" l="Seats" />
              <Stat n="2" l="Michelin Stars" />
              <Stat n="11" l="Course Tasting" />
            </div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-32 bg-card/40 border-y border-border">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-20">
            <p className="eyebrow mb-6">À la Carte</p>
            <h2 className="text-5xl md:text-6xl">The Winter Menu</h2>
            <p className="text-muted-foreground mt-6 max-w-xl mx-auto">
              A selection from our current carte. The tasting menu evolves daily —
              ask your sommelier upon arrival.
            </p>
          </div>
          <div className="space-y-10">
            {menu.map((m, i) => (
              <div key={i} className="grid grid-cols-[80px_1fr_auto] gap-6 items-baseline pb-10 border-b border-border/60 last:border-0">
                <p className="eyebrow !text-muted-foreground text-[0.6rem]">{m.course}</p>
                <div>
                  <h3 className="font-display text-2xl md:text-3xl text-foreground mb-2">{m.name}</h3>
                  <p className="text-sm text-muted-foreground italic">{m.desc}</p>
                </div>
                <p className="font-display text-xl text-gold tabular-nums">€{m.price}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-16">
            <p className="text-muted-foreground italic">Chef's Tasting Menu — €245 per guest · Wine pairing €165</p>
          </div>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="py-32 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="eyebrow mb-6">The Room</p>
            <h2 className="text-5xl md:text-6xl mb-8 leading-tight">
              Velvet, candlelight, <span className="italic text-gold-soft">conversation.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Twenty-four seats beneath a vaulted ceiling, warmed by a single hearth
              and dressed in burgundy velvet. The kind of room where evenings stretch
              and time, gently, forgets itself.
            </p>
            <dl className="space-y-6 text-sm">
              <Row label="Address" value="14 Rue Saint-Honoré, 75001 Paris" />
              <Row label="Hours" value="Tuesday – Saturday · 18:30 – 23:00" />
              <Row label="Telephone" value="+33 1 42 60 00 14" />
              <Row label="Dress Code" value="Smart elegant. Jackets appreciated." />
            </dl>
          </div>
          <img src={interior} alt="Dining room interior with velvet chairs and candlelight" loading="lazy" className="w-full aspect-[4/5] object-cover" />
        </div>
      </section>

      {/* Reserve */}
      <section id="reserve" className="py-32 bg-card/40 border-t border-border">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p className="eyebrow mb-6">Reservations</p>
          <h2 className="text-5xl md:text-6xl mb-8">Join us at the table.</h2>
          <p className="text-muted-foreground mb-12">
            Reservations are released sixty days in advance. We hold a small number
            of seats at the counter for walk-ins each evening.
          </p>
          <form className="grid sm:grid-cols-2 gap-4 text-left" onSubmit={(e) => e.preventDefault()}>
            <input className="bg-background border border-border px-4 py-4 focus:outline-none focus:border-gold transition" placeholder="Name" />
            <input className="bg-background border border-border px-4 py-4 focus:outline-none focus:border-gold transition" placeholder="Email" type="email" />
            <input className="bg-background border border-border px-4 py-4 focus:outline-none focus:border-gold transition" placeholder="Date" type="date" />
            <input className="bg-background border border-border px-4 py-4 focus:outline-none focus:border-gold transition" placeholder="Guests" type="number" min={1} defaultValue={2} />
            <button className="sm:col-span-2 bg-gold text-primary-foreground px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-gold-soft transition mt-2">
              Request Reservation
            </button>
          </form>
        </div>
      </section>

      <footer className="py-12 border-t border-border text-center text-xs text-muted-foreground tracking-widest uppercase">
        © {new Date().getFullYear()} Maison Lumière · Paris
      </footer>
    </div>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <p className="font-display text-4xl text-gold">{n}</p>
      <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{l}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[110px_1fr] gap-4 border-b border-border/50 pb-4">
      <dt className="eyebrow !text-muted-foreground text-[0.6rem]">{label}</dt>
      <dd className="text-foreground">{value}</dd>
    </div>
  );
}
