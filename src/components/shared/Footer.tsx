import Link from "next/link";
import { BrainCircuit } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-background/50">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
        <div className="flex items-center gap-2">
          <BrainCircuit className="h-7 w-7 text-primary" />
          <span className="font-headline text-xl font-bold">BackEndVis</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} BackEndVis. All rights reserved.
        </p>
        <nav className="flex gap-4 sm:gap-6">
          <Link href="/docs" className="text-sm hover:underline underline-offset-4">
            Documentation
          </Link>
          <Link href="#" className="text-sm hover:underline underline-offset-4">
            Terms of Service
          </Link>
          <Link href="#" className="text-sm hover:underline underline-offset-4">
            Privacy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
