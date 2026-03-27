import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";

const footerLinks = {
  News: [
    "Politics",
    "Sports",
    "Science",
    "Technology",
    "World Affairs",
    "Analysis",
  ],
  Company: ["About Us", "Editorial Team", "Advertise", "Careers", "Press"],
  Legal: ["Terms of Service", "Privacy Policy", "Cookie Policy", "DMCA"],
};

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="mt-16" style={{ background: "#0F2D44" }}>
      <div className="max-w-[1200px] mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-white font-black text-2xl">DCA</span>
              <span className="text-white/50 text-xs">
                Daily Current Affairs
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Your trusted source for daily news, in-depth analysis, and
              breaking stories from around the globe.
            </p>
            <div className="flex gap-3 mt-4">
              {[
                { icon: <Twitter className="w-4 h-4" />, label: "Twitter" },
                { icon: <Facebook className="w-4 h-4" />, label: "Facebook" },
                { icon: <Instagram className="w-4 h-4" />, label: "Instagram" },
                { icon: <Youtube className="w-4 h-4" />, label: "YouTube" },
                { icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn" },
              ].map(({ icon, label }) => (
                <button
                  type="button"
                  key={label}
                  aria-label={label}
                  className="p-2 rounded-lg bg-white/10 text-white/60 hover:text-white hover:bg-white/20 transition-colors"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-semibold text-sm mb-3">
                {section}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      className="text-white/60 text-sm hover:text-white transition-colors"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/50 text-sm">
            © {year} DCA Daily Current Affairs. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Built with ❤️ using{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white/70 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
