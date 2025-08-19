// Template-enhanced component
// Generated: 2025-08-19T16:33:14.430Z
// Section: about
// Category: about
// Template ID: about-c001

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Target, 
  Users, 
  Award, 
  Globe,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Heart,
  Lightbulb
} from "lucide-react"

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Client-Centric Approach",
      description: "At Acme Consulting, we place our clients' needs at the forefront, tailoring our services to deliver maximum impact."
    },
    {
      icon: Lightbulb,
      title: "Innovative Solutions",
      description: "Our team of experts constantly pushes the boundaries, leveraging the latest industry insights and cutting-edge methodologies."
    },
    {
      icon: Heart,
      title: "Commitment to Excellence",
      description: "We are dedicated to exceeding our clients' expectations, building long-term partnerships based on trust and transparency."
    },
    {
      icon: Globe,
      title: "Global Reach, Local Impact",
      description: "With a presence in over 25 countries, we empower organizations worldwide to navigate complex challenges and achieve sustainable growth."
    }
  ]

  const stats = [
    { value: "2005", label: "Founded", icon: Award },
    { value: "500+", label: "Clients Served", icon: Users },
    { value: "99.9%", label: "Client Satisfaction", icon: TrendingUp },
    { value: "25+", label: "Countries", icon: Globe }
  ]

  const team = [
    {
      name: "John Doe",
      role: "CEO & Co-Founder",
      image: "JD",
      bio: "Seasoned executive with 20+ years of experience in strategic consulting and business transformation."
    },
    {
      name: "Jane Smith",
      role: "Chief Strategy Officer",
      image: "JS",
      bio: "Renowned expert in corporate strategy, mergers and acquisitions, and organizational design."
    },
    {
      name: "Michael Johnson",
      role: "Head of Operations",
      image: "MJ",
      bio: "Proven leader in driving operational excellence and process optimization for global enterprises."
    },
    {
      name: "Emily Chen",
      role: "Chief Innovation Officer",
      image: "EC",
      bio: "Visionary thinker and technology enthusiast, spearheading digital transformation initiatives."
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            About Acme Consulting
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Transforming Businesses Through
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Strategic Consulting
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Acme Consulting is a leading strategic advisory firm dedicated to empowering organizations of all sizes to achieve their full potential. 
            With a global presence and a team of industry-renowned experts, we deliver tailored solutions that drive sustainable growth and innovation.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Story</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Acme Consulting was founded in 2005 by a group of seasoned business leaders who recognized the need for a more strategic and holistic approach to consulting.
              </p>
              <p>
                Frustrated by the fragmented and often impersonal nature of the industry, we set out to create a firm that would truly partner with our clients, 
                leveraging our deep expertise and innovative mindset to drive transformative change.
              </p>
              <p>
                Today, Acme Consulting is a trusted advisor to over 500 organizations worldwide, helping them navigate complex challenges, 
                optimize operations, and unlock new avenues for growth and profitability.
              </p>
            </div>
            <Button className="group">
              Learn More About Our Journey
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          
          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Acme Consulting has been a true partner in our journey, helping us navigate complex challenges and unlock new avenues for growth."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">- John Doe, CEO, TechInnovations Inc.</cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="text-center border-border/50 hover:border-primary/20 transition-colors">
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Core Values</h3>
            <p className="text-muted-foreground">
              The guiding principles that shape our approach and drive our success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Meet Our Experts</h3>
            <p className="text-muted-foreground">
              The talented individuals who drive our success and deliver exceptional results for our clients.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button variant="outline" className="group">
              View Our Full Team
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "Acme Consulting has been an invaluable partner in our digital transformation journey. 
                Their strategic insights and innovative approach have helped us stay ahead of the curve and achieve remarkable results."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  JD
                </div>
                <div className="text-left">
                  <div className="font-semibold">Jane Doe</div>
                  <div className="text-sm text-muted-foreground">CIO, GlobalTech Inc.</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}