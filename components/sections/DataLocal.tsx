import { Card, Container } from "@/components/ui";

const dataTypes = [
  "Financial Info",
  "Location",
  "Contact Info",
  "Contacts",
  "User Content",
  "Search History",
  "Browsing History",
  "Identifiers",
  "Usage Data",
  "Other Data",
];

export function DataLocal() {
  return (
    <section className="py-16 bg-zinc-50/60">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Your data stays on-device</h2>
            <p className="mt-4 text-zinc-700">
              Other browsers send your searches and history to their servers. Gan Jing Browser keeps it private,
              on your device — with all the conveniences, no compromise.
            </p>
            <p className="mt-3 text-xs text-zinc-500">
              Disclosure list shown in the design is presented as “data collected and linked to your identity.”
            </p>
          </div>

          <Card className="p-6">
            <p className="text-sm font-bold text-zinc-900">Data collection</p>
            <p className="mt-1 text-sm text-zinc-600">
              Data collected and linked to your identity (as presented in the design).
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {dataTypes.map((t) => (
                <div key={t} className="rounded-xl bg-white px-3 py-2 ring-1 ring-zinc-100">
                  <p className="text-xs font-semibold text-zinc-800">{t}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
