import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const projectsData = [
  {
    id: 17,
    title: 'Department of Sports Suffering™',
    category: ['data', 'web'],
    description: 'My largest project to date: a New York sports media brand that ranks the most painful and euphoric games in NY sports history. Custom win-probability models across four leagues score every game, and a bot posts Claude-written recaps to X after each one.',
    tags: ['Python', 'Polars', 'Next.js', 'TypeScript', 'Claude API', 'X API', 'GitHub Actions'],
    image: '/images/projects/dept-of-suffering.png',
    links: [
      { label: 'Live Site', href: 'https://deptofsuffering.com/', type: 'primary' },
      { label: 'X', href: 'https://x.com/DeptOfSuffering' },
    ],
  },
  {
    id: 13,
    title: 'GSE: Group Chat Stock Exchange™',
    category: 'web',
    description: "GSE turns your group chat into a stock market: every friend is a stock, and their price moves on what they do. It's all for fun, with no real money involved.",
    tags: ['Swift', 'Python', 'TypeScript', 'iOS'],
    image: '/images/projects/gse.png',
    imageAspect: 'aspect-[3/2]',
    status: 'beta',
    links: [
      { label: 'Request a Beta Code', href: 'mailto:marenberg.zander@gmail.com?subject=GSE%20Beta%20Code', type: 'primary' },
    ],
  },
  {
    id: 11,
    title: 'Sports Trading Research: NHL & NFL Totals',
    category: 'data',
    description: 'Quantitative research into NHL first-period totals and NFL team and game totals, covering de-vigging methods, model calibration, and closing line value evaluation, with a live odds pipeline running through the season.',
    tags: ['Python', 'pandas', 'SciPy', 'Poisson Models', 'Monte Carlo Simulation', 'Next.js'],
    image: '/images/projects/nhl-totals.png',
    links: [
      { label: 'View Site', href: 'https://sports-trading-blog-site.vercel.app/', type: 'primary' },
    ],
  },
  // {
  //   id: 16,
  //   title: 'Jets Suffering Index',
  //   category: 'data',
  //   description: 'Ranks almost 30 years of Jets losses by how much each one hurt, using win-probability swings and how much was riding on the game. A Python pipeline built on nflverse play-by-play data scores every loss, Claude writes the game recaps, and the site updates after every game, because the pain never stops either.',
  //   tags: ['Python', 'polars', 'nflverse', 'Claude API', 'Next.js', 'Tailwind', 'GitHub Actions'],
  //   image: '/images/projects/jets-suffering-index.png',
  //   links: [
  //     { label: 'Live Site', href: 'https://jets-suffering-index.vercel.app/', type: 'primary' },
  //   ],
  // },
  {
    id: 14,
    title: 'Parlay Autopsy',
    category: 'web',
    description: 'A joke "autopsy" for a losing sports parlay. You enter your bet slip or upload a screenshot of it. The app then shows the real odds, how much the sportsbook kept as its edge, and which leg sank the bet.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Claude API', 'Vercel'],
    image: '/images/projects/parlay-autopsy.png',
    links: [
      { label: 'Live Site', href: 'https://parlay-autopsy.vercel.app/', type: 'primary' },
      { label: 'Methodology', href: 'https://parlay-autopsy.vercel.app/methodology' },
    ],
  },
  {
    id: 15,
    title: 'Grand Line Atlas',
    category: 'web',
    description: "I built Grand Line Atlas for fun because I love One Piece. After 1,000+ episodes, I figured the journey deserved a map. Follow the Straw Hat Pirates from island to island with an animated route, arc highlights, and spoiler controls based on your current episode. If you haven't watched One Piece, give it a try!",
    tags: ['React', 'TypeScript', 'Leaflet', 'GSAP', 'Vercel'],
    image: '/images/projects/grand-line-atlas.png',
    links: [
      { label: 'Live Site', href: 'https://grandlineatlas.vercel.app/', type: 'primary' },
    ],
  },
  {
    id: 12,
    title: 'LinkedIn B.S. Compiler',
    category: 'web',
    description: 'A satirical web app that "compiles" ordinary accomplishments into over-the-top LinkedIn thought leadership posts, with five intensity levels from Normal to LinkedIn Psychopath, buzzword detection, and cringe analytics.',
    tags: ['React', 'Vite', 'JavaScript', 'Vercel'],
    image: '/images/projects/linkedin-compiler.png',
    imageAspect: 'aspect-[3/2]',
    links: [
      { label: 'Live Site', href: 'https://linked-in-post-compiler.vercel.app/', type: 'primary' },
      { label: 'Repo', href: 'https://github.com/Zander-M75/LinkedIn-Post-Compiler' },
    ],
  },
  {
    id: 1,
    title: 'NHL Metro Salary Cap Strategy Analysis',
    category: 'data',
    description: 'Analyzes cap allocation vs. team success across the Metro Division (2021-2025) to identify optimal roster construction strategies.',
    tags: ['Google Sheets', 'Tableau', 'SQL', 'R', 'Data Viz'],
    image: '/images/projects/metro.png',
    links: [
      { label: 'View Case Study', href: 'https://tide-comet-ad3.notion.site/NHL-Metropolitan-Division-Capstone-Salary-Cap-vs-Success-26bdafd5d4668033af71c70540afb5e8', type: 'primary' },
      
    ],
  },
  {
    id: 7,
    title: 'Ecommerce Ui Kit',
    category: 'web',
    description: 'Ecommerce UI Kit with React, Tailwind, and Framer Motion. A collection of reusable components for ecommerce websites.',
    tags: ['React', 'Tailwind', 'Framer Motion'],
    image: '/images/projects/ecom.jpg',
    links: [
      { label: 'Live Site', href: 'https://ui-kit-ecommerce.vercel.app/', type: 'primary' },
      { label: 'Repo', href: 'https://github.com/Zander-M75/Ui-Kit-Ecommerce' },
    ],
  },
  {
    id: 8,
    title: 'Pokedex',
    category: 'web',
    description: 'Pokedex App with React, Tailwind, and Pokemon API. This is a simple pokedex app that allows you to search for a pokemon and see its details. Built for fun.',
    tags: ['React', 'Tailwind', 'Pokemon API'],
    image: '/images/projects/pokedex.png',
    links: [
      { label: 'Live Site', href: 'https://pokedex-v2-delta.vercel.app/', type: 'primary' },
      { label: 'Repo', href: 'https://github.com/Zander-M75/PokedexV2' },
    ],
  },
  {
    id: 4,
    title: 'Gradr — AI Card Grading Concept',
    category: 'web',
    description: 'Brand identity and prototype for AI-powered sports card grading service.',
    tags: ['UI/UX', 'Figma', 'Branding'],
    image: '/images/projects/gradr-thumbnail.png',
    links: [
      { label: 'View Case Study', href: 'https://tide-comet-ad3.notion.site/Case-Study-Gradr-The-Smart-Way-to-Grade-Cards-291dafd5d4668076b5dcf5792ff5f04b', type: 'primary' },
    ],
  },
  {
    id: 2,
    title: 'AHS Connect — Static Site',
    category: 'web',
    description: 'Clean small business landing page with sticky nav and hero video for local hotel procurement services.',
    tags: ['React', 'Tailwind', 'Vite'],
    image: '/images/projects/hotel-hero.png',
    links: [
      { label: 'Live Site', href: 'https://ahs-connect.com/', type: 'primary' },
      { label: 'Repo', href: 'https://github.com/Zander-M75/AHS' },
    ],
  },
  // {
  //   id: 10,
  //   title: 'SuperStore Analysis & Dashboard',
  //   category: 'data',
  //   description: 'An interactive Tableau project analyzing the Kaggle Superstore dataset to uncover product profitability and regional performance insights.',
  //   tags: ['Google Sheets', 'Tableau', 'Business Analysis'],
  //   image: '/images/projects/superstore.webp',
  //   links: [
  //     { label: 'View Project', href: 'https://tide-comet-ad3.notion.site/Superstore-Profitability-Inventory-Insights-29adafd5d4668001890bfd433b1706f7', type: 'primary' },
  //   ],
  // },
  {
    id: 3,
    title: 'Pane — Client Portal Generator',
    category: 'web',
    description: 'Web app with templates for invoices, tasks, and schedules for freelancers.',
    tags: ['React', 'Firebase', 'Auth'],
    image: '/images/projects/pane.png',
    status: 'in-progress',
    links: [
      // { label: 'Demo', href: '#', type: 'primary' },
      // { label: 'Repo', href: '#' },
    ],
  },
  
  
  // {
  //   id: 5,
  //   title: 'NBA Draft Analysis',
  //   category: 'data',
  //   description: 'Interactive dashboard analyzing draft pick value and player performance metrics.',
  //   tags: ['Tableau', 'Python', 'Data Analysis'],
  //   image: '/images/projects/NBA.webp',
  //   status: 'in-progress',
  //   links: [
  //     // { label: 'View Dashboard', href: '#', type: 'primary' },
  //     // { label: 'GitHub', href: '#' },
  //   ],
  // },
  // {
  //   id: 9,
  //   title: 'NFL Spread Market Analysis and Team Performance Modeling',
  //   category: 'data',
  //   description: 'Multi-season NFL analytics project (2020–present) evaluating team performance vs. the Vegas spread by tracking cover rates, margin vs. closing line, and market mispricing trends.',
  //   tags: ['Tableau', 'Python', 'R', 'SQL', 'Data Analysis'],
  //   image: '/images/projects/NFL.jpeg',
  //   status: 'in-progress',
  //   links: [
  //     // { label: 'View Dashboard', href: '#', type: 'primary' },
  //     // { label: 'GitHub', href: '#' },
  //   ],
  // },
  {
    id: 6,
    title: 'Portfolio Website',
    category: 'web',
    description: 'This site! Modern one-page portfolio with smooth animations and dark mode.',
    tags: ['React', 'Tailwind', 'Framer Motion'],
    image: '/images/projects/Portfolio-thumbnail.png',
    links: [
      { label: 'GitHub', href: 'https://github.com/Zander-M75/Personal-Website', type: 'primary' },
    ],
  },
 
];

const filters = ['All', 'Data', 'Web'];

const statusLabels = { 'in-progress': 'In Progress', beta: 'Beta' };

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const filteredProjects = projectsData.filter((project) => {
    if (activeFilter === 'All') return true;
    return [].concat(project.category).includes(activeFilter.toLowerCase());
  });

  return (
    <section id="projects" className="section-padding bg-navy/5 dark:bg-offwhite/5">
      <div className="container-width">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Projects
          </h2>
          <p className="text-lg text-navy/70 dark:text-offwhite/70 mb-8">
            Selected work — live demos, repos, and case studies.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-3 justify-center">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeFilter === filter
                    ? 'bg-mint text-navy shadow-lg'
                    : 'bg-navy/10 dark:bg-offwhite/10 hover:bg-navy/20 dark:hover:bg-offwhite/20'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group bg-offwhite dark:bg-navy rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 border border-navy/10 dark:border-offwhite/10"
            >
              {/* Thumbnail */}
              <div className={`${project.imageAspect || 'aspect-video'} bg-gradient-to-br from-mint/20 to-navy/20 flex items-center justify-center relative overflow-hidden`}>
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-4xl font-bold text-navy/20 dark:text-offwhite/20">
                    {project.title.charAt(0)}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-xl font-display font-bold group-hover:text-mint transition-colors">
                    {project.title}
                  </h3>
                  {statusLabels[project.status] && (
                    <span className="px-2 py-1 text-xs font-semibold bg-mint/20 text-mint rounded-md whitespace-nowrap">
                      {statusLabels[project.status]}
                    </span>
                  )}
                </div>
                <p className="text-sm text-navy/70 dark:text-offwhite/70 mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-navy/5 dark:bg-offwhite/5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                        link.type === 'primary'
                          ? 'bg-mint text-navy hover:bg-mint/90'
                          : 'bg-navy/10 dark:bg-offwhite/10 hover:bg-navy/20 dark:hover:bg-offwhite/20'
                      }`}
                    >
                      {link.label} →
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

