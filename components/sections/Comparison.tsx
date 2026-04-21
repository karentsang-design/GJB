import { Card, Check, Container, X } from "@/components/ui";

export function Comparison() {
  return (
    <section id="features" className="py-16">
      <Container>
        <div className="max-w-3xl">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">True Anonymous Search</h2>
          <p className="mt-4 text-zinc-700">
            Even on private mode, search engines can still see your searches and location to build profiles.
            Gan Jing Browser keeps your search local and untracked — even when you’re signed in.
          </p>
          <p className="mt-2 text-zinc-700 font-semibold">Because Incognito isn’t enough.</p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Gan Jing Browser</h3>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                Private by default
              </span>
            </div>
            <div className="mt-5 space-y-3">
              <Check label="Keep searches private" />
              <Check label="Block search engine tracking" />
              <Check label="Keep search history local only" />
              <Check label="Saved passwords, bookmarks & autofill" />
              <Check label="Tabs & sessions" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Incognito Mode</h3>
              <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-800">
                Limited privacy
              </span>
            </div>
            <div className="mt-5 space-y-3">
              <Check label="Keep searches private (locally)" />
              <X label="Block search engine tracking" />
              <X label="Keep search history local only" />
              <Check label="Saved passwords, bookmarks & autofill" />
              <Check label="Tabs & sessions" />
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
