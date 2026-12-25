import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";

const PageBanner = ({ title, subtitle, background }) => {
  const src = background?.startsWith("/") ? background : `/${background}`;
  return (
    <section className="relative flex min-h-[62svh] items-end overflow-hidden bg-luxury-dark text-white sm:min-h-[68svh]">
      <img
        src={src}
        alt=""
        className="absolute inset-0 h-full w-full animate-kenburns object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-luxury-dark/92 via-primary/60 to-black/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-luxury-dark/90 via-transparent to-black/35"
        aria-hidden="true"
      />
      <div className="container relative z-10 pb-16 pt-40 sm:pb-20">
        <motion.nav
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-white/65"
        >
          <Link to="/" className="transition hover:text-gold-light">
            Home
          </Link>
          <FaChevronRight className="text-[9px] text-gold" aria-hidden="true" />
          <span className="text-gold-light">{title}</span>
        </motion.nav>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="mt-5 max-w-3xl font-serif text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18 }}
          className="mt-6 flex max-w-2xl items-start gap-4"
        >
          <span
            className="mt-3 h-px w-14 shrink-0 bg-gold"
            aria-hidden="true"
          />
          <p className="text-base leading-relaxed text-white/85 sm:text-lg">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PageBanner;
