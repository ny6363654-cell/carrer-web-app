import './style.css';
import type { UserProfile } from './utils/ai';
import { renderAssessment } from './components/Assessment';
import { renderDashboard } from './components/Dashboard';
import { renderResumeAnalyzer } from './components/ResumeAnalyzer';
import { renderInterviewSimulator } from './components/InterviewSimulator';
import { renderCareerPathway } from './components/CareerPathway';

// Global Application State Container
interface AppState {
  userProfile: UserProfile | null;
  activeTab: 'assessment' | 'dashboard' | 'resume' | 'interview' | 'pathway';
}

const state: AppState = {
  userProfile: null,
  activeTab: 'assessment'
};

// Load existing profile from LocalStorage if present
function loadSavedProfile() {
  try {
    const saved = localStorage.getItem('edupath_profile');
    if (saved) {
      state.userProfile = JSON.parse(saved);
      state.activeTab = 'dashboard'; // Direct to dashboard if profile exists
    }
  } catch (err) {
    console.error('Failed to parse saved profile:', err);
  }
}

function saveProfile(profile: UserProfile) {
  state.userProfile = profile;
  try {
    localStorage.setItem('edupath_profile', JSON.stringify(profile));
  } catch (err) {
    console.error('Failed to save profile:', err);
  }
}

function clearProfile() {
  state.userProfile = null;
  state.activeTab = 'assessment';
  localStorage.removeItem('edupath_profile');
  renderApp();
}

// Main App Shell Renderer
function renderAppShell() {
  const root = document.querySelector('#app')!;
  
  root.innerHTML = `
    <!-- Header banner -->
    <header>
      <div class="logo-section">
        <div class="logo-icon">E</div>
        <div class="logo-title">EduPath AI</div>
      </div>
      
      <!-- Navigation Tabs (Only fully functional if profile exists) -->
      <nav class="app-nav" id="main-navigation">
        <button class="nav-tab ${state.activeTab === 'dashboard' ? 'active' : ''}" data-target-tab="dashboard" ${!state.userProfile ? 'disabled' : ''}>
          📊 Dashboard
        </button>
        <button class="nav-tab ${state.activeTab === 'assessment' ? 'active' : ''}" data-target-tab="assessment">
          ⚙️ Profile Assessment
        </button>
        <button class="nav-tab ${state.activeTab === 'resume' ? 'active' : ''}" data-target-tab="resume" ${!state.userProfile ? 'disabled' : ''}>
          🔬 Resume Scanner
        </button>
        <button class="nav-tab ${state.activeTab === 'interview' ? 'active' : ''}" data-target-tab="interview" ${!state.userProfile ? 'disabled' : ''}>
          💬 Mock Interview
        </button>
        <button class="nav-tab ${state.activeTab === 'pathway' ? 'active' : ''}" data-target-tab="pathway">
          🛣️ Pathway Timeline
        </button>
      </nav>
    </header>

    <!-- Main dynamic workspace -->
    <main id="app-content"></main>

    <!-- Global Footer -->
    <footer style="margin-top: auto; padding: 2rem 0 1rem 0; border-top: 1px solid var(--border-color); text-align: center; font-size: 0.8rem; color: var(--text-muted);">
      <p>© 2026 EduPath AI. Engineered for B.Tech Career Guidance. Made with Vanilla TypeScript & Vite.</p>
      ${state.userProfile ? `
        <button id="reset-profile-btn" style="background: none; border: none; color: #ef4444; text-decoration: underline; cursor: pointer; margin-top: 0.5rem; font-size: 0.8rem;">
          Reset All Profile Data
        </button>
      ` : ''}
    </footer>
  `;

  // Hook navigation listeners
  setupNavigation();
  
  if (state.userProfile) {
    const resetBtn = root.querySelector('#reset-profile-btn');
    resetBtn?.addEventListener('click', () => {
      if (confirm('Are you sure you want to clear your assessment profile and results? This action is irreversible.')) {
        clearProfile();
      }
    });
  }
}

function setupNavigation() {
  const tabs = document.querySelectorAll('.nav-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-target-tab') as AppState['activeTab'];
      if (target && target !== state.activeTab) {
        state.activeTab = target;
        
        // Update tabs active state in shell without re-rendering everything
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Render content
        renderActiveContent();
      }
    });
  });
}

// Content Router
function renderActiveContent() {
  const contentEl = document.querySelector('#app-content') as HTMLElement;
  if (!contentEl) return;

  // Clear previous listeners and elements
  contentEl.innerHTML = '';

  // Intercept navigation redirects
  contentEl.addEventListener('nav-reassess', () => {
    state.activeTab = 'assessment';
    renderApp();
  });

  contentEl.addEventListener('nav-dashboard', () => {
    state.activeTab = 'dashboard';
    renderApp();
  });

  if (state.activeTab === 'assessment') {
    renderAssessment(contentEl, state.userProfile, (newProfile) => {
      saveProfile(newProfile);
      state.activeTab = 'dashboard';
      renderApp();
    });
  } else if (state.activeTab === 'dashboard') {
    if (!state.userProfile) {
      renderProfileRequiredPlaceholder(contentEl);
    } else {
      renderDashboard(contentEl, state.userProfile);
    }
  } else if (state.activeTab === 'resume') {
    renderResumeAnalyzer(contentEl, state.userProfile);
  } else if (state.activeTab === 'interview') {
    renderInterviewSimulator(contentEl, state.userProfile);
  } else if (state.activeTab === 'pathway') {
    renderCareerPathway(contentEl, state.userProfile);
  }
}

function renderProfileRequiredPlaceholder(container: HTMLElement) {
  container.innerHTML = `
    <div class="glass-panel" style="text-align: center; max-width: 600px; margin: 3rem auto; padding: 3rem;">
      <div style="font-size: 3rem; margin-bottom: 1.5rem;">🔒</div>
      <h2 style="font-size: 1.6rem; margin-bottom: 0.75rem;">Assessment Profile Required</h2>
      <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.5; margin-bottom: 2rem;">
        You must complete the Profile Assessment wizard before accessing the personalized dashboard matching, resume scanner, and interview simulator.
      </p>
      <button id="go-to-assessment-btn" class="btn btn-primary pulse-btn">
        📋 Go to Assessment
      </button>
    </div>
  `;

  const btn = container.querySelector('#go-to-assessment-btn');
  btn?.addEventListener('click', () => {
    state.activeTab = 'assessment';
    renderApp();
  });
}

function renderApp() {
  renderAppShell();
  renderActiveContent();
}

// Initial Boot
loadSavedProfile();
renderApp();
