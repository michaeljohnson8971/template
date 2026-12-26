import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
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
  {
    title: "Design",
    items: [
      "Stakeholder engagement and management",
      "Human-centered design (ideation, synthesis, and prototyping)",
      "Community-based design research and evaluation",
      "Collaborative governance",
    ],
  },
  {
    title: "Placemaking",
    items: [
      "Participatory Land-Use Planning",
      "Adaptive Reuse Feasibility and Implementation Planning",
      "Climate Adaptation and Resilience Planning",
      "Arts and Cultural Programming and Stewardship",
      "Asset-Based Community Development Strategy",
    ],
  },
];

const methodology = [
  { step: "01", title: "Discovery & Scoping", description: "Clarify objectives, decision needs, stakeholders, constraints, and deliverables; establish the workplan and engagement approach." },
  { step: "02", title: "Research & Feasibility", description: "Integrate market, site, economic, spatial, policy, and regulatory analysis to identify needs, constraints, and feasible paths." },
  { step: "03", title: "Finance & Strategy", description: "Evaluate investment scenarios and develop financing, capital-planning, policy, or program recommendations grounded in the analysis." },
  { step: "04", title: "Engagement & Delivery", description: "Align partners through interviews, power mapping, and co-design; deliver clear findings, implementation plans, and next steps." },
];

const engagementModels = [
  { title: "Project-Based", description: "Defined engagements for feasibility studies, climate-finance strategies, capital plans, policy analysis, or program design—with clear deliverables and timelines." },
  { title: "Retainer", description: "Ongoing senior advisory for organizations coordinating capital, policy, and cross-sector initiatives as priorities evolve." },
  { title: "Advisory", description: "Focused guidance on project origination, financing options, policy and regulatory strategy, or partnership alignment." },
];

const clientTypes = [
  { category: "Public Agencies", items: ["Municipal planning and development teams", "Federal and state agencies", "Mayoral and cross-department initiatives"] },
  { category: "Financial Institutions & Capital Partners", items: ["Financial institutions", "Public-finance stakeholders", "Private and community investment partners"] },
  { category: "Universities & Policy Organizations", items: ["Universities and research centers", "Policy institutes and think tanks", "Philanthropic organizations"] },
  { category: "Developers & Community Partners", items: ["Real estate and infrastructure developers", "Community development organizations", "Neighborhood and housing organizations"] },
];

const inquiryTypes = ["General Inquiry", "Project Scoping", "Speaking Request", "Media", "Other"];
const referralSources = ["Referral", "LinkedIn", "Web Search", "Conference", "Other"];

const Services = () => {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", organization: "", inquiryType: "", referralSource: "", message: "",
  });

  useEffect(() => {
    const id = location.hash.replace("#", "");
    if (id) {
      const frame = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [location]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  // Previous webhook template retained for a future delivery connection.
  // Never place a private credential in this public frontend.
  const POWER_AUTOMATE_WEBHOOK_URL = "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.organization.trim() || !formData.message.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (!POWER_AUTOMATE_WEBHOOK_URL) {
      toast.error("Message not sent: contact delivery is not connected yet. Please email hello@dablstudio.com.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(POWER_AUTOMATE_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || null,
          organization: formData.organization,
          inquiryType: formData.inquiryType || null,
          referralSource: formData.referralSource || null,
          message: formData.message,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
      toast.success("Thank you for reaching out. We typically respond within 5–7 business days.");
      setFormData({ name: "", email: "", phone: "", organization: "", inquiryType: "", referralSource: "", message: "" });
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error("Something went wrong. Please try again or email us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses = "w-full px-4 py-[10px] bg-background border border-border text-sm text-foreground focus:outline-none focus:border-foreground transition-colors font-body";
  const labelClasses = "block text-xs font-mono uppercase tracking-[0.15em] text-muted-foreground mb-[5px]";

  return (
    <main className="pt-[70px]">
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container mx-auto px-[20px] lg:px-[27px]">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="pt-[50px] pb-[43px] lg:pt-[80px] lg:pb-[68px] lg:pr-[48px]">
              <p className="mono-label mb-[15px]">Climate, Energy & Development Advisory</p>
              <h1 className="font-display text-3xl md:text-4xl text-foreground leading-tight mb-[15px]">
                Turning Complex Challenges Into Fundable Projects
              </h1>
              <p className="text-muted-foreground text-base leading-relaxed max-w-md">
                DABL_STUDIO advises public agencies, financial institutions, universities, developers, and community organizations on climate, energy, infrastructure, and economic development. We connect policy and market research with project feasibility, capital strategy, financial analysis, and stakeholder engagement to move ideas toward fundable, community-centered investment.
              </p>
              <div className="mt-[20px]">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground underline underline-offset-8 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  See Clients' Projects
                  <ArrowRight size={14} strokeWidth={1.5} />
                </Link>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <img
                src={communityImg}
                alt="Community planning session"
                className="absolute inset-0 w-full h-full object-cover grayscale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="pt-[41px] pb-[43px] lg:pt-[54px] lg:pb-[57px] border-b border-border">
        <div className="container mx-auto px-[20px] lg:px-[27px]">
          <p className="mono-label mb-[7px]">Consulting Services</p>
          <h2 className="font-display text-2xl md:text-3xl text-foreground mb-[32px]">
            Core Capabilities
          </h2>
          <div className="grid md:grid-cols-2 gap-x-[48px] gap-y-[27px]">
            {services.map((service, i) => (
              <div key={service.title} className="border-t border-border pt-[18px]">
                <span className="mono-label">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-lg text-foreground mt-[8px] mb-[8px]">{service.title}</h3>
                <ul className="space-y-[4.5px]">
                  {service.items.map((item) => (
                    <li key={item} className="text-muted-foreground text-sm flex items-start gap-[10px]">
                      <span className="w-4 h-px bg-foreground/30 mt-2.5 shrink-0" />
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
      <section className="py-[35px] lg:py-[47px] bg-secondary border-b border-border">
        <div className="container mx-auto px-[20px] lg:px-[27px]">
          <p className="mono-label mb-[6px] text-center">Engagement</p>
          <h2 className="font-display text-2xl md:text-3xl text-foreground text-center mb-[24px]">
            How We Can Work Together
          </h2>
          <div className="grid md:grid-cols-3 gap-x-[36px] gap-y-[24px]">
            {engagementModels.map((model) => (
              <div key={model.title} className="border-t border-border pt-[12px] text-center">
                <h3 className="font-display text-lg text-foreground mt-[6px] mb-[6px]">{model.title}</h3>
                <p className="text-muted-foreground text-sm leading-snug">{model.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="pt-[26px] pb-[53px] lg:pt-[35px] lg:pb-[70px] bg-primary border-b border-border">
        <div className="container mx-auto px-[20px] lg:px-[27px]">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary-foreground/40 mb-[9px]">Approach</p>
          <h2 className="font-display text-2xl md:text-3xl text-primary-foreground mb-[40px]">
            Methodology
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-[36px] gap-y-[30px]">
            {methodology.map((step) => (
              <div key={step.step} className="border-t border-primary-foreground/15 pt-[20px]">
                <span className="font-mono text-3xl font-bold text-primary-foreground/15">
                  {step.step}
                </span>
                <h3 className="font-display text-lg text-primary-foreground mt-[9px] mb-[8px]">{step.title}</h3>
                <p className="text-primary-foreground/50 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Types */}
      <section className="pt-[19px] pb-[53px] lg:pt-[25px] lg:pb-[70px] border-b border-border">
        <div className="container mx-auto px-[20px] lg:px-[27px]">
          <p className="mono-label mb-[9px]">Who We Work With</p>
          <h2 className="font-display text-2xl md:text-3xl text-foreground mb-[40px]">
            Client Types
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-[36px] gap-y-[30px]">
            {clientTypes.map((group) => (
              <div key={group.category} className="border-t border-border pt-[18px]">
                <h3 className="font-display text-base text-foreground mb-[9px]">{group.category}</h3>
                <div className="space-y-[5px]">
                  {group.items.map((item) => (
                    <div key={item} className="flex items-center gap-[10px]">
                      <span className="w-4 h-px bg-foreground/30 shrink-0" />
                      <span className="text-muted-foreground text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-[40px] text-center">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground underline underline-offset-8 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              See Clients' Projects
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 py-[53px] lg:py-[70px] bg-secondary">
        <div className="container mx-auto px-[20px] lg:px-[27px]">
          <div className="max-w-2xl mx-auto">
            <p className="mono-label mb-[15px] text-center">Contact</p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground text-center mb-[9px]">
              Every Project Starts With a Conversation
            </h2>
            <p className="text-muted-foreground text-center text-sm mb-[5px]">
              Send a message to start a conversation, or reach out directly at{" "}
              <a href="mailto:hello@dablstudio.com" className="text-foreground hover:underline underline-offset-4">
                hello@dablstudio.com
              </a>
            </p>
            <p className="text-muted-foreground/50 text-xs text-center mb-[40px] font-mono tracking-wide">
              We typically respond within 5–7 business days.
            </p>

            <p role="status" className="text-sm text-muted-foreground mb-[20px] border-t border-border pt-[9px]">
              Contact delivery is not connected yet. Messages entered here will not be sent; please email us directly for now.
            </p>
            <form aria-label="Contact form" onSubmit={handleSubmit} className="space-y-[15px]">
              <div className="grid md:grid-cols-2 gap-x-[18px] gap-y-[15px]">
                <div>
                  <label htmlFor="name" className={labelClasses}>Full Name *</label>
                  <input id="name" type="text" required maxLength={100} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputClasses} />
                </div>
                <div>
                  <label htmlFor="email" className={labelClasses}>Email *</label>
                  <input id="email" type="email" required maxLength={255} value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClasses} />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-x-[18px] gap-y-[15px]">
                <div>
                  <label htmlFor="organization" className={labelClasses}>Organization / Entity *</label>
                  <input id="organization" type="text" required maxLength={200} value={formData.organization} onChange={(e) => setFormData({ ...formData, organization: e.target.value })} className={inputClasses} />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClasses}>Phone (optional)</label>
                  <input id="phone" type="tel" maxLength={20} value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={inputClasses} />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-x-[18px] gap-y-[15px]">
                <div>
                  <label htmlFor="inquiryType" className={labelClasses}>Inquiry Type</label>
                  <select id="inquiryType" value={formData.inquiryType} onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })} className={inputClasses}>
                    <option value="">Select one...</option>
                    {inquiryTypes.map((type) => (<option key={type} value={type}>{type}</option>))}
                  </select>
                </div>
                <div>
                  <label htmlFor="referralSource" className={labelClasses}>How did you hear about us?</label>
                  <select id="referralSource" value={formData.referralSource} onChange={(e) => setFormData({ ...formData, referralSource: e.target.value })} className={inputClasses}>
                    <option value="">Select one...</option>
                    {referralSources.map((source) => (<option key={source} value={source}>{source}</option>))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="message" className={labelClasses}>Message / Project Description *</label>
                <textarea id="message" required rows={5} maxLength={2000} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={`${inputClasses} resize-none`} />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="font-mono text-xs uppercase tracking-[0.2em] text-foreground underline underline-offset-8 py-[13px] hover:text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;
