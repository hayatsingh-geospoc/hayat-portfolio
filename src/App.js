import React, { useRef, useEffect, useState } from 'react';
import styled from 'styled-components';
import { AnimatePresence } from 'framer-motion';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import HeroCanvas from './components/HeroCanvas';

const projects = [
  {
    title: 'Jabri',
    summary:
      'Video interview hiring platform. Resume screening scored with the OpenAI API, admin video questions, candidate recordings, and media on AWS S3 and CloudFront.',
    stack: 'Node.js · MongoDB · OpenAI · FFmpeg',
    href: 'https://jabri.co/',
    label: 'jabri.co',
  },
  {
    title: 'Trial Time',
    summary:
      'Clinical trial platform. 60+ REST modules, Redis rate limiting, multi-tenant RBAC, Stripe and Tremendous payouts, Zoom, and a Claude chatbot.',
    stack: 'Node.js · PostgreSQL · Redis · Docker',
    href: 'https://trialtime-web-uat.devpress.net/login',
    label: 'Trial Time UAT',
  },
  {
    title: 'Jio Insure',
    summary:
      'Jio Insurance Broking. Compare and buy motor, health, and life plans. 8+ insurer APIs, premium recalculation, KYC, and proposal submission.',
    stack: 'Node.js · NestJS · MongoDB · Redis',
    href: 'https://jioinsure.in/',
    label: 'jioinsure.in',
  },
  {
    title: 'Muthoot Finance',
    summary:
      'Insurance portal for Muthoot Finance. Insurer APIs, real-time premium calculation, KYC, and secure proposal flows.',
    stack: 'Node.js · NestJS · SQL · Redis',
    href: 'https://www.muthootfinance.com/insurance',
    label: 'muthootfinance.com',
  },
  {
    title: 'Instage',
    summary:
      'Engineering intelligence, launching soon. Public site for an AI product where AI meets innovation.',
    stack: 'AI product',
    href: 'https://instage.com/',
    label: 'instage.com',
  },
  {
    title: 'Real-Time Chat',
    summary:
      'Messaging app with WebSockets, Redis Pub/Sub, Kafka queues, JWT, and MongoDB message storage.',
    stack: 'WebSockets · Redis · Kafka',
  },
  {
    title: 'NGO Backend',
    summary:
      'APIs for users, donations, and events. Redis sessions and Kafka for donation events.',
    stack: 'Node.js · Redis · Kafka',
  },
  {
    title: 'YouTube Automation',
    summary:
      'Node.js script that generates YouTube metadata and schedules uploads through the YouTube API.',
    stack: 'Node.js · YouTube API',
  },
];

const roles = [
  {
    title: 'IndiaNIC',
    meta: 'Backend Developer · Feb 2025 – Present',
    points: [
      'Jabri: resume scoring with the OpenAI API, video interviews, and FFmpeg media on CloudFront.',
      'Trial Time: 60+ REST modules, Redis rate limits, RBAC, Stripe and Tremendous payouts, Zoom, and a Claude chatbot.',
      'Dockerfile and GitLab CI/CD for Dev, Stage, and UAT.',
    ],
  },
  {
    title: 'Evervent',
    meta: 'Node.js Developer · Sep 2023 – Jan 2025',
    points: [
      'Jio and Muthoot portal: 8+ insurer APIs, premiums in about 0.1–0.5 seconds, KYC, and proposals.',
      'Migrated 10+ PHP modules to Node.js with feature parity.',
    ],
  },
  {
    title: 'Geospoc · Ola',
    meta: 'SDE-1 · Jun 2022 – Sep 2023',
    points: [
      'Ola Maps API for 10,000+ row CSV files, returning start and end positions as a PNG.',
      'Planetiler benchmarks for a full India map, and PMTiles in TileServer GL JS.',
    ],
  },
];

const skills = [
  'JavaScript',
  'TypeScript',
  'Node.js',
  'Express',
  'NestJS',
  'React',
  'Next.js',
  'MongoDB',
  'PostgreSQL',
  'Redis',
  'Docker',
  'Kafka',
  'BullMQ',
  'Cursor',
  'Claude Code',
  'MCP',
  'LangChain',
  'LangGraph',
  'AWS',
  'JWT',
];

const AppContainer = styled.div`
  min-height: 100vh;
  max-width: 100%;
  overflow-x: clip;
  background: #141414;
  color: #fff;
  opacity: ${(props) => (props.$show ? 1 : 0)};
  transition: opacity 0.5s ease;
`;

const Hero = styled.section`
  position: relative;
  min-height: 88vh;
  display: flex;
  align-items: flex-end;
  padding: 0 4vw 10vh;
  overflow: hidden;
  scroll-margin-top: 120px;

  @media (max-width: 900px) {
    min-height: auto;
    display: block;
    padding: calc(112px + 50vh + 16px) max(5vw, env(safe-area-inset-right)) 32px
      max(5vw, env(safe-area-inset-left));
  }

  @media (max-width: 900px) and (max-height: 700px) {
    padding-top: calc(100px + 42vh + 12px);
  }

  @media (max-width: 900px) and (orientation: landscape) {
    min-height: 100vh;
    display: flex;
    align-items: flex-end;
    padding: 88px max(5vw, env(safe-area-inset-right)) 28px
      max(5vw, env(safe-area-inset-left));
  }
`;

const HeroMedia = styled.div`
  position: absolute;
  inset: 0;

  img {
    position: absolute;
    top: 0;
    right: 0;
    width: 68%;
    height: 100%;
    object-fit: cover;
    object-position: center 18%;
    transform-origin: center center;
    animation: photoDrift 16s ease-in-out infinite;
    -webkit-mask-image: linear-gradient(
      90deg,
      transparent 0%,
      #000 32%,
      #000 100%
    );
    mask-image: linear-gradient(90deg, transparent 0%, #000 32%, #000 100%);
  }

  @keyframes photoDrift {
    0%,
    100% {
      transform: perspective(1100px) rotateY(-7deg) scale(1.08);
    }
    50% {
      transform: perspective(1100px) rotateY(5deg) rotateX(2deg) scale(1.14);
    }
  }

  @media (max-width: 900px) {
    top: 112px;
    bottom: auto;
    height: 50vh;

    img {
      width: 100%;
      object-position: center 12%;
      -webkit-mask-image: linear-gradient(#000 0%, #000 68%, transparent 100%);
      mask-image: linear-gradient(#000 0%, #000 68%, transparent 100%);
      animation: none;
    }
  }

  @media (max-width: 900px) and (max-height: 700px) {
    top: 100px;
    height: 42vh;
  }

  @media (max-width: 900px) and (orientation: landscape) {
    top: 0;
    height: 100%;

    img {
      width: 52%;
      object-position: center 16%;
      -webkit-mask-image: linear-gradient(
        90deg,
        transparent 0%,
        #000 34%,
        #000 100%
      );
      mask-image: linear-gradient(90deg, transparent 0%, #000 34%, #000 100%);
    }
  }
`;

const HeroShade = styled.div`
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, #141414 0%, rgba(20, 20, 20, 0.55) 46%, rgba(20, 20, 20, 0.05) 100%),
    linear-gradient(transparent 58%, #141414 100%);
  pointer-events: none;

  @media (max-width: 900px) {
    background: linear-gradient(transparent 38%, #141414 78%);
  }
`;

const HeroCopy = styled.div`
  position: relative;
  z-index: 2;
  max-width: 640px;

  h1 {
    font-size: clamp(2.8rem, 6vw, 5rem);
    line-height: 0.95;
    letter-spacing: -0.03em;
    margin-bottom: 12px;
  }

  h2 {
    color: #e50914;
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 12px;
  }

  p {
    color: #e5e5e5;
    font-size: 1.08rem;
    line-height: 1.55;
    max-width: 520px;
    margin-bottom: 22px;
  }

  @media (max-width: 1100px) and (min-width: 901px) {
    max-width: 48%;
  }

  @media (max-width: 900px) {
    max-width: none;

    h1 {
      font-size: clamp(2rem, 11vw, 2.8rem);
    }

    h2 {
      font-size: 1.05rem;
    }

    p {
      font-size: 1rem;
      max-width: none;
    }
  }

  @media (max-width: 900px) and (orientation: landscape) {
    max-width: 44%;

    h1 {
      font-size: clamp(1.7rem, 3.6vw, 2.4rem);
    }

    p {
      max-width: none;
      font-size: 0.95rem;
      margin-bottom: 12px;
    }
  }
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const HeroButton = styled.button`
  border: none;
  border-radius: 4px;
  min-height: 44px;
  padding: 12px 22px;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  background: ${({ $ghost }) => ($ghost ? 'rgba(109, 109, 110, 0.7)' : '#e50914')};
  color: #fff;

  &:hover {
    background: ${({ $ghost }) => ($ghost ? 'rgba(109, 109, 110, 0.5)' : '#f40612')};
  }
`;

const Main = styled.main`
  position: relative;
  z-index: 2;
  margin-top: -4vh;
  padding-bottom: 64px;
`;

const Row = styled.section`
  padding: 18px 0 8px;
  scroll-margin-top: 130px;
  max-width: 100%;
`;

const RowTitle = styled.h2`
  font-size: 1.35rem;
  font-weight: 700;
  padding: 0 max(4vw, env(safe-area-inset-right)) 12px
    max(4vw, env(safe-area-inset-left));
`;

const Scroller = styled.div`
  display: flex;
  gap: 14px;
  overflow-x: auto;
  max-width: 100%;
  padding: 8px max(4vw, env(safe-area-inset-right)) 28px
    max(4vw, env(safe-area-inset-left));
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-x: contain;

  &::-webkit-scrollbar {
    height: 8px;
  }

  &::-webkit-scrollbar-thumb {
    background: #e50914;
    border-radius: 8px;
  }
`;

const Card = styled.article`
  flex: 0 0 min(300px, 84vw);
  width: min(300px, 84vw);
  min-height: 230px;
  padding: 18px 18px 16px;
  border-radius: 6px;
  background: #1f1f1f;
  scroll-snap-align: start;
  transform-style: preserve-3d;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.35);

  h3 {
    font-size: 1.15rem;
    margin-bottom: 8px;
  }

  p {
    color: #d2d2d2;
    font-size: 0.92rem;
    line-height: 1.45;
    margin-bottom: 10px;
  }

  &:hover {
    box-shadow: 0 16px 32px rgba(0, 0, 0, 0.55);
  }
`;

const Stack = styled.span`
  display: block;
  color: #b3b3b3;
  font-size: 0.8rem;
  margin-bottom: 10px;
`;

const CardLink = styled.a`
  color: #fff;
  font-weight: 700;
  font-size: 0.9rem;

  &:hover {
    color: #e50914;
  }
`;

const PillWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 0 max(4vw, env(safe-area-inset-right)) 18px
    max(4vw, env(safe-area-inset-left));
`;

const Pill = styled.span`
  border: 1px solid rgba(229, 9, 20, 0.7);
  color: #fff;
  border-radius: 999px;
  padding: 7px 12px;
  font-size: 0.85rem;
  background: rgba(229, 9, 20, 0.12);
`;

const Panel = styled.section`
  margin: 10px max(4vw, env(safe-area-inset-right)) 28px
    max(4vw, env(safe-area-inset-left));
  padding: 28px 28px 8px;
  background: #1a1a1a;
  border-radius: 8px;
  scroll-margin-top: 130px;
  overflow-wrap: anywhere;

  @media (max-width: 600px) {
    padding: 20px 16px 4px;
  }

  h2 {
    font-size: 1.5rem;
    margin-bottom: 14px;
  }

  p,
  li {
    color: #e5e5e5;
    line-height: 1.6;
    margin-bottom: 12px;
  }

  a {
    color: #fff;
    font-weight: 700;
  }

  a:hover {
    color: #e50914;
  }
`;

const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: 480px;
  margin-bottom: 20px;

  input,
  textarea {
    width: 100%;
    padding: 12px;
    border-radius: 4px;
    border: 1px solid #333;
    background: #141414;
    color: #fff;
    font: inherit;
    font-size: 16px;
  }

  button {
    border: none;
    border-radius: 4px;
    min-height: 44px;
    padding: 12px;
    background: #e50914;
    color: #fff;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
  }

  button:hover {
    background: #f40612;
  }
`;

function TiltCard({ children }) {
  const ref = useRef(null);

  const onMove = (event) => {
    const card = ref.current;
    if (!card) return;
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 10}deg) scale(1.05)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <Card ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </Card>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showMainContent, setShowMainContent] = useState(false);
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const experienceRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => setShowMainContent(true), 400);
    }, 3000);

    return () => clearTimeout(loadingTimer);
  }, []);

  return (
    <AnimatePresence mode='wait'>
      {isLoading ? (
        <Loader key='loader' />
      ) : (
        <AppContainer $show={showMainContent}>
          <Navbar
            sections={[
              { id: 'home', ref: homeRef, label: 'Home' },
              { id: 'projects', ref: projectsRef, label: 'Projects' },
              { id: 'experience', ref: experienceRef, label: 'Experience' },
              { id: 'skills', ref: skillsRef, label: 'Skills' },
              { id: 'about', ref: aboutRef, label: 'About' },
              { id: 'contact', ref: contactRef, label: 'Contact' },
            ]}
          />

          <Hero ref={homeRef} id='home'>
            <HeroMedia>
              <HeroCanvas />
              <img src='/hayat-singh.jpg?v=2' alt='Hayat Singh' />
            </HeroMedia>
            <HeroShade />
            <HeroCopy>
              <h1>Hayat Singh</h1>
              <h2>MERN Stack Developer</h2>
              <p>
                Backend-focused · 5 years · Roorkee. Node.js, Docker, Kafka,
                BullMQ, and LLM tools including Cursor, Claude Code, MCP,
                LangChain, and LangGraph.
              </p>
              <ButtonRow>
                <HeroButton onClick={() => scrollToSection(projectsRef)}>
                  Projects
                </HeroButton>
                <HeroButton $ghost onClick={() => scrollToSection(aboutRef)}>
                  About
                </HeroButton>
              </ButtonRow>
            </HeroCopy>
          </Hero>

          <Main>
            <Row ref={projectsRef} id='projects'>
              <RowTitle>Projects</RowTitle>
              <Scroller>
                {projects.map((project) => (
                  <TiltCard key={project.title}>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <Stack>{project.stack}</Stack>
                    {project.href && (
                      <CardLink
                        href={project.href}
                        target='_blank'
                        rel='noopener noreferrer'
                      >
                        {project.label}
                      </CardLink>
                    )}
                  </TiltCard>
                ))}
              </Scroller>
            </Row>

            <Row ref={experienceRef} id='experience'>
              <RowTitle>Experience</RowTitle>
              <Scroller>
                {roles.map((role) => (
                  <TiltCard key={role.title}>
                    <h3>{role.title}</h3>
                    <Stack>{role.meta}</Stack>
                    {role.points.map((point) => (
                      <p key={point}>{point}</p>
                    ))}
                  </TiltCard>
                ))}
              </Scroller>
            </Row>

            <Row ref={skillsRef} id='skills'>
              <RowTitle>Skills</RowTitle>
              <PillWrap>
                {skills.map((skill) => (
                  <Pill key={skill}>{skill}</Pill>
                ))}
              </PillWrap>
            </Row>

            <Panel ref={aboutRef} id='about'>
              <h2>About</h2>
              <p>
                I'm a MERN stack developer with 5 years of development
                experience, backend-focused, based in Roorkee, India. I build
                scalable, secure REST APIs with Node.js, Express, TypeScript,
                MongoDB, Redis, and PostgreSQL, and I run background jobs with
                Kafka and BullMQ.
              </p>
              <p>
                I've shipped production systems in insurtech, GIS, and
                healthcare: payout engines, third-party integrations, RBAC
                authentication, and Docker-based CI/CD. React and Next.js come
                from personal projects.
              </p>
              <p>
                I build LLM features with the Claude and OpenAI APIs, LangChain,
                and LangGraph. Day to day I work in Cursor and Claude Code,
                using MCP and prompt engineering.
              </p>
              <p>
                <strong>B.Tech, Information Technology (Hons)</strong>
                <br />
                College of Engineering Roorkee · 2017 – 2021
              </p>
              <p>
                Passionate cricketer. I also make cricket content on Instagram.
              </p>
            </Panel>

            <Panel ref={contactRef} id='contact'>
              <h2>Contact</h2>
              <p>Roorkee, India</p>
              <p>
                <a href='mailto:jeet53316@gmail.com'>jeet53316@gmail.com</a>
                {' · '}
                <a href='tel:+917409150572'>+91 7409150572</a>
              </p>
              <p>
                <a
                  href='https://github.com/hayatsingh-geospoc'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  GitHub
                </a>
                {' · '}
                <a
                  href='https://www.linkedin.com/in/hayat-singh-b4327b1b3'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  LinkedIn
                </a>
                {' · '}
                <a
                  href='https://www.youtube.com/@harryuk17'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  YouTube
                </a>
                {' · '}
                <a
                  href='https://www.instagram.com/demon_harry16'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  Instagram
                </a>
              </p>
              <ContactForm>
                <input type='text' placeholder='Your Name' />
                <input type='email' placeholder='Your Email' />
                <textarea placeholder='Your Message' rows={5} />
                <button type='submit'>Send Message</button>
              </ContactForm>
            </Panel>
          </Main>
        </AppContainer>
      )}
    </AnimatePresence>
  );
}

export default App;
