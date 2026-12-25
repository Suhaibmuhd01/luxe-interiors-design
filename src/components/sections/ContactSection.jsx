import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaArrowRight,
  FaWhatsapp,
} from "react-icons/fa";

const contactDetails = [
  {
    icon: <FaMapMarkerAlt />,
    label: "Visit Us",
    value: "No 18 Zaria Road, Gyadi-Gyadi, Kano State, Nigeria",
  },
  {
    icon: <FaPhoneAlt />,
    label: "Call Us",
    value: "+234 802 212 1271",
    link: "tel:+2348022121271",
  },
  {
    icon: <FaEnvelope />,
    label: "Email Us",
    value: "info@luxuryinterior.com",
    link: "mailto:info@luxuryinterior.com",
  },
  {
    icon: <FaClock />,
    label: "Working Hours",
    value: "Mon to Fri: 9:00 AM to 6:00 PM · Sat: 10:00 AM to 2:00 PM",
  },
];

const ContactSection = () => (
  <section id="contact" className="bg-ivory px-0 pb-20 sm:pb-24">
    <div className="container">
      <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-white shadow-elegant-lg sm:px-10 sm:py-16 lg:px-16">
        <img
          src="/assets/images/bg-2.webp"
          alt=""
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary via-primary/92 to-luxury-dark/95"
          aria-hidden="true"
        />

        <div className="relative">
          <div className="max-w-2xl">
            <p className="eyebrow eyebrow-light">Begin Your Transformation</p>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              Let&apos;s design a space you will love coming home to
            </h2>
            <p className="mt-5 leading-relaxed text-white/75">
              Reach out for inquiries, consultations, or any questions about our
              luxury interior design services. Our studio on Zaria Road, Kano,
              would love to hear from you.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contactDetails.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="rounded-3xl border border-white/12 bg-white/[0.07] p-6 backdrop-blur-md transition hover:border-gold/50 hover:bg-white/10"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold text-lg text-luxury-dark">
                  {item.icon}
                </span>
                <h3 className="mt-5 text-[11px] font-bold uppercase tracking-[0.24em] text-gold-light">
                  {item.label}
                </h3>
                {item.link ? (
                  <a
                    href={item.link}
                    className="mt-2 block break-all font-semibold leading-relaxed text-white transition hover:text-gold-light"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-2 font-semibold leading-relaxed text-white">
                    {item.value}
                  </p>
                )}
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
            <a
              href="https://wa.me/2348022121271?text=Hello%20Luxury%20Interior%20Design,%20I%27d%20like%20to%20inquire%20about%20your%20services!"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              <FaWhatsapp className="text-lg" aria-hidden="true" /> Chat on
              WhatsApp
            </a>
            <Link to="/contact" className="btn-glass">
              Send a message <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;
