import { CAREER_PATHS, type CareerPath } from '../data/careers';
import { calculateCompatibility, type UserProfile } from '../utils/ai';

export function renderDashboard(container: HTMLElement, profile: UserProfile) {
  // 1. Calculate compatibility for all careers
  const matches = CAREER_PATHS.map(c => calculateCompatibility(profile, c))
    .sort((a, b) => b.overallScore - a.overallScore);

  let selectedId = matches[0].careerId;

  function draw() {
    const selectedMatch = matches.find(m => m.careerId === selectedId)!;
    const selectedCareer = CAREER_PATHS.find(c => c.id === selectedId)!;

    container.innerHTML = `
      <div class="banner-welcome glass-panel" style="padding: 1.5rem 2rem; margin-bottom: 1.5rem; border-radius: var(--radius-md);">
        <div class="welcome-text-section">
          <h2>Welcome back, ${profile.name}! 👋</h2>
          <p style="color: var(--text-muted); font-size: 0.95rem;">
            Here is your personalized AI Career Plan based on your profile (${profile.branch}, ${profile.year}, CGPA: ${profile.gpa}).
          </p>
        </div>
        <div style="text-align: right;">
          <button id="reassess-btn" class="btn btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.85rem;">
            ⚙️ Edit Assessment Profile
          </button>
        </div>
      </div>

      <div class="dashboard-container">
        <!-- Sidebar Navigation (Career Match Cards) -->
        <div class="career-matches-list">
          <h3 style="font-size: 1.15rem; margin-bottom: 0.5rem; color: var(--text-main); font-family: 'Outfit';">Matched Tracks</h3>
          ${matches.map(m => {
            const isActive = m.careerId === selectedId;
            let scoreClass = 'score-badge-high';
            if (m.overallScore < 70) scoreClass = 'score-badge-med';
            if (m.overallScore < 45) scoreClass = 'score-badge-low';

            return `
              <div class="career-match-card ${isActive ? 'active' : ''}" data-career-id="${m.careerId}">
                <div>
                  <div class="career-match-title">${m.careerTitle}</div>
                  <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.25rem;">
                    Skills: ${m.skillMatchScore}% | Interests: ${m.interestMatchScore}%
                  </div>
                </div>
                <div class="career-match-score ${scoreClass}">${m.overallScore}%</div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Career Pathway Details Dashboard -->
        <div class="career-detail-panel glass-panel" style="margin-bottom: 0;">
          <div class="career-detail-header">
            <div>
              <h2 style="font-size: 1.8rem; margin-bottom: 0.25rem;">${selectedCareer.title}</h2>
              <p style="color: var(--text-muted); font-size: 0.92rem; line-height: 1.5;">${selectedCareer.description}</p>
              
              <div class="career-detail-meta">
                <span class="meta-pill meta-pill-salary">💰 Average Salary: ${selectedCareer.salaryRange}</span>
                <span class="meta-pill meta-pill-demand">🔥 Market Demand: ${selectedCareer.marketDemand}</span>
              </div>
            </div>
            
            <div style="text-align: right; min-width: 140px;">
              <div style="font-size: 0.75rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 0.2rem;">Compatibility</div>
              <div style="font-size: 2.2rem; font-weight: 900; background: var(--primary-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-family: 'Outfit';">
                ${selectedMatch.overallScore}%
              </div>
            </div>
          </div>

          <!-- Tabs inside detail panel -->
          <div style="display: flex; gap: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.75rem; margin-bottom: 1.5rem;">
            <button class="nav-tab active detail-subtab" data-tab-id="roadmap">🗺️ Learning Roadmap</button>
            <button class="nav-tab detail-subtab" data-tab-id="gaps">📊 Skill Gap Analysis</button>
            <button class="nav-tab detail-subtab" data-tab-id="projects">💡 Recommended Projects</button>
            <button class="nav-tab detail-subtab" data-tab-id="work">🕒 Typical Work Day</button>
          </div>

          <!-- TAB CONTENT: ROADMAP -->
          <div id="subtab-content-roadmap" class="subtab-content">
            <h3 style="font-size: 1.25rem; margin-bottom: 0.5rem; font-family: 'Outfit';">Guided Learning Pathways</h3>
            <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1.5rem;">Follow these curated, milestone-based learning plans to build industry-ready capability.</p>
            
            <div class="roadmap-timeline">
              ${selectedCareer.roadmap.map(step => `
                <div class="roadmap-step">
                  <div class="roadmap-step-node"></div>
                  <div class="roadmap-card">
                    <div class="roadmap-card-header">
                      <span class="roadmap-phase-tag">Phase ${step.phase}: ${step.title}</span>
                      <span class="roadmap-duration">⏳ Est: ${step.duration}</span>
                    </div>
                    <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.8rem;">${step.description}</p>
                    
                    <ul class="roadmap-topics-list">
                      ${step.topics.map(t => `<li class="roadmap-topic-item">${t}</li>`).join('')}
                    </ul>

                    <div class="roadmap-resources-container">
                      <span style="font-size: 0.8rem; font-weight: 600; color: var(--text-normal); margin-right: 0.5rem; display: flex; align-items: center;">Resources:</span>
                      ${step.resources.map(r => `
                        <a href="${r.url}" target="_blank" class="roadmap-resource-link">
                          <span>🌐 ${r.name} (${r.type})</span>
                        </a>
                      `).join('')}
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- TAB CONTENT: SKILL GAP & RADAR -->
          <div id="subtab-content-gaps" class="subtab-content" style="display: none;">
            <div class="grid-2" style="align-items: start;">
              
              <!-- Left side: SVG Radar Chart -->
              <div class="chart-container">
                <h4 style="font-size: 1rem; margin-bottom: 1rem; text-align: center;">Skill Fit Visualization</h4>
                <div id="radar-chart-placeholder">
                  ${generateRadarChartSvg(profile, selectedCareer)}
                </div>
                <div class="chart-legend">
                  <div class="legend-item"><span class="legend-color legend-user"></span><span>Your Level</span></div>
                  <div class="legend-item"><span class="legend-color legend-required"></span><span>Industry Standard</span></div>
                </div>
              </div>

              <!-- Right side: Gap bar items -->
              <div>
                <h4 style="font-size: 1.05rem; margin-bottom: 0.8rem;">Target Competency Audit</h4>
                <p style="color: var(--text-muted); font-size: 0.82rem; margin-bottom: 1.5rem;">
                  A detailed comparison showing how your skills rate against role benchmarks. Add missing skills in your resume analysis.
                </p>

                ${selectedCareer.coreSkills.map(req => {
                  const userLevel = profile.skills[req.name] || 0;
                  const ratio = Math.round((userLevel / 5) * 100);
                  const reqRatio = Math.round((req.requiredLevel / 5) * 100);

                  return `
                    <div class="gap-bar-container">
                      <div class="gap-bar-info">
                        <span style="font-weight: 500; color: var(--text-main);">${req.name}</span>
                        <span style="color: var(--text-muted); font-size: 0.78rem;">
                          You: <strong>${userLevel}/5</strong> | Req: <strong>${req.requiredLevel}/5</strong>
                        </span>
                      </div>
                      <div class="gap-bar-track">
                        <div class="gap-bar-user" style="width: ${ratio}%;"></div>
                        <div class="gap-bar-required-line" style="left: ${reqRatio}%;"></div>
                      </div>
                    </div>
                  `;
                }).join('')}

                ${selectedMatch.skillGaps.length === 0 ? `
                  <div class="alert-tip" style="margin-top: 1.5rem; background: rgba(16, 185, 129, 0.05); border-color: rgba(16, 185, 129, 0.15); color: #10b981;">
                    Outstanding! You meet all required baseline technical proficiencies for this career profile. Focus on building high-tier portfolio projects!
                  </div>
                ` : `
                  <div class="alert-tip" style="margin-top: 1.5rem;">
                    Priority study focus: work on upgrading your **${selectedMatch.skillGaps[0].skillName}** and **${selectedMatch.skillGaps[1] ? selectedMatch.skillGaps[1].skillName : 'related tools'}** to bridge gaps.
                  </div>
                `}
              </div>

            </div>
          </div>

          <!-- TAB CONTENT: RECOMMENDED PROJECTS -->
          <div id="subtab-content-projects" class="subtab-content" style="display: none;">
            <h3 style="font-size: 1.25rem; margin-bottom: 0.5rem; font-family: 'Outfit';">Target Portfolio Projects</h3>
            <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1.5rem;">Building these custom practical projects will validate your competence to engineering recruiters.</p>
            
            <div class="projects-grid">
              ${selectedCareer.projects.map(proj => `
                <div class="project-suggestion-card">
                  <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                      <h4 style="font-size: 1rem; color: var(--text-main);">${proj.name}</h4>
                      <span class="project-card-difficulty difficulty-${proj.difficulty}">${proj.difficulty}</span>
                    </div>
                    <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.45;">${proj.description}</p>
                  </div>
                  <div class="project-card-keywords">
                    ${proj.keywords.map(k => `<span class="project-keyword">${k}</span>`).join('')}
                  </div>
                </div>
              `).join('')}
            </div>

            <div class="alert-tip" style="margin-top: 1.5rem;">
              Tip: Include these projects on GitHub, and document your challenges, code layout, and architecture in the README file.
            </div>
          </div>

          <!-- TAB CONTENT: TYPICAL DAY -->
          <div id="subtab-content-work" class="subtab-content" style="display: none;">
            <h3 style="font-size: 1.25rem; margin-bottom: 0.5rem; font-family: 'Outfit';">Day in the Life</h3>
            <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1.5rem;">A peek into the typical daily operations, collaborative tasks, and schedules of this role.</p>
            
            <div style="background: rgba(0,0,0,0.1); padding: 1.5rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
              <ul style="display: flex; flex-direction: column; gap: 1rem; padding-left: 1.2rem;">
                ${selectedCareer.typicalDay.map(task => `
                  <li style="color: var(--text-normal); font-size: 0.95rem; line-height: 1.4;">
                    ${task}
                  </li>
                `).join('')}
              </ul>
            </div>
            
            <p style="color: var(--text-muted); font-size: 0.8rem; margin-top: 1.5rem; text-align: center; font-style: italic;">
              "Technical capability gets you the interview; continuous learning and collaborative adaptiveness guarantees career success."
            </p>
          </div>

        </div>
      </div>
    `;

    setupListeners();
  }

  function setupListeners() {
    // Reassess button
    const reassessBtn = container.querySelector('#reassess-btn');
    reassessBtn?.addEventListener('click', () => {
      // Trigger event or callback to return to Assessment wizard
      container.dispatchEvent(new CustomEvent('nav-reassess'));
    });

    // Career Sidebar Matches Selection
    const cards = container.querySelectorAll('.career-match-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-career-id') || '';
        if (id && id !== selectedId) {
          selectedId = id;
          draw();
        }
      });
    });

    // Detail Panel Tabs
    const subtabs = container.querySelectorAll('.detail-subtab');
    subtabs.forEach(tab => {
      tab.addEventListener('click', () => {
        subtabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const tabId = tab.getAttribute('data-tab-id') || '';
        
        // Hide all subtab contents
        const contents = container.querySelectorAll('.subtab-content');
        contents.forEach(c => (c as HTMLElement).style.display = 'none');

        // Show selected subtab content
        const activeContent = container.querySelector(`#subtab-content-${tabId}`);
        if (activeContent) {
          (activeContent as HTMLElement).style.display = 'block';
        }
      });
    });
  }

  /**
   * Generates a fully responsive SVG-based Radar Chart for skill mapping
   */
  function generateRadarChartSvg(profile: UserProfile, career: CareerPath): string {
    const N = career.coreSkills.length;
    const cx = 160;
    const cy = 160;
    const rMax = 100;
    
    // Concentric reference polygons representing levels 1 to 5
    let refPolygons = '';
    for (let level = 1; level <= 5; level++) {
      const currentRadius = (level / 5) * rMax;
      const points: string[] = [];
      for (let i = 0; i < N; i++) {
        const angle = (i * (2 * Math.PI / N)) - (Math.PI / 2);
        const px = cx + currentRadius * Math.cos(angle);
        const py = cy + currentRadius * Math.sin(angle);
        points.push(`${px},${py}`);
      }
      refPolygons += `
        <polygon points="${points.join(' ')}" 
                 fill="none" 
                 stroke="rgba(255,255,255,0.06)" 
                 stroke-width="1" />
        <circle cx="${cx}" cy="${cy}" r="${currentRadius}" fill="none" stroke="rgba(255,255,255,0.02)" />
      `;
    }

    // Grid spokes (lines from center to outer nodes)
    let spokes = '';
    const labelNodes: string[] = [];
    for (let i = 0; i < N; i++) {
      const angle = (i * (2 * Math.PI / N)) - (Math.PI / 2);
      const outerX = cx + rMax * Math.cos(angle);
      const outerY = cy + rMax * Math.sin(angle);
      spokes += `<line x1="${cx}" y1="${cy}" x2="${outerX}" y2="${outerY}" stroke="rgba(255,255,255,0.08)" stroke-width="1" />`;

      // Calculate label coordinates (offset slightly outward)
      const labelDistance = rMax + 24;
      const lx = cx + labelDistance * Math.cos(angle);
      const ly = cy + labelDistance * Math.sin(angle);
      
      // Determine text anchor based on angle to avoid overlapping
      let textAnchor = 'middle';
      if (Math.cos(angle) > 0.15) textAnchor = 'start';
      else if (Math.cos(angle) < -0.15) textAnchor = 'end';

      let dy = '0.35em';
      if (angle === -Math.PI / 2) dy = '-0.2em';
      else if (angle === Math.PI / 2) dy = '0.9em';

      labelNodes.push(`
        <text x="${lx}" y="${ly}" 
              text-anchor="${textAnchor}" 
              dy="${dy}"
              fill="#94a3b8" 
              font-size="9" 
              font-family="'Inter', sans-serif" 
              font-weight="500">
          ${career.coreSkills[i].name}
        </text>
      `);
    }

    // Required industry standard path coordinates
    const reqPoints: string[] = [];
    for (let i = 0; i < N; i++) {
      const level = career.coreSkills[i].requiredLevel;
      const currentRadius = (level / 5) * rMax;
      const angle = (i * (2 * Math.PI / N)) - (Math.PI / 2);
      const px = cx + currentRadius * Math.cos(angle);
      const py = cy + currentRadius * Math.sin(angle);
      reqPoints.push(`${px},${py}`);
    }

    // User path coordinates
    const userPoints: string[] = [];
    for (let i = 0; i < N; i++) {
      const skillName = career.coreSkills[i].name;
      const level = profile.skills[skillName] || 0;
      const currentRadius = (level / 5) * rMax;
      const angle = (i * (2 * Math.PI / N)) - (Math.PI / 2);
      const px = cx + currentRadius * Math.cos(angle);
      const py = cy + currentRadius * Math.sin(angle);
      userPoints.push(`${px},${py}`);
    }

    return `
      <svg viewBox="0 0 320 320" class="radar-chart-svg">
        <!-- Grid Background -->
        ${refPolygons}
        ${spokes}

        <!-- Industry Requirement Polygon (Translucent Teal) -->
        <polygon points="${reqPoints.join(' ')}" 
                 fill="rgba(20, 184, 166, 0.15)" 
                 stroke="#14b8a6" 
                 stroke-dasharray="3,3"
                 stroke-width="1.5" />

        <!-- User Skill Polygon (Solid Purple Gradient-like Glow) -->
        <polygon points="${userPoints.join(' ')}" 
                 fill="rgba(99, 102, 241, 0.35)" 
                 stroke="#6366f1" 
                 stroke-width="2.5" />

        <!-- User Nodes (points on vertices) -->
        ${userPoints.map(p => {
          const coords = p.split(',');
          return `<circle cx="${coords[0]}" cy="${coords[1]}" r="4.5" fill="#a855f7" stroke="#fff" stroke-width="1" />`;
        }).join('')}

        <!-- Labels -->
        ${labelNodes.join('')}
      </svg>
    `;
  }

  // Initial draw
  draw();
}
