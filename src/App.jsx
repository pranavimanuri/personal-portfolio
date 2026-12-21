
import './App.css';
import { useEffect } from 'react';
import pranaviPhoto from './assets/pranavi.png';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
        }
      });
    }, { threshold: 0.1 });

    const animatedElements = document.querySelectorAll('.about-heading, .skills-heading, .projects-heading, .journey-heading, .achievements-heading, .education-heading, .certifications-heading, .about-content, .skill-card, .project-card, .journey-item, .achievement-card, .education-card, .certificate-card');
    animatedElements.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* NAVBAR */}


<nav className="navbar">
  <a href="#home" className="logo">Pranavi.</a>

  <div className="nav-links">
    <a href="#home">Home</a>
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#journey">My Journey</a>
    <a href="#achievements">Achievements</a>
    <a href="#education">Education</a>
  </div>

  <div className="navbar-right">
    <div className="nav-availability">
      <span className="nav-availability-dot"></span>
      OPEN TO INTERNSHIPS
    </div>

    <a href="#contact" className="talk-btn">
      Let's Talk ↗
    </a>
  </div>
</nav>


{/* HERO SECTION */}
<section className="hero-v2" id="home">

  <div className="hero-topline">
    <span>PORTFOLIO / 2026 — 27</span>
    <span>DESIGNING · BUILDING · LEARNING</span>
  </div>

  <div className="hero-layout">

    <div className="hero-v2-content">

      <div className="hero-availability">
        <span className="availability-dot"></span>
        OPEN TO INTERNSHIP OPPORTUNITIES
      </div>

      <p className="hero-v2-intro">A LITTLE INTRODUCTION,</p>

      <h1>
        Hello,
        <br />
        I'm <span>Pranavi.</span>
      </h1>

      <div className="hero-v2-statement">
        <span className="statement-line"></span>
        <h2>I build ideas into reality.</h2>
      </div>

      <p className="hero-v2-description">
        A curious mind exploring AI engineering, full-stack
        development and the art of turning everyday problems
        into meaningful digital experiences.
      </p>

      <div className="hero-v2-buttons">
        <a href="#projects" className="primary-btn">
          EXPLORE MY WORK ↗
        </a>

        <a href="#contact" className="secondary-btn">
          LET'S CONNECT
        </a>
      </div>

      <div className="hero-v2-bottom">
        <span>01 / INTRODUCTION</span>
        <span>CURIOUS BY NATURE. BUILDER BY CHOICE.</span>
      </div>

    </div>

    <div className="hero-v2-visual">

      <div className="hero-photo-frame">

        <div className="hero-photo-top">
          <span>THE CREATIVE FILES</span>
          <span>NO. 001</span>
        </div>

        <img
          src={pranaviPhoto}
          alt="Sai Pranavi Manuri"
          className="hero-v2-photo"
        />

        <div className="hero-photo-bottom">
          <span>SAI PRANAVI MANURI</span>
          <span>AI × TECHNOLOGY</span>
        </div>

      </div>

      <div className="hero-stamp">
        3×<br />
        <span>HACKATHON<br />WINNER</span>
      </div>

      <span className="hero-decoration">✳</span>

    </div>

  </div>

</section>

{/* ABOUT — THE CREATIVE JOURNAL */}
<section className="about-section" id="about">

  <div className="about-topline">
    <span>02 / THE PERSON BEHIND THE PROJECTS</span>
    <span>A PAGE FROM MY JOURNAL ✳</span>
  </div>

  <div className="about-heading">
    <span className="section-label">A LITTLE INTRODUCTION</span>
    <h2>Not just a developer, <br />
      <span>a curious mind.</span>
    </h2>
    <span className="about-handwritten">getting to know me ♡</span>
  </div>

  <div className="about-content">

    <div className="about-text">
      <span className="about-small-label">HELLO, THERE!</span>

      <p>
        I'm <strong>Sai Pranavi Manuri</strong>, a Computer Science and
        Engineering student at Sreenidhi University who
        enjoys turning ideas into meaningful digital experiences.
      </p>

      <p>
        I'm interested in AI engineering, full-stack development
        and UI/UX. I enjoy exploring how technology can solve
        real-world problems and building products with people
        at their centre.
      </p>

      <p>
        From participating in hackathons to experimenting
        with new ideas, I'm constantly learning, building
        and growing. My goal is to become an AI-focused
        full-stack engineer and create technology that
        makes a difference.
      </p>

      <div className="about-signature">
        <span>Always a work in progress...</span>
        <span>— Pranavi</span>
      </div>
    </div>

    <div className="about-highlight">
      <span className="highlight-symbol">✳</span>
      <span className="about-card-label">A NOTE TO SELF</span>

      <h3>
        Curious by nature.
        <br />
        Builder by passion.
      </h3>

      <div className="about-card-line"></div>

      <p>Learning something new, one project at a time.</p>

      <span className="highlight-footer">
        MY PHILOSOPHY · 2026
      </span>

      <span className="about-card-star">✦</span>
    </div>

  </div>

  <div className="about-bottom-note">
    <span>STAY CURIOUS.</span>
    <span>KEEP CREATING. ↗</span>
  </div>

</section>


{/* SKILLS — MY CREATIVE TOOLKIT */}
<section className="skills-section" id="skills">

  <div className="skills-topline">
    <span>03 / MY CREATIVE TOOLKIT</span>
    <span>TOOLS FOR TURNING IDEAS INTO REALITY ✳</span>
  </div>

  <div className="skills-heading">
    <span className="section-label">A CONSTANTLY GROWING COLLECTION</span>

    <h2>
      Things I use to
      <br />
      <span>make things happen.</span>
    </h2>

    <p>
      A growing collection of technologies, tools and concepts
      I'm exploring through learning and building.
    </p>

    <span className="skills-handwritten">always learning, always creating ↗</span>
  </div>

  <div className="skills-grid">

    <div className="skill-card skill-card-one">
      <div className="skill-card-top">
        <span>01 / FUNDAMENTALS</span>
        <span className="skill-icon">⌨</span>
      </div>

      <h3>Programming</h3>
      <p>Building strong foundations, one problem at a time.</p>

      <div className="skill-tags">
        <span>C</span>
        <span>Python</span>
        <span>JavaScript</span>
      </div>

      <span className="skill-card-note">logic first ✳</span>
    </div>

    <div className="skill-card skill-card-two">
      <div className="skill-card-top">
        <span>02 / THE INTERFACE</span>
        <span className="skill-icon">✳</span>
      </div>

      <h3>Frontend Development</h3>
      <p>Creating responsive and user-friendly digital experiences.</p>

      <div className="skill-tags">
        <span>HTML</span>
        <span>CSS</span>
        <span>React.js</span>
      </div>

      <span className="skill-card-note">design meets code ♡</span>
    </div>

    <div className="skill-card skill-card-three">
      <div className="skill-card-top">
        <span>03 / INTELLIGENCE</span>
        <span className="skill-icon">✧</span>
      </div>

      <h3>AI & Data</h3>
      <p>Exploring intelligent applications and data-driven ideas.</p>

      <div className="skill-tags">
        <span>Generative AI</span>
        <span>Prompt Engineering</span>
        <span>Data Analysis</span>
        <span>AI API Integration</span>
      </div>

      <span className="skill-card-note">exploring what's next ↗</span>
    </div>

    <div className="skill-card skill-card-four">
      <div className="skill-card-top">
        <span>04 / BUILDING BLOCKS</span>
        <span className="skill-icon">⚙</span>
      </div>

      <h3>Tools & Platforms</h3>
      <p>Tools that help me build, experiment and collaborate.</p>

      <div className="skill-tags">
        <span>Git</span>
        <span>GitHub</span>
        <span>VS Code</span>
        <span>Firebase</span>
      </div>

      <span className="skill-card-note">build · test · repeat</span>
    </div>

  </div>

  <div className="skills-bottomline">
    <span>NOT DONE LEARNING. NOT DONE BUILDING.</span>
    <span>MORE TO COME... ✦</span>
  </div>

</section>


      {/* PROJECTS */}
      <section className="projects-section" id="projects">
        <div className="projects-heading">
          <span className="section-label">WHAT I'VE BEEN BUILDING</span>
          <h2>Ideas into <span>projects.</span></h2>
          <p>A few things I've explored, designed and built along the way.</p>
        </div>

        <div className="projects-grid">
          {/* PROJECT 1 */}
          <div className="project-card">
            <span className="project-number">01 / AWARD WINNER</span>
            <div className="project-visual project-one">
              <span>UniSelect <b>AI</b></span>
              <small>SMART GLOBAL ADMISSIONS</small>
            </div>
            <div className="project-info">
              <span className="project-award">✦ 1ST PRIZE · GLOBAL MINDS SUMMIT</span>
              <h3>UniSelect AI</h3>
              <p>
                An AI-powered admissions evaluation prototype
                designed to support fairer international student
                application assessments while keeping humans
                in control of final decisions.
              </p>
              <div className="tech-tags">
                <span>React</span>
                <span>API Integration</span>
                <span>AI Prompting</span>
              </div>
              <a href="https://github.com/pranavimanuri/uni-select-ai"
                target="_blank" rel="noreferrer" className="project-link">
                View Project ↗
              </a>
            </div>
          </div>

          {/* PROJECT 2 */}
          <div className="project-card">
            <span className="project-number">02 / AWARD WINNER</span>
            <div className="project-visual project-two">
              <span>Civic <b>Issue</b></span>
              <small>REPORTER · SMARTER COMMUNITIES</small>
            </div>
            <div className="project-info">
              <span className="project-award">✦ 4TH PRIZE · 24-HOUR BUILDATHON</span>
              <h3>Civic Issue Reporter</h3>
              <p>
                An AI-powered platform that helps citizens report
                civic problems such as road damage, waste dumping
                and streetlight failures.
              </p>
              <div className="tech-tags">
                <span>React</span>
                <span>Node.js</span>
                <span>Firebase</span>
                <span>Leaflet</span>
              </div>
              <a href="https://github.com/pranavimanuri/civic-issue-reporter"
                target="_blank" rel="noreferrer" className="project-link">
                View Project ↗
              </a>
            </div>
          </div>

          {/* PROJECT 3 */}
          <div className="project-card">
            <span className="project-number">03 / UI/UX HACKATHON</span>
            <div className="project-visual project-three">
              <span>Panta<b>2Plate</b></span>
              <small>FROM FARMERS TO CONSUMERS</small>
            </div>
            <div className="project-info">
              <span className="project-award">✦ UXPLosion 3.0 · PARTICIPANT</span>
              <h3>Panta2Plate</h3>
              <p>
                A multilingual farmer-to-consumer marketplace
                concept with audio-based assistance, designed
                around farmers' needs and accessibility.
              </p>
              <div className="tech-tags">
                <span>React</span>
                <span>UI/UX</span>
                <span>Accessibility</span>
              </div>
              <a href="https://github.com/pranavimanuri/Panta2Plate"
                target="_blank" rel="noreferrer" className="project-link">
                View Project ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MY JOURNEY SECTION */}
      <section className="journey-section" id="journey">

        <div className="journey-heading">
          <span className="section-label">BEYOND THE CLASSROOM</span>
          <h2>My <span>Journey</span></h2>
          <p>
            Every experience has taught me something new.
            Here's a little of what I've explored along the way.
          </p>
        </div>

        <div className="journey-timeline">

          <div className="journey-item">
            <span className="journey-number">01</span>
            <div className="journey-content">
              <span className="journey-category">EVENT VOLUNTEERING</span>
              <h3>NEXUS 1.0</h3>
              <p>
                Volunteered with the registration team at Sreenidhi
                University's industry–academia event, gaining experience
                in coordination, communication and teamwork.
              </p>
            </div>
          </div>

          <div className="journey-item">
            <span className="journey-number">02</span>
            <div className="journey-content">
              <span className="journey-category">AI & TECHNOLOGY BOOTCAMP</span>
              <h3>Agent IQ – Salesforce × AI</h3>
              <p>
                Explored Salesforce CRM, Flow automation, Agentforce,
                Prompt Builder and AI agents through hands-on sessions.
              </p>
            </div>
          </div>

          <div className="journey-item">
            <span className="journey-number">03</span>
            <div className="journey-content">
              <span className="journey-category">UI/UX HACKATHON</span>
              <h3>UXplosion 3.0</h3>
              <p>
                Participated in a UI/UX hackathon and worked on
                Panta2Plate, a multilingual farmer-to-consumer
                marketplace concept focused on accessibility and
                understanding users' needs.
              </p>
            </div>
          </div>

          <div className="journey-item">
            <span className="journey-number">04</span>
            <div className="journey-content">
              <span className="journey-category">SOCIAL INTERNSHIP · 45 HOURS</span>
              <h3>Smiles Autism Center</h3>
              <p>
                Created educational charts and visual learning
                materials for children with autism. An experience
                that taught me patience, empathy and the importance
                of inclusive learning.
              </p>
            </div>
          </div>

          <div className="journey-item">
            <span className="journey-number">05</span>
            <div className="journey-content">
              <span className="journey-category">LEARNING & COMMUNICATION</span>
              <h3>Voices of Change</h3>
              <p>
                Explored authentic communication, sharing ideas
                confidently and finding my voice through the
                LinkedIn Writing Mindset Summit.
              </p>
            </div>
          </div>

        </div>
      </section>


{/* ACHIEVEMENTS SECTION */}
<section className="achievements-section" id="achievements">

  <div className="achievements-heading">
    <span className="section-label">MILESTONES & RECOGNITION</span>
    <h2>Little Wins, <span>Big Moments.</span></h2>
    <p>
      Every challenge is an opportunity to learn,
      build and push a little further.
    </p>
  </div>

  <div className="achievements-grid">

    <div className="achievement-card">
      <span className="achievement-number">01 / FIRST PRIZE</span>
      <div className="achievement-icon">✦</div>
      <h3>Global Minds Summit</h3>
      <p className="achievement-event">AI Hackathon · UnivSelect AI</p>
      <p>
        Recognised for building an AI-powered university
        admissions evaluation prototype.
      </p>
      <span className="achievement-org">CREDILA · NJIT · YO! GRAD</span>
    </div>

    <div className="achievement-card">
      <span className="achievement-number">02 / FOURTH PRIZE</span>
      <div className="achievement-icon">✧</div>
      <h3>24-Hour Buildathon</h3>
      <p className="achievement-event">
        Sreenidhi University · Civic Issue Reporter
      </p>
      <p>
        Collaborated on an AI-powered platform for
        reporting and tracking civic issues.
      </p>
      <span className="achievement-org">SREENIDHI UNIVERSITY</span>
    </div>

    <div className="achievement-card">
      <span className="achievement-number">03 / THIRD PRIZE</span>
      <div className="achievement-icon">✧</div>
      <h3>Mobile App Development Contest 2026</h3>
      <p className="achievement-event">MIT App Inventor · BookMyCampus</p>
      <p>
        Collaborated with my teammates to develop a venue
        management application featuring user authentication,
        venue selection, booking confirmation and booking history.
      </p>
      <span className="achievement-org">CDC & SDC · SREENIDHI UNIVERSITY</span>
    </div>

  </div>
</section>


      {/* EDUCATION & CERTIFICATIONS */}
      <section className="education-section" id="education">

        <div className="education-heading">
          <span className="section-label">MY ACADEMIC BACKGROUND</span>
          <h2>Learning & <span>Growing.</span></h2>
          <p>
            Building my foundation through academics,
            curiosity and continuous learning.
          </p>
        </div>

        <div className="education-list">

          <div className="education-card">
            <span className="education-year">2025 — 2029</span>
            <div>
              <h3>B.Tech – Computer Science and Engineering</h3>
              <p>Sreenidhi University</p>
              <span className="education-detail">CGPA: 9.17 · Through First Year</span>
            </div>
          </div>

          <div className="education-card">
            <span className="education-year">2023 — 2025</span>
            <div>
              <h3>Intermediate</h3>
              <p>Sri Chaitanya Junior College</p>
              <span className="education-detail">90% · 900/1000</span>
            </div>
          </div>

          <div className="education-card">
            <span className="education-year">2023</span>
            <div>
              <h3>Secondary School Education</h3>
              <p>Gowtham Model School</p>
              <span className="education-detail">GPA: 9.2</span>
            </div>
          </div>

        </div>

        <div className="certifications-heading">
          <span className="section-label">CONTINUOUS LEARNING</span>
          <h2>Certifications</h2>
        </div>

        <div className="certifications-grid">

          <div className="certificate-card">
            <span>01</span>
            <h3>Programming through Python</h3>
            <p>CodeChef</p>
          </div>

          <div className="certificate-card">
            <span>02</span>
            <h3>Full Stack Development – Front End</h3>
            <p>CodeChef</p>
          </div>

          <div className="certificate-card">
            <span>03</span>
            <h3>Git & GitHub</h3>
            <p>Le Wagon · October 2025</p>
          </div>

          <div className="certificate-card">
            <span>04</span>
            <h3>Generative AI</h3>
            <p>LinkedIn Learning Community</p>
          </div>

          <div className="certificate-card">
            <span>05</span>
            <h3>Exploratory Data Analysis</h3>
            <p>FutureSkills Prime</p>
          </div>

          <div className="certificate-card">
            <span>06</span>
            <h3>Acquiring Data</h3>
            <p>FutureSkills Prime</p>
          </div>

          <div className="certificate-card">
            <span>07</span>
            <h3>Data Processing and Visualisation</h3>
            <p>FutureSkills Prime</p>
          </div>

        </div>

      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">

        <div className="contact-content">

          <span className="section-label">LET'S CONNECT</span>

          <h2>
            Have an idea?
            <span> Let's build something.</span>
          </h2>

          <p>
            I'm always open to connecting with people,
            exploring opportunities, collaborating on ideas
            and learning something new.
          </p>

          <a
            href="mailto:saipranavimanuri@gmail.com"
            className="contact-email"
          >
            Get in touch ↗
          </a>

          <div className="contact-links">

            <a
              href="https://www.linkedin.com/in/saipranavi-manuri/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/pranavimanuri"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="footer-logo">SP.</a>

        <p>Designed & built with curiosity by Pranavi.</p>

        <a href="#home" className="back-to-top">
          Back to top ↑
        </a>
      </footer>

    </>
  );
}

export default App;



