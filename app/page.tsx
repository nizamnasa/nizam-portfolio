"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Download, Send, Mail, Phone, MapPin, Menu, X } from "lucide-react"

export default function Home() {
  const { toast } = useToast()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "work", "contact"]

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // In a real implementation, you would send this data to your backend
      // For now, we'll simulate a successful submission
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      })

      // Reset form
      setName("")
      setEmail("")
      setMessage("")
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Your message couldn't be sent. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen flex flex-col dark">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold gradient-text">
            Muhammad Nizam
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("home")}
              className={`text-sm font-medium transition-colors hover:text-primary ${activeSection === "home" ? "text-primary" : "text-muted-foreground"}`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className={`text-sm font-medium transition-colors hover:text-primary ${activeSection === "about" ? "text-primary" : "text-muted-foreground"}`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("work")}
              className={`text-sm font-medium transition-colors hover:text-primary ${activeSection === "work" ? "text-primary" : "text-muted-foreground"}`}
            >
              Experience
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className={`text-sm font-medium transition-colors hover:text-primary ${activeSection === "contact" ? "text-primary" : "text-muted-foreground"}`}
            >
              Contact
            </button>
            <Button asChild size="sm">
              <a href="/resume.pdf" download>
                <Download className="mr-2 h-4 w-4" />
                Resume
              </a>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute w-full bg-background border-b border-border py-4 px-4 flex flex-col space-y-4">
            <button onClick={() => scrollToSection("home")} className="text-sm font-medium py-2 hover:text-primary">
              Home
            </button>
            <button onClick={() => scrollToSection("about")} className="text-sm font-medium py-2 hover:text-primary">
              About
            </button>
            <button onClick={() => scrollToSection("work")} className="text-sm font-medium py-2 hover:text-primary">
              Experience
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-sm font-medium py-2 hover:text-primary">
              Contact
            </button>
            <Button asChild size="sm" className="w-full">
              <a href="/resume.pdf" download>
                <Download className="mr-2 h-4 w-4" />
                Resume
              </a>
            </Button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
              <div className="flex-1 space-y-6">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  Hi, I'm <span className="gradient-text">Muhammad Nizam</span>
                </h1>
                <h2 className="text-2xl md:text-3xl font-medium text-muted-foreground">
                  Assistant Project Manager
                </h2>
                <p className="text-lg text-muted-foreground max-w-xl">
                  Proactive and results-driven ELV specialist with over 8 years of hands-on experience in smart building
                  automation, security systems, and fiber optic infrastructure. Adept at leading cross-functional teams,
                  coordinating with contractors, and ensuring project completion within timeline and budget.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <Button onClick={() => scrollToSection("about")}>Learn More About Me</Button>
                  <Button variant="outline" onClick={() => scrollToSection("contact")}>
                    Get In Touch
                  </Button>
                </div>
              </div>
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/20">
                <Image src="/professional-headshot-of-malaysian-engineer.jpg" alt="Muhammad Nizam" fill className="object-cover" priority />
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">About Me</h2>

              <div className="space-y-6">
                <p className="text-lg">
                  I'm a proactive and results-driven ELV specialist with over 8 years of hands-on experience in smart
                  building automation, security systems, and fiber optic infrastructure. Skilled in Microsoft Project,
                  AutoCAD, and claim/documentation handling. Known for being a team-oriented, challenge-loving
                  professional who takes initiative and thrives in high-pressure environments.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="gradient-border p-6 bg-card">
                    <h3 className="text-xl font-semibold mb-4">Current Role</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium">Assistant Manager - Project</h4>
                        <p className="text-sm text-muted-foreground">
                          Huacomm Telecommunications Engineering (M) Sdn Bhd | 2022 - Present
                        </p>
                        <ul className="list-disc list-inside text-sm mt-2 text-muted-foreground">
                          <li>Full tendering cycle and technical proposal preparation</li>
                          <li>ELV system design (CCTV, access control, PA/BGM, BAS)</li>
                          <li>Budget management and resource optimization</li>
                          <li>Project documentation and claim submissions</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="gradient-border p-6 bg-card">
                    <h3 className="text-xl font-semibold mb-4">Skills & Education</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium">Technical Skills</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Microsoft Office, Microsoft Project, AutoCAD, Web Development (Laravel, PHP)
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium">Soft Skills</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Problem-solving, Workload Management, Multitasking & Organization
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium">Education</h4>
                        <p className="text-sm text-muted-foreground">
                          Bachelor Network & Security With Honours - UTM (2025)
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Diploma Computer Engineering - JMTI (2012 - 2016)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center pt-6">
                  <Button asChild>
                    <a href="/resume.pdf" download>
                      <Download className="mr-2 h-4 w-4" />
                      Download Full Resume
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work Experience Section */}
        <section id="work" className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-12 text-center">Professional Experience</h2>

              <div className="space-y-8">
                {/* Current Role */}
                <div className="gradient-border p-6 bg-card">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold">Assistant Manager - Project</h3>
                      <p className="text-primary font-medium">Huacomm Telecommunications Engineering (M) Sdn Bhd</p>
                    </div>
                    <span className="text-sm text-muted-foreground">2022 - Present</span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>
                      Manage project plans development, defining scope, goals, deliverables, timelines, and resource allocation
                    </li>
                    <li>Actively involved in full tendering cycle including technical proposals and compliance</li>
                    <li>Developed detailed ELV system designs - CCTV, access control, structured cabling, PA/BGM, and building automation</li>
                    <li>Produced accurate BOQs, system schematics, cable schedules, and technical submissions</li>
                    <li>Budget management tracking expenses and identifying potential cost overruns</li>
                  </ul>

                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Key Projects:</h4>
                    <div className="grid md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                      <div>• Parkland By The River, Permas Jaya - ELV & Security (Ongoing)</div>
                      <div>• Garden Hotel (St. Giles) - ELV, Security & Network (Ongoing)</div>
                      <div>• GENTING Resort World - Upgrading Floor Network (Ongoing)</div>
                      <div>• IOI Properties Hotel Group - Upgrading Network to GPNS (Completed)</div>
                      <div>• KLCC (KFM Holdings) - Upgrading Automation Building System (Completed)</div>
                      <div>• INDIGO HOTEL, KL - ELV & Security Services (Completed)</div>
                    </div>
                  </div>
                </div>

                {/* Previous Roles */}
                <div className="gradient-border p-6 bg-card">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold">Site Supervisor / Site Safety Supervisor</h3>
                      <p className="text-primary font-medium">Sunway Digital Wave (SDW)</p>
                    </div>
                    <span className="text-sm text-muted-foreground">2017 - 2022</span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Supervised day-to-day operations to meet performance, quality and service expectations</li>
                    <li>Led testing & commissioning team for Building Automation Systems and ELV systems</li>
                    <li>Coordinated teams of supervisors and contractors towards project completion</li>
                    <li>Managed subcontractors effectively, monitoring performance and ensuring alignment with project goals</li>
                  </ul>
                </div>

                <div className="gradient-border p-6 bg-card">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold">Senior Site Supervisor</h3>
                      <p className="text-primary font-medium">Montstone Sdn. Bhd</p>
                    </div>
                    <span className="text-sm text-muted-foreground">2016 - 2017</span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Led and drove projects for marble installation</li>
                    <li>Supported company reputation for excellence in quality control through meticulous attention to detail</li>
                    <li>Improved subcontractor relationships by negotiating favorable terms and resolving disputes</li>
                    <li>Led team of junior supervisors, providing mentorship and support</li>
                  </ul>
                </div>

                <div className="gradient-border p-6 bg-card">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold">Site Supervisor</h3>
                      <p className="text-primary font-medium">Bumi Nada Setia Sdn Bhd</p>
                    </div>
                    <span className="text-sm text-muted-foreground">2014 - 2014</span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Led and drove projects for ELV system installation</li>
                    <li>Experienced in testing & commissioning for ELV systems</li>
                    <li>Supervised material usage and contractor man-hours to keep projects in budget</li>
                  </ul>
                </div>

                <div className="gradient-border p-6 bg-card">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold">On-job Training</h3>
                      <p className="text-primary font-medium">MOSTI (Fiber@Home Sdn. Bhd)</p>
                    </div>
                    <span className="text-sm text-muted-foreground">2013</span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Installed overhead and underground fiber cable</li>
                    <li>Experienced in splicing and testing fiber cable</li>
                  </ul>
                </div>
              </div>

              {/* Certifications */}
              <div className="mt-12">
                <h3 className="text-2xl font-bold mb-6 text-center">Certifications & Training</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-lg bg-card border border-border">
                    <h4 className="font-semibold mb-2">Safety & Health</h4>
                    <p className="text-sm text-muted-foreground">
                      Safety and Health Officer Course - CIESH Academy
                    </p>
                    <p className="text-sm text-muted-foreground">
                      First Aider - CIESH Academy
                    </p>
                  </div>
                  <div className="p-6 rounded-lg bg-card border border-border">
                    <h4 className="font-semibold mb-2">Technical Certifications</h4>
                    <p className="text-sm text-muted-foreground">
                      Ultrasonic Tester Plastering - CIDB
                    </p>
                    <p className="text-sm text-muted-foreground">
                      TM CERTIFICATE 2(c) - Rangkaian
                    </p>
                    <p className="text-sm text-muted-foreground">
                      R&M Certified Installer
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">Get In Touch</h2>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 mr-3 text-primary" />
                      <a href="mailto:mnizam.anas@gmail.com" className="text-muted-foreground hover:text-primary">
                        mnizam.anas@gmail.com
                      </a>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-5 w-5 mr-3 text-primary" />
                      <a href="tel:+60197707754" className="text-muted-foreground hover:text-primary">
                        +60 19 770 7754
                      </a>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-5 w-5 mr-3 text-primary" />
                      <span className="text-muted-foreground">
                        Bandar Manjalara, Kepong, Kuala Lumpur
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold mt-8 mb-6">Languages</h3>
                  <div className="flex space-x-4">
                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">English</span>
                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">Spanish</span>
                  </div>

                  <h3 className="text-xl font-semibold mt-8 mb-6">Connect With Me</h3>
                  <div className="flex space-x-4">
                    <Button asChild variant="outline" size="icon">
                      <a href="mailto:mnizam.anas@gmail.com" aria-label="Email">
                        <Mail className="h-5 w-5" />
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="icon">
                      <a href="tel:+60197707754" aria-label="Phone">
                        <Phone className="h-5 w-5" />
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="gradient-border p-6 bg-card">
                  <h3 className="text-xl font-semibold mb-6">Send Me a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-1">
                        Name
                      </label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-1">
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your email"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-1">
                        Message
                      </label>
                      <Textarea
                        id="message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Your message"
                        rows={4}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <span className="flex items-center">
                          <svg
                            className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center">
                          <Send className="mr-2 h-4 w-4" />
                          Send Message
                        </span>
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Muhammad Nizam Bin Ahmad Nasaruddin. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="mailto:mnizam.anas@gmail.com" className="text-muted-foreground hover:text-primary">
                Email
              </a>
              <a href="tel:+60197707754" className="text-muted-foreground hover:text-primary">
                Phone
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
