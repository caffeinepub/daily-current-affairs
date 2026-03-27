import { Input } from "@/components/ui/input";
import { Bell, Menu, Search, User, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  "Home",
  "Politics",
  "Sports",
  "Science",
  "Tech",
  "World",
  "Analysis",
];

interface SiteHeaderProps {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  onSearch: (query: string) => void;
  onLogoClick: () => void;
}

export default function SiteHeader({
  activeCategory,
  onCategoryChange,
  onSearch,
  onLogoClick,
}: SiteHeaderProps) {
  const [searchValue, setSearchValue] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchValue);
  };

  const navCategories = navLinks.map((l) => (l === "Home" ? "All" : l));

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        background: "linear-gradient(135deg, #0F2D44 0%, #173A55 100%)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-4 flex items-center h-16 gap-6">
        {/* Logo */}
        <button
          type="button"
          data-ocid="header.link"
          onClick={onLogoClick}
          className="flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <span className="text-white font-bold text-xl tracking-tight">
            DCA
          </span>
          <span className="hidden sm:block text-white/60 text-xs font-medium tracking-wide">
            Daily Current Affairs
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 flex-1">
          {navLinks.map((link, i) => {
            const cat = navCategories[i];
            const isActive = activeCategory === cat;
            return (
              <button
                type="button"
                key={link}
                data-ocid="nav.link"
                onClick={() => onCategoryChange(cat)}
                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? "text-white border-b-2 border-[#2F6FDB]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {link}
              </button>
            );
          })}
        </nav>

        {/* Search */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden md:flex items-center flex-1 max-w-64"
        >
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
            <Input
              data-ocid="header.search_input"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search articles..."
              className="pl-9 h-9 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:bg-white/15 text-sm"
            />
          </div>
        </form>

        {/* Right icons */}
        <div className="flex items-center gap-3 ml-auto lg:ml-0">
          <button
            type="button"
            data-ocid="header.button"
            className="relative p-1.5 text-white/70 hover:text-white transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-[#E11D48]" />
          </button>
          <button
            type="button"
            data-ocid="header.button"
            className="p-1 text-white/70 hover:text-white transition-colors"
          >
            <User className="w-5 h-5" />
          </button>
          <button
            type="button"
            data-ocid="header.toggle"
            className="lg:hidden p-1.5 text-white/70 hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden border-t border-white/10 px-4 py-3"
          style={{ background: "#0F2D44" }}
        >
          <div className="flex flex-wrap gap-2 mb-3">
            {navLinks.map((link, i) => {
              const cat = navCategories[i];
              return (
                <button
                  type="button"
                  key={link}
                  data-ocid="nav.link"
                  onClick={() => {
                    onCategoryChange(cat);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-1 text-sm rounded-full transition-colors ${
                    activeCategory === cat
                      ? "bg-white/20 text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {link}
                </button>
              );
            })}
          </div>
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
            <Input
              data-ocid="header.search_input"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search articles..."
              className="pl-9 h-9 bg-white/10 border-white/20 text-white placeholder:text-white/40 text-sm w-full"
            />
          </form>
        </div>
      )}
    </header>
  );
}
