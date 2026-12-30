import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play, Check, Sparkles, Film, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';

export default function ProjectsSection() {
  const { data } = usePortfolio();
  const { projects } = data;

  const [activeProject, setActiveProject] = useState(0);
  const current = projects[activeProject] || projects[0];

  return (
    <section className="section projects-section section-shell" id="projects">
      <div className="section-label">
        <span>03</span>
        <i />
        MAIN SHOWREEL &amp; SELECTED EDITS
      </div>

      <div className="section-header-row">
        <div>
          <span className="section-badge">
            <Sparkles size={13} /> FEATURED VIDEO SHOWREEL
          </span>
          <h2 className="section-title">
            EDITS INTO <br />
            <span className="gradient-text">CINEMATIC REALITY.</span>
          </h2>
        </div>
        <p className="section-subtitle">
          A curated showreel of events, sports, hospitality, commercial promos, and 4K storytelling — edited with Adobe Premiere Pro, After Effects, and Character Animator.
        </p>
      </div>

      {/* Main Interactive Showreel Player */}
      {current && current.embedUrl && (
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{
            marginBottom: '2.5rem',
            borderRadius: '20px',
            overflow: 'hidden',
            border: '1px solid rgba(220, 38, 38, 0.35)',
            background: '#0b0b0d',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '14px 20px',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              flexWrap: 'wrap'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Film size={16} color="#ef4444" />
              <span style={{ fontWeight: 700, color: '#fff', letterSpacing: '0.5px' }}>
                {current.number} / {current.title}
              </span>
              <span
                style={{
                  fontSize: '0.72rem',
                  padding: '2px 10px',
                  borderRadius: '999px',
                  border: '1px solid rgba(239,68,68,0.5)',
                  color: '#ef4444',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}
              >
                {current.badge}
              </span>
            </div>
            <a
              href={current.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.78rem',
                color: '#e5e7eb',
                textDecoration: 'none'
              }}
            >
              <span>Open in Drive</span>
              <ExternalLink size={13} />
            </a>
          </div>
          <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', background: '#000' }}>
            <iframe
              src={current.embedUrl}
              title={current.title}
              allow="autoplay; fullscreen"
              allowFullScreen
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: 0
              }}
            />
          </div>
        </motion.div>
      )}

      {/* Selected Videos Grid */}
      <div className="projects-grid">
        {projects.map((project, idx) => {
          const isSelected = activeProject === idx;

          return (
            <motion.article
              key={project.id}
              className={`cinematic-project-card ${isSelected ? 'active-card' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: Math.min(idx * 0.07, 0.35) }}
              onClick={() => setActiveProject(idx)}
              style={{
                '--project-accent': project.accentColor,
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Full-bleed video thumbnail background with readable dark overlay */}
              {project.thumbnailUrl && (
                <>
                  <img
                    src={project.thumbnailUrl}
                    alt={`${project.title} background thumbnail`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: isSelected ? 0.55 : 0.38,
                      filter: 'brightness(0.75) saturate(1.05)',
                      transform: isSelected ? 'scale(1.04)' : 'scale(1)',
                      transition: 'transform 0.5s ease, opacity 0.4s ease',
                      pointerEvents: 'none',
                      zIndex: 0
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(10,10,12,0.72) 0%, rgba(10,10,12,0.82) 55%, rgba(10,10,12,0.94) 100%)',
                      pointerEvents: 'none',
                      zIndex: 1
                    }}
                  />
                </>
              )}

              <div className="project-top-meta" style={{ position: 'relative', zIndex: 2 }}>
                <span className="project-index">/{project.number}</span>
                <span className="project-badge" style={{ borderColor: project.accentColor }}>
                  <i style={{ background: project.accentColor }} />
                  {project.badge}
                </span>
              </div>

              <div className="project-body" style={{ position: 'relative', zIndex: 2 }}>
                <span className="project-category">{project.category}</span>
                <h3 className="project-heading">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-features-list">
                  <h4 className="features-label">
                    <Film size={13} /> Highlights:
                  </h4>
                  <ul>
                    {project.features.slice(0, 4).map((feat, fIdx) => (
                      <li key={fIdx}>
                        <Check size={12} className="check-icon" style={{ color: project.accentColor }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-tech-tags">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-actions" style={{ position: 'relative', zIndex: 2 }}>
                <button
                  type="button"
                  className="project-btn primary-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveProject(idx);
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <Play size={14} />
                  <span>{isSelected ? 'NOW PLAYING' : 'PLAY IN SHOWREEL'}</span>
                </button>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn icon-btn"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Open ${project.title} on Google Drive`}
                    title="Open in Google Drive"
                  >
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
      {/* View Full My Work / Projects Folder CTA */}
      <div
        style={{
          marginTop: '2.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          textAlign: 'center'
        }}
      >
        <p style={{ color: '#9ca3af', fontSize: '0.9rem', margin: 0 }}>
          Want to explore every video, poster, and edit in my full portfolio?
        </p>
        <a
          href="https://drive.google.com/drive/u/2/folders/1GNEmKMPwUgUFFhRM52SAnBSA_GKx7eWk"
          target="_blank"
          rel="noopener noreferrer"
          className="button button-primary"
          style={{ gap: '8px' }}
        >
          <span>MY WORK / ALL PROJECTS</span>
          <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}
