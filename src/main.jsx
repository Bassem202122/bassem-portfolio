import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Github,
  Globe2,
  Layers3,
  Mail,
  Menu,
  Palette,
  Sparkles,
  X,
  Zap,
  GraduationCap,
  Users,
  BookOpen,
  ChartNoAxesCombined,
  CreditCard,
  ShieldCheck,
  Languages,
  Sun,
  Moon,
} from "lucide-react";
import "./style.css";

const content = {
  en: {
    nav: ["About", "Skills", "Projects", "Journey", "Contact"],
    availability: "AVAILABLE FOR CREATIVE PROJECTS",
    title: (
      <>
        Building digital
        <br />
        <span>experiences that</span>
        <br />
        make an impact.
      </>
    ),
    intro:
      "I'm Bassem — a Front-End & UI Developer focused on crafting modern, responsive, and engaging web experiences.",
    work: "Explore my work",
    contact: "Let's talk",
    location: "Working globally",
    aboutTag: "A LITTLE ABOUT ME",
    aboutTitle: "Code meets thoughtful design.",
    about:
      "I enjoy turning ideas into useful digital products. I build responsive interfaces, bring designs to life with code, and connect front-end experiences to APIs. I keep learning and improving through hands-on projects.",
    focus: "WHAT I FOCUS ON",
    focusItems: [
      "Responsive interfaces",
      "Clear user experiences",
      "Useful web applications",
    ],
    skillsTag: "MY TOOLKIT",
    skillsTitle: "Tools I build with.",
    skillsDesc: "A practical toolkit shaped by the projects I've worked on.",
    groups: ["FRONT-END", "BACK-END & DATA", "WORKFLOW"],
    projectsTag: "SELECTED WORK",
    projectsTitle: "A closer look at what I build.",
    projectsDesc:
      "Personal projects exploring interfaces, functionality, and real-world product ideas.",
    featured: "FEATURED PROJECT",
    schoolDesc:
      "A school management SaaS concept designed to bring everyday school operations into one organized platform.",
    schoolStatus: "Front-end complete · Back-end in progress",
    features: [
      "Student and teacher management",
      "Classes, attendance, and grades",
      "Fees and payment tracking",
      "Dashboard, roles, and bilingual interface",
    ],
    live: "Live preview",
    source: "Source code",
    more: "MORE PROJECTS",
    moreDesc:
      "Other smaller personal projects will be added here as they are polished and ready to showcase.",
    journeyTag: "MY JOURNEY",
    journeyTitle: "Learning by building.",
    journeyDesc:
      "Curiosity, consistent practice, and the challenge of turning ideas into working products keep me moving forward.",
    journey: [
      [
        "Started learning web development",
        "Built my foundations through a course and hands-on practice.",
      ],
      [
        "Expanded into React",
        "Started creating reusable components and interactive interfaces.",
      ],
      [
        "Building SchoolOS",
        "Working on a larger product with a React front end and a Node.js and database-backed architecture.",
      ],
    ],
    contactTag: "HAVE A PROJECT IN MIND?",
    contactTitle: "Let's build something meaningful.",
    contactDesc:
      "Have an idea, a question, or a project in mind? Send me a message and let's start a conversation.",
    name: "Your name",
    email: "Your email",
    message: "Tell me about your project",
    send: "Prepare email",
    formNote: "This form opens your email app with a pre-filled message.",
    emailMe: "Email me",
    github: "GitHub profile",
    footer: "Designed and built with curiosity.",
    top: "Back to top",
    switch: "العربية",
    role: "Front-End & UI Developer",
  },

  ar: {
    nav: ["نبذة عني", "المهارات", "المشاريع", "رحلتي", "تواصل"],
    availability: "متاح للمشاريع الإبداعية",
    title: (
      <>
        أبني تجارب
        <br />
        <span>رقمية عصرية</span>
        <br />
        تترك أثرًا.
      </>
    ),
    intro:
      "أنا باسم، مطور واجهات أمامية ومصمم UI، أهتم ببناء تجارب ويب حديثة ومتجاوبة وسهلة الاستخدام.",
    work: "استكشف أعمالي",
    contact: "تواصل معي",
    location: "أعمل مع العالم",
    aboutTag: "نبذة بسيطة عني",
    aboutTitle: "حيث تلتقي البرمجة بالتصميم.",
    about:
      "أحب تحويل الأفكار إلى منتجات رقمية مفيدة. أطور واجهات متجاوبة، وأنفذ التصميمات بالكود، وأربط الواجهات الأمامية بالـ APIs. أواصل التعلم والتطور من خلال المشاريع العملية.",
    focus: "مجالات تركيزي",
    focusItems: ["واجهات متجاوبة", "تجربة مستخدم واضحة", "تطبيقات ويب مفيدة"],
    skillsTag: "أدواتي",
    skillsTitle: "التقنيات التي أبني بها.",
    skillsDesc: "مجموعة عملية من التقنيات التي استخدمتها في مشاريعي.",
    groups: ["تطوير الواجهات", "الخلفية والبيانات", "سير العمل"],
    projectsTag: "أعمال مختارة",
    projectsTitle: "نظرة أقرب على ما أبنيه.",
    projectsDesc:
      "مشاريع شخصية أستكشف من خلالها التصميم والوظائف والأفكار العملية.",
    featured: "المشروع الأبرز",
    schoolDesc:
      "فكرة نظام SaaS لإدارة المدارس، يجمع العمليات المدرسية اليومية داخل منصة واحدة منظمة.",
    schoolStatus: "الواجهة الأمامية مكتملة · الخلفية قيد التطوير",
    features: [
      "إدارة الطلاب والمعلمين",
      "الفصول والحضور والدرجات",
      "متابعة الرسوم والمدفوعات",
      "لوحة تحكم وصلاحيات وواجهة ثنائية اللغة",
    ],
    live: "معاينة الموقع",
    source: "الكود المصدري",
    more: "مشاريع أخرى",
    moreDesc: "ستتم إضافة بقية المشاريع الشخصية الصغيرة هنا بعد تجهيزها للعرض.",
    journeyTag: "رحلتي",
    journeyTitle: "أتعلّم من خلال البناء.",
    journeyDesc:
      "تقودني الرغبة في التعلم والتطبيق المستمر وتحويل الأفكار إلى منتجات تعمل.",
    journey: [
      [
        "بدأت تعلم تطوير الويب",
        "بنيت الأساسيات من خلال كورس منظم والتطبيق العملي.",
      ],
      [
        "التوسع في React",
        "بدأت في بناء مكونات قابلة لإعادة الاستخدام وواجهات تفاعلية.",
      ],
      [
        "بناء SchoolOS",
        "أعمل على منتج أكبر يجمع واجهة React مع بنية خلفية باستخدام Node.js وقاعدة بيانات.",
      ],
    ],
    contactTag: "لديك فكرة مشروع؟",
    contactTitle: "لنبنِ شيئًا له قيمة.",
    contactDesc: "لديك فكرة أو سؤال أو مشروع؟ أرسل لي رسالة ولنبدأ الحديث.",
    name: "اسمك",
    email: "بريدك الإلكتروني",
    message: "حدثني عن مشروعك",
    send: "تجهيز الرسالة",
    formNote: "هذا النموذج يفتح تطبيق البريد برسالة مجهزة مسبقًا.",
    emailMe: "راسلني",
    github: "حساب GitHub",
    footer: "صُنع بالشغف والفضول.",
    top: "العودة للأعلى",
    switch: "English",
    role: "مطور Front-End وواجهات UI",
  },
};

const skills = [
  { name: "HTML5", group: 0, mark: "5" },
  { name: "CSS3", group: 0, mark: "3" },
  { name: "JavaScript", group: 0, mark: "JS" },
  { name: "React", group: 0, mark: "R" },
  { name: "Tailwind CSS", group: 0, mark: "TW" },
  { name: "Node.js", group: 1, mark: "N" },
  { name: "Prisma", group: 1, mark: "P" },
  { name: "PostgreSQL", group: 1, mark: "DB" },
  { name: "Git & GitHub", group: 2, mark: "GH" },
  { name: "REST APIs", group: 2, mark: "API" },
];

function App() {
  const [lang, setLang] = useState(
    () =>
      localStorage.getItem("portfolio-language") ||
      (navigator.language?.startsWith("ar") ? "ar" : "en"),
  );

  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Theme state
  const [theme, setTheme] = useState(
    () => localStorage.getItem("portfolio-theme") || "dark",
  );

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const t = content[lang];
  const rtl = lang === "ar";

  // Language settings
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    localStorage.setItem("portfolio-language", lang);
  }, [lang, rtl]);

  // Scroll and reveal animation
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", onScroll);

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("shown");
          }
        }),
      { threshold: 0.12 },
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const ids = ["about", "skills", "projects", "journey", "contact"];

  function sendMessage(e) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const subject = encodeURIComponent(
      `Portfolio inquiry from ${form.get("name")}`,
    );

    const body = encodeURIComponent(
      `Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`,
    );

    window.location.href = `mailto:bassemcodak@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <div className={rtl ? "app rtl" : "app"}>
      <div className="glow glow-a" />
      <div className="glow glow-b" />

      <header className={`header ${scrolled ? "header-small" : ""}`}>
        <a className="brand" href="#home">
          <span className="brand-icon">
            B<span>.</span>
          </span>
          <span>
            BASSEM<span className="brand-green">DEV</span>
          </span>
        </a>

        <nav className={menu ? "nav nav-open" : "nav"}>
          {t.nav.map((item, i) => (
            <a key={item} href={`#${ids[i]}`} onClick={() => setMenu(false)}>
              {item}
            </a>
          ))}
        </nav>

        <div className="header-right">
          <button
            className="theme-button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={theme === "dark" ? "Light mode" : "Dark mode"}
            type="button"
          >
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            className="lang-button"
            onClick={() => setLang(rtl ? "en" : "ar")}
            type="button"
          >
            <Languages size={16} />
            {t.switch}
          </button>

          <a className="header-contact" href="#contact">
            {t.contact}
            <ArrowUpRight size={15} />
          </a>

          <button
            className="menu-button"
            aria-label="Toggle navigation"
            onClick={() => setMenu(!menu)}
            type="button"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero wrap" id="home">
          <div className="hero-content">
            <div className="availability">
              <i />
              {t.availability}
            </div>

            <h1>{t.title}</h1>

            <p className="hero-intro">{t.intro}</p>

            <div className="hero-buttons">
              <a className="button button-main" href="#projects">
                {t.work}
                <ArrowUpRight size={18} />
              </a>

              <a className="button button-outline" href="#contact">
                {t.contact}
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="hero-details">
              <span>
                <Globe2 size={15} />
                {t.location}
              </span>

              <span>
                <Code2 size={15} />
                {t.role}
              </span>
            </div>
          </div>

          <div className="hero-art">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="identity-card">
              <div className="card-meta">
                <span>PROFILE / 001</span>
                <span className="online">
                  <i /> ONLINE
                </span>
              </div>

              <div className="avatar">
                <span>B</span>
                <b>✦</b>
              </div>

              <h2>
                Bassem
                <br />
                <em>Bassiouni.</em>
              </h2>

              <p>{t.role}</p>

              <div className="card-foot">
                <span>EGYPT</span>
                <span>© 2026</span>
              </div>
            </div>

            <div className="float float-code">
              <Code2 size={17} />
              Clean code
            </div>

            <div className="float float-design">
              <Palette size={17} />
              UI focused
            </div>

            <div className="float float-react">
              <Zap size={17} />
              React
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>
        </section>

        <section className="section wrap" id="about">
          <div className="section-title reveal">
            <span className="eyebrow">{t.aboutTag}</span>
            <h2>{t.aboutTitle}</h2>
          </div>

          <div className="about-grid">
            <p className="about-copy reveal">{t.about}</p>

            <div className="focus-box reveal">
              <span className="tiny-label">{t.focus}</span>

              {t.focusItems.map((item, i) => (
                <div className="focus-row" key={item}>
                  <span>0{i + 1}</span>
                  <b>{item}</b>
                  <ArrowUpRight size={16} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section wrap" id="skills">
          <div className="section-title reveal">
            <span className="eyebrow">{t.skillsTag}</span>
            <h2>{t.skillsTitle}</h2>
            <p>{t.skillsDesc}</p>
          </div>

          <div className="skill-panels">
            {[0, 1, 2].map((group) => (
              <div className={`skill-panel reveal group-${group}`} key={group}>
                <div className="skill-heading">
                  <span>0{group + 1}</span>
                  <h3>{t.groups[group]}</h3>
                  <Layers3 size={18} />
                </div>

                <div className="skill-list">
                  {skills
                    .filter((s) => s.group === group)
                    .map((skill) => (
                      <div className="skill" key={skill.name}>
                        <span className="skill-mark">{skill.mark}</span>
                        <b>{skill.name}</b>
                        <Check size={14} />
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section wrap" id="projects">
          <div className="section-title reveal">
            <span className="eyebrow">{t.projectsTag}</span>
            <h2>{t.projectsTitle}</h2>
            <p>{t.projectsDesc}</p>
          </div>

          <article className="project-card reveal">
            <div className="project-preview">
              <div className="browser-top">
                <div>
                  <i />
                  <i />
                  <i />
                </div>
                <span>schoolos.app / dashboard</span>
                <span>•••</span>
              </div>

              <div className="dashboard">
                <aside className="dash-side">
                  <b>
                    <GraduationCap size={17} />
                    SchoolOS
                  </b>

                  <span className="active">
                    <ChartNoAxesCombined />
                    Overview
                  </span>

                  <span>
                    <Users />
                    Students
                  </span>

                  <span>
                    <BookOpen />
                    Classes
                  </span>

                  <span>
                    <CreditCard />
                    Finance
                  </span>

                  <span>
                    <ShieldCheck />
                    Settings
                  </span>
                </aside>

                <div className="dash-main">
                  <div className="dash-title">
                    <small>WELCOME BACK</small>
                    <b>School Overview</b>
                  </div>

                  <div className="dash-stats">
                    <div>
                      <small>Total students</small>
                      <b>1,248</b>
                      <em>↗ 12.8%</em>
                    </div>

                    <div>
                      <small>Teachers</small>
                      <b>86</b>
                      <em>↗ 4.2%</em>
                    </div>

                    <div>
                      <small>Attendance</small>
                      <b>94.6%</b>
                      <em>↗ 2.1%</em>
                    </div>
                  </div>

                  <div className="dash-chart">
                    <b>Attendance overview</b>
                    <div>
                      {[38, 58, 47, 75, 55, 86, 65, 95, 68, 80, 56, 91].map(
                        (h, i) => (
                          <i key={i} style={{ height: `${h}%` }} />
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="project-description">
              <div className="project-kicker">
                <span>01 /</span>
                {t.featured}
              </div>

              <h3>
                SchoolOS <span>↗</span>
              </h3>

              <p>{t.schoolDesc}</p>

              <div className="project-status">
                <i />
                {t.schoolStatus}
              </div>

              <ul>
                {t.features.map((f) => (
                  <li key={f}>
                    <Check size={15} />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="tags">
                {[
                  "React",
                  "JavaScript",
                  "CSS",
                  "Tailwind CSS",
                  "Node.js",
                  "Prisma",
                  "PostgreSQL",
                ].map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href="https://ake456.github.io/schoolos/"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.live}
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href="https://github.com/ake456/schoolos"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.source}
                  <Github size={16} />
                </a>
              </div>
            </div>
          </article>

          <div className="more-projects reveal">
            <div>
              <span className="eyebrow">{t.more}</span>
              <p>{t.moreDesc}</p>
            </div>
            <b>+ 04</b>
          </div>
        </section>

        <section className="section wrap" id="journey">
          <div className="section-title reveal">
            <span className="eyebrow">{t.journeyTag}</span>
            <h2>{t.journeyTitle}</h2>
            <p>{t.journeyDesc}</p>
          </div>

          <div className="timeline">
            {t.journey.map((item, i) => (
              <div className="timeline-row reveal" key={item[0]}>
                <span className="timeline-num">0{i + 1}</span>

                <div>
                  <h3>{item[0]}</h3>
                  <p>{item[1]}</p>
                </div>

                <Sparkles size={17} />
              </div>
            ))}
          </div>
        </section>

        <section className="section wrap contact-section" id="contact">
          <div className="contact-card reveal">
            <div className="contact-copy">
              <span className="eyebrow">{t.contactTag}</span>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactDesc}</p>

              <a className="contact-link" href="mailto:bassemcodak@gmail.com">
                <Mail size={18} />
                bassemcodak@gmail.com
                <ArrowUpRight size={16} />
              </a>

              <a
                className="github-link"
                href="https://github.com/Bassem202122"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} />
                {t.github}
                <ArrowUpRight size={15} />
              </a>
            </div>

            <form onSubmit={sendMessage}>
              <label>
                {t.name}
                <input
                  name="name"
                  required
                  placeholder={rtl ? "اكتب اسمك" : "Your name"}
                />
              </label>

              <label>
                {t.email}
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="name@example.com"
                />
              </label>

              <label>
                {t.message}
                <textarea
                  name="message"
                  rows="4"
                  required
                  placeholder={
                    rtl ? "اكتب رسالتك هنا..." : "I would like to discuss..."
                  }
                />
              </label>

              <button className="button button-main" type="submit">
                {t.send}
                <ArrowUpRight size={17} />
              </button>

              <small>{t.formNote}</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <a className="brand" href="#home">
          <span className="brand-icon">
            B<span>.</span>
          </span>
          <span>
            BASSEM<span className="brand-green">DEV</span>
          </span>
        </a>

        <p>{t.footer}</p>

        <div>
          <span>© 2026 Bassem Bassiouni.</span>
          <a href="#home">{t.top} ↑</a>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
