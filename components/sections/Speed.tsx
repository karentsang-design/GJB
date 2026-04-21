import { Card, Container } from "@/components/ui";

const items = [
  { title: "All‑in‑one sidebar", desc: "Social, work, entertainment — instantly accessible from one smart sidebar." },
  { title: "Tab groups", desc: "Organize, name, and switch with ease." },
  { title: "Picture‑in‑picture", desc: "Watch video while you multitask." },
  { title: "New tab updates", desc: "Top stories and updates for the day, powered by GanJingWorld.com." },
];

export function Speed() {
  return (
    <section className="py-16 bg-zinc-50/60">
      <Container>
        <div className="max-w-3xl">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Browse faster. Work smarter.</h2>
          <p className="mt-4 text-zinc-700">
            Fast-loading pages. Smooth streaming. Smart multitasking. Spend less time waiting and more time doing.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {items.map((i) => (
            <Card key={i.title} className="p-6">
              <p className="text-sm font-bold">{i.title}</p>
              <p className="mt-2 text-sm text-zinc-700">{i.desc}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
