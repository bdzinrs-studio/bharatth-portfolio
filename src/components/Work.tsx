import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const workData = [
  {
    projectName: "MANRATH Realty",
    category: "New Project Launch • Landing Page",
    description: "MANRATH Realty needed a conversion-focused landing page to support the launch of their new real estate project. We designed a clear, professional landing experience focused on building trust and generating qualified enquiries.",
    stats: [
      { value: "₹5,000", label: "Landing Page Investment" },
      { value: "₹46,000", label: "Net Profit Generated" },
      { value: "820%", label: "Return on Investment (ROI)" }
    ],
    result: "An initial investment of ₹5,000 contributed to ₹46,000 in net profit — delivering an 8.2× return on the original investment.",
    focus: "",
    author: "MANOJ",
    role: "Co-Founder, MANRATH Realty",
    image: "/images/manrath.png"
  },
  {
    projectName: "Bluestone Realty",
    category: "Website Development • Local SEO • Digital Strategy",
    description: "Bluestone Realty had no established website or strong digital presence. We built their website from the ground up and implemented a focused Local SEO + Ads strategy to improve visibility and establish the brand online.",
    stats: [
      { value: "3 Months", label: "Ranked in Local Search" },
      { value: "New Website", label: "Built & Optimized" },
      { value: "SEO + Ads", label: "Visibility Strategy" }
    ],
    result: "Within 3 months, Bluestone Realty began ranking in local search results, improving the company’s online visibility, reach, and discoverability among potential customers.",
    focus: "Instead of short-term ROI, the strategy focused on building a strong digital foundation — search visibility, brand reach, credibility, and consistent publication of company information online.",
    author: "",
    role: "",
    image: "/images/bluestone.jpg"
  },
  {
    projectName: "AURAINSTITUTE",
    category: "Lead Generation Website • Course Landing Page • SEO",
    description: "Rajesh Sharma, Founder of AURAINSTITUTE, is an established coach who has trained 10,000+ students. After reviewing his existing landing page, we identified several opportunities to improve the enrollment journey, lead capture, and overall website experience.\n\nWe built a lead-capturing website + reusable course landing page system, allowing his team to efficiently launch and promote new courses.",
    stats: [
      { value: "10,000+", label: "Students Trained" },
      { value: "33.88%", label: "Growth Within 3 Months" },
      { value: "4 Months", label: "Ranked on Google" }
    ],
    result: "The new digital setup contributed to 33.88% growth within 3 months, while the lead-generation website began ranking on Google within 4 months.",
    focus: "Building a scalable digital system that supports lead generation, course enrollments, organic visibility, and future course launches.",
    author: "Rajesh Sharma",
    role: "Founder, AURAINSTITUTE",
    image: "/images/aurainstitute.jpg"
  },
  {
    projectName: "Ikigai Cafe",
    category: "Website Design & Development",
    description: "Ikigai Cafe needed a professional website within a limited budget and an aggressive timeline to establish its online presence before expanding its marketing efforts.\n\nWe designed and developed a fully responsive website and delivered the complete project within 48 hours, without compromising on quality or user experience.",
    stats: [
      { value: "48 Hours", label: "Complete Website Delivered" },
      { value: "New Online Presence", label: "Established" },
      { value: "Mobile Optimized", label: "Responsive Experience" }
    ],
    result: "The new website gave Ikigai Cafe a strong digital presence, showcased its ambience and menu visually, and helped create a memorable first impression for its target audience.",
    focus: "Fast Delivery, Online Presence & Brand Experience.",
    author: "Navya",
    role: "Founder, Ikigai Cafe",
    image: "/images/ikigai.jpg"
  },
  {
    projectName: "Bharatth Portfolio",
    category: "Personal Branding • Portfolio Website",
    description: "Bharatth wanted a visually impressive portfolio website that reflected his design capabilities through premium animations, interactions, and modern UI.\n\nWe designed and developed a highly interactive portfolio website, refining every detail through multiple revisions to match his vision and personal brand.",
    stats: [
      { value: "Interactive Experience", label: "Modern Animations" },
      { value: "Premium Portfolio", label: "Personal Branding" },
      { value: "4 Agency Opportunities", label: "Received" }
    ],
    result: "After launching the portfolio, Bharatth received opportunities from four leading design agencies. Instead of accepting those offers, he chose to pursue his own design venture.",
    focus: "Building a portfolio that leaves a strong impression on recruiters, hiring managers, founders, and potential clients.",
    author: "Bharatth",
    role: "Founder",
    image: "/images/portfolio.jpg"
  },
  {
    projectName: "Klyro",
    category: "Crypto Trading Platform • UI/UX Design",
    description: "Klyro required a complete UI/UX design system for its crypto trading platform, including high-fidelity screens and interactive prototypes that balanced usability with a premium visual experience.\n\nWe designed the complete application interface, following UX best practices, and delivered fully interactive prototypes for user flows and stakeholder validation.",
    stats: [
      { value: "Complete Product UI", label: "End-to-End Design" },
      { value: "Interactive Prototype", label: "User Flow Validation" },
      { value: "UX-Driven Interface", label: "Modern Trading Experience" }
    ],
    result: "The final design was well received by the client for its clean interface, intuitive user experience, and premium visual quality, providing a strong foundation for product development.",
    focus: "Creating a scalable, user-centric crypto trading experience with modern UI and interaction design.",
    author: "Keshav",
    role: "CEO, Klyro",
    image: "/images/klyro.jpg"
  }
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const boxes = document.getElementsByClassName("work-box");
      const workContainer = document.querySelector(".work-container");
      if (boxes.length > 0 && workContainer) {
        let totalWidth = 0;
        for (let i = 0; i < boxes.length; i++) {
          totalWidth += boxes[i].getBoundingClientRect().width;
        }
        
        const L = workContainer.getBoundingClientRect().left - 80; // work-flex has -80px margin
        
        // Calculate exact distance to scroll so the last box is visible
        translateX = L + totalWidth - window.innerWidth + 50; // 50px buffer
        
        if (translateX < 0) translateX = 0;
      }
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`, // Use actual scroll width
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Clean up (optional, good practice)
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {workData.map((work, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{work.projectName}</h4>
                    <p>{work.category}</p>
                  </div>
                </div>
                
                <div className="work-details">
                  {work.description.split('\n\n').map((para, i) => (
                    <p key={i} className="work-desc">{para}</p>
                  ))}
                  
                  <div className="work-stats">
                    {work.stats.map((stat, i) => (
                      <div key={i} className="work-stat">
                        <strong>{stat.value}</strong>
                        <span>{stat.label}</span>
                      </div>
                    ))}
                  </div>

                  {work.result && (
                    <p className="work-result">
                      <strong>Result:</strong> {work.result}
                    </p>
                  )}
                  {work.focus && (
                    <p className="work-focus">
                      <strong>Project Focus:</strong> {work.focus}
                    </p>
                  )}

                  {work.author && (
                    <div className="work-testimonial">
                      <p><strong>{work.author}</strong><br/>{work.role}</p>
                    </div>
                  )}
                </div>
              </div>
              <WorkImage image={work.image} alt={work.projectName} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
