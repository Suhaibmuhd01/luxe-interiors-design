import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaArrowRight, FaMapMarkerAlt, FaChevronDown } from "react-icons/fa";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const heroSlides = [
  {
    id: 1,
    eyebrow: "Luxury Interior Design Solutions",
    title: "Transform Your Space",
    image: "/assets/images/bg-1.webp",
    alt: "Elegant dining room designed with warm neutral tones",
    description:
      "Creating timeless elegance through bespoke interior design, tailored to the way you live.",
  },
  {
    id: 2,
    eyebrow: "Premium Decoration Services",
    title: "Elevate Your Lifestyle",
    image: "/assets/images/bg-2.webp",
    alt: "Premium living space with refined furnishings",
    description:
      "Crafting spaces that reflect your unique personality, taste and story.",
  },
  {
    id: 3,
    eyebrow: "Attention to Every Detail",
    title: "Exceptional Craftsmanship",
    image: "/assets/images/bg-3.webp",
    alt: "Beautifully finished interior with exquisite detail",
    description:
      "Merging functionality with exquisite aesthetic appeal, from concept to completion.",
  },
];

const stats = [
  { value: "10+", label: "Years of experience" },
  { value: "3", label: "Client worlds served" },
  { value: "Kano", label: "Zaria Road studio" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay: 0.12 * i, ease: [0.22, 1, 0.36, 1] },
  }),
  exit: { opacity: 0, y: -16, transition: { duration: 0.3 } },
};

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-luxury-dark text-white">
      <div className="absolute inset-0" aria-hidden="true">
        <Swiper
          modules={[EffectFade, Autoplay, Pagination]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={900}
          loop
          autoplay={{ delay: 5600, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="h-full w-full"
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={slide.id} className="h-full w-full">
              <div className="relative h-full w-full overflow-hidden">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  className={`h-full w-full object-cover ${activeIndex === index ? "animate-kenburns" : ""}`}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-luxury-dark/90 via-primary/55 to-black/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark/85 via-transparent to-black/30" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="container pointer-events-none relative z-10 flex min-h-[100svh] flex-col justify-end pb-28 pt-36 sm:justify-center sm:pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroSlides[activeIndex].id}
            className="pointer-events-auto max-w-3xl"
          >
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              exit="exit"
              custom={0}
              className="eyebrow eyebrow-light"
            >
              {heroSlides[activeIndex].eyebrow}
            </motion.p>
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              exit="exit"
              custom={1}
              className="mt-5 font-serif text-[44px] font-semibold leading-[1.04] sm:text-6xl lg:text-7xl"
            >
              {heroSlides[activeIndex].title}
            </motion.h1>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              exit="exit"
              custom={2}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
            >
              {heroSlides[activeIndex].description}
            </motion.p>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              exit="exit"
              custom={3}
              className="mt-9 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap"
            >
              <Link to="/contact" className="btn-gold">
                Start your project <FaArrowRight aria-hidden="true" />
              </Link>
              <Link to="/gallery" className="btn-glass">
                View projects
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-auto mt-12 hidden max-w-3xl grid-cols-3 divide-x divide-white/15 border-y border-white/15 py-5 backdrop-blur-[2px] sm:grid">
          {stats.map((stat) => (
            <div key={stat.label} className="px-5 first:pl-0">
              <p className="font-serif text-3xl font-semibold text-gold-light">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white/65">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <p className="pointer-events-auto mt-8 flex items-center gap-2 text-sm font-semibold text-white/75 sm:hidden">
          <FaMapMarkerAlt className="text-gold" aria-hidden="true" />
          No 18 Zaria Road, Gyadi-Gyadi, Kano
        </p>
      </div>

      <a
        href="#about-preview"
        aria-label="Scroll to learn more"
        className="absolute bottom-24 right-5 z-10 hidden h-12 w-12 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-gold hover:text-luxury-dark md:grid"
      >
        <FaChevronDown className="animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
};

export default Hero;
