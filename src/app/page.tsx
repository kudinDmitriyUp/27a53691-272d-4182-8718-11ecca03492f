"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import AboutFeature from '@/components/sections/about/AboutFeature';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { GraduationCap, Linkedin, Instagram, MapPin, Plane, Trophy } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="small"
      sizing="medium"
      background="aurora"
      cardStyle="layered-gradient"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="minimal"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Alessandro Noya"
          button={{
            text: "Contact",
            href: "contact"
          }}
        />
      </div>
      
      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Alessandro Noya"
          description="Junior at Torrey Pines High School | Future Pilot | Volleyball Champion | Chess Prodigy"
          tag="Meet Alessandro"
          buttons={[
            {
              text: "View Achievements",
              href: "about"
            },
            {
              text: "Get in Touch",
              href: "contact"
            }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763226615448-cnyh6dko.jpg"
          imageAlt="Alessandro Noya - Student, Athlete, Pilot in Training"
          frameStyle="card"
        />
      </div>
      
      <div id="about" data-section="about">
        <AboutFeature
          title="A journey across continents, cultures, and passions. From the vibrant streets of Rio to the historic beauty of Rome, now calling San Diego home while pursuing excellence in academics, sports, and aviation."
          features={[
            {
              icon: MapPin,
              title: "Multicultural Heritage",
              description: "Born in Rio de Janeiro, Brazil. Lived most of my life in Rome, Italy, experiencing diverse cultures and languages that shaped my global perspective."
            },
            {
              icon: GraduationCap,
              title: "Academic Excellence",
              description: "Currently a junior at Torrey Pines High School in San Diego, maintaining high academic standards while pursuing multiple passions."
            },
            {
              icon: Plane,
              title: "Aviation Dreams",
              description: "On track to earn my pilot license, combining my love for technology and adventure with rigorous flight training and theoretical studies."
            },
            {
              icon: Trophy,
              title: "Sports Achievement",
              description: "Excelling as a volleyball player with dedication to teamwork, strategy, and physical excellence that translates to success on and off the court."
            }
          ]}
        />
      </div>
      
      <div id="features" data-section="features">
        <FeatureCardOne
          title="Excellence in Every Pursuit"
          description="Discover the passions and achievements that define my journey"
          tag="My World"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          features={[
            {
              title: "Volleyball Mastery",
              description: "Competing at high levels with exceptional skill, strategic thinking, and team leadership that showcases dedication to athletic excellence.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763226615989-vu81b3xm.jpg",
              imageAlt: "Volleyball action shot"
            },
            {
              title: "Chess Prodigy",
              description: "Demonstrating advanced strategic thinking and analytical skills through chess mastery, competing in tournaments and achieving remarkable results.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763226616513-vfvr4urq.jpg",
              imageAlt: "Chess board with strategic position"
            },
            {
              title: "Future Pilot",
              description: "Pursuing pilot training with determination and precision, learning aviation principles, navigation, and safety protocols for commercial aviation.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763226617433-g4sx2rx6.jpg",
              imageAlt: "Aircraft cockpit during flight training"
            }
          ]}
        />
      </div>
      
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="What Others Say"
          description="Testimonials from coaches, teachers, and peers who have witnessed Alessandro's dedication and talent"
          tag="Testimonials"
          textboxLayout="default"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Coach Martinez",
              role: "Volleyball Head Coach",
              testimonial: "Alessandro brings incredible energy and strategic thinking to our team. His dedication to improvement and natural leadership qualities make him an exceptional athlete and teammate.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763226621219-lvk4y7c5.jpg",
              imageAlt: "Coach Martinez"
            },
            {
              id: "2",
              name: "Ms. Richardson",
              role: "AP Physics Teacher",
              testimonial: "Alessandro consistently demonstrates analytical thinking and curiosity that goes beyond classroom requirements. His multicultural perspective adds valuable insights to our discussions.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763226621906-plv7bkql.jpg",
              imageAlt: "Ms. Richardson"
            },
            {
              id: "3",
              name: "Captain Johnson",
              role: "Flight Instructor",
              testimonial: "Alessandro shows exceptional focus and attention to detail in flight training. His commitment to safety procedures and technical understanding is impressive for someone his age.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763226622928-6ehtbqa1.jpg",
              imageAlt: "Captain Johnson"
            },
            {
              id: "4",
              name: "Sofia Chen",
              role: "Chess Team Captain",
              testimonial: "Alessandro's strategic thinking in chess is remarkable. He sees patterns and possibilities that others miss, making him a formidable opponent and valuable team member.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763226623632-7tn45kd5.jpg",
              imageAlt: "Sofia Chen"
            }
          ]}
        />
      </div>
      
      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Connect"
          title="Let's Connect"
          description="Interested in learning more about my journey or discussing opportunities? I'd love to hear from you."
          inputPlaceholder="Your email address"
          buttonText="Get in Touch"
          termsText="By reaching out, you're connecting with a driven individual ready to make a difference."
        />
      </div>
      
      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="Alessandro Noya"
          copyrightText="© 2025 Alessandro Noya. All rights reserved."
          columns={[
            {
              title: "Navigation",
              items: [
                {
                  label: "About",
                  href: "about"
                },
                {
                  label: "Achievements",
                  href: "features"
                },
                {
                  label: "Contact",
                  href: "contact"
                }
              ]
            },
            {
              title: "Interests",
              items: [
                {
                  label: "Volleyball",
                  href: "features"
                },
                {
                  label: "Chess",
                  href: "features"
                },
                {
                  label: "Aviation",
                  href: "features"
                }
              ]
            }
          ]}
          socialLinks={[
            {
              icon: Linkedin,
              href: "https://linkedin.com",
              ariaLabel: "LinkedIn Profile"
            },
            {
              icon: Instagram,
              href: "https://instagram.com",
              ariaLabel: "Instagram Profile"
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}