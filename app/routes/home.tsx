import React from 'react';
import { NavLink, Routes, Route, Outlet } from 'react-router-dom';
import { CalendarDays, Clock, MessageCircle, Phone } from './icons';

type Flavor = {
  name: string;
  description: string;
  tag: string;
};

type UpdateItem = {
  title: string;
  detail: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

type FAQ = {
  question: string;
  answer: string;
};

const seasonalFlavors: Flavor[] = [
  {
    name: 'Toasted Coconut Crunch',
    description: 'Creamy coconut yogurt topped with caramelized coconut chips.',
    tag: 'Limited',
  },
  {
    name: 'Berry Burst',
    description: 'Strawberry, raspberry, and blueberry swirls in every cup.',
    tag: 'Popular',
  },
  {
    name: 'Matcha Honey',
    description: 'Earthy matcha balanced with a drizzle of local honey.',
    tag: 'New',
  },
];

const updates: UpdateItem[] = [
  {
    title: 'Holiday Hours',
    detail: 'Open 10am – 6pm on December 24. Closed December 25.',
    icon: CalendarDays,
  },
  {
    title: 'New Toppings Bar',
    detail: 'Try handmade mochi bites, dark chocolate pearls, and citrus zest.',
    icon: MessageCircle,
  },
  {
    title: 'Community Night',
    detail: 'Every Friday after 6pm: buy-one-get-one 50% off on parfaits.',
    icon: Clock,
  },
];

const faqs: FAQ[] = [
  {
    question: 'Do you offer dairy-free options?',
    answer: 'Yes! We rotate oat-milk flavors and fruit sorbets every week.',
  },
  {
    question: 'Can I place a catering order?',
    answer: 'Absolutely—send the event date, guest count, and budget.',
  },
  {
    question: 'Is there parking nearby?',
    answer: 'Street parking on Market Street plus a public garage one block west.',
  },
];

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <header className="section-header">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p className="muted">{description}</p>}
    </header>
  );
}

type CardProps = {
  title: string;
  detail: string;
  Icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

function Card({ title, detail, Icon }: CardProps) {
  return (
    <article className="card">
      {Icon && (
        <div className="icon-circle">
          <Icon />
        </div>
      )}
      <div>
        <h3>{title}</h3>
        <p className="muted">{detail}</p>
      </div>
    </article>
  );
}

function Layout() {
  return (
    <div className="page">
      <nav className="topbar">
        <span className="brand">Yoyo Yogurt Cafe</span>
        <div className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/hours">Hours</NavLink>
          <NavLink to="/flavors">Flavors</NavLink>
          <NavLink to="/updates">Updates</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div>
          <p className="brand">Yoyo Yogurt Cafe</p>
          <p className="muted">Small-batch frozen yogurt, made fresh daily.</p>
        </div>
        <div className="footer-actions">
          <NavLink className="button ghost" to="/updates">
            Weekly updates
          </NavLink>
          <NavLink className="button primary" to="/contact">
            Contact us
          </NavLink>
        </div>
      </footer>
    </div>
  );
}

function HomePage() {
  return (
    <section className="hero">
      <div>
        <p className="eyebrow">Fresh. Seasonal. Fun.</p>
        <h1>Frozen yogurt made for sharing.</h1>
        <p className="muted">
          A simple home for hours, flavors, and community updates. Use the menu above to hop to the
          details you need.
        </p>
        <div className="hero-actions">
          <NavLink className="button primary" to="/contact">
            Ask about catering
          </NavLink>
          <NavLink className="button ghost" to="/flavors">
            See today&apos;s flavors
          </NavLink>
        </div>
      </div>
      <div className="hero-card">
        <h3>Today&apos;s Highlights</h3>
        <ul>
          <li>
            <span>Hours</span>
            <strong>10am – 9pm</strong>
          </li>
          <li>
            <span>Location</span>
            <strong>124 Market Street</strong>
          </li>
          <li>
            <span>Phone</span>
            <strong>(415) 555-0147</strong>
          </li>
        </ul>
        <p className="muted">Ask for a sample of our weekly feature flavor!</p>
      </div>
    </section>
  );
}

function HoursPage() {
  return (
    <section className="grid two">
      <div className="panel">
        <SectionHeader
          eyebrow="Visit"
          title="Cafe hours"
          description="Open daily for cups, cones, parfaits, and take-home pints."
        />
        <div className="hours">
          <div>
            <p className="muted">Monday – Thursday</p>
            <p className="hours-time">10:00am – 9:00pm</p>
          </div>
          <div>
            <p className="muted">Friday – Saturday</p>
            <p className="hours-time">10:00am – 10:00pm</p>
          </div>
          <div>
            <p className="muted">Sunday</p>
            <p className="hours-time">11:00am – 8:00pm</p>
          </div>
          <div className="note">
            <Clock />
            <p>Check updates for holiday hours and early closures.</p>
          </div>
        </div>
      </div>
      <div className="panel">
        <SectionHeader
          eyebrow="Find us"
          title="Neighborhood details"
          description="124 Market Street, corner of Elm & Market."
        />
        <ul className="list">
          <li>
            <span className="muted">Parking</span>
            <strong>Garage entrance on Elm Street</strong>
          </li>
          <li>
            <span className="muted">Transit</span>
            <strong>Bus lines 6, 21, and 33 stop within 2 blocks</strong>
          </li>
          <li>
            <span className="muted">Accessibility</span>
            <strong>Wheelchair accessible entrance and seating</strong>
          </li>
        </ul>
      </div>
    </section>
  );
}

function FlavorsPage() {
  return (
    <section className="panel">
      <SectionHeader
        eyebrow="Menu"
        title="Seasonal flavors"
        description="Crafted in small batches and rotated weekly."
      />
      <div className="cards three">
        {seasonalFlavors.map((flavor) => (
          <article key={flavor.name} className="flavor-card">
            <div className="flavor-tag">{flavor.tag}</div>
            <h3>{flavor.name}</h3>
            <p className="muted">{flavor.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function UpdatesPage() {
  return (
    <section className="panel">
      <SectionHeader
        eyebrow="News"
        title="Cafe updates"
        description="Hours, events, and new toppings—updated weekly."
      />
      <div className="cards three">
        {updates.map((item) => (
          <Card key={item.title} title={item.title} detail={item.detail} Icon={item.icon} />
        ))}
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="grid two">
      <div className="panel">
        <SectionHeader
          eyebrow="Questions"
          title="Ask the Yoyo team"
          description="Send us your inquiry and we&apos;ll respond within one business day."
        />
        <form className="form">
          <label>
            <span>Name</span>
            <input type="text" placeholder="Your name" />
          </label>
          <label>
            <span>Email</span>
            <input type="email" placeholder="you@example.com" />
          </label>
          <label>
            <span>Topic</span>
            <select>
              <option>General question</option>
              <option>Flavor request</option>
              <option>Catering</option>
              <option>Partnership</option>
            </select>
          </label>
          <label>
            <span>Message</span>
            <textarea rows="4" placeholder="How can we help?" />
          </label>
          <button type="button" className="button primary">
            Send message
          </button>
        </form>
      </div>

      <div className="panel">
        <SectionHeader
          eyebrow="Quick answers"
          title="FAQ"
          description="A few common questions from our guests."
        />
        <ul className="faq-list">
          {faqs.map((item) => (
            <li key={item.question}>
              <h3>{item.question}</h3>
              <p className="muted">{item.answer}</p>
            </li>
          ))}
        </ul>
        <div className="contact-card">
          <Phone />
          <div>
            <p className="muted">Prefer to call?</p>
            <strong>(415) 555-0147</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="hours" element={<HoursPage />} />
        <Route path="flavors" element={<FlavorsPage />} />
        <Route path="updates" element={<UpdatesPage />} />
        <Route path="contact" element={<ContactPage />} />
      </Route>
    </Routes>
  );
}

export default App;