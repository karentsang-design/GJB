import { Button, Container } from "@/components/ui";

export function Download() {
  return (
    <section id="download" className="py-16">
      <Container>
        <div className="rounded-3xl bg-zinc-900 px-6 py-12 text-white shadow-soft sm:px-10">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Private & powerful. Get today.</h2>
              <p className="mt-4 text-white/80">
                One browser. All your devices. Works on Windows and macOS, with strong privacy protection on iOS and Android.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="#" variant="secondary">Download for Mac</Button>
                <Button href="#" variant="ghost">Download for Windows</Button>
              </div>
              <p className="mt-4 text-xs text-white/60">
                Tip: Replace the “#” links with your real download URLs (DMG/EXE/App Store/Play).
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
              <p className="text-sm font-bold">Quick links</p>
              <ul className="mt-3 space-y-2 text-sm text-white/80">
                <li><a className="hover:underline" href="#features">Features</a></li>
                <li><a className="hover:underline" href="#download">Downloads</a></li>
                <li><a className="hover:underline" href="#footer">Terms & privacy</a></li>
              </ul>
              <div className="mt-6 grid h-20 w-20 place-items-center rounded-2xl bg-white text-[10px] font-semibold text-zinc-500">
                QR
              </div>
              <p className="mt-2 text-xs text-white/60">Optional: swap this with your real mobile download QR.</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
