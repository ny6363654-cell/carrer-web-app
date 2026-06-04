import type { UserProfile } from '../utils/ai';

export function renderAssessment(
  container: HTMLElement,
  currentProfile: UserProfile | null,
  onComplete: (profile: UserProfile) => void
) {
  let currentStep = 1;
  const totalSteps = 4;

  // Initialize state with current profile or defaults
  const state: UserProfile = currentProfile ? { ...currentProfile } : {
    name: '',
    branch: 'Computer Science',
    year: '2nd Year',
    gpa: 8.0,
    skills: {
      'HTML/CSS/JavaScript': 0,
      'React / Frontend Frameworks': 0,
      'Node.js / Express / Backend API': 0,
      'Databases (SQL & NoSQL)': 0,
      'Git & Version Control': 0,
      'Python Programming': 0,
      'Linear Algebra & Calculus': 0,
      'Probability & Statistics': 0,
      'ML Frameworks (PyTorch/Scikit-learn)': 0,
      'Data Visualization & Wrangling (Pandas/NumPy)': 0,
      'SQL Querying': 0,
      'BI Tools (Tableau / PowerBI)': 0,
      'Linux Commands & Shell Scripting': 0,
      'Docker Containers': 0,
      'CI/CD Pipeline Configurations': 0,
      'Cloud Provider (AWS/GCP/Azure)': 0,
      'Infrastructure as Code (Terraform)': 0,
      'Networking & Protocols': 0,
      'Cryptography & Hashing': 0,
      'Security Tools (Nmap, Wireshark)': 0,
      'Linux Security & Scripting': 0,
      'Product Lifecycle Strategy': 0,
      'UI/UX Design Concepts': 0,
      'Project Management (Jira/Agile)': 0,
      'C/C++ Programming': 0,
      'Microcontrollers (Arduino, ESP32, STM32)': 0,
      'Hardware Protocols (I2C, SPI, UART)': 0,
      'PCB Design & Simulation (KiCad/Proteus)': 0,
      'Debugging (Oscilloscope, Logic Analyzer)': 0,
      'Academic Mathematics & Theory': 0,
      'Scientific Writing (LaTeX)': 0,
      'Data Simulation & Python/Matlab': 0,
      'Research Paper Analysis': 0,
      'Problem Solving': 0,
      'Team Collaboration': 0,
      'Research Skill & Analytical Thinking': 0,
      'Data Visualization & Storytelling': 0,
      'Troubleshooting & Reliability': 0,
      'Analytical Auditing': 0,
      'Ethical Integrity': 0,
      'Public Speaking & Presentation': 0,
      'Conflict Negotiation': 0,
      'Physical Troubleshooting': 0,
      'Curiosity & Persistence': 0
    },
    interests: {
      coding: 5,
      analytical: 5,
      communication: 5,
      hardware: 5,
      research: 5,
      design: 5,
      management: 5
    }
  };

  const branches = [
    'Computer Science',
    'Information Technology',
    'Electronics & Communication',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Civil Engineering',
    'Chemical Engineering',
    'Other'
  ];

  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

  // List of prominent skills to configure in Step 2
  const skillSliders = [
    { key: 'Python Programming', label: 'Python Programming' },
    { key: 'C/C++ Programming', label: 'C/C++ Programming' },
    { key: 'HTML/CSS/JavaScript', label: 'Web (HTML/CSS/JS)' },
    { key: 'React / Frontend Frameworks', label: 'Frontend (React/Vite)' },
    { key: 'Node.js / Express / Backend API', label: 'Backend API (Node.js)' },
    { key: 'Databases (SQL & NoSQL)', label: 'Databases (SQL/NoSQL)' },
    { key: 'ML Frameworks (PyTorch/Scikit-learn)', label: 'Machine Learning (PyTorch)' },
    { key: 'Docker Containers', label: 'Containers (Docker)' },
    { key: 'Cloud Provider (AWS/GCP/Azure)', label: 'Cloud Platforms (AWS/GCP)' },
    { key: 'Microcontrollers (Arduino, ESP32, STM32)', label: 'Embedded Microcontrollers' },
    { key: 'Networking & Protocols', label: 'Networking Protocols' },
    { key: 'UI/UX Design Concepts', label: 'UI/UX Design' },
    { key: 'Academic Mathematics & Theory', label: 'Theoretical Engineering Math' },
    { key: 'Problem Solving', label: 'Analytical Problem Solving' }
  ];

  const interestSliders = [
    { key: 'coding', label: 'Coding & Application Development', desc: 'Designing software architectures, writing code, and debugging programs' },
    { key: 'analytical', label: 'Mathematics & Statistics', desc: 'Working with equations, data distributions, correlation analysis, and proofs' },
    { key: 'communication', label: 'Technical Writing & Speaking', desc: 'Presenting research, pitching plans, writing design docs, and speaking' },
    { key: 'hardware', label: 'Hardware & Microchips', desc: 'Playing with electronics, soldering, routing PCBs, and building physical devices' },
    { key: 'research', label: 'Scientific Inquiry & Reading Papers', desc: 'Reading ACM/IEEE studies, discovering algorithms, and conceptualizing theories' },
    { key: 'design', label: 'Visual Interface Styling', desc: 'Creating app mockup frames, crafting color palettes, and styling CSS' },
    { key: 'management', label: 'Team Coordination & Roadmaps', desc: 'Organizing sprint tasks, defining product targets, and leading projects' }
  ];

  function getProficiencyText(val: number) {
    if (val === 0) return 'No Knowledge (0)';
    if (val === 1) return 'Beginner (1)';
    if (val === 2) return 'Elementary (2)';
    if (val === 3) return 'Intermediate (3)';
    if (val === 4) return 'Advanced (4)';
    return 'Expert (5)';
  }

  function getProficiencyClass(val: number) {
    return `level-${val}`;
  }

  function draw() {
    container.innerHTML = `
      <div class="glass-panel" style="max-width: 800px; margin: 0 auto;">
        <h2 style="font-size: 1.8rem; margin-bottom: 0.5rem; text-align: center;">B.Tech Student Assessment</h2>
        <p style="color: var(--text-muted); font-size: 0.9rem; text-align: center; margin-bottom: 2rem;">
          Provide your profile details below. Our Heuristic AI engine will analyze your skills, branch, and interests to map matching career tracks.
        </p>

        <!-- Progress Indicators -->
        <div class="assessment-steps-progress">
          <div class="progress-bar-fill" style="width: ${((currentStep - 1) / (totalSteps - 1)) * 100}%;"></div>
          <div class="step-dot ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}">1</div>
          <div class="step-dot ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}">2</div>
          <div class="step-dot ${currentStep >= 3 ? 'active' : ''} ${currentStep > 3 ? 'completed' : ''}">3</div>
          <div class="step-dot ${currentStep >= 4 ? 'active' : ''} ${currentStep > 4 ? 'completed' : ''}">4</div>
        </div>

        <form id="assessment-form" onsubmit="event.preventDefault();">
          
          <!-- STEP 1: ACADEMICS -->
          <div id="step-1-content" style="display: ${currentStep === 1 ? 'block' : 'none'};">
            <h3 style="margin-bottom: 1.25rem; font-size: 1.25rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Step 1: Academic Background</h3>
            
            <div class="form-group">
              <label class="form-label" for="user-name">Your Full Name</label>
              <input type="text" id="user-name" class="form-input" placeholder="e.g. Rahul Sharma" value="${state.name}" required />
            </div>

            <div class="grid-2">
              <div class="form-group">
                <label class="form-label" for="user-branch">B.Tech Engineering Branch</label>
                <select id="user-branch" class="form-select">
                  ${branches.map(b => `<option value="${b}" ${state.branch === b ? 'selected' : ''}>${b}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="user-year">Year of Study</label>
                <select id="user-year" class="form-select">
                  ${years.map(y => `<option value="${y}" ${state.year === y ? 'selected' : ''}>${y}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="user-gpa">Cumulative CGPA / Percentage (out of 10.0)</label>
              <input type="number" id="user-gpa" class="form-input" min="0" max="10" step="0.01" value="${state.gpa}" required />
              <p style="color: var(--text-muted); font-size: 0.75rem; margin-top: 0.30rem;">Note: Higher study options (GATE/MS) look for CGPAs above 7.5/8.0.</p>
            </div>
          </div>

          <!-- STEP 2: TECHNICAL SKILLS -->
          <div id="step-2-content" style="display: ${currentStep === 2 ? 'block' : 'none'};">
            <h3 style="margin-bottom: 0.5rem; font-size: 1.25rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Step 2: Technical Skill Portfolio</h3>
            <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1.5rem;">Rate your hands-on coding, hardware, or theory skill levels based on college labs and personal projects.</p>
            
            <div style="max-height: 380px; overflow-y: auto; padding-right: 0.5rem;">
              ${skillSliders.map(s => {
                const currentVal = state.skills[s.key] !== undefined ? state.skills[s.key] : 0;
                return `
                  <div class="skill-slider-row">
                    <span class="skill-slider-name">${s.label}</span>
                    <input type="range" class="skill-slider-input skill-param" data-skill-key="${s.key}" min="0" max="5" value="${currentVal}" />
                    <span class="skill-slider-val ${getProficiencyClass(currentVal)}" id="skill-val-${s.key.replace(/[^a-zA-Z0-9]/g, '')}">${getProficiencyText(currentVal)}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- STEP 3: WORK INTERESTS -->
          <div id="step-3-content" style="display: ${currentStep === 3 ? 'block' : 'none'};">
            <h3 style="margin-bottom: 0.5rem; font-size: 1.25rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Step 3: Core Interests & Passions</h3>
            <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1.5rem;">Rate how excited you are about doing these activities. Be honest; this drives compatibility matching!</p>

            <div style="max-height: 380px; overflow-y: auto; padding-right: 0.5rem;">
              ${interestSliders.map(i => {
                const currentVal = state.interests[i.key as keyof typeof state.interests] !== undefined 
                  ? state.interests[i.key as keyof typeof state.interests] 
                  : 5;
                return `
                  <div style="margin-bottom: 1.25rem; background: rgba(255,255,255,0.01); border: 1px solid var(--border-color); padding: 1rem; border-radius: var(--radius-sm);">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.4rem;">
                      <span style="font-weight: 600; color: var(--text-main); font-size: 0.95rem;">${i.label}</span>
                      <span style="font-weight: 800; color: #6366f1; font-size: 1.1rem;" id="interest-val-${i.key}">${currentVal} / 10</span>
                    </div>
                    <p style="color: var(--text-muted); font-size: 0.8rem; margin-bottom: 0.8rem;">${i.desc}</p>
                    <input type="range" class="skill-slider-input interest-param" data-interest-key="${i.key}" min="0" max="10" value="${currentVal}" style="width: 100%;" />
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- STEP 4: WORK STYLE PREFERENCES -->
          <div id="step-4-content" style="display: ${currentStep === 4 ? 'block' : 'none'};">
            <h3 style="margin-bottom: 0.5rem; font-size: 1.25rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Step 4: Career Style Preferences</h3>
            <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1.5rem;">Adjust these sliders to reflect your professional environment and task preferences.</p>

            <!-- Startup vs Corp -->
            <div style="margin-bottom: 1.5rem; background: rgba(255,255,255,0.01); border: 1px solid var(--border-color); padding: 1.25rem; border-radius: var(--radius-sm);">
              <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-weight: 600; font-size: 0.95rem;">
                <span>Startup Culture (Fast-paced, high impact)</span>
                <span>Corporate MNC (Structured, stability)</span>
              </div>
              <input type="range" id="pref-corp" min="0" max="10" value="5" class="skill-slider-input" style="width: 100%;" />
              <div style="text-align: center; margin-top: 0.5rem; font-size: 0.8rem; color: var(--text-muted);" id="pref-corp-text">Balanced Preference</div>
            </div>

            <!-- Code vs Management -->
            <div style="margin-bottom: 1.5rem; background: rgba(255,255,255,0.01); border: 1px solid var(--border-color); padding: 1.25rem; border-radius: var(--radius-sm);">
              <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-weight: 600; font-size: 0.95rem;">
                <span>Technical Execution (100% Coding)</span>
                <span>Leadership / Management (People & Roadmaps)</span>
              </div>
              <input type="range" id="pref-manage" min="0" max="10" value="5" class="skill-slider-input" style="width: 100%;" />
              <div style="text-align: center; margin-top: 0.5rem; font-size: 0.8rem; color: var(--text-muted);" id="pref-manage-text">Balanced Preference</div>
            </div>

            <!-- Theory vs Applied -->
            <div style="margin-bottom: 1.5rem; background: rgba(255,255,255,0.01); border: 1px solid var(--border-color); padding: 1.25rem; border-radius: var(--radius-sm);">
              <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-weight: 600; font-size: 0.95rem;">
                <span>Theory & Research (Math, Journals)</span>
                <span>Applied Engineering (Building Prototypes)</span>
              </div>
              <input type="range" id="pref-applied" min="0" max="10" value="5" class="skill-slider-input" style="width: 100%;" />
              <div style="text-align: center; margin-top: 0.5rem; font-size: 0.8rem; color: var(--text-muted);" id="pref-applied-text">Balanced Preference</div>
            </div>
          </div>

          <!-- Bottom Button Navigation -->
          <div style="display: flex; justify-content: space-between; margin-top: 2rem; border-top: 1px solid var(--border-color); padding-top: 1.5rem;">
            <button type="button" id="assessment-prev-btn" class="btn btn-secondary" ${currentStep === 1 ? 'disabled' : ''}>
              ← Back
            </button>
            <button type="button" id="assessment-next-btn" class="btn btn-primary">
              ${currentStep === totalSteps ? 'Find My Career Path 🎉' : 'Next Step →'}
            </button>
          </div>

        </form>
      </div>
    `;

    // Hook listeners
    setupListeners();
  }

  function setupListeners() {
    // Collect text input changes in step 1
    if (currentStep === 1) {
      const nameInput = container.querySelector('#user-name') as HTMLInputElement;
      nameInput?.addEventListener('input', () => { state.name = nameInput.value; });

      const branchSelect = container.querySelector('#user-branch') as HTMLSelectElement;
      branchSelect?.addEventListener('change', () => { state.branch = branchSelect.value; });

      const yearSelect = container.querySelector('#user-year') as HTMLSelectElement;
      yearSelect?.addEventListener('change', () => { state.year = yearSelect.value; });

      const gpaInput = container.querySelector('#user-gpa') as HTMLInputElement;
      gpaInput?.addEventListener('input', () => { state.gpa = parseFloat(gpaInput.value) || 0; });
    }

    // Step 2 Sliders
    if (currentStep === 2) {
      const sliders = container.querySelectorAll('.skill-param');
      sliders.forEach(slider => {
        slider.addEventListener('input', (e) => {
          const el = e.target as HTMLInputElement;
          const key = el.dataset.skillKey || '';
          const val = parseInt(el.value);
          state.skills[key] = val;

          // Update text in DOM directly
          const displayVal = container.querySelector(`#skill-val-${key.replace(/[^a-zA-Z0-9]/g, '')}`);
          if (displayVal) {
            displayVal.textContent = getProficiencyText(val);
            displayVal.className = `skill-slider-val ${getProficiencyClass(val)}`;
          }
        });
      });
    }

    // Step 3 Sliders
    if (currentStep === 3) {
      const sliders = container.querySelectorAll('.interest-param');
      sliders.forEach(slider => {
        slider.addEventListener('input', (e) => {
          const el = e.target as HTMLInputElement;
          const key = el.dataset.interestKey as keyof typeof state.interests;
          const val = parseInt(el.value);
          state.interests[key] = val;

          const displayVal = container.querySelector(`#interest-val-${key}`);
          if (displayVal) {
            displayVal.textContent = `${val} / 10`;
          }
        });
      });
    }

    // Step 4 Sliders
    if (currentStep === 4) {
      const corpSlider = container.querySelector('#pref-corp') as HTMLInputElement;
      corpSlider?.addEventListener('input', () => {
        const val = parseInt(corpSlider.value);
        const textEl = container.querySelector('#pref-corp-text');
        if (textEl) {
          if (val < 4) textEl.textContent = 'Strong Startup Preference 🚀';
          else if (val > 6) textEl.textContent = 'Strong Corporate MNC Preference 🏢';
          else textEl.textContent = 'Balanced Preference';
        }
      });

      const manageSlider = container.querySelector('#pref-manage') as HTMLInputElement;
      manageSlider?.addEventListener('input', () => {
        const val = parseInt(manageSlider.value);
        const textEl = container.querySelector('#pref-manage-text');
        if (textEl) {
          if (val < 4) textEl.textContent = 'Strong Technical Focus (100% Code) 💻';
          else if (val > 6) textEl.textContent = 'Strong Leadership Focus (Management) 👥';
          else textEl.textContent = 'Balanced Preference';
        }
      });

      const appliedSlider = container.querySelector('#pref-applied') as HTMLInputElement;
      appliedSlider?.addEventListener('input', () => {
        const val = parseInt(appliedSlider.value);
        const textEl = container.querySelector('#pref-applied-text');
        if (textEl) {
          if (val < 4) textEl.textContent = 'Strong Academic / Theory Focus 📚';
          else if (val > 6) textEl.textContent = 'Strong Hands-on Application Focus 🛠️';
          else textEl.textContent = 'Balanced Preference';
        }
      });
    }

    // Navigation Buttons
    const prevBtn = container.querySelector('#assessment-prev-btn');
    prevBtn?.addEventListener('click', () => {
      if (currentStep > 1) {
        currentStep--;
        draw();
      }
    });

    const nextBtn = container.querySelector('#assessment-next-btn');
    nextBtn?.addEventListener('click', () => {
      // Form validation for text fields
      if (currentStep === 1) {
        const form = container.querySelector('#assessment-form') as HTMLFormElement;
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
      }

      if (currentStep < totalSteps) {
        currentStep++;
        draw();
      } else {
        // Step 4 Complete: Trigger Callback
        // Backfill supporting skills categories to avoid gaps in algorithms
        backfillRequiredSkills();
        onComplete(state);
      }
    });
  }

  function backfillRequiredSkills() {
    // Ensure all secondary skills required by careers have values (default user level is 0 or what they selected)
    // Map soft skills based on general profile
    state.skills['Problem Solving'] = state.skills['Problem Solving'] || 3;
    state.skills['Team Collaboration'] = Math.round(state.interests.management / 2);
    state.skills['Git & Version Control'] = state.skills['HTML/CSS/JavaScript'] > 0 || state.skills['Python Programming'] > 0 ? 3 : 1;
    state.skills['Research Skill & Analytical Thinking'] = Math.round(state.interests.research / 2);
    state.skills['Data Visualization & Storytelling'] = Math.round(state.interests.design / 2);
    state.skills['Troubleshooting & Reliability'] = state.skills['C/C++ Programming'] > 0 ? 3 : 2;
    state.skills['Analytical Auditing'] = Math.round(state.interests.analytical / 2);
    state.skills['Ethical Integrity'] = 4; // defaults
    state.skills['Public Speaking & Presentation'] = Math.round(state.interests.communication / 2);
    state.skills['Conflict Negotiation'] = Math.round(state.interests.management / 2.2);
    state.skills['Physical Troubleshooting'] = Math.round(state.interests.hardware / 2);
    state.skills['Curiosity & Persistence'] = Math.round((state.interests.research + state.interests.coding) / 4);

    // Specific mappings
    state.skills['HTML/CSS/JavaScript'] = state.skills['HTML/CSS/JavaScript'] || 0;
    state.skills['React / Frontend Frameworks'] = Math.max(0, state.skills['HTML/CSS/JavaScript'] - 1);
    state.skills['Node.js / Express / Backend API'] = Math.max(0, state.skills['HTML/CSS/JavaScript'] - 1);
    state.skills['Databases (SQL & NoSQL)'] = Math.max(0, state.skills['HTML/CSS/JavaScript'] - 1);
    state.skills['Python Programming'] = state.skills['Python Programming'] || 0;
    state.skills['Linear Algebra & Calculus'] = Math.max(1, Math.round(state.interests.analytical / 2));
    state.skills['Probability & Statistics'] = Math.max(1, Math.round(state.interests.analytical / 2));
    state.skills['SQL Querying'] = state.skills['Databases (SQL & NoSQL)'] || 0;
    state.skills['BI Tools (Tableau / PowerBI)'] = Math.max(0, state.skills['HTML/CSS/JavaScript'] - 1);
    state.skills['Linux Commands & Shell Scripting'] = state.skills['C/C++ Programming'] > 0 || state.skills['Python Programming'] > 0 ? 3 : 1;
    state.skills['CI/CD Pipeline Configurations'] = Math.max(0, state.skills['Docker Containers'] - 1);
    state.skills['Infrastructure as Code (Terraform)'] = Math.max(0, state.skills['Cloud Provider (AWS/GCP/Azure)'] - 1);
    state.skills['Cryptography & Hashing'] = Math.max(1, Math.round(state.interests.analytical / 2.5));
    state.skills['Security Tools (Nmap, Wireshark)'] = state.skills['Networking & Protocols'] || 0;
    state.skills['Linux Security & Scripting'] = state.skills['Linux Commands & Shell Scripting'] || 0;
    state.skills['Product Lifecycle Strategy'] = Math.max(1, Math.round(state.interests.management / 2));
    state.skills['Project Management (Jira/Agile)'] = Math.max(1, Math.round(state.interests.management / 2));
    state.skills['Hardware Protocols (I2C, SPI, UART)'] = state.skills['Microcontrollers (Arduino, ESP32, STM32)'] || 0;
    state.skills['PCB Design & Simulation (KiCad/Proteus)'] = state.skills['Microcontrollers (Arduino, ESP32, STM32)'] || 0;
    state.skills['Debugging (Oscilloscope, Logic Analyzer)'] = state.skills['Microcontrollers (Arduino, ESP32, STM32)'] || 0;
    state.skills['Scientific Writing (LaTeX)'] = Math.max(1, Math.round(state.interests.research / 2));
    state.skills['Data Simulation & Python/Matlab'] = state.skills['Python Programming'] || 0;
    state.skills['Research Paper Analysis'] = Math.max(1, Math.round(state.interests.research / 2));
  }

  // Kick off first render
  draw();
}
