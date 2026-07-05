'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Search, ShoppingCart, User } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Templates', href: '/templates' },
  { label: 'Bundles', href: '/bundles' },
  { label: 'Services', href: '/services' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 md:px-6 pt-4 md:pt-5">
      {/* ================= NAVBAR ================= */}
      <nav
        className="
          mx-auto
          flex
          h-16
          max-w-7xl
          items-center
          justify-between
          rounded-full

          border border-[#2F5FAF]/20

          bg-gradient-to-b
          from-[#112850]/80
          to-[#09152E]/75

          backdrop-blur-2xl

          shadow-[0_12px_40px_rgba(0,80,255,.15)]

          px-5
          md:px-8
        "
      >
        {/* ================= Logo ================= */}

        <Link href="/" className="flex items-center gap-3 shrink-0">
          <Image src="/images/logo.png" alt="Civsite Studio" width={42} height={42} priority />

          <span className="hidden sm:block text-xl font-semibold text-white">Civsite Studio</span>
        </Link>

        {/* ================= Desktop Menu ================= */}

        <ul className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => {
            const active = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`
                    relative
                    pb-1
                    text-[15px]
                    font-medium
                    transition-all
                    duration-300

                    ${active ? 'text-white' : 'text-gray-300 hover:text-white'}

                    after:absolute
                    after:left-0
                    after:-bottom-[10px]
                    after:h-[3px]
                    after:rounded-full
                    after:bg-[#2D8CFF]
                    after:transition-all
                    after:duration-300

                    ${active ? 'after:w-full' : 'after:w-0 hover:after:w-full'}
                  `}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* ================= Desktop Icons ================= */}

        <div className="hidden lg:flex items-center gap-6">
          <button className="text-gray-300 hover:text-white transition">
            <Search size={22} />
          </button>

          <button className="text-gray-300 hover:text-white transition">
            <User size={22} />
          </button>

          <button className="relative text-gray-300 hover:text-white transition">
            <ShoppingCart size={22} />

            <span
              className="
                absolute
                -right-2
                -top-2
                flex
                h-5
                w-5
                items-center
                justify-center
                rounded-full
                bg-[#2D8CFF]
                text-[10px]
                font-semibold
                text-white
              "
            >
              2
            </span>
          </button>
        </div>

        {/* ================= Mobile Right ================= */}

        <div className="flex items-center gap-4 lg:hidden">
          <button className="text-white hover:text-[#2D8CFF] transition">
            <Search size={22} />
          </button>

          <button className="text-white hover:text-[#2D8CFF] transition">
            <User size={22} />
          </button>

          <button className="relative text-white hover:text-[#2D8CFF] transition">
            <ShoppingCart size={22} />

            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#2D8CFF] text-[9px] text-white">2</span>
          </button>

          <button onClick={() => setOpen(!open)} className="text-white">
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* ================= Mobile Drawer ================= */}

      <div
        className={`
          lg:hidden
          overflow-hidden
          transition-all
          duration-300

          ${open ? 'max-h-[500px] opacity-100 mt-3' : 'max-h-0 opacity-0 mt-0'}
        `}
      >
        <div
          className="
            mx-auto
            max-w-7xl
            rounded-3xl

            border border-white/10

            bg-[#09152E]/90

            backdrop-blur-2xl

            shadow-2xl

            px-6
            py-6
          "
        >
          <div className="flex flex-col gap-5">
            {navItems.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`
                    text-base
                    font-medium
                    transition

                    ${active ? 'text-[#2D8CFF]' : 'text-white hover:text-[#2D8CFF]'}
                  `}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
