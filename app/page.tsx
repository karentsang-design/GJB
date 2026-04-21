import { Hero } from "@/components/sections/Hero";
import { Comparison } from "@/components/sections/Comparison";
import { DataLocal } from "@/components/sections/DataLocal";
import { BuiltIn } from "@/components/sections/BuiltIn";
import { Speed } from "@/components/sections/Speed";
import { Download } from "@/components/sections/Download";
import { Footer } from "@/components/sections/Footer";

export default function Page() {
  return (
    <main>
      <Hero />
      <Comparison />
      <DataLocal />
      <BuiltIn />
      <Speed />
      <Download />
      <Footer />
    </main>
  );
}
