"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "../shared/Button";
import { useEffect, useRef, useState } from "react";

export default function Header () {
  const [isOpen, setIsOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setIsOpen(false), 150);
  };

  useEffect(() => cancelClose, []);

  return (
    <header className="absolute inset-x-0 top-0 z-2 flex justify-between items-center p-5 ">
      <Link href="/">
        <h1 className="text-base font-font1 font-bold uppercase text-t1 hover:text-zinc-300 transition-colors">Repositorio UTN <span className="text-primary">ⵥ</span></h1>
      </Link>
      <div className="relative" onMouseEnter={cancelClose} onMouseLeave={scheduleClose}>
        <Button
          type="button"
          className="border-none shadow-none"
          aria-expanded={isOpen}
          aria-label="Abrir menú"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <Menu size={16} strokeWidth={1.5} />
        </Button>
        {isOpen && (
          <div className="absolute left-full top-full z-2 mt-1 -translate-x-full">
            <NavLinks />
          </div>
        )}
      </div>
    </header>
  );
}

const links = [
  { name: "Materias", href: "/materias" },
  { name: "Dashboard", href: "/dashboard"},
  { name: "Login", href: "/login"},
  { name: "Registro", href: "/registro"},
];

function NavLinks() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col rounded-sm shadow-md bg-background">
      {links.map((link) => (
        <Link
          href={link.href}
          key={link.name}
          className={`font-font2 text-sm py-2 px-6 rounded-sm transition duration-250 delay-100 ease-in-out focus:bg-hover hover:bg-hover ${pathname === link.href ? "bg-hover" : ""}`}
        >
          {link.name}
        </Link>
      ))}
    </div>
  );
}
