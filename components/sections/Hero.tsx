"use client";

import Image from "next/image";
import { Badge, Button, Container } from "@/components/ui";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-100">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-zinc-50 to-white" />
      <Container>
        <div className="grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <Badge>Gan Jing Browser</Badge>
            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
              All the features you love.
              <br />
              All the privacy you trust.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-700 sm:text-lg">
              All the speed and compatibility — with true privacy built in. Keep data local. Search anonymously.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="#download">Download for Mac</Button>
              <Button href="#features" variant="secondary">
                Explore features
              </Button>
            </div>

            <p className="mt-4 text-xs text-zinc-500">
              For macOS 12 or later. By downloading, you agree to the Terms of Use and additional terms.
            </p>

            <div className="mt-8 rounded-2xl bg-white p-5 shadow-soft ring-1 ring-zinc-100">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-900">Get the browser for phone</p>
                  <p className="text-sm text-zinc-600">
                    Enjoy strong privacy protection on the go with iOS and Android.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="grid h-14 w-14 place-items-center rounded-xl bg-zinc-100 text-[10px] font-semibold text-zinc-500">
                    QR
                  </div>
                  <Button href="#download" variant="secondary">
                    Mobile downloads
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl bg-white p-3 shadow-soft ring-1 ring-zinc-100">
              <Image
                src="/design.png"
                alt="Design reference"
                width={1200}
                height={1600}
                className="h-auto w-full rounded-2xl"
                priority
              />
            </div>
            <p className="mt-3 text-center text-xs text-zinc-500">
              Preview is based on the provided design PDF (used as a reference).
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
