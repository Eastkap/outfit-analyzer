import Link from "next/link";
import { Shirt } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="py-12 mt-8">
      <div className="max-w-6xl mx-auto px-4">
        <Separator style={{ backgroundColor: "rgba(200,168,130,0.1)" }} className="mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: "rgba(200,168,130,0.12)" }}
            >
              <Shirt size={16} style={{ color: "#C8A882" }} />
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ color: "#F5F0EB" }}>
                Outfit Analyzer
              </p>
              <p className="text-xs" style={{ color: "#8C8278" }}>
                Dress better. Know why.
              </p>
            </div>
          </div>

          <nav className="flex items-center gap-6">
            {[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm transition-colors hover:text-primary"
                style={{ color: "#8C8278" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="text-sm" style={{ color: "#8C8278" }}>
            Made by Jacobo with love ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
