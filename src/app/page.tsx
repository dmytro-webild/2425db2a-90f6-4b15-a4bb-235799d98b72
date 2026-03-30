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
import { Facebook, Instagram, Scissors, User, Phone } from "lucide-react";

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
          name: "Home",          id: "hero"},
        {
          name: "Services",          id: "services"},
        {
          name: "About",          id: "about"},
        {
          name: "Reviews",          id: "reviews"},
        {
          name: "Contact",          id: "contact"},
      ]}
      brandName="USA Barber Shop"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-static-grid"}}
      title="Fresh Cuts. Clean Style. Walk In Today."
      description="Professional barber services for the modern man. Experience the perfect blend of tradition and trend at USA Barber Shop."
      buttons={[
        { 
          text: "Call Now",          href: "tel:+18186194820"
        },
        { 
          text: "Book Appointment",          href: "#contact"
        }
      ]}
      carouselItems={[
        {
          id: "1",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Be8pdFVvjx70bxtpBLbIPU5UR1/uploaded-1774839913745-glorb71g.jpg",          imageAlt: "Barber shop interior"},
        {
          id: "2",          imageSrc: "http://img.b2bpic.net/free-photo/from-scissors-rake_23-2147778741.jpg",          imageAlt: "Professional haircut"},
        {
          id: "3",          imageSrc: "http://img.b2bpic.net/free-photo/master-applying-shaving-foam-client-face_1153-9444.jpg",          imageAlt: "Beard trim detail"},
        {
          id: "4",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Be8pdFVvjx70bxtpBLbIPU5UR1/uploaded-1774840088181-vfy8895d.jpg",          imageAlt: "Modern styling"},
        {
          id: "5",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Be8pdFVvjx70bxtpBLbIPU5UR1/uploaded-1774839932000-jc1ylcio.png",          imageAlt: "Friendly service"},
        {
          id: "6",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Be8pdFVvjx70bxtpBLbIPU5UR1/uploaded-1774840074319-01bmzuhv.jpg",          imageAlt: "Shop exterior"},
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
          title: "Precision Haircuts",          description: "Classic and modern cuts tailored to your unique face shape.",          bentoComponent: "reveal-icon",          icon: Scissors,
        },
        {
          title: "Beard Trimming",          description: "Professional beard shaping and clean-up with hot towel finish.",          bentoComponent: "reveal-icon",          icon: Scissors,
        },
        {
          title: "Fades & Styling",          description: "Sharp, clean fades and expert styling techniques.",          bentoComponent: "reveal-icon",          icon: User,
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
          value: "119+",          title: "Reviews"},
        {
          value: "4.3★",          title: "Customer Rating"},
        {
          value: "10+",          title: "Years Combined"},
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Be8pdFVvjx70bxtpBLbIPU5UR1/uploaded-1774839905682-pbfpgxc4.jpg"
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
          id: "t1",          name: "Michael R.",          imageSrc: "http://img.b2bpic.net/free-photo/male-hairdresser-combing-hair-elderly-client-barbershop_23-2148181912.jpg?_wi=1",          imageAlt: "Customer review"},
        {
          id: "t2",          name: "David K.",          imageSrc: "http://img.b2bpic.net/free-photo/happy-men-bachelor-party_23-2149275459.jpg",          imageAlt: "Customer review"},
        {
          id: "t3",          name: "Sam B.",          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-smiling-attractive-man_171337-20072.jpg",          imageAlt: "Customer review"},
        {
          id: "t4",          name: "Robert L.",          imageSrc: "http://img.b2bpic.net/free-photo/focused-customer-shop-assistant-meeting-fashion-store-sitting-together-using-tablet-discussing-clothes-purchases-consumerism-shopping-concept_74855-11713.jpg",          imageAlt: "Customer review"},
        {
          id: "t5",          name: "Chris P.",          imageSrc: "http://img.b2bpic.net/free-photo/male-hairdresser-combing-hair-elderly-client-barbershop_23-2148181912.jpg?_wi=2",          imageAlt: "Customer review"},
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
        variant: "rotated-rays-static"}}
      text="Visit us at 20048 Saticoy St, Winnetka, CA 91306. Open daily from 8:00 AM. Walk-ins welcome!"
      buttons={[
        {
          text: "Call Now",          href: "tel:+18186194820"
        },
        {
          text: "Book Appointment",          href: "#contact"
        }
      ]}
    />
  </div>

  <div id="cta" data-section="cta">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars"}}
      text="Ready for your next cut?"
      buttons={[
        {
          text: "Call Now",          href: "tel:+18186194820"
        },
        {
          text: "Book Appointment",          href: "#contact"
        }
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
          href: "#",          ariaLabel: "Instagram"},
        {
          icon: Facebook,
          href: "#",          ariaLabel: "Facebook"},
      ]}
    />
  </div>
      
      {/* Sticky Mobile Call Button */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <a href="tel:+18186194820" className="flex items-center justify-center w-14 h-14 bg-primary-cta text-white rounded-full shadow-lg">
            <Phone className="w-6 h-6" />
        </a>
      </div>

      </ReactLenis>
    </ThemeProvider>
  );
}