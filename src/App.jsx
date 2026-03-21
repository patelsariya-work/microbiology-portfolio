import React, { useEffect } from 'react';
import { Microscope, Beaker, Dna, ArrowRight } from 'lucide-react';
import { EDUCATION, MICROBIOLOGY_SKILLS } from './data';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-up');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="organic-shape shape-1"></div>
      <div className="organic-shape shape-2"></div>

      <header className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <div className="container">
          <div className="animate-on-scroll" style={{ maxWidth: '900px' }}>
            <span className="sci-tag">Research & Laboratory</span>
            <h1 className="title-primary">
              Advancing environmental <br />
              <span className="title-italic">microbial analysis</span>
            </h1>
            <p style={{ maxWidth: '600px', fontSize: '1.25rem', marginBottom: '3rem' }}>
              Sariya Bablu Patel is a microbiologist specializing in advanced culturing, systematic environmental isolation, and rigorous biochemical documentation.
            </p>

            <a href="#competencies" style={{
              display: 'inline-flex', alignItems: 'center', gap: '12px',
              fontFamily: 'var(--font-serif)', fontSize: '1.1rem',
              color: 'var(--text-primary)', textDecoration: 'none',
              borderBottom: '1px solid var(--text-primary)', paddingBottom: '4px'
            }}>
              Explore Methodologies <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </header>

      <section id="competencies" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="grid-2-asym animate-on-scroll">
            <div>
              <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Analytical Expertise</h2>
              <p>
                Bridging meticulous wet-lab technique with comprehensive theoretical knowledge to execute complex isolation workflows.
              </p>
            </div>

            <div className="grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
              {MICROBIOLOGY_SKILLS.map((set, idx) => (
                <div key={idx} className="sci-card fade-in-up" style={{ animationDelay: `${idx * 0.15}s` }}>
                  <span className="sci-card-number">FIG. 0{idx + 1}</span>
                  <div style={{ marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                    {idx === 0 ? <Microscope size={32} strokeWidth={1} /> : idx === 1 ? <Beaker size={32} strokeWidth={1} /> : <Dna size={32} strokeWidth={1} />}
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{set.category}</h3>
                  <ul className="skills-list">
                    {set.skills.map((skill, i) => (
                      <li key={i}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="grid-2-asym animate-on-scroll">
          <div style={{ paddingRight: '4rem' }}>
            <span className="sci-tag">Chronology</span>
            <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Academic Journey</h2>
            <p>
              A documented history of formal training in microbiology, emphasizing rigorous dissertation work and laboratory protocols.
            </p>
          </div>

          <div className="timeline-block animate-on-scroll delay-1">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="timeline-item">
                <span className="year-stamp">{edu.period}</span>
                <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{edu.degree}</h3>
                <p style={{ fontWeight: '500', color: 'var(--text-primary)', marginBottom: '1rem' }}>{edu.institution}</p>
                <p>{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="container section" style={{ paddingBottom: '3rem', paddingTop: '3rem', borderTop: '1px solid var(--border-light)', textAlign: 'center' }}>
        <p style={{ fontSize: '0.9rem' }}>
          Documented Work • <i>Sariya Patel</i> • {new Date().getFullYear()}
        </p>
      </footer>
    </>
  );
}

export default App;
