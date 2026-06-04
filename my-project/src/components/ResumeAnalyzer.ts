import { CAREER_PATHS } from '../data/careers';
import { analyzeResume, type UserProfile, type ResumeAnalysisResult } from '../utils/ai';

export function renderResumeAnalyzer(container: HTMLElement, _profile: UserProfile | null) {
  // Sort paths based on recommendation or simple alphabetical order. If profile exists, sort by best matches.
  const careers = CAREER_PATHS;
  
  // Local state
  let resumeText = '';
  let targetCareerId = careers[0].id;
  let isAnalyzing = false;
  let analysisResult: ReturnType<typeof analyzeResume> | null = null;

  function draw() {
    container.innerHTML = `
      <div class="glass-panel">
        <h2 style="font-size: 1.8rem; margin-bottom: 0.5rem; font-family: 'Outfit';">AI Resume Analyzer & Gap Scanner</h2>
        <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 2rem;">
          Paste your current resume details below. Our heuristic compiler audits your keyword coverage, project metrics, action verbs, and suggests actionable corrections for your target industry role.
        </p>

        <div class="grid-2" style="grid-template-columns: 1.2fr 0.8fr; gap: 2rem; align-items: start;">
          <!-- Left side: Paste input box -->
          <div>
            <div class="form-group">
              <label class="form-label" for="target-career">Select Your Target Placement Career</label>
              <select id="target-career" class="form-select">
                ${careers.map(c => `<option value="${c.id}" ${c.id === targetCareerId ? 'selected' : ''}>${c.title}</option>`).join('')}
              </select>
            </div>

            <div class="form-group" style="margin-bottom: 1.25rem;">
              <label class="form-label" for="resume-paste-text">Paste Your Resume Details (Plain Text)</label>
              <textarea id="resume-paste-text" class="form-textarea analyzer-textarea" placeholder="Paste your education, skills, projects, and summaries here...">${resumeText}</textarea>
            </div>

            <div style="display: flex; gap: 1rem;">
              <button id="scan-resume-btn" class="btn btn-primary" ${isAnalyzing || !resumeText.trim() ? 'disabled' : ''}>
                ${isAnalyzing ? '⚡ Parsing Keywords...' : '🔬 Audit Resume Stack'}
              </button>
              <button id="load-sample-resume-btn" class="btn btn-secondary">
                Load Sample B.Tech Resume
              </button>
            </div>

            <!-- Loader -->
            ${isAnalyzing ? `
              <div style="margin-top: 1.5rem; text-align: center; padding: 1.5rem; background: rgba(99,102,241,0.02); border: 1px dashed rgba(99,102,241,0.3); border-radius: var(--radius-sm); animation: pulse 1.5s infinite;">
                <div style="font-weight: 600; color: #6366f1;">Analyzing Resume Semantics & Skills Gaps...</div>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.35rem;">Comparing structure, action verbs, metrics density, and key certifications.</div>
              </div>
            ` : ''}
          </div>

          <!-- Right side: Quick template guide / dynamic results -->
          <div id="analysis-results-pane">
            ${analysisResult ? renderResults(analysisResult) : renderPlaceholderGuide()}
          </div>
        </div>
      </div>
    `;

    setupListeners();
  }

  function renderPlaceholderGuide() {
    return `
      <div style="background: rgba(255, 255, 255, 0.01); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.5rem;">
        <h4 style="font-size: 1.05rem; margin-bottom: 0.75rem; color: var(--text-main);">Resume Evaluation Checklist</h4>
        <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1.2rem;">
          To score high in Applicant Tracking Systems (ATS) and secure interviews, engineering resumes need to display specific traits:
        </p>

        <ul style="display: flex; flex-direction: column; gap: 0.75rem; padding-left: 1.1rem; font-size: 0.85rem;">
          <li><strong style="color: var(--text-normal);">Key Skills Grid</strong>: Include exact keywords (e.g. React, Docker, Linux, C++) that recruiters search for.</li>
          <li><strong style="color: var(--text-normal);">Metrics & Outcomes</strong>: Quantify project results ("improved speed by 35%", "reduced load by 2GB").</li>
          <li><strong style="color: var(--text-normal);">Clear Segments</strong>: Partition sections cleanly with tags like Education, Skills, and Projects.</li>
          <li><strong style="color: var(--text-normal);">Strong Action Verbs</strong>: Start bullet points with verbs like Built, Orchestrated, Optimized.</li>
        </ul>

        <div class="alert-tip" style="margin-top: 1.5rem; font-size: 0.8rem;">
          Paste your resume text on the left and click Audit to receive a score and missing keyword roadmap.
        </div>
      </div>
    `;
  }

  function renderResults(res: ResumeAnalysisResult) {
    const targetCareer = careers.find(c => c.id === targetCareerId)!;

    return `
      <div style="animation: fadeIn 0.4s ease-out;">
        <h3 style="font-size: 1.25rem; margin-bottom: 1rem; font-family: 'Outfit';">ATS Audit Verdict</h3>

        <div class="analysis-score-container">
          <div class="analysis-big-score">
            <span>${res.score}</span>
            <span class="score-lbl">Score</span>
          </div>
          <div>
            <h4 style="font-size: 1.1rem; color: var(--text-main);">${res.score >= 75 ? 'Strong Resume Profile! 🚀' : res.score >= 50 ? 'Moderate Placement Match' : 'Action Required ⚠️'}</h4>
            <p style="color: var(--text-muted); font-size: 0.8rem; margin-top: 0.25rem; line-height: 1.45;">
              Calculated against the **${targetCareer.title}** core capability requirements. A score above 75 points is recommended for competitive campus hiring.
            </p>
          </div>
        </div>

        <div class="grid-2" style="gap: 1rem; margin-bottom: 1.5rem;">
          <div style="background: rgba(255,255,255,0.01); border: 1px solid var(--border-color); padding: 0.8rem; border-radius: var(--radius-sm); text-align: center;">
            <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">Formatting & Structure</div>
            <div style="font-size: 1.25rem; font-weight: 700; color: white; margin-top: 0.2rem;">${res.formattingScore} / 100</div>
          </div>
          <div style="background: rgba(255,255,255,0.01); border: 1px solid var(--border-color); padding: 0.8rem; border-radius: var(--radius-sm); text-align: center;">
            <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">Content Depth & Verbs</div>
            <div style="font-size: 1.25rem; font-weight: 700; color: white; margin-top: 0.2rem;">${res.contentScore} / 100</div>
          </div>
        </div>

        <!-- Keyword matches -->
        <h4 style="font-size: 0.95rem; margin-bottom: 0.5rem; color: var(--text-main);">Keyword Coverage Audit</h4>
        <div style="margin-bottom: 1.25rem;">
          <div class="keyword-badge-grid">
            ${res.matchedKeywords.map((k: string) => `
              <span class="keyword-badge keyword-badge-match">✓ ${k}</span>
            `).join('')}
            ${res.missingKeywords.map((k: string) => `
              <span class="keyword-badge keyword-badge-missing">✗ ${k}</span>
            `).join('')}
          </div>
        </div>

        <!-- Action checklist -->
        <h4 style="font-size: 0.95rem; margin-bottom: 0.5rem; color: var(--text-main);">Action Checklist</h4>
        <div class="feedback-checklist" style="margin-bottom: 1.5rem;">
          ${res.improvements.map((imp: string) => `
            <div class="feedback-check-item">
              <span class="check-item-icon-x">✗</span>
              <span style="color: var(--text-muted); font-size: 0.85rem;">${imp}</span>
            </div>
          `).join('')}
          
          ${res.improvements.length === 0 ? `
            <div class="feedback-check-item">
              <span class="check-item-icon-y">✓</span>
              <span style="color: var(--text-normal); font-size: 0.85rem;">Structure conforms to placement guidelines.</span>
            </div>
            <div class="feedback-check-item">
              <span class="check-item-icon-y">✓</span>
              <span style="color: var(--text-normal); font-size: 0.85rem;">Action verbs and quantitative metrics present.</span>
            </div>
          ` : ''}
        </div>

        <!-- Recommendations -->
        <h4 style="font-size: 0.95rem; margin-bottom: 0.5rem; color: var(--text-main);">Target Roadmap Suggestions</h4>
        <div style="background: rgba(99, 102, 241, 0.04); border: 1px solid rgba(99, 102, 241, 0.15); border-radius: var(--radius-sm); padding: 1rem;">
          <ul style="display: flex; flex-direction: column; gap: 0.5rem; padding-left: 1.1rem; font-size: 0.85rem; color: var(--text-normal);">
            ${res.recommendations.map((rec: string) => `<li>${rec}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
  }

  function setupListeners() {
    const careerSelect = container.querySelector('#target-career') as HTMLSelectElement;
    careerSelect?.addEventListener('change', () => {
      targetCareerId = careerSelect.value;
    });

    const textarea = container.querySelector('#resume-paste-text') as HTMLTextAreaElement;
    textarea?.addEventListener('input', () => {
      resumeText = textarea.value;
      const scanBtn = container.querySelector('#scan-resume-btn') as HTMLButtonElement;
      if (scanBtn) {
        scanBtn.disabled = isAnalyzing || !resumeText.trim();
      }
    });

    // Scan button click
    const scanBtn = container.querySelector('#scan-resume-btn');
    scanBtn?.addEventListener('click', () => {
      if (!resumeText.trim()) return;

      isAnalyzing = true;
      analysisResult = null;
      draw();

      // Simulate a brief delay to mimic deep neural net scanning
      setTimeout(() => {
        const targetCareer = careers.find(c => c.id === targetCareerId)!;
        analysisResult = analyzeResume(resumeText, targetCareer);
        isAnalyzing = false;
        draw();
      }, 1400);
    });

    // Sample Resume loader
    const loadSampleBtn = container.querySelector('#load-sample-resume-btn');
    loadSampleBtn?.addEventListener('click', () => {
      // Set typical second year B.tech resume
      resumeText = `RAHUL SHARMA
B.Tech in Computer Science and Engineering (2nd Year)
CGPA: 8.2 | Email: rahul@gmail.com | Github: github.com/rahul

OBJECTIVE
Motivated software engineering student looking to build cloud and web systems.

EDUCATION
- B.Tech in CSE, XYZ College of Engineering (Expected 2028) - 8.2 CGPA
- Senior Secondary School, CBSE - 92%

TECHNICAL SKILLS
- Languages: Python, C++
- Web Development: HTML, CSS, JavaScript basics
- Databases: SQL

PROJECTS
1. Personal Portfolio Website
- Developed a clean landing page using HTML, CSS, and JS.
- Managed page styling, layout grids, and forms.
- Added smooth scrolling and dropdown animations.

2. Simple Calculator
- Built a command-line calculator app in Python to calculate basic operations.
- Checked error logic and handling.

CO-CURRICULAR ACTIVITIES
- Member of College Web Development Club
- Participated in internal college hackathons.`;
      
      const scanButton = container.querySelector('#scan-resume-btn') as HTMLButtonElement;
      if (scanButton) scanButton.disabled = false;
      
      draw();
    });
  }

  // Initial draw
  draw();
}
