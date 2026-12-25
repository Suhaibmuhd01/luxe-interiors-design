import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const navLinks = [
  { title: "Home", path: "/" },
  { title: "About", path: "/about" },
  { title: "Services", path: "/services" },
  { title: "Products", path: "/products" },
  { title: "Gallery", path: "/gallery" },
  { title: "Team", path: "/team" },
  { title: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const solid = scrolled || isOpen;

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-ivory/95 shadow-[0_12px_40px_-18px_rgba(15,61,46,0.35)] backdrop-blur-xl"
          : "bg-gradient-to-b from-black/55 via-black/25 to-transparent"
      }`}
    >
      <div className="container flex items-center justify-between gap-3 py-3 sm:py-4">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-3"
          aria-label="Luxury Interior Design and Decoration Ltd, home"
        >
          <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-gold/60 bg-black shadow-elegant sm:h-14 sm:w-14">
            <img
              src="/assets/logo/logo.jpg"
              alt=""
              className="absolute left-1/2 top-[2%] w-[185%] max-w-none -translate-x-1/2"
            />
          </span>
          <span className="leading-tight">
            <span
              className={`block whitespace-nowrap font-serif text-lg font-bold tracking-wide sm:text-[22px] ${solid ? "text-primary" : "text-white"}`}
            >
              Luxury Interior
            </span>
            <span
              className={`block whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.24em] sm:text-[10px] ${solid ? "text-gold-dark" : "text-gold-light"}`}
            >
              Design &amp; Decoration Ltd
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-5 lg:flex xl:gap-6">
          {navLinks.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                aria-current={active ? "page" : undefined}
                className={`group relative py-2 text-[13px] font-bold uppercase tracking-[0.1em] transition-colors ${
                  solid
                    ? active
                      ? "text-primary"
                      : "text-ink/70 hover:text-primary"
                    : active
                      ? "text-white"
                      : "text-white/80 hover:text-white"
                }`}
              >
                {link.title}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-gold transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                />
              </Link>
            );
          })}
          <a
            href="tel:+2348022121271"
            className="btn-gold hidden !min-h-[46px] whitespace-nowrap !px-5 !py-2.5 xl:inline-flex"
          >
            <FaPhoneAlt aria-hidden="true" /> Book consultation
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border transition lg:hidden ${
            solid
              ? "border-primary/15 bg-white text-primary"
              : "border-white/35 bg-white/10 text-white backdrop-blur-md"
          }`}
        >
          {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="max-h-[calc(100svh-76px)] overflow-y-auto bg-primary text-white lg:hidden"
          >
            <div className="container py-6">
              <ul className="divide-y divide-white/10">
                {navLinks.map((link, i) => {
                  const active = location.pathname === link.path;
                  return (
                    <motion.li
                      key={link.path}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i }}
                    >
                      <Link
                        to={link.path}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between py-3.5 font-serif text-2xl ${active ? "text-gold-light" : "text-white"}`}
                      >
                        {link.title}
                        <span
                          className={`text-xs font-sans font-bold tracking-widest ${active ? "text-gold" : "text-white/35"}`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <a href="tel:+2348022121271" className="btn-gold mt-6 w-full">
                <FaPhoneAlt aria-hidden="true" /> Call +234 802 212 1271
              </a>
              <p className="mt-5 flex items-start gap-2 text-sm leading-relaxed text-white/70">
                <FaMapMarkerAlt
                  className="mt-1 shrink-0 text-gold"
                  aria-hidden="true"
                />
                No 18 Zaria Road, Gyadi-Gyadi, Kano State, Nigeria
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
