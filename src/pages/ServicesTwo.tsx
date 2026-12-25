import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Search, BarChart3, Users, Lightbulb, ArrowRight, Briefcase, RefreshCw, MessageSquare } from "lucide-react";
import communityImg from "@/assets/community-planning.jpg";

const services = [
  {
    title: "Climate Finance & Energy Transition",
    items: ["Climate adaptation and municipal finance", "Energy policy and just-transition research", "Renewable energy and green-transition analysis", "Community retrofit-financing strategies"],
  },
  {
    title: "Infrastructure, Real Estate & Capital Planning",
    items: ["Market and site feasibility", "Infrastructure and capital planning", "Public-finance and investment options", "Real estate development strategy"],
  },
  {
    title: "Economic Development & Community Investment",
    items: ["Economic development and neighborhood investment", "Small-business ecosystem analysis", "Cross-sector investment strategies", "Program and initiative design"],
  },
  {
    title: "Applied Research & Project Advisory",
    items: ["Policy and regulatory analysis", "Financial and operational modeling", "Spatial, economic, and market analysis", "Program design and implementation planning"],
  },
];

const methodology = [
  { icon: Search, step: "01", title: "Discovery & Scoping", description: "Clarify objectives, decision needs, stakeholders, constraints, and deliverables; establish the workplan and engagement approach." },
  { icon: BarChart3, step: "02", title: "Research & Feasibility", description: "Integrate market, site, economic, spatial, policy, and regulatory analysis to identify needs, constraints, and feasible paths." },
  { icon: Lightbulb, step: "03", title: "Finance & Strategy", description: "Evaluate investment scenarios and develop financing, capital-planning, policy, or program recommendations grounded in the analysis." },
  { icon: Users, step: "04", title: "Engagement & Delivery", description: "Align partners through interviews, power mapping, and co-design; deliver clear findings, implementation plans, and next steps." },
];

const engagementModels = [
  { icon: Briefcase, title: "Project-Based", description: "Defined engagements for feasibility studies, climate-finance strategies, capital plans, policy analysis, or program design—with clear deliverables and timelines." },
  { icon: RefreshCw, title: "Retainer", description: "Ongoing senior advisory for organizations coordinating capital, policy, and cross-sector initiatives as priorities evolve." },
  { icon: MessageSquare, title: "Advisory", description: "Focused guidance on project origination, financing options, policy and regulatory strategy, or partnership alignment." },
];

const clientTypes = [
  { category: "Public Agencies", items: ["Municipal planning and development teams", "Federal and state agencies", "Mayoral and cross-department initiatives"] },
  { category: "Financial Institutions & Capital Partners", items: ["Financial institutions", "Public-finance stakeholders", "Private and community investment partners"] },
  { category: "Universities & Policy Organizations", items: ["Universities and research centers", "Policy institutes and think tanks", "Philanthropic organizations"] },
  { category: "Developers & Community Partners", items: ["Real estate and infrastructure developers", "Community development organizations", "Neighborhood and housing organizations"] },
];

/**
 * CONFIGURATION:
 * Paste your Microsoft Forms or Google Forms embed URL below.
 * 
 * Microsoft Forms:
 *   1. Go to forms.office.com → open your form → Share → Embed
 *   2. Copy the src URL from the iframe code
 *   Example: "https://forms.office.com/Pages/ResponsePage.aspx?id=YOUR_FORM_ID&embed=true"
 * 
 * Google Forms:
 *   1. Go to docs.google.com/forms → open your form → Send → <> Embed
 *   2. Copy the src URL from the iframe code
 *   Example: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true"
 */
const FORM_EMBED_URL = "";

const ServicesTwo = () => {
  const location = useLocation();
  const [formLoaded, setFormLoaded] = useState(false);

  useEffect(() => {
    const id = location.hash.replace("#", "");
    if (id) {
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location]);

  const isGoogleForm = FORM_EMBED_URL.includes("docs.google.com/forms");
  const isMicrosoftForm = FORM_EMBED_URL.includes("forms.office.com") || FORM_EMBED_URL.includes("forms.microsoft.com");

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-24 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta mb-4">Climate, Energy & Development Advisory</p>
              <h1 className="font-display text-3xl md:text-4xl text-foreground leading-tight mb-4">
                Turning Complex Challenges Into Fundable Projects
              </h1>
              <p className="text-muted-foreground text-base leading-relaxed">
                DABL Studio advises public agencies, financial institutions, universities, developers, and community organizations on climate, energy, infrastructure, and economic development. We connect policy and market research with project feasibility, capital strategy, financial analysis, and stakeholder engagement to move ideas toward fundable, community-centered investment.
              </p>
            </div>
            <div className="hidden lg:block">
              <img
                src={communityImg}
                alt="Community planning session"
                className="w-full aspect-[4/3] object-cover rounded-2xl opacity-60 grayscale-[30%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-5 lg:py-6">
        <div className="container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta mb-4">Consulting Services</p>
          <h2 className="font-display text-2xl md:text-3xl text-foreground mb-10">
            Core Capabilities
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((service) => (
              <div key={service.title} className="bg-card p-4 rounded-xl shadow-card">
                <h3 className="font-display text-sm text-foreground mb-2">{service.title}</h3>
                <ul className="space-y-2">
                  {service.items.map((item) => (
                    <li key={item} className="text-muted-foreground text-xs flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-terracotta/50 mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-10 lg:py-14 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta mb-3 text-center">Engagement</p>
          <h2 className="font-display text-xl md:text-2xl text-foreground text-center mb-3">
            How We Can Work Together
          </h2>
          <p className="text-muted-foreground text-xs text-center max-w-lg mx-auto mb-7">
            Engagements are tailored to the decision, delivery needs, and scope of each project.
          </p>
          <div className="grid md:grid-cols-3 gap-3">
            {engagementModels.map((model) => (
              <div key={model.title} className="bg-background p-4 rounded-lg shadow-card text-center">
                <div className="w-8 h-8 rounded-lg bg-terracotta/10 flex items-center justify-center mx-auto mb-3">
                  <model.icon className="text-terracotta" size={14} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-sm text-foreground mb-1.5">{model.title}</h3>
                <p className="text-muted-foreground text-[10px] leading-relaxed">{model.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-14 lg:py-16 bg-primary">
        <div className="container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta mb-3">Approach</p>
          <h2 className="font-display text-xl md:text-2xl text-primary-foreground mb-8">
            Methodology
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {methodology.map((step) => (
              <div key={step.step} className="relative bg-primary-foreground/5 p-4 rounded-xl">
                <span className="font-display text-3xl font-bold text-primary-foreground/20 absolute top-2 right-3">
                  {step.step}
                </span>
                <div className="pt-4">
                  <div className="w-8 h-8 rounded-lg bg-terracotta/15 flex items-center justify-center mb-3">
                    <step.icon className="text-terracotta" size={14} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-sm text-primary-foreground mb-2">{step.title}</h3>
                  <p className="text-primary-foreground/55 text-xs leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Types */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta mb-4">Who We Work With</p>
          <h2 className="font-display text-2xl md:text-3xl text-foreground mb-10">
            Client Types
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl mb-8">
            We work across public, private, nonprofit, and academic sectors to align investment, policy, and community priorities.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {clientTypes.map((group) => (
              <div key={group.category} className="bg-card rounded-lg shadow-card p-3">
                <h3 className="font-display text-xs text-foreground mb-1.5">{group.category}</h3>
                <div className="space-y-1">
                  {group.items.map((item) => (
                    <div key={item} className="flex items-center gap-1.5">
                      <ArrowRight size={8} className="text-terracotta shrink-0" />
                      <span className="text-muted-foreground text-[10px]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-terracotta font-medium text-sm hover:underline underline-offset-4 transition-all"
            >
              See Clients' Projects
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact — Embedded Form */}
      <section id="contact" className="py-28 lg:py-36 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta mb-5 text-center">Contact</p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground text-center mb-4">
              Every Project Starts With a Conversation
            </h2>
            <p className="text-muted-foreground text-center mb-2">
              Fill out the form below to start a conversation, or reach out directly at{" "}
              <a href="mailto:hello@dablstudio.com" className="text-terracotta hover:underline underline-offset-4">
                hello@dablstudio.com
              </a>
            </p>
            <p className="text-muted-foreground/50 text-sm text-center mb-14">
              We typically respond within 5–7 business days.
            </p>

            {FORM_EMBED_URL ? (
              <div className="relative bg-background rounded-2xl shadow-card overflow-hidden">
                {!formLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background z-10">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-8 h-8 border-2 border-terracotta/30 border-t-terracotta rounded-full animate-spin" />
                      <p className="text-sm text-muted-foreground">Loading form...</p>
                    </div>
                  </div>
                )}
                <iframe
                  src={FORM_EMBED_URL}
                  title="Contact Form"
                  className="w-full border-0 rounded-2xl"
                  style={{ minHeight: isGoogleForm ? "900px" : isMicrosoftForm ? "800px" : "800px" }}
                  onLoad={() => setFormLoaded(true)}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
                />
              </div>
            ) : (
              <div className="bg-background rounded-2xl shadow-card p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-terracotta/10 flex items-center justify-center mx-auto mb-6">
                  <MessageSquare className="text-terracotta" size={24} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl text-foreground mb-3">Form Coming Soon</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-md mx-auto">
                  Our contact form is being set up. In the meantime, please reach out directly via email.
                </p>
                <a
                  href="mailto:hello@dablstudio.com"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium text-sm hover:bg-navy-light transition-all shadow-soft"
                >
                  Email Us
                  <ArrowRight size={16} />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServicesTwo;
