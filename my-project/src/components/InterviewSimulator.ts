import { CAREER_PATHS, type InterviewQuestion } from '../data/careers';
import { gradeInterviewAnswer, type InterviewGradingResult, type UserProfile } from '../utils/ai';

export function renderInterviewSimulator(container: HTMLElement, _profile: UserProfile | null) {
  const careers = CAREER_PATHS;

  // Local Session State
  let selectedCareerId = careers[0].id;
  let isSessionActive = false;
  let currentQuestionIndex = 0;
  let questionsList: InterviewQuestion[] = [];
  let chatHistory: { sender: 'bot' | 'user'; text: string; grading?: InterviewGradingResult }[] = [];
  let userTextAnswer = '';
  let sessionFinished = false;

  function draw() {
    if (!isSessionActive) {
      container.innerHTML = `
        <div class="glass-panel" style="max-width: 800px; margin: 0 auto;">
          <h2 style="font-size: 1.8rem; margin-bottom: 0.5rem; text-align: center; font-family: 'Outfit';">AI Mock Interview Simulator</h2>
          <p style="color: var(--text-muted); font-size: 0.95rem; text-align: center; margin-bottom: 2rem;">
            Ace your college placements! Choose an industry career path, and our AI simulator will grill you with custom technical and behavioral questions, grade your answers, and provide detailed structural feedback.
          </p>

          <div class="form-group" style="max-width: 500px; margin: 0 auto 1.5rem auto;">
            <label class="form-label" for="interview-target-career">Select Your Interview Target Role</label>
            <select id="interview-target-career" class="form-select">
              ${careers.map(c => `<option value="${c.id}" ${c.id === selectedCareerId ? 'selected' : ''}>${c.title}</option>`).join('')}
            </select>
          </div>

          <div style="text-align: center;">
            <button id="start-interview-btn" class="btn btn-primary pulse-btn" style="padding: 0.8rem 2.2rem; font-size: 1.05rem;">
              🚀 Start Placement Interview
            </button>
          </div>

          <div class="alert-tip" style="margin-top: 2rem; font-size: 0.85rem;">
            Tip: You will face a session of 3 technical/behavioral questions. Provide complete, detailed sentences outlining your knowledge. Typing one-word replies will reduce your score!
          </div>
        </div>
      `;
    } else if (sessionFinished) {
      container.innerHTML = renderReportCard();
    } else {
      container.innerHTML = renderChatInterface();
      scrollToBottom();
    }

    setupListeners();
  }

  function renderChatInterface() {
    const targetCareer = careers.find(c => c.id === selectedCareerId)!;

    return `
      <div class="glass-panel" style="max-width: 900px; margin: 0 auto; padding: 1.5rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
          <div>
            <h3 style="font-size: 1.3rem; font-family: 'Outfit';">Live Mock Interview</h3>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Target: <strong>${targetCareer.title}</strong></span>
          </div>
          <div style="text-align: right;">
            <span style="background: rgba(255,255,255,0.05); border: 1px solid var(--border-color); border-radius: 30px; padding: 0.35rem 0.8rem; font-size: 0.8rem; font-weight: 600;">
              Question ${currentQuestionIndex + 1} of ${questionsList.length}
            </span>
          </div>
        </div>

        <div class="interview-chat-shell">
          <!-- Chat messages space -->
          <div class="interview-chat-messages" id="chat-messages-container">
            ${chatHistory.map(msg => {
              const isBot = msg.sender === 'bot';
              return `
                <div class="chat-message ${isBot ? 'chat-message-bot' : 'chat-message-user'}">
                  <div style="font-size: 0.72rem; color: var(--text-muted); margin-bottom: 0.25rem; font-weight: 500;">
                    ${isBot ? 'Placement Officer AI' : 'Rahul (You)'}
                  </div>
                  <div class="chat-message-bubble">
                    ${msg.text}
                  </div>

                  <!-- Graded feedback node if user message has been evaluated -->
                  ${msg.grading ? `
                    <div class="chat-feedback-node">
                      <div class="chat-feedback-header">
                        <span style="color: ${msg.grading.score >= 70 ? '#10b981' : msg.grading.score >= 45 ? '#f59e0b' : '#ef4444'}; font-weight: bold;">
                          Score: ${msg.grading.score}/100 (${msg.grading.rating})
                        </span>
                      </div>
                      <p style="color: var(--text-muted); font-size: 0.8rem; line-height: 1.4;">${msg.grading.feedback}</p>
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>

          <!-- Bottom Text Input area -->
          <div class="chat-message-input-area">
            <input type="text" id="chat-answer-input" class="chat-text-input" 
                   placeholder="Type your explanation here (use full technical terms)..." 
                   value="${userTextAnswer}" 
                   autocomplete="off" />
            <button id="chat-submit-btn" class="chat-send-btn">
              ➔
            </button>
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; margin-top: 1rem; align-items: center;">
          <span style="font-size: 0.8rem; color: var(--text-muted);">
            💡 Use terms like: <em>${questionsList[currentQuestionIndex].idealKeywords.slice(0, 3).join(', ')}</em> if relevant.
          </span>
          <button id="abort-interview-btn" class="btn btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.8rem; border-color: rgba(239, 68, 68, 0.3); color: #ef4444;">
            Terminate Session
          </button>
        </div>
      </div>
    `;
  }

  function renderReportCard() {
    const targetCareer = careers.find(c => c.id === selectedCareerId)!;

    // Calculate overall average score
    const gradedMsgs = chatHistory.filter(m => m.grading !== undefined);
    const sum = gradedMsgs.reduce((acc, curr) => acc + (curr.grading?.score || 0), 0);
    const avgScore = gradedMsgs.length > 0 ? Math.round(sum / gradedMsgs.length) : 0;

    let rating = 'Needs Improvement ⚠️';
    let feedbackSummary = 'You missed too many technical concepts in your answers. Review our guided roadmap resources to study the terms.';
    let color = '#ef4444';

    if (avgScore >= 80) {
      rating = 'Excellent Candidate! 🏆';
      feedbackSummary = 'Outstanding technical depth and clarity! You explained key constructs, verified concepts, and are ready for placement interviews.';
      color = '#10b981';
    } else if (avgScore >= 60) {
      rating = 'Good Match';
      feedbackSummary = 'Decent base, but you omitted some key secondary architectures and specifications. Refine your definitions with practice.';
      color = '#f59e0b';
    }

    return `
      <div class="glass-panel" style="max-width: 800px; margin: 0 auto;">
        <h2 style="font-size: 1.8rem; margin-bottom: 0.5rem; text-align: center; font-family: 'Outfit';">Mock Interview Scorecard</h2>
        <p style="color: var(--text-muted); font-size: 0.95rem; text-align: center; margin-bottom: 2rem;">
          Interview Completed for **${targetCareer.title}**. Here is your placement assessment overview.
        </p>

        <div class="analysis-score-container" style="max-width: 550px; margin: 0 auto 2rem auto; border-color: rgba(99, 102, 241, 0.25);">
          <div class="analysis-big-score" style="border-color: ${color}; box-shadow: 0 0 15px rgba(255,255,255,0.05);">
            <span>${avgScore}</span>
            <span class="score-lbl">Average</span>
          </div>
          <div>
            <h4 style="font-size: 1.25rem; color: ${color};">${rating}</h4>
            <p style="color: var(--text-muted); font-size: 0.82rem; margin-top: 0.25rem; line-height: 1.45;">
              ${feedbackSummary}
            </p>
          </div>
        </div>

        <h3 style="font-size: 1.15rem; margin-bottom: 1rem; font-family: 'Outfit';">Question Breakdown</h3>
        
        <div style="display: flex; flex-direction: column; gap: 1.25rem; margin-bottom: 2rem;">
          ${questionsList.map((q, idx) => {
            const userMsg = chatHistory.find((m, mIdx) => m.sender === 'user' && mIdx === (idx * 2) + 1);
            const grading = userMsg?.grading;
            const userScore = grading?.score || 0;

            return `
              <div style="background: rgba(255,255,255,0.015); border: 1px solid var(--border-color); border-radius: var(--radius-sm); padding: 1.25rem;">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
                  <span style="font-weight: 600; color: var(--text-main); font-size: 0.92rem;">Q${idx + 1}: ${q.question}</span>
                  <span style="font-weight: 700; color: ${userScore >= 70 ? '#10b981' : userScore >= 45 ? '#f59e0b' : '#ef4444'}; font-size: 0.9rem;">
                    ${userScore}/100
                  </span>
                </div>
                
                <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.75rem; font-style: italic; background: rgba(0,0,0,0.1); padding: 0.5rem; border-radius: 4px;">
                  Your Answer: "${userMsg ? userMsg.text : 'No Response'}"
                </p>

                <div style="font-size: 0.82rem; color: var(--text-normal); margin-bottom: 0.5rem;">
                  <strong>AI Critique:</strong> ${grading ? grading.feedback : 'N/A'}
                </div>

                <div style="font-size: 0.8rem; color: var(--text-muted);">
                  <strong>Missing Target Concepts:</strong> 
                  <span style="color: #f43f5e; font-weight: 500;">
                    ${grading && grading.missingKeywords.length > 0 ? grading.missingKeywords.join(', ') : 'None! Great keywords coverage.'}
                  </span>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div style="text-align: center; display: flex; justify-content: center; gap: 1rem;">
          <button id="restart-interview-btn" class="btn btn-primary">
            🔄 Restart Interview
          </button>
          <button id="view-roadmap-from-int-btn" class="btn btn-secondary">
            🗺️ Review Roadmap Resources
          </button>
        </div>
      </div>
    `;
  }

  function scrollToBottom() {
    setTimeout(() => {
      const containerEl = container.querySelector('#chat-messages-container');
      if (containerEl) {
        containerEl.scrollTop = containerEl.scrollHeight;
      }
    }, 50);
  }

  function setupListeners() {
    // 1. Selector target career
    const careerSelect = container.querySelector('#interview-target-career') as HTMLSelectElement;
    careerSelect?.addEventListener('change', () => {
      selectedCareerId = careerSelect.value;
    });

    // 2. Start Interview Button
    const startBtn = container.querySelector('#start-interview-btn');
    startBtn?.addEventListener('click', () => {
      const targetCareer = careers.find(c => c.id === selectedCareerId)!;
      
      // Load questions for the selected role & shuffle/slice to 3
      questionsList = [...targetCareer.interviewQuestions]
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
        
      isSessionActive = true;
      currentQuestionIndex = 0;
      sessionFinished = false;
      
      // Set initial greeting
      chatHistory = [
        {
          sender: 'bot',
          text: `Hello Rahul. I am your Mock Interview AI. I have reviewed your profile and will ask 3 questions for the **${targetCareer.title}** role. Let's begin.<br/><br/><strong>Question 1:</strong> ${questionsList[0].question}`
        }
      ];
      
      draw();
    });

    // 3. Chat Answer Input field
    const inputEl = container.querySelector('#chat-answer-input') as HTMLInputElement;
    inputEl?.addEventListener('input', () => {
      userTextAnswer = inputEl.value;
    });
    inputEl?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        submitAnswer();
      }
    });

    // 4. Send button
    const sendBtn = container.querySelector('#chat-submit-btn');
    sendBtn?.addEventListener('click', () => {
      submitAnswer();
    });

    // 5. Abort button
    const abortBtn = container.querySelector('#abort-interview-btn');
    abortBtn?.addEventListener('click', () => {
      isSessionActive = false;
      chatHistory = [];
      sessionFinished = false;
      draw();
    });

    // 6. Restart/Back button on Report card
    const restartBtn = container.querySelector('#restart-interview-btn');
    restartBtn?.addEventListener('click', () => {
      isSessionActive = false;
      chatHistory = [];
      sessionFinished = false;
      draw();
    });

    const roadmapBtn = container.querySelector('#view-roadmap-from-int-btn');
    roadmapBtn?.addEventListener('click', () => {
      container.dispatchEvent(new CustomEvent('nav-dashboard'));
    });
  }

  function submitAnswer() {
    if (!userTextAnswer.trim()) return;

    const answer = userTextAnswer;
    userTextAnswer = '';

    // Grade answer client side
    const currentQuestionObj = questionsList[currentQuestionIndex];
    const grading = gradeInterviewAnswer(currentQuestionObj, answer);

    // Add user answer to chat history
    chatHistory.push({
      sender: 'user',
      text: answer,
      grading
    });

    // Increment question index
    currentQuestionIndex++;

    if (currentQuestionIndex < questionsList.length) {
      // Add next question with delay to make it feel natural
      isSessionActive = true;
      draw(); // Render user bubble first
      
      setTimeout(() => {
        chatHistory.push({
          sender: 'bot',
          text: `Got it. Here is the next question.<br/><br/><strong>Question ${currentQuestionIndex + 1}:</strong> ${questionsList[currentQuestionIndex].question}`
        });
        draw();
      }, 900);

    } else {
      // Interview complete
      isSessionActive = true;
      draw(); // Render user bubble and score
      
      setTimeout(() => {
        chatHistory.push({
          sender: 'bot',
          text: `Thank you Rahul. The mock session is complete! I have compiled your score sheet. Let's look at your scorecard.`
        });
        draw();
        
        setTimeout(() => {
          sessionFinished = true;
          draw();
        }, 1200);
      }, 900);
    }
  }

  // Initial draw
  draw();
}
