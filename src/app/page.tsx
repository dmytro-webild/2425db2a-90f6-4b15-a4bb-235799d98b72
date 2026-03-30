"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Facebook, Instagram, Scissors, User } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="mediumLarge"
        background="noiseDiagonalGradient"
        cardStyle="layered-gradient"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Reviews",
          id: "reviews",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="USA Barber Shop"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-static-grid",
      }}
      title="Fresh Cuts. Clean Style. Walk In Today."
      description="Professional barber services for the modern man. Experience the perfect blend of tradition and trend at USA Barber Shop."
      buttons={[
        {
          text: "Call Now",
          href: "tel:+18186194820",
        },
        {
          text: "Get Directions",
          href: "https://maps.app.goo.gl/...",
        },
      ]}
      carouselItems={[
        {
          id: "1",
          imageSrc: "http://img.b2bpic.net/free-photo/mother-wearing-face-mask-woman-sitting-bench-mom-with-baby-pram-pandemic-taking-walk-outdoors_1157-41685.jpg?_wi=1",
          imageAlt: "Barber shop interior",
        },
        {
          id: "2",
          imageSrc: "http://img.b2bpic.net/free-photo/from-scissors-rake_23-2147778741.jpg?_wi=1",
          imageAlt: "Professional haircut",
        },
        {
          id: "3",
          imageSrc: "http://img.b2bpic.net/free-photo/master-applying-shaving-foam-client-face_1153-9444.jpg?_wi=1",
          imageAlt: "Beard trim detail",
        },
        {
          id: "4",
          imageSrc: "http://img.b2bpic.net/free-photo/barber-styling-clients-hair_107420-94791.jpg",
          imageAlt: "Modern styling",
        },
        {
          id: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/barber-shaves-bearded-man-vintage-atmosphere_1153-7901.jpg",
          imageAlt: "Friendly service",
        },
        {
          id: "6",
          imageSrc: "http://img.b2bpic.net/free-photo/lovely-girl-with-curly-hair-waving-walking-down-street-looking-around-with-smile_197531-4649.jpg",
          imageAlt: "Shop exterior",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Precision Haircuts",
          description: "Classic and modern cuts tailored to your unique face shape.",
          bentoComponent: "reveal-icon",
          icon: Scissors,
          imageSrc: "http://img.b2bpic.net/free-photo/mother-wearing-face-mask-woman-sitting-bench-mom-with-baby-pram-pandemic-taking-walk-outdoors_1157-41685.jpg?_wi=2",
          imageAlt: "barber shop interior modern",
        },
        {
          title: "Beard Trimming",
          description: "Professional beard shaping and clean-up with hot towel finish.",
          bentoComponent: "reveal-icon",
          icon: Scissors,
          imageSrc: "http://img.b2bpic.net/free-photo/from-scissors-rake_23-2147778741.jpg?_wi=2",
          imageAlt: "close up professional haircut",
        },
        {
          title: "Fades & Styling",
          description: "Sharp, clean fades and expert styling techniques.",
          bentoComponent: "reveal-icon",
          icon: User,
          imageSrc: "http://img.b2bpic.net/free-photo/master-applying-shaving-foam-client-face_1153-9444.jpg?_wi=2",
          imageAlt: "beard trim close up",
        },
      ]}
      title="Our Professional Services"
      description="Expert grooming tailored to your style and needs."
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="Your Neighborhood Barbers"
      description="Located in Winnetka, we pride ourselves on a welcoming atmosphere and years of barbering expertise. We are dedicated to providing every customer with a high-quality, professional experience."
      metrics={[
        {
          value: "119+",
          title: "Reviews",
        },
        {
          value: "4.3★",
          title: "Customer Rating",
        },
        {
          value: "10+",
          title: "Years Combined",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-woman-with-apron-working-coffee-shop_23-2148366637.jpg"
      imageAlt="Barber team at work"
      mediaAnimation="blur-reveal"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Michael R.",
          imageSrc: "http://img.b2bpic.net/free-photo/male-hairdresser-combing-hair-elderly-client-barbershop_23-2148181912.jpg?_wi=1",
          imageAlt: "Customer review",
        },
        {
          id: "t2",
          name: "David K.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-men-bachelor-party_23-2149275459.jpg",
          imageAlt: "Customer review",
        },
        {
          id: "t3",
          name: "Sam B.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-smiling-attractive-man_171337-20072.jpg",
          imageAlt: "Customer review",
        },
        {
          id: "t4",
          name: "Robert L.",
          imageSrc: "http://img.b2bpic.net/free-photo/focused-customer-shop-assistant-meeting-fashion-store-sitting-together-using-tablet-discussing-clothes-purchases-consumerism-shopping-concept_74855-11713.jpg",
          imageAlt: "Customer review",
        },
        {
          id: "t5",
          name: "Chris P.",
          imageSrc: "http://img.b2bpic.net/free-photo/male-hairdresser-combing-hair-elderly-client-barbershop_23-2148181912.jpg?_wi=2",
          imageAlt: "Customer review",
        },
      ]}
      cardTitle="What Our Clients Say"
      cardAnimation="slide-up"
      cardTag="Testimonials"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "rotated-rays-static",
      }}
      text="Visit us at 20048 Saticoy St, Winnetka, CA 91306. Open daily from 8:00 AM. Walk-ins welcome!"
      buttons={[
        {
          text: "Call +1 818-619-4820",
          href: "tel:+18186194820",
        },
      ]}
    />
  </div>

  <div id="cta" data-section="cta">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      text="Ready for your next cut?"
      buttons={[
        {
          text: "Call Now",
          href: "tel:+18186194820",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="USA Barber Shop"
      copyrightText="© 2025 USA Barber Shop. All rights reserved."
      socialLinks={[
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
