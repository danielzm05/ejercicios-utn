"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SideNav() {
  return (
    <header className="flex items-center justify-center p-2 absolute inset-x-0 top-0" >
      <NavLinks />
    </header>
  );
}

const links = [
  { name: "Inicio", href: "/"  },
  { name: "Materias", href: "/materias" },
  { name: "Dashboard", href: "/dashboard"},
  { name: "Login", href: "/login"},
  { name: "Registro", href: "/registro"},
];

function NavLinks() {
  const pathname = usePathname();

  return (
    <div className="flex gap-3">
      {links.map((link) => (
        <Link
          href={link.href}
          key={link.name}
          className={`font-font2 text-xl py-1 px-2 text-shadow-h1 rounded-2xl transition duration-250 delay-100 ease-in-out hover:bg-hover ${pathname === link.href ? "bg-hover text-text-2" : "text-text-3"}`}
        >
          {link.name}
        </Link>
      ))}
    </div>
  );
}
