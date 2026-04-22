const services = [
  {
    number: "01",
    title: "Premium Websites",
    price: "Rs. 6,000+",
    copy: "Modern business websites that build trust, explain your offer clearly and convert visitors into WhatsApp or call enquiries.",
    points: ["Mobile-first design", "SEO-ready pages", "Contact and WhatsApp flow"],
  },
  {
    number: "02",
    title: "Lead Generation",
    price: "Rs. 8,000+",
    copy: "Landing pages, ad creatives and conversion copy for campaigns that need real enquiries, not just views.",
    points: ["Offer positioning", "Campaign landing page", "Lead form and CTA setup"],
  },
  {
    number: "03",
    title: "WhatsApp Automation",
    price: "Rs. 6,000+",
    copy: "Fast replies, enquiry capture and follow-up flows that keep your customer conversation moving even after hours.",
    points: ["Auto replies", "Google Sheets capture", "Booking and order flows"],
  },
  {
    number: "04",
    title: "E-commerce & Apps",
    price: "Rs. 10,000+",
    copy: "Online stores and mobile app experiences for businesses ready to sell, manage bookings or operate digitally.",
    points: ["Product catalog", "Payment integration", "Admin support"],
  },
];

const targets = [
  "Hotels, resorts and homestays",
  "Restaurants, cafes and bakeries",
  "Clinics, salons and fitness studios",
  "Tutors, institutes and consultants",
  "Local shops ready for online orders",
  "Startups that need proof and launch speed",
];

const process = [
  ["Discover", "search", "We understand the business, customers, current online presence and main sales goal."],
  ["Position", "target", "We shape the offer, page structure, CTA flow and proof needed to make customers trust faster."],
  ["Build", "code", "We design and develop the site, landing page, automation or store with clean production-ready code."],
  ["Launch", "rocket", "We deploy, test mobile experience, connect contact links and support you after handover."],
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#top" aria-label="ZenPixel home">
          <span className="brandMark">ZP</span>
          <span>
            Zen<span>Pixel</span>
          </span>
        </a>
        <div className="navLinks">
          <a href="#services">Services</a>
          <a href="#work">Proof</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="navButton" href="#contact">
          Book a Call
        </a>
      </nav>

      <section id="top" className="hero">
        <div className="heroMedia" aria-hidden="true" />
        <div className="shell heroGrid">
          <div className="heroCopy">
            <p className="eyebrow">Premium digital partner for growing businesses</p>
            <h1>Websites and ads that turn attention into enquiries.</h1>
            <p className="heroText">
              ZenPixel helps brands look premium online, capture leads, automate follow-up and convert customer interest into real conversations.
            </p>
            <div className="actions">
              <a className="button primary" href="#contact">
                Start a Project
              </a>
              <a className="button ghost" href="#work">
                View Proof
              </a>
            </div>
          </div>

          <div className="heroPanel glass">
            <div className="panelTop">
              <span>Lead System</span>
              <strong>Live-ready</strong>
            </div>
            <div className="heroStats">
              <div>
                <strong>7-14</strong>
                <span>day launch options</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>WhatsApp lead capture</span>
              </div>
              <div>
                <strong>1:1</strong>
                <span>direct founder support</span>
              </div>
            </div>
            <div className="signal">
              <span />
              Premium website + landing page + automation funnel
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="shell sectionHead">
          <div>
            <p className="kicker">What ZenPixel Does</p>
            <h2>Digital systems for trust, leads and speed.</h2>
          </div>
          <p>
            Clients do not only need a website. They need a clear reason for customers to contact them. ZenPixel builds that complete path.
          </p>
        </div>

        <div className="shell serviceGrid">
          {services.map((service) => (
            <article className="serviceCard glass" key={service.title}>
              <span className="cardNumber">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <strong className="price">{service.price}</strong>
              <ul>
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section pitch">
        <div className="shell pitchGrid">
          <div className="pitchMain glass">
            <p className="kicker">Client Conversation</p>
            <h2>Do not sell code. Sell more customer enquiries.</h2>
            <p>
              The strongest message for clients is simple: ZenPixel can make their business look trustworthy, explain their offer clearly and turn online visitors into WhatsApp enquiries, calls or form leads.
            </p>
            <div className="quoteLine">
              "I help businesses turn online visitors into WhatsApp enquiries and calls."
            </div>
          </div>
          <div className="targetCard glass">
            <h3>Best clients to contact</h3>
            <div className="targetList">
              {targets.map((target) => (
                <span key={target}>{target}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="section">
        <div className="shell sectionHead">
          <div>
            <p className="kicker">Proof of Skill</p>
            <h2>Show real work when clients ask for trust.</h2>
          </div>
          <p>
            These proof links help you demonstrate that ZenPixel can ship ideas, write code and build product experiences.
          </p>
        </div>

        <div className="shell workGrid">
          <article className="workCard glass featuredWork">
            <div className="workVisual mentorVisual" role="img" aria-label="MentorAI platform visual" />
            <div className="workTag">Live Project</div>
            <h3>MentorAI</h3>
            <p>
              AI-powered developer mentoring platform for project ideas, skill validation and resume guidance.
            </p>
            <a href="https://project-mentor02.vercel.app" target="_blank" rel="noreferrer">
              Visit live project
            </a>
          </article>
          <article className="workCard glass">
            <div className="workVisual urbanVisual" role="img" aria-label="UrbanEye city intelligence visual" />
            <div className="workTag">GitHub Repo</div>
            <h3>UrbanEye</h3>
            <p>
              UrbanEye is useful proof for clients because it shows you are building product ideas beyond static websites. Present it as an active project or repository.
            </p>
            <a href="https://github.com/Osho03/UrbanEye" target="_blank" rel="noreferrer">
              View UrbanEye on GitHub
            </a>
          </article>
          <article className="workCard glass">
            <div className="workVisual customerVisual" role="img" aria-label="Future customer project visual" />
            <div className="workTag">Next Client</div>
            <h3>Your customer project</h3>
            <p>
              The goal is to add more client projects here after each delivery, so every new lead sees stronger proof.
            </p>
            <a href="#contact">Start the next build</a>
          </article>
        </div>
      </section>

      <section id="process" className="section processSection">
        <div className="shell sectionHead">
          <div>
            <p className="kicker">How It Works</p>
            <h2>A premium process that feels simple to clients.</h2>
          </div>
          <p>
            A clear process makes small business owners feel safe. They understand what happens next before they pay.
          </p>
        </div>
        <div className="shell processGrid">
          {process.map(([title, visual, copy], index) => (
            <article className="processCard glass" key={title}>
              <div className={`processVisual ${visual}`} aria-hidden="true">
                <i />
              </div>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section founderSection">
        <div className="shell founderCard glass">
          <div className="founderBadge">M</div>
          <div>
            <p className="kicker">Founder</p>
            <h2>M. Osho</h2>
            <p>
              Founder and developer at ZenPixel, building websites, automation and product experiences from Puducherry, India.
            </p>
          </div>
          <blockquote>
            "Your customer should understand your business in 10 seconds and know exactly how to contact you."
          </blockquote>
        </div>
      </section>

      <section id="contact" className="section contactSection">
        <div className="shell contactGrid">
          <div className="contactCopy glass">
            <p className="kicker">Contact ZenPixel</p>
            <h2>Ready to use this portfolio for lead generation?</h2>
            <p>
              Send this portfolio to clients as proof, then guide them toward a website, landing page, WhatsApp automation or store package.
            </p>
            <div className="contactLinks">
              <a href="mailto:zenpixel03@gmail.com?subject=Project%20Enquiry%20for%20ZenPixel">
                <span>Email</span>
                zenpixel03@gmail.com
              </a>
              <a href="https://wa.me/918778215728" target="_blank" rel="noreferrer">
                <span>WhatsApp</span>
                +91 87782 15728
              </a>
            </div>
          </div>

          <form className="leadForm glass" action="https://formsubmit.co/zenpixel03@gmail.com" method="POST">
            <input type="hidden" name="_subject" value="New ZenPixel project enquiry" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <label>
              Name
              <input name="name" placeholder="Your name" required />
            </label>
            <label>
              Business
              <input name="business" placeholder="Business name and location" />
            </label>
            <label>
              Service
              <select name="service" defaultValue="Premium Website">
                <option>Premium Website</option>
                <option>Lead Generation Landing Page</option>
                <option>WhatsApp Automation</option>
                <option>E-commerce Store</option>
                <option>Mobile App</option>
              </select>
            </label>
            <label>
              Message
              <textarea name="message" placeholder="Tell us what you want to improve." />
            </label>
            <button type="submit">Send Enquiry</button>
          </form>
        </div>
      </section>
    </main>
  );
}
