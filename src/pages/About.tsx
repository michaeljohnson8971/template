import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Award, MapPin } from "lucide-react";
import aboutProfile from "@/assets/about-profile.jpg";

const credentials = [
  {
    icon: GraduationCap,
    title: "Education",
    items: [
      "Harvard University Master of Urban Planning — Concentration in Data Analytics & Real Estate Development Finance",
      "University of Illinois at Chicago Bachelor of Arts — Urban Studies",
    ],
  },
  {
    icon: Award,
    title: "Professional Background",
    items: [
      "Economic Development & Community Investment",
      "Urban Planning, Housing & Real Estate\u00a0",
      "Research,Strategy,Social Impact & Public Sector Innovation",
      "Policy Analysis and Project Management\u00a0",
    ],
  },
  {
    icon: MapPin,
    title: "Sector Experience",
    items: [
      "Municipal Planning & Economic Development Departments",
      "Research and Policy Organizations",
      "Philanthropy & Non-profit",
      "Data Analytics, Urban Informatics and Applied Research",
    ],
  },
];

const values = [
  {
    title: "Evidence-Based Strategy",
    description:
      "Every recommendation is grounded in rigorous research and data analysis — not assumptions. We believe sound strategy starts with understanding the landscape.",
  },
  {
    title: "Community-Centered Approach",
    description:
      "Lasting economic development requires the voices and priorities of community stakeholders at every stage, from research design through implementation.",
  },
  {
    title: "Collaborative Partnerships",
    description:
      "The most impactful initiatives are built across sectors. We bring together government, philanthropy, nonprofits, and institutions to achieve shared goals.",
  },
  {
    title: "Equitable Outcomes",
    description:
      "We design strategies intentionally focused on expanding opportunity in historically underserved communities and strengthening neighborhood economies.",
  },
];

const About = () => {
  return (
    <main className="pt-[70px]">
      {/* Hero — asymmetric split */}
      <section className="min-h-[70vh] flex items-center border-b border-border">
        <div className="container mx-auto px-6 lg:px-8 py-[84px] lg:py-[112px]">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="mono-label mb-6">About</p>
              <h1 className="font-display text-4xl md:text-5xl text-foreground leading-tight mb-8">
                The Person Behind the Work
              </h1>
              <div className="space-y-6 text-muted-foreground text-base leading-relaxed max-w-md">
                <p>
                  Michael Johnson founded DABL_STUDIO to help public, private,
                  and nonprofit organizations turn complex infrastructure,
                  real estate, energy, and economic development challenges into
                  fundable, community-centered projects.
                </p>
                <p>
                  His work combines project origination, investment strategy,
                  public finance, and financial modeling with economic,
                  geospatial, and policy analysis. Michael has advised municipal
                  executives, federal agencies, universities, financial
                  institutions, developers, and community organizations, and has
                  led public-sector, housing, clean energy, and small-business
                  initiatives. His experience also includes managing a $1.5
                  million community development portfolio and coalitions of more
                  than 200 stakeholders across 30 organizations.
                </p>
              </div>
            </div>
            <div className="hidden lg:flex justify-end">
              <div className="w-4/5 aspect-[3/4] border border-border overflow-hidden">
                <img src={aboutProfile} alt="Founder portrait" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="pt-[84px] pb-[57px] lg:pt-[112px] lg:pb-[76px]">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <p className="mono-label mb-4">DABL_STUDIO</p>
              <h2 className="font-display text-2xl md:text-3xl text-foreground">
                Mission-Driven Economic Development
              </h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="space-y-6 text-muted-foreground leading-[1.9] text-base">
                <p>
                  DABL_STUDIO is a mission-driven economic development
                  consultancy with deep experience managing multi-sector
                  initiatives at the intersection of community investment,
                  public policy, and research. Our work focuses on designing
                  strategies that translate economic development analysis into
                  actionable programs that strengthen neighborhood economies and
                  expand opportunity.
                </p>
                <p>
                  From leading community investment strategies that coordinate
                  public, philanthropic, and private capital, to conducting small
                  business ecosystem research and developing strategic plans for
                  planning departments — the studio brings hands-on experience
                  to every engagement.
                </p>
                <p>
                  We believe the best economic development work happens at the
                  intersection of rigorous analysis, authentic community
                  engagement, and cross-sector collaboration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="pt-[38px] pb-[45px] lg:pt-[50px] lg:pb-[60px] bg-secondary border-t border-b border-border">
        <div className="container mx-auto px-6 lg:px-8">
          <p className="mono-label mb-4 text-center">Background</p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground text-center mb-[70px]">
            Credentials & Experience
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            {credentials.map((cred, i) => (
              <div key={cred.title} className="border-t border-border pt-[26px]">
                <span className="mono-label">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-lg text-foreground mt-4 mb-6">
                  {cred.title}
                </h3>
                <ul className="space-y-3">
                  {cred.items.map((item) => (
                    <li
                      key={item}
                      className="text-muted-foreground text-sm flex items-start gap-3"
                    >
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


      {/* CTA */}
      <section className="py-[112px] lg:py-[140px] bg-primary border-t border-border">
        <div className="container mx-auto px-6 lg:px-8 text-center max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl text-primary-foreground mb-6">
            Let's Build Something Together
          </h2>
          <p className="text-primary-foreground/50 text-sm mb-14 leading-relaxed">
            Whether you're launching a new initiative, conducting research, or
            developing a strategic plan — we'd love to hear about your work.
          </p>
          <Link
            to="/services#contact"
            className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground border-b border-primary-foreground/40 pb-1 hover:border-primary-foreground transition-colors"
          >
            Get in Touch
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default About;
