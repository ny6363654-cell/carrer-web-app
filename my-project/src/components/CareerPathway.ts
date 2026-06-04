import type { UserProfile } from '../utils/ai';

interface TimelineNode {
  id: number;
  cx: number;
  cy: number;
  title: string;
  subtitle: string;
  cgpaTarget: string;
  focusArea: string;
  actions: string[];
}

export function renderCareerPathway(container: HTMLElement, _profile: UserProfile | null) {
  let selectedNodeId = 1;

  const timelineNodes: TimelineNode[] = [
    {
      id: 1,
      cx: 80,
      cy: 120,
      title: '2nd Year B.Tech (Semesters 3 & 4)',
      subtitle: 'Skill Foundation & Stack Explorer',
      cgpaTarget: 'Keep CGPA above 8.0 to clear placements cutoffs.',
      focusArea: 'Mastering a programming language (Python/C++/Java) and understanding basic Data Structures & Algorithms.',
      actions: [
        'Establish a GitHub account and learn basic Git operations.',
        'Choose a specialization track (Web Dev, AI/ML, Embedded, Core GATE).',
        'Solve 50+ basic array/string coding problems on LeetCode/HackerRank.'
      ]
    },
    {
      id: 2,
      cx: 240,
      cy: 80,
      title: '3rd Year B.Tech (Semesters 5 & 6)',
      subtitle: 'Specialization & Portfolio building',
      cgpaTarget: 'Maintain CGPA stability, avoid backlog papers.',
      focusArea: 'Building solid portfolio projects. Start collaborating with classmates on complex hackathon projects.',
      actions: [
        'Complete 2-3 significant projects matching your career choice (e.g. React apps, ML classifiers).',
        'Participate in college coding competitions or IEEE paper presentations.',
        'Develop a customized digital resume emphasizing your toolsets.'
      ]
    },
    {
      id: 3,
      cx: 400,
      cy: 160,
      title: 'Summer Break (After Semester 6)',
      subtitle: 'Internships & Technical Preparation',
      cgpaTarget: 'N/A (Industry focused)',
      focusArea: 'Applying to internship roles via Internshala, LinkedIn, or college referrals. Acing coding screening rounds.',
      actions: [
        'Dedicate 6-8 weeks to a professional internship or research project under a professor.',
        'Practice timed online coding challenges (Strings, HashMaps, Trees, SQL).',
        'Configure your LinkedIn profile and reach out to engineering alumni for referrals.'
      ]
    },
    {
      id: 4,
      cx: 560,
      cy: 80,
      title: '4th Year B.Tech (Semester 7)',
      subtitle: 'Campus Placement Drives',
      cgpaTarget: 'Clear cutoff criteria (usually > 7.0 or 7.5 CGPA).',
      focusArea: 'Preparing with mock interview simulations, scanning resumes for keywords, and attending campus hiring drives.',
      actions: [
        'Run your resume through our Heuristic Scanner to align keywords with target JD.',
        'Aces online assessments (aptitude, logical reasoning, core computer subjects).',
        'Refine your core projects elevator pitch ("What was the bottleneck and how did you resolve it?").'
      ]
    },
    {
      id: 5,
      cx: 720,
      cy: 120,
      title: '4th Year B.Tech (Semester 8)',
      subtitle: 'Onboarding & Core Transition',
      cgpaTarget: 'Keep graduating degree clean of academic disputes.',
      focusArea: 'Finalizing graduation paperwork, preparing for corporate onboarding, or sorting GATE/higher studies admissions.',
      actions: [
        'Complete final semester major projects and thesis reviews.',
        'Study cloud deployment fundamentals (Docker, AWS) to start work productively.',
        'Maintain connections with placement coordinators for corporate training guides.'
      ]
    }
  ];

  function draw() {
    const currentNode = timelineNodes.find(n => n.id === selectedNodeId)!;

    container.innerHTML = `
      <div class="glass-panel">
        <h2 style="font-size: 1.8rem; margin-bottom: 0.5rem; font-family: 'Outfit';">B.Tech Placement Pathway Timeline</h2>
        <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 2rem;">
          An interactive overview of the engineering lifecycle. Click on the pathway node checkpoints to see details, targets, and goals for each phase.
        </p>

        <!-- SVG Timeline Wave -->
        <div class="pathway-svg-container">
          <svg viewBox="0 0 800 240" class="timeline-pathway-svg" preserveAspectRatio="xMinYMin meet">
            <!-- Background grid lines -->
            <line x1="50" y1="120" x2="750" y2="120" stroke="rgba(255,255,255,0.03)" stroke-width="2" />
            
            <!-- Connection path curves (Sine-like wave) -->
            <path d="M 80,120 C 160,100 160,80 240,80 C 320,80 320,160 400,160 C 480,160 480,80 560,80 C 640,80 640,120 720,120" 
                  fill="none" 
                  stroke="rgba(255, 255, 255, 0.08)" 
                  stroke-width="6" 
                  stroke-linecap="round" />

            <!-- Active glowing line segment up to selected node -->
            <path d="${generateActivePathString(timelineNodes, selectedNodeId)}" 
                  fill="none" 
                  stroke="url(#pathway-gradient)" 
                  stroke-width="6" 
                  stroke-linecap="round" />

            <!-- Gradients Definition -->
            <defs>
              <linearGradient id="pathway-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#6366f1" />
                <stop offset="100%" stop-color="#a855f7" />
              </linearGradient>
            </defs>

            <!-- Draw node circles -->
            ${timelineNodes.map(node => {
              const isSelected = node.id === selectedNodeId;
              const isCompleted = node.id < selectedNodeId;
              const fill = isSelected ? '#a855f7' : isCompleted ? '#6366f1' : '#1e293b';
              const stroke = isSelected ? '#ffffff' : isCompleted ? '#6366f1' : 'rgba(255,255,255,0.2)';
              const strokeWidth = isSelected ? 4 : 2;
              const r = isSelected ? 12 : 9;

              return `
                <g class="timeline-node-dot ${isSelected ? 'selected' : ''}" data-node-id="${node.id}">
                  <!-- Glowing circle background -->
                  ${isSelected ? `<circle cx="${node.cx}" cy="${node.cy}" r="20" fill="rgba(168, 85, 247, 0.18)" />` : ''}
                  
                  <circle cx="${node.cx}" cy="${node.cy}" r="${r}" 
                          fill="${fill}" 
                          stroke="${stroke}" 
                          stroke-width="${strokeWidth}" />
                  
                  <!-- Label -->
                  <text x="${node.cx}" y="${node.cy - r - 8}" 
                        text-anchor="middle" 
                        fill="${isSelected ? '#fff' : '#94a3b8'}" 
                        font-size="9" 
                        font-family="'Inter', sans-serif" 
                        font-weight="${isSelected ? '700' : '500'}">
                    ${node.subtitle.split(' ')[0]}..
                  </text>
                </g>
              `;
            }).join('')}
          </svg>
        </div>

        <!-- Node details panel -->
        <div class="pathway-details-card" style="animation: fadeIn 0.3s ease-out;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; border-bottom: 1px solid rgba(255,255,255,0.04); padding-bottom: 0.75rem;">
            <div>
              <span style="font-size: 0.8rem; font-weight: 700; color: #a855f7; text-transform: uppercase; letter-spacing: 0.05em;">Timeline Point Checkpoint #${currentNode.id}</span>
              <h3 style="font-size: 1.35rem; margin-top: 0.15rem; color: var(--text-main);">${currentNode.title}</h3>
            </div>
            <div style="text-align: right; background: rgba(99, 102, 241, 0.08); border: 1px solid rgba(99, 102, 241, 0.2); padding: 0.35rem 0.8rem; border-radius: 4px;">
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">Target Metric</span>
              <strong style="color: #6366f1; font-size: 0.9rem;">${currentNode.subtitle}</strong>
            </div>
          </div>

          <div class="grid-2" style="margin-bottom: 1rem; gap: 2rem;">
            <div>
              <h4 style="font-size: 0.95rem; margin-bottom: 0.4rem; color: var(--text-main);">🎯 CGPA Target Guidelines</h4>
              <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.5;">${currentNode.cgpaTarget}</p>

              <h4 style="font-size: 0.95rem; margin-top: 1rem; margin-bottom: 0.4rem; color: var(--text-main);">🔍 Skill Focus Objective</h4>
              <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.5;">${currentNode.focusArea}</p>
            </div>

            <div>
              <h4 style="font-size: 0.95rem; margin-bottom: 0.5rem; color: var(--text-main);">📋 Action Checklist Checklist</h4>
              <ul style="display: flex; flex-direction: column; gap: 0.5rem; padding-left: 1.1rem; font-size: 0.85rem; color: var(--text-normal);">
                ${currentNode.actions.map(action => `<li>${action}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; margin-top: 1.5rem;">
          <button id="pathway-prev" class="btn btn-secondary" style="padding: 0.4rem 1rem; font-size: 0.85rem;" ${selectedNodeId === 1 ? 'disabled' : ''}>
            ← Prior Checkpoint
          </button>
          <button id="pathway-next" class="btn btn-secondary" style="padding: 0.4rem 1rem; font-size: 0.85rem;" ${selectedNodeId === timelineNodes.length ? 'disabled' : ''}>
            Following Checkpoint →
          </button>
        </div>
      </div>
    `;

    setupListeners();
  }

  function generateActivePathString(_nodes: TimelineNode[], maxId: number): string {
    if (maxId <= 1) return 'M 80,120';
    if (maxId === 2) return 'M 80,120 C 160,100 160,80 240,80';
    if (maxId === 3) return 'M 80,120 C 160,100 160,80 240,80 C 320,80 320,160 400,160';
    if (maxId === 4) return 'M 80,120 C 160,100 160,80 240,80 C 320,80 320,160 400,160 C 480,160 480,80 560,80';
    return 'M 80,120 C 160,100 160,80 240,80 C 320,80 320,160 400,160 C 480,160 480,80 560,80 C 640,80 640,120 720,120';
  }

  function setupListeners() {
    // Checkpoint nodes on SVG
    const nodes = container.querySelectorAll('.timeline-node-dot');
    nodes.forEach(n => {
      n.addEventListener('click', () => {
        const id = parseInt(n.getAttribute('data-node-id') || '1');
        if (id && id !== selectedNodeId) {
          selectedNodeId = id;
          draw();
        }
      });
    });

    // Navigation buttons
    const prevBtn = container.querySelector('#pathway-prev');
    prevBtn?.addEventListener('click', () => {
      if (selectedNodeId > 1) {
        selectedNodeId--;
        draw();
      }
    });

    const nextBtn = container.querySelector('#pathway-next');
    nextBtn?.addEventListener('click', () => {
      if (selectedNodeId < timelineNodes.length) {
        selectedNodeId++;
        draw();
      }
    });
  }

  // Initial draw
  draw();
}
