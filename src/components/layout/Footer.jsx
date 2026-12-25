import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaWhatsapp,
  FaTiktok,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaArrowRight,
} from "react-icons/fa";
import { motion } from "framer-motion";

const socials = [
  {
    icon: <FaFacebookF />,
    url: "https://facebook.com/profile.php?id=61567135902792&mibextid=ZbWKwL",
    label: "Facebook",
  },
  {
    icon: <FaTwitter />,
    url: "https://twitter.com/luxury57258?s=09",
    label: "Twitter",
  },
  {
    icon: <FaInstagram />,
    url: "https://www.instagram.com/luxuryinteriodesign01?igsh=eG90cWlsdHF3NWNr",
    label: "Instagram",
  },
  {
    icon: <FaTiktok />,
    url: "https://tiktok.com/@luxury.interior?_t=ZM-8tCiQmKUM57&_r=1",
    label: "TikTok",
  },
  {
    icon: <FaWhatsapp />,
    url: "https://wa.me/2348022121271?text=Hello%20Luxury%20Interior%20Design,%20I%27d%20like%20to%20inquire%20about%20your%20services!",
    label: "WhatsApp",
  },
];

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Products", path: "/products" },
  { name: "Gallery", path: "/gallery" },
  { name: "Team", path: "/team" },
  { name: "Contact", path: "/contact" },
];

const services = [
  { name: "Residential Design", path: "/services" },
  { name: "Commercial Spaces", path: "/services" },
  { name: "Space Planning", path: "/services" },
  { name: "Custom Furniture", path: "/services" },
  { name: "Colour Consultation", path: "/services" },
  { name: "Project Management", path: "/services" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-luxury-dark text-white">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="container relative py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.9fr_1.1fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-gold/60 bg-black">
                <img
                  src="/assets/logo/logo.jpg"
                  alt=""
                  className="absolute left-1/2 top-[2%] w-[185%] max-w-none -translate-x-1/2"
                />
              </span>
              <span className="leading-tight">
                <span className="block font-serif text-[22px] font-bold">
                  Luxury Interior
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.28em] text-gold-light">
                  Design &amp; Decoration Ltd
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-white/65">
              Transforming spaces into extraordinary environments that inspire,
              comfort, and reflect the unique personalities of our clients.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ y: -3 }}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white/85 transition hover:border-gold hover:bg-gold hover:text-luxury-dark"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-serif text-xl font-bold">Explore</h3>
            <div className="mt-3 h-px w-12 bg-gold" />
            <ul className="mt-6 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-white/65 transition hover:text-gold-light"
                  >
                    <FaArrowRight
                      className="text-[10px] text-gold opacity-0 transition group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-serif text-xl font-bold">Our Services</h3>
            <div className="mt-3 h-px w-12 bg-gold" />
            <ul className="mt-6 space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.path}
                    className="text-white/65 transition hover:text-gold-light"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl font-bold">Visit the Studio</h3>
            <div className="mt-3 h-px w-12 bg-gold" />
            <ul className="mt-6 space-y-5 text-white/70">
              <li className="flex gap-3">
                <FaMapMarkerAlt
                  className="mt-1 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>
                  No 18 Zaria Road, Gyadi-Gyadi,
                  <br />
                  Kano State, Nigeria
                </span>
              </li>
              <li className="flex gap-3">
                <FaPhoneAlt
                  className="mt-1 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <a
                  href="tel:+2348022121271"
                  className="transition hover:text-gold-light"
                >
                  +234 802 212 1271
                </a>
              </li>
              <li className="flex gap-3">
                <FaEnvelope
                  className="mt-1 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <a
                  href="mailto:info@luxuryinterior.com"
                  className="break-all transition hover:text-gold-light"
                >
                  info@luxuryinterior.com
                </a>
              </li>
              <li className="flex gap-3">
                <FaClock
                  className="mt-1 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>
                  Mon to Fri: 9:00 AM to 6:00 PM
                  <br />
                  Sat: 10:00 AM to 2:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-center text-sm text-white/50 md:flex-row md:text-left">
          <p>
            © {currentYear} Luxury Interior Design &amp; Decoration Limited. All
            rights reserved.
          </p>
          <p className="tracking-wide">
            Crafted with care by{" "}
            <span className="font-bold text-gold-light">MTC WORLD</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
