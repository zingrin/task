import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "../../../../components/ui/button";

const navItems = [
  { label: "Home", href: "#" },
  {
    label: "Services",
    href: "#",
    subItems: ["Web Design", "Development", "Marketing"],
  },
  { label: "Portfolio", href: "#" },
  { label: "Reviews", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "White level", href: "#" },
];

export const PrimaryNavigationSection = (): JSX.Element => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full bg-white px-4 py-3 shadow-sm">
      <div className="mx-auto flex w-full max-w-[1280px] items-center">
        <img
          src="/logo.png"
          alt="Logo"
          className="h-[55px] mr-10 cursor-pointer"
        />
        <div className="hidden md:flex flex-1 items-center justify-center gap-8">
          {navItems.map((item) => (
            <div key={item.label} className="relative group">
              {item.subItems ? (
                <button className="flex items-center gap-1 text-gray-700 text-lg hover:text-[#a657e7]">
                  {item.label}
                  <ChevronDown size={16} />
                </button>
              ) : (
                <a
                  href={item.href}
                  className="text-gray-700 text-lg hover:text-[#a657e7]"
                >
                  {item.label}
                </a>
              )}

              {item.subItems && (
                <div className="absolute top-8 left-0 hidden group-hover:block bg-white shadow-lg rounded-md p-2 w-40">
                  {item.subItems.map((sub) => (
                    <a
                      key={sub}
                      href="#"
                      className="block px-3 py-2 text-sm text-gray-600 hover:text-[#a657e7] hover:bg-purple-50 rounded-md"
                    >
                      {sub}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-3 ml-auto">
          <Button
            variant="outline"
            className="rounded-3xl border-[#cfd4dc] px-6 py-2 text-black 
             hover:bg-[#a657e7] hover:text-white hover:border-[#a657e7]"
          >
            Log in
          </Button>
          <Button
            variant="outline"
            className="rounded-3xl border-[#a657e7] px-6 py-2 text-[#a657e7] hover:bg-[#a657e7] hover:text-white"
          >
            Book a demo
          </Button>
        </div>
        <button
          className="md:hidden ml-auto"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-4 bg-white shadow-lg rounded-xl p-4 space-y-3">
          {navItems.map((item) => (
            <div key={item.label}>
              <a
                href="#"
                className="block text-gray-700 text-lg hover:text-[#a657e7]"
              >
                {item.label}
              </a>

              {item.subItems && (
                <div className="ml-4 mt-2 space-y-1">
                  {item.subItems.map((sub) => (
                    <a
                      key={sub}
                      href="#"
                      className="block text-sm text-gray-500 hover:text-[#a657e7]"
                    >
                      {sub}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="pt-4 flex flex-col gap-2">
            <Button
              variant="outline"
              className="w-full rounded-3xl border-[#cfd4dc]"
            >
              Log in
            </Button>
            <Button
              variant="outline"
              className="w-full rounded-3xl border-[#a657e7] text-[#a657e7]"
            >
              Book a demo
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
