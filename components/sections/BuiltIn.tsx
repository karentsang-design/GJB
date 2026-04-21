import { Card, Container } from "@/components/ui";

const features = [
  { title: "Built-in ad blocker", desc: "Blocks trackers and third-party cookies." },
  { title: "Anonymous search", desc: "Keep search local and untracked." },
  { title: "Autofill form data", desc: "Convenience without sacrificing privacy." },
  { title: "Password manager", desc: "Save passwords on-device." },
  { title: "Full extension support", desc: "Works with extensions that run in Chrome." },
];

export function BuiltIn() {
  return (
    <section className="py-16">
      <Container>
        <div className="max-w-3xl">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            Fully compatible. More privacy. Extra features.
          </h2>
          <p className="mt-4 text-zinc-700">
            Built on the open-source Chromium engine, so it feels instantly familiar — with bookmarks, tabs, and
            extension support. The difference: stronger privacy and built-in tools to browse smarter.
          </p>
          <p className="mt-2 text-xs text-zinc-500">Advanced privacy options available in Settings → Privacy & Security.</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} className="p-6">
              <p className="text-sm font-bold">{f.title}</p>
              <p className="mt-2 text-sm text-zinc-700">{f.desc}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
