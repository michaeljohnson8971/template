import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import heroCityscape from "@/assets/hero-cityscape.jpg";

const experiences = [
  {
    portfolioSlug: "climate-adaptation-finance-green-industrial-policy",
    title: "Climate Financing & Capital Strategy Research",
    description: "Conducted climate-finance research and advisory for New England public-sector work, examining municipal financing constraints and translating research into investment and industrial-policy recommendations.",
  },
  {
    portfolioSlug: "citywide-small-business-support-digital-services-initiative",
    title: "Chicago Small Business Ecosystem & Citywide Dashboard",
    description: "Led Chicago small-business ecosystem and corridor initiatives, directing research that informed a citywide business dashboard and coordinated partners across sectors.",
  },
  {
    portfolioSlug: "buffalo-mayor-s-office-wealth-building-initiative",
    title: "Buffalo Citywide Wealth-Building & Economic Resilience Initiative",
    description: "Advised Buffalo's mayoral office on a citywide agenda to address wealth inequality, coordinating cross-department planning and advancing wealth-building policy and pilot initiatives.",
  },
  {
    portfolioSlug: "national-green-transition-landscape-study",
    title: "Just Transition & Green Industrial Policy Analysis",
    description: "Conducted a national landscape analysis of labor and economic policies related to the green transition, synthesizing policy, labor-market, and industry research to identify replicable models and strategic opportunities.",
  },
  {
    portfolioSlug: "neighborhood-investment-quality-of-life-initiative",
    title: "Englewood Neighborhood Investment & Development Plan",
    description: "Managed a $1.5M neighborhood development portfolio and cross-sector partnerships, updating a five-year plan and aligning public and philanthropic investment around community priorities.",
  },
];

const Home = () => {
  return (
    <main>
      {/* Hero — asymmetric split inspired by re-designstudio */}
      <section className="relative min-h-screen flex">
        {/* Left: Image */}
        <div className="hidden lg:block lg:w-1/2 relative">
          <img
            src={heroCityscape}
            alt="Chicago skyline from Montrose Harbor — photo by John Picken, CC BY 2.0"
            className="absolute inset-0 w-full h-full object-cover grayscale"
          />
        </div>
        {/* Right: Content */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 lg:px-20 py-[112px] lg:py-0">
          <div className="max-w-lg">
            <p className="mono-label mb-8 animate-fade-up">Economic Development Consultancy</p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-[3.2rem] text-foreground leading-[1.15] animate-fade-up animation-delay-200 text-balance">
              Building Stronger Local Economies Through Strategy, Research & Community Investment
            </h1>
            <p className="mt-8 text-base text-muted-foreground leading-relaxed max-w-md animate-fade-up animation-delay-400">
              Working with cities, nonprofits, and institutions to design initiatives that expand opportunity and strengthen local economies.
            </p>
            <div className="mt-12 flex flex-wrap gap-6 animate-fade-up animation-delay-600">
              <Link
                to="/services#contact"
                className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-foreground border-b border-foreground pb-1 hover:text-muted-foreground hover:border-muted-foreground transition-colors"
              >
                Get in Touch
                <ArrowRight size={14} strokeWidth={1.5} />
              </Link>
              <Link
                to="/services#services"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
        {/* Mobile hero image */}
        <div className="lg:hidden absolute inset-0 -z-10">
          <img
            src={heroCityscape}
            alt="Chicago skyline"
            className="w-full h-full object-cover grayscale opacity-15"
          />
        </div>
      </section>

      {/* Selected Experience */}
      <section className="py-[84px] lg:py-[112px] border-t border-border">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-[70px]">
            <div>
              <p className="mono-label mb-4">Applied Experience</p>
              <h2 className="font-display text-3xl md:text-4xl text-foreground">
                Selected Work
              </h2>
            </div>
            <Link to="/portfolio#climate-adaptation-finance-green-industrial-policy" className="hidden md:inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors">
              View All
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
          <div className="space-y-0">
            {experiences.map((exp, i) => (
              <Link
                key={exp.portfolioSlug}
                to={`/portfolio#${exp.portfolioSlug}`}
                className="group block border-t border-border py-10 hover:bg-secondary/50 transition-colors px-2 -mx-2"
              >
                <div className="grid md:grid-cols-12 gap-6 items-start">
                  <span className="mono-label md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-display text-xl md:text-2xl text-foreground md:col-span-4 group-hover:translate-x-2 transition-transform">
                    {exp.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed md:col-span-6">
                    {exp.description}
                  </p>
                  <div className="md:col-span-1 flex justify-end">
                    <ArrowRight size={16} strokeWidth={1.5} className="text-muted-foreground group-hover:text-foreground transition-colors" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <Link to="/portfolio#climate-adaptation-finance-green-industrial-policy" className="md:hidden mt-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors">
            View All Work
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-[112px] lg:py-[140px] bg-primary border-t border-border">
        <div className="container mx-auto px-6 lg:px-8 text-center max-w-2xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary-foreground/40 mb-8">
            Let's Connect
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-primary-foreground mb-6">
            Every Project Starts With a Conversation
          </h2>
          <p className="text-primary-foreground/50 text-sm mb-4 leading-relaxed">
            If you are developing an initiative, conducting research, or exploring a new economic development strategy, we welcome the opportunity to collaborate.
          </p>
          <p className="text-primary-foreground/30 text-xs mb-14 font-mono tracking-wide">
            We typically respond within 5–7 business days.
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

export default Home;
