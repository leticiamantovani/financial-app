"use client";

import { useState } from "react";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "../_lib/utils";

const LINKS = [
  { href: "/", label: "Extrato" },
  { href: "/transactions", label: "Transações" },
  { href: "/subscription", label: "Assinatura" },
];

const Navbar = () => {
  const pathName = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header>
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-6 px-4 md:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" aria-label="finance.ai, ir para o extrato">
            <Image src="/logo.svg" width={140} height={32} alt="" priority />
          </Link>

          {/* navegação segmentada: a aba atual vira um bloco claro */}
          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex gap-1 rounded-full bg-surface p-1">
              {LINKS.map((link) => {
                const active = pathName === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block rounded-full px-4 py-1.5 text-sm transition-colors duration-quick",
                        active
                          ? "bg-foreground font-medium text-background"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <UserButton showName />
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded bg-surface text-foreground hover:bg-accent md:hidden"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Gaveta mobile: invisível (fora da ordem de tab) quando fechada */}
      <div
        id="menu-mobile"
        className={cn(
          "fixed right-0 top-0 z-50 h-full w-72 border-l border-rule bg-surface transition-[transform,visibility] duration-base ease-out md:hidden",
          isMenuOpen ? "visible translate-x-0" : "invisible translate-x-full",
        )}
      >
        <div className="flex h-20 items-center justify-between px-5">
          <span className="heading text-lg">Menu</span>
          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Fechar menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <X size={18} />
          </button>
        </div>

        <nav aria-label="Principal (mobile)" className="px-3">
          <ul className="space-y-1">
            {LINKS.map((link) => {
              const active = pathName === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded px-4 py-3 text-base transition-colors duration-quick",
                      active
                        ? "bg-foreground font-medium text-background"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground",
                    )}
                    onClick={toggleMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="px-6 py-6">
          <UserButton showName />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
