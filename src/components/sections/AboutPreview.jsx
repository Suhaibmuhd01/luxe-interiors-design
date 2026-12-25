import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaCheck, FaArrowRight } from "react-icons/fa";

const points = [
  "Residential, commercial and hospitality interiors",
  "Bespoke furniture and finishing, made for your space",
  "One team from first sketch to final styling",
];

const AboutPreview = () => (
  <section
    id="about-preview"
    className="section-pad scroll-mt-24 overflow-hidden bg-ivory"
  >
    <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto w-full max-w-xl lg:max-w-none"
      >
        <div
          className="absolute -left-4 -top-4 h-28 w-28 rounded-tl-[2rem] border-l-2 border-t-2 border-gold sm:-left-6 sm:-top-6"
          aria-hidden="true"
        />
        <img
          src="/assets/images/background.jpg"
          alt="A warm, luxurious interior by Luxury Interior Design"
          loading="lazy"
          className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-elegant-lg sm:aspect-[5/4] lg:aspect-[4/5]"
        />
        <img
          src="/assets/images/living-room.webp"
          alt=""
          loading="lazy"
          className="absolute -bottom-8 -right-2 hidden w-48 rounded-3xl border-[6px] border-ivory object-cover shadow-elegant sm:block lg:-right-8 lg:w-60"
        />
        <div className="absolute -bottom-6 left-5 rounded-3xl bg-primary px-6 py-5 text-white shadow-elegant-lg sm:left-8">
          <p className="font-serif text-4xl font-semibold text-gold-light">
            10+
          </p>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
            Years of design
            <br />
            excellence
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="pt-4 lg:pt-0"
      >
        <p className="eyebrow">About Luxury Interior</p>
        <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-primary sm:text-5xl">
          Spaces that feel as beautiful as they look
        </h2>
        <p className="mt-6 leading-relaxed text-ink/70">
          <strong className="text-ink">
            Luxury Interior Design and Decoration Ltd
          </strong>{" "}
          is a premier interior design company creating bespoke, luxurious and
          functional spaces for residential, commercial and hospitality clients.
          With over a decade of experience, we have built a reputation for
          design solutions that reflect each client&apos;s personality and
          lifestyle.
        </p>
        <p className="mt-4 leading-relaxed text-ink/70">
          Our designers, architects and decorators blend comfort with luxury,
          turning everyday rooms into timeless works of art.
        </p>
        <ul className="mt-8 space-y-4">
          {points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 font-semibold text-ink/85"
            >
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold-pale text-[11px] text-gold-dark">
                <FaCheck aria-hidden="true" />
              </span>
              {point}
            </li>
          ))}
        </ul>
        <Link to="/about" className="btn-emerald mt-10">
          Discover our story <FaArrowRight aria-hidden="true" />
        </Link>
      </motion.div>
    </div>
  </section>
);

export default AboutPreview;
