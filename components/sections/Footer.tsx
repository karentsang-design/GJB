import { Container } from "@/components/ui";

export function Footer() {
  return (
    <footer id="footer" className="border-t border-zinc-100 py-10">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-600">© {new Date().getFullYear()} GanJingWorld Corporation. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-700">
            <a className="hover:underline" href="#">Terms</a>
            <a className="hover:underline" href="#">Privacy</a>
            <a className="hover:underline" href="#">User Handbook</a>
            <a className="hover:underline" href="#">About Gan Jing World</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
