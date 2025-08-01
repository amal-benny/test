"use client"

import type React from "react"
import useEmblaCarousel from "embla-carousel-react"
import { useState, useEffect, useRef, useCallback } from "react"
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, Scissors, Sparkles, MapPin, Phone, Mail, Instagram, Star, Award } from "lucide-react"
import { AnimatedCounter } from "@/components/animated-counter"
import { FloatingElements } from "@/components/floating-elements"
import { ScrollProgress } from "@/components/scroll-progress"
import { WhatsAppModal } from "@/components/whatsapp-modal"
import { WhatsAppFloatingButton } from "@/components/whatsapp-floating-button"
import { NewStoreDialog } from "@/components/new-store-dialog"
import { Carousel } from "@/components/carousel"

// Loading Animation Component
const LoadingAnimation = ({ onComplete }: { onComplete: () => void }) => {
  const [animationComplete, setAnimationComplete] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationComplete(true)
      // Allow a short time for the fade-out animation before calling onComplete
      setTimeout(onComplete, 500)
    }, 2500) // Total animation duration before fade-out

    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!animationComplete && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center luxury-gradient"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Expanding Golden Circle */}
          <motion.div
            className="absolute bg-gold rounded-full"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 200, opacity: 0 }} // Expand and fade out
            transition={{ duration: 1.5, ease: "easeOut" }}
          />

          {/* Logo and Text Container */}
          <motion.div
            className="relative flex flex-col items-center justify-center z-10 w-full h-full" // Ensure it's above the expanding circle
          >
            {/* Logo Image with Enhanced Glow and Blur (Background) */}
            <motion.img
              src="/images/tgt-logo.png"
              alt="The Gentlemen Times Logo"
              className="absolute w-48 h-48 md:w-64 md:h-64 object-contain"
              style={{
                filter: "drop-shadow(0 0 25px rgba(201, 179, 126, 0.7)) blur(3px)", // Added blur
                zIndex: 5, // Lower z-index
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.5, scale: 1 }} // Fades in slightly and scales up
              transition={{ duration: 1, ease: "easeOut", delay: 0.5 }} // Appears after circle starts
            />

            {/* Showroom Name with Glowing Effect (Foreground) */}
            <motion.h2
              className="absolute text-2xl md:text-4xl font-serif text-gold tracking-wider"
              style={{
                background: "linear-gradient(90deg, #C9B37E, #D4C48A, #C9B37E)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundSize: "200% 100%",
                backgroundPosition: ["0% 0%", "100% 0%"],
                filter: "drop-shadow(0 0 15px rgba(201, 179, 126, 0.5))", // Glowing text
                zIndex: 10, // Higher z-index
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8, ease: "easeOut" }} // Appears after logo
            >
              THE GENTLEMEN TIMES
            </motion.h2>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Header Component
const Header = ({ onBookNowClick }: { onBookNowClick: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const headerOpacity = useTransform(scrollY, [0, 100], [0.95, 0.98])
  const headerBlur = useTransform(scrollY, [0, 100], [0, 20])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Packages", href: "#packages" },
    { name: "Team", href: "#team" },
    { name: "Locations", href: "#locations" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "py-2" : "py-4"}`}
      style={{
        backgroundColor: `rgba(15, 15, 15, ${headerOpacity.get()})`,
        backdropFilter: `blur(${headerBlur.get()}px)`,
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <motion.div
          className="flex items-center space-x-2"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
            <Scissors className="text-charcoal" size={20} />
          </div>
          <div>
            <h1 className="text-xl font-serif text-gold font-bold">TGT</h1>
            <p className="text-xs text-warm-white/70 -mt-1">Gentlemen Times</p>
          </div>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item, index) => (
            <motion.a
              key={item.name}
              href={item.href}
              className="text-warm-white/90 hover:text-gold transition-colors duration-300 relative group"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -2 }}
            >
              {item.name}
              <motion.div
                className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-300"
                whileHover={{ width: "100%" }}
              />
            </motion.a>
          ))}
        </nav>

        <motion.div
          className="hidden md:block"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <Button className="bg-gold hover:bg-gold/90 text-charcoal px-6 py-2 hover-glow" onClick={onBookNowClick}>
            Book Now
          </Button>
        </motion.div>

        {/* Mobile Menu Button */}
        <motion.button
          className="md:hidden text-warm-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-warm-white mb-1.5 transition-all duration-300"
          />
          <motion.div
            animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="w-6 h-0.5 bg-warm-white mb-1.5 transition-all duration-300"
          />
          <motion.div
            animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-warm-white transition-all duration-300"
          />
        </motion.button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden absolute top-full left-0 right-0 bg-off-black/95 backdrop-blur-lg border-t border-gold/30"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="block text-warm-white/90 hover:text-gold transition-colors duration-300 py-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.4 }}
              >
                <Button className="bg-gold hover:bg-gold/90 text-charcoal w-full mt-4" onClick={onBookNowClick}>
                  Book Now
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

// Animated Section Component
const AnimatedSection = ({
  children,
  className = "",
  delay = 0,
}: { children: React.ReactNode; className?: string; delay?: number }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}

// Parallax Text Component
const ParallaxText = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 1000], [0, -100])

  return (
    <motion.div style={{ y }} className={className}>
      {children}
    </motion.div>
  )
}

export default function GentlemenTimes() {
  const [loading, setLoading] = useState(true)
  const [showNewStoreDialog, setShowNewStoreDialog] = useState(false)
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false)
  const [selectedLocationIndex, setSelectedLocationIndex] = useState(0) // 0 for Dubai, 1 for Sharjah

  const locations = [
    {
      name: "Dubai",
      address: "Sheikh Zayed Road, Dubai Mall, Dubai, UAE",
      phone: "+971 50 123 4567",
      whatsapp: "971501234567",
      googleMapsUrl: "https://maps.app.goo.gl/your-dubai-location", // Placeholder
    },
    {
      name: "Sharjah",
      address: "Al Majaz Waterfront, Sharjah, UAE",
      phone: "+971 50 765 4321",
      whatsapp: "971507654321",
      googleMapsUrl: "https://maps.app.goo.gl/your-sharjah-location", // Placeholder
    },
  ]

  const packages = [
    {
      name: "Executive Package",
      prices: ["AED 299", "AED 279"], // Dubai, Sharjah
      services: ["Premium Haircut", "Beard Styling", "Hot Towel Treatment", "Hair Wash & Styling"],
      popular: true,
    },
    {
      name: "Gentleman's Choice",
      prices: ["AED 199", "AED 179"],
      services: ["Classic Haircut", "Beard Trim", "Face Cleansing", "Hair Styling"],
      popular: false,
    },
    {
      name: "Royal Treatment",
      prices: ["AED 499", "AED 459"],
      services: ["Luxury Haircut", "Full Beard Service", "Premium Facial", "Keratin Treatment", "Scalp Massage"],
      popular: false,
    },
  ]

  const services = [
    { name: "Hair Cutting", icon: Scissors, description: "Professional cuts tailored to your style" },
    { name: "Premium Cutting", icon: Award, description: "Luxury cutting experience with senior stylists" },
    { name: "Beard Styling", icon: Sparkles, description: "Expert beard trimming and styling" },
    { name: "Facials", icon: Star, description: "Rejuvenating facial treatments" },
    { name: "Keratin Treatment", icon: Sparkles, description: "Hair straightening and smoothing" },
    { name: "Hair Perming", icon: Scissors, description: "Professional curling services" },
  ]

  const team = [
    { name: "Ahmed Al-Rashid", title: "Master Barber", specialty: "Classic Cuts & Beard Styling" },
    { name: "Marco Rossi", title: "Senior Stylist", specialty: "Modern Cuts & Color" },
    { name: "Hassan Mohammed", title: "Grooming Specialist", specialty: "Facials & Treatments" },
    { name: "David Chen", title: "Hair Artist", specialty: "Creative Styling" },
  ]

  const testimonials = [
    {
      name: "Omar Al-Mahmoud",
      rating: 5,
      quote: "Exceptional service and attention to detail. The best grooming experience in Dubai!",
      avatar: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "James Wilson",
      rating: 5,
      quote: "Professional staff and luxurious atmosphere. Highly recommended!",
      avatar: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Ahmed Hassan",
      rating: 5,
      quote: "Been coming here for years. Consistently excellent quality and service.",
      avatar: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Mohammed Ali",
      rating: 4,
      quote: "Great haircut and friendly staff. Will definitely be back!",
      avatar: "/placeholder.svg?height=80&width=80",
    },
  ]

  useEffect(() => {
    if (!loading) {
      const dialogTimer = setTimeout(() => {
        setShowNewStoreDialog(true)
      }, 500) // Show dialog 0.5 seconds after loading animation completes
      return () => clearTimeout(dialogTimer)
    }
  }, [loading])

  const handleBookNowClick = () => {
    setIsWhatsAppModalOpen(true)
  }

  // Ref for the packages carousel to control it from tabs
  const [packagesEmblaRef, packagesEmblaApi] = useEmblaCarousel({ align: "start", loop: false })

  const handleLocationTabClick = useCallback(
    (index: number) => {
      if (packagesEmblaApi) {
        packagesEmblaApi.scrollTo(index)
        setSelectedLocationIndex(index)
      }
    },
    [packagesEmblaApi],
  )

  useEffect(() => {
    if (packagesEmblaApi) {
      packagesEmblaApi.on("select", () => {
        setSelectedLocationIndex(packagesEmblaApi.selectedScrollSnap())
      })
    }
  }, [packagesEmblaApi])

  if (loading) {
    return <LoadingAnimation onComplete={() => setLoading(false)} />
  }

  return (
    <div className="min-h-screen luxury-gradient text-warm-white">
      <ScrollProgress />
      <FloatingElements />
      <Header onBookNowClick={handleBookNowClick} />
      <WhatsAppModal isOpen={isWhatsAppModalOpen} onClose={() => setIsWhatsAppModalOpen(false)} />
      <NewStoreDialog isOpen={showNewStoreDialog} onClose={() => setShowNewStoreDialog(false)} />
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: "url('/placeholder.svg?height=1080&width=1920')",
          }}
        />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <ParallaxText>
            <motion.h1
              className="text-5xl md:text-7xl font-serif text-gold mb-6"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}>
                {"Grooming is the "}
              </motion.span>
              <motion.span
                className="text-gradient"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                {"secret "}
              </motion.span>
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.5 }}>
                {"of real elegance."}
              </motion.span>
            </motion.h1>
          </ParallaxText>

          <motion.p
            className="text-lg md:text-xl text-warm-white/90 mb-8 leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            We at TGT are keen on fulfilling our clients' expectations on personal grooming and create a platform for
            our team of passionate barbers to explore and develop their talents. Whether you are maintaining the look of
            a corporate professional or a fashion-conscious rebel, your experience here will guarantee the luxury you
            expect and the style you desire.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <Button
              className="bg-gold hover:bg-gold/90 text-charcoal px-8 py-3 text-lg font-semibold hover-glow relative overflow-hidden group"
              onClick={handleBookNowClick}
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
              Book Now
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          whileHover={{ scale: 1.2 }}
          onClick={() => document.getElementById("offers")?.scrollIntoView({ behavior: "smooth" })}
        >
          <ChevronDown className="text-gold" size={32} />
        </motion.div>
      </section>
      {/* Stats Section */}
      <AnimatedSection className="py-20 px-4 bg-card/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <motion.div
              className="p-6"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-4xl font-bold text-gold mb-2">
                <AnimatedCounter value={500} suffix="+" />
              </div>
              <p className="text-warm-white/90">Happy Clients</p>
            </motion.div>
            <motion.div
              className="p-6"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-4xl font-bold text-gold mb-2">
                <AnimatedCounter value={5} suffix=" Years" />
              </div>
              <p className="text-warm-white/90">Experience</p>
            </motion.div>
            <motion.div
              className="p-6"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-4xl font-bold text-gold mb-2">
                <AnimatedCounter value={2} suffix=" Locations" />
              </div>
              <p className="text-warm-white/90">Dubai & Sharjah</p>
            </motion.div>
            <motion.div
              className="p-6"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-4xl font-bold text-gold mb-2">
                <AnimatedCounter value={15} suffix=" Services" />
              </div>
              <p className="text-warm-white/90">Premium Treatments</p>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>
      {/* Updates/Offers Section */}
      <AnimatedSection id="offers" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="glow-border rounded-lg p-8 text-center animate-glow relative overflow-hidden"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-gold/5 via-gold/10 to-gold/5"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />
            <Badge className="bg-gold text-charcoal mb-4 text-lg px-4 py-2 relative z-10">HAPPY HOURS OFFER</Badge>
            <h2 className="text-3xl font-serif text-gold mb-4 relative z-10">Special Discount Available</h2>
            <p className="text-warm-white/90 mb-6 text-lg relative z-10">
              Get flat 20% discount on Skeyndor premium facial treatments, best-in-line keratin (straightening), and
              hair perming (curling).
            </p>
            <p className="text-gold mb-6 font-semibold relative z-10">Only available Monday–Thursday, 11 AM – 6 PM</p>
            <p className="text-sm text-warm-white/70 mb-6 relative z-10">T&C's apply</p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="relative z-10">
              <Button
                className="bg-gold hover:bg-gold/90 text-charcoal px-8 py-3 hover-glow"
                onClick={handleBookNowClick}
              >
                Book Now
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </AnimatedSection>
      {/* Packages Section */}
      <section id="packages" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-serif text-gold mb-4">Luxury Packages</h2>
            <p className="text-warm-white/90 text-lg">Choose the perfect grooming experience</p>
            <div className="flex justify-center items-center mt-8 space-x-4">
              <Button
                className={`px-6 py-2 rounded-full transition-all duration-300 ${selectedLocationIndex === 0 ? "bg-gold text-charcoal hover:bg-gold/90" : "bg-card/50 text-warm-white/70 hover:bg-card/70"}`}
                onClick={() => handleLocationTabClick(0)}
              >
                Dubai Packages
              </Button>
              <Button
                className={`px-6 py-2 rounded-full transition-all duration-300 ${selectedLocationIndex === 1 ? "bg-gold text-charcoal hover:bg-gold/90" : "bg-card/50 text-warm-white/70 hover:bg-card/70"}`}
                onClick={() => handleLocationTabClick(1)}
              >
                Sharjah Packages
              </Button>
            </div>
          </AnimatedSection>
          <Carousel
            options={{ align: "start", loop: false }}
            className="w-full"
            emblaApi={packagesEmblaApi}
            emblaRef={packagesEmblaRef}
            withArrows={false}
            withDots={false}
          >
            {/* Dubai Packages Slide */}
            <div className="flex-[0_0_100%] grid md:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <AnimatedSection key={`dubai-${pkg.name}`} delay={index * 0.2}>
                  <Card
                    className={`bg-card/50 border-gold/30 hover-glow h-full flex flex-col ${pkg.popular ? "ring-2 ring-gold" : ""}`}
                  >
                    <CardContent className="p-8 text-center flex-grow flex flex-col">
                      {pkg.popular && <Badge className="bg-gold text-charcoal mb-4 self-center">Most Popular</Badge>}
                      <h3 className="text-2xl font-serif text-gold mb-4">{pkg.name}</h3>
                      <motion.p
                        key={pkg.prices[0]} // Key change to trigger animation on price update
                        className="text-3xl font-bold text-warm-white mb-6"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {pkg.prices[0]}
                      </motion.p>
                      <ul className="space-y-3 mb-8 flex-grow">
                        {pkg.services.map((service, i) => (
                          <li key={i} className="text-warm-white/90 flex items-center justify-center">
                            <Star className="text-gold mr-2" size={16} />
                            {service}
                          </li>
                        ))}
                      </ul>
                      <Button
                        className="bg-gold hover:bg-gold/90 text-charcoal w-full hover-glow mt-auto"
                        onClick={handleBookNowClick}
                      >
                        Book This Package
                      </Button>
                    </CardContent>
                  </Card>
                </AnimatedSection>
              ))}
            </div>

            {/* Sharjah Packages Slide */}
            <div className="flex-[0_0_100%] grid md:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <AnimatedSection key={`sharjah-${pkg.name}`} delay={index * 0.2}>
                  <Card
                    className={`bg-card/50 border-gold/30 hover-glow h-full flex flex-col ${pkg.popular ? "ring-2 ring-gold" : ""}`}
                  >
                    <CardContent className="p-8 text-center flex-grow flex flex-col">
                      {pkg.popular && <Badge className="bg-gold text-charcoal mb-4 self-center">Most Popular</Badge>}
                      <h3 className="text-2xl font-serif text-gold mb-4">{pkg.name}</h3>
                      <motion.p
                        key={pkg.prices[1]} // Key change to trigger animation on price update
                        className="text-3xl font-bold text-warm-white mb-6"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {pkg.prices[1]}
                      </motion.p>
                      <ul className="space-y-3 mb-8 flex-grow">
                        {pkg.services.map((service, i) => (
                          <li key={i} className="text-warm-white/90 flex items-center justify-center">
                            <Star className="text-gold mr-2" size={16} />
                            {service}
                          </li>
                        ))}
                      </ul>
                      <Button
                        className="bg-gold hover:bg-gold/90 text-charcoal w-full hover-glow mt-auto"
                        onClick={handleBookNowClick}
                      >
                        Book This Package
                      </Button>
                    </CardContent>
                  </Card>
                </AnimatedSection>
              ))}
            </div>
          </Carousel>
        </div>
      </section>
      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-card/20">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-serif text-gold mb-4">Our Services</h2>
            <p className="text-warm-white/90 text-lg">
              Professional grooming services tailored for the modern gentleman
            </p>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <AnimatedSection key={service.name} delay={index * 0.1}>
                <div className="text-center p-6 rounded-lg bg-card/30 border border-gold/20 hover-glow h-full flex flex-col justify-between">
                  <div>
                    <service.icon className="text-gold mx-auto mb-4" size={48} />
                    <h3 className="text-xl font-semibold text-gold mb-3">{service.name}</h3>
                  </div>
                  <p className="text-warm-white/90">{service.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      {/* Team Section */}
      <section id="team" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-serif text-gold mb-4">Meet Our Masters</h2>
            <p className="text-warm-white/90 text-lg">Expert craftsmen dedicated to your grooming excellence</p>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <AnimatedSection key={member.name} delay={index * 0.1}>
                <div className="text-center p-4 rounded-lg bg-card/30 border border-gold/20 hover-glow h-full">
                  <div className="w-40 h-40 mx-auto mb-4 rounded-full overflow-hidden border-2 border-gold/50 shadow-lg">
                    <img
                      src={`/placeholder.svg?height=200&width=200&query=professional+barber+portrait+${index + 1}`}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-gold mb-1">{member.name}</h3>
                  <p className="text-warm-white/90 mb-1">{member.title}</p>
                  <p className="text-sm text-warm-white/70">{member.specialty}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      {/* Terms & Conditions Section */}
      <AnimatedSection className="py-20 px-4 bg-card/20">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-serif text-gold mb-4">Terms & Conditions</h2>
          </AnimatedSection>
          <AnimatedSection>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="booking" className="border border-gold/30 rounded-lg px-6">
                <AccordionTrigger className="text-gold hover:text-gold/80">Booking Policy</AccordionTrigger>
                <AccordionContent className="text-warm-white/90">
                  All appointments must be booked in advance. Cancellations must be made at least 24 hours prior to the
                  scheduled appointment to avoid charges.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="payment" className="border border-gold/30 rounded-lg px-6">
                <AccordionTrigger className="text-gold hover:text-gold/80">Payment Terms</AccordionTrigger>
                <AccordionContent className="text-warm-white/90">
                  We accept cash, credit cards, and digital payments. All services must be paid in full at the time of
                  service completion.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="hygiene" className="border border-gold/30 rounded-lg px-6">
                <AccordionTrigger className="text-gold hover:text-gold/80">Health & Safety</AccordionTrigger>
                <AccordionContent className="text-warm-white/90">
                  We maintain the highest standards of hygiene and sanitation. All tools are sterilized between clients,
                  and we follow strict health protocols.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </AnimatedSection>
        </div>
      </AnimatedSection>
      {/* Locations Section */}
      <section id="locations" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-serif text-gold mb-4">Visit Us In...</h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-12">
            <AnimatedSection>
              <div className="text-center">
                <div className="mb-6">
                  <img
                    src="/placeholder.svg?height=300&width=400"
                    alt="Dubai Location"
                    className="w-full h-64 object-cover rounded-lg shadow-lg border border-gold/20"
                  />
                </div>
                <h3 className="text-2xl font-serif text-gold mb-4">Dubai</h3>
                <p className="text-warm-white/90 mb-4">{locations[0].address}</p>
                <Button
                  className="bg-gold hover:bg-gold/90 text-charcoal hover-glow"
                  onClick={() => window.open(locations[0].googleMapsUrl, "_blank")}
                >
                  <MapPin className="mr-2" size={16} />
                  Get Directions
                </Button>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="text-center">
                <div className="mb-6">
                  <img
                    src="/placeholder.svg?height=300&width=400"
                    alt="Sharjah Location"
                    className="w-full h-64 object-cover rounded-lg shadow-lg border border-gold/20"
                  />
                </div>
                <h3 className="text-2xl font-serif text-gold mb-4">Sharjah</h3>
                <p className="text-warm-white/90 mb-4">{locations[1].address}</p>
                <Button
                  className="bg-gold hover:bg-gold/90 text-charcoal hover-glow"
                  onClick={() => window.open(locations[1].googleMapsUrl, "_blank")}
                >
                  <MapPin className="mr-2" size={16} />
                  Get Directions
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-card/20">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-serif text-gold mb-4">What Our Clients Say</h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection key={testimonial.name} delay={index * 0.2}>
                <Card className="bg-card/30 p-6 rounded-lg border border-gold/20 hover-glow text-center h-full flex flex-col justify-between">
                  <div className="flex flex-col items-center">
                    <img
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-gold/50 shadow-md"
                    />
                    <div className="flex justify-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="text-gold fill-current" size={20} />
                      ))}
                    </div>
                    <p className="text-warm-white/90 mb-4 italic text-lg">"{testimonial.quote}"</p>
                  </div>
                  <p className="text-gold font-semibold mt-auto">- {testimonial.name}</p>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer id="contact" className="py-16 px-4 border-t border-gold/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-serif text-gold mb-4">THE GENTLEMEN TIMES</h3>
              <p className="text-warm-white/90 mb-4">Luxury grooming experience for the modern gentleman.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-warm-white/90">
                <li>
                  <a href="#services" className="hover:text-gold transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-gold transition-colors">
                    Packages
                  </a>
                </li>
                <li>
                  <a href="#team" className="hover:text-gold transition-colors">
                    Our Team
                  </a>
                </li>
                <li>
                  <a href="#locations" className="hover:text-gold transition-colors">
                    Locations
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="hover:text-gold transition-colors">
                    Testimonials
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gold mb-4">Contact</h4>
              <ul className="space-y-2 text-warm-white/90">
                <li className="flex items-center">
                  <Phone className="mr-2" size={16} />
                  {locations[0].phone} (Dubai)
                </li>
                <li className="flex items-center">
                  <MapPin className="mr-2" size={16} />
                  {locations[0].address}
                </li>
                <li className="flex items-center mt-4">
                  <Phone className="mr-2" size={16} />
                  {locations[1].phone} (Sharjah)
                </li>
                <li className="flex items-center">
                  <MapPin className="mr-2" size={16} />
                  {locations[1].address}
                </li>
                <li className="flex items-center mt-4">
                  <Mail className="mr-2" size={16} />
                  info@thegentlementimes.ae
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-warm-white/90 hover:text-gold transition-colors">
                  <Instagram size={24} />
                </a>
              </div>
              <div className="mt-6">
                <h5 className="text-gold mb-2">Newsletter</h5>
                <div className="flex">
                  <Input placeholder="Your email" className="bg-card/50 border-gold/30 text-warm-white" />
                  <Button className="ml-2 bg-gold hover:bg-gold/90 text-charcoal">Subscribe</Button>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gold/30 pt-8 text-center text-warm-white/70">
            <p>&copy; {new Date().getFullYear()} The Gentlemen Times. All rights reserved.</p>
          </div>
        </div>
      </footer>
      <WhatsAppFloatingButton />
    </div>
  )
}
