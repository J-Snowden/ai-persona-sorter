// AI Persona Quiz - Shared Module
// Contains all data, logic, and utilities used across quiz pages

// =============================================================================
// PERSONA DATA
// =============================================================================

const PERSONAS = [
  {
    id: "ethical_objector",
    title: "The Ethical Objector",
    category: "Off-Grid",
    systemStatus: "Firewall Active",
    icon: "shield",
    iconText: "FIREWALL ACTIVE: BLOCKING EXTERNAL PINGS",
    identity: "You are leading with your values. You are highly aware of the risks associated with GenAI, particularly concerning violations of privacy, intellectual property rights, bias, and the environmental impacts of the technology. You prioritize principles and are waiting to see how the industry addresses these concerns before fully engaging.",
    matrixProtocol: "Your perspective is incredibly valuable! Your voice helps ensure our team develops responsible and ethical guidelines for AI use."
  },
  {
    id: "traditionalist",
    title: "The Traditionalist",
    category: "Off-Grid",
    systemStatus: "Analog Override",
    icon: "psychology",
    iconText: "ANALOG OVERRIDE: HUMAN INTUITION ENGAGED",
    identity: "You deeply value human intuition and craftsmanship. You recognize that AI can act as a convergence machine that narrows focus, and you naturally want to protect our creative edge and avoid copying the exact same phenomena everyone else is using. You prefer to rely on your own expertise.",
    matrixProtocol: "Keep bringing that original spark! As we explore these tools, we will rely on your perspective to ensure we maintain true out-of-the-box thinking."
  },
  {
    id: "curious_onlooker",
    title: "The Curious Onlooker",
    category: "Off-Grid",
    systemStatus: "Standby Mode",
    icon: "hourglass_empty",
    iconText: "STANDBY MODE: WAITING FOR USE CASE",
    identity: "You are open to the possibilities but haven't found the right moment to dive in. You are likely balancing a busy schedule and are waiting to see clear examples of how AI can improve productivity, creativity, and efficiency in your specific role before investing the time to learn it.",
    matrixProtocol: "There is no rush! Keep an eye on how the Strategic Collaborators on the team use it, and jump in when you find a use case that genuinely supports your work."
  },
  {
    id: "frustrated_rewriter",
    title: "The Frustrated Rewriter",
    category: "Active User",
    systemStatus: "Glitch in the System",
    coordinates: "Low Prompt Intensity / Low Trust",
    icon: "edit_note",
    iconText: "REWRITE LOOP DETECTED: MANUAL OVERRIDE IN PROGRESS",
    identity: "You are putting in the effort, but the AI isn't quite meeting you halfway. Providing vague inputs often leads to heavy manual editing, meaning you might spend more time fixing the output than creating it from scratch. This can lead to a cycle of frustration and rewriting.",
    matrixProtocol: "A few small tweaks can save you hours! Try using a structured framework to give the AI a clear Goal, Context, Source, and Expectations."
  },
  {
    id: "passive_recipient",
    title: "The Passive Recipient",
    category: "Active User",
    systemStatus: "Autopilot Engaged",
    coordinates: "Low Prompt Intensity / High Trust",
    icon: "smart_toy",
    iconText: "AUTOPILOT ENGAGED: RAW OUTPUT ACCEPTED",
    identity: "You appreciate the efficiency of AI. You tend to use basic prompts and accept the raw output as-is to save time. Your general approach is trusting that what the AI provides is likely good enough to use.",
    matrixProtocol: "Just a friendly reminder: AI models prioritize fluency over facts and can occasionally generate convincing but incorrect information. Taking a moment to verify the output will make your work even stronger!"
  },
  {
    id: "overconfident_automator",
    title: "The Overconfident Automator",
    category: "Active User",
    systemStatus: "Blind Faith",
    coordinates: "High Prompt Intensity / High Trust",
    icon: "precision_manufacturing",
    iconText: "BLIND FAITH PROTOCOL: HALLUCINATIONS UNDETECTED",
    identity: "You are highly skilled at crafting prompts. You write detailed, effective inputs, but you tend to place a high amount of trust in the machine's output. Relying heavily on the perfection of your prompt can sometimes leave you vulnerable to subtle errors and hallucinations.",
    matrixProtocol: "You have the hardest part down! To take it to the next level, explicitly ask the AI to check its assumptions, and always act as the final reviewer."
  },
  {
    id: "cautious_dabbler",
    title: "The Cautious Dabbler",
    category: "Active User",
    systemStatus: "Partial Signal Detected",
    coordinates: "Low Prompt Intensity / Selective Trust",
    icon: "search",
    iconText: "PARTIAL SIGNAL DETECTED: VERIFICATION PROTOCOLS PARTIAL",
    identity: "You are using AI with a healthy dose of skepticism. You keep your prompts simple, but you take the time to check the outputs that matter most. You are building good instincts. The next step is investing a little more effort upfront in how you ask, so the AI gives you less to verify in the first place.",
    matrixProtocol: "You've got the right mindset! Try giving the AI more context in your initial prompt - a clear goal, some background, and what you expect. Better inputs mean fewer surprises to fact-check on the back end."
  },
  {
    id: "efficiency_seeker",
    title: "The Efficiency Seeker",
    category: "Active User",
    systemStatus: "Optimizing for Output",
    coordinates: "Moderate Prompt Intensity / High Trust",
    icon: "bolt",
    iconText: "OPTIMIZING FOR OUTPUT: VERIFICATION MINIMAL",
    identity: "You've found a rhythm with AI that works for you. You put in reasonable effort on your prompts and generally trust what comes back, prioritizing speed and output over deep verification. This works fine for low-stakes tasks, but the efficiency mindset can leave you exposed when the AI sounds confident but gets something wrong.",
    matrixProtocol: "You're closer than you think to a stronger workflow! Try adding one verification step for any output you'll share externally - just checking the key facts takes less time than you'd expect and significantly raises the quality floor."
  },
  {
    id: "skeptical_experimenter",
    title: "The Skeptical Experimenter",
    category: "Active User",
    systemStatus: "Trust Protocols Engaged",
    coordinates: "Moderate Prompt Intensity / Low Trust",
    icon: "lab_research",
    iconText: "TRUST PROTOCOLS ENGAGED: ANOMALIES FLAGGED",
    identity: "You don't take AI output at face value. You verify rigorously and maintain a critical eye. Your prompts are solid but not yet systematic. You have the most important habit already built in. Now it's about giving the AI clearer instructions upfront so it gives you less to push back on.",
    matrixProtocol: "Your verification instincts are exactly right. The next level is pairing that rigor with a more structured prompt - try defining your Goal, Context, Source, and Expectations every time. You'll spend less time interrogating output that was never quite aimed at the right target."
  },
  {
    id: "diligent_artisan",
    title: "The Diligent Artisan",
    category: "Active User",
    systemStatus: "High Precision Mode",
    coordinates: "High Prompt Intensity / Selective Trust",
    icon: "build",
    iconText: "HIGH PRECISION MODE: SELECTIVE VERIFICATION ACTIVE",
    identity: "You craft detailed, thoughtful prompts and you don't blindly accept what comes back. You check the things that matter. You are operating at a high level. The gap between you and the gold standard is small. A little more rigor on verification, especially for facts you didn't explicitly ask the AI to source, and you're there.",
    matrixProtocol: "You're one step away from the gold standard. Make verification a non-negotiable final step - not just for the claims you're suspicious of, but as a habit. Ask the AI to flag its own assumptions, then check them."
  },
  {
    id: "pragmatist",
    title: "The Pragmatist",
    category: "Active User",
    systemStatus: "Steady State Detected",
    coordinates: "Moderate Prompt Intensity / Selective Trust",
    icon: "balance",
    iconText: "STEADY STATE DETECTED: BALANCED BUT UNDERDEVELOPED",
    identity: "You have a balanced, functional relationship with AI, neither over-reliant nor fully leveraging its potential. Your prompts give the AI something to work with, and you check the outputs that feel important. You are solidly in the middle, which means there are clear gains available in both directions: better prompts and more consistent verification.",
    matrixProtocol: "You're in a great position to level up. Pick one thing to improve first - either try a structured prompt framework for your next task, or make fact-checking a consistent habit rather than a situational one. Small adjustments from the middle of the matrix go a long way."
  },
  {
    id: "strategic_collaborator",
    title: "The Strategic Collaborator",
    category: "Active User",
    systemStatus: "The Gold Standard",
    coordinates: "High Prompt Intensity / Low Trust",
    icon: "military_tech",
    iconText: "GOLD STANDARD ACHIEVED: HUMAN-AI SYNC OPTIMAL",
    identity: "You have found a great balance. You use expert prompts and conduct rigorous reviews, treating the AI as a partner while maintaining the final say. You iterate on your prompts, verify facts, and leverage your human expertise to achieve excellent results.",
    matrixProtocol: "Keep up the great work! Sharing your successful strategies, specific prompts, and verification workflows with your colleagues will be a huge help to the team."
  }
];

// =============================================================================
// QUESTION FLOW DATA
// =============================================================================

const QUESTIONS = [
  {
    id: 1,
    text: "When it comes to your day-to-day work, how often are you firing up a GenAI tool (like ChatGPT, Claude, or Gemini)?",
    options: [
      { id: 'A', text: 'Daily or Weekly', score: null, next: 3 },
      { id: 'B', text: 'Occasionally', score: null, next: 3 },
      { id: 'C', text: 'Rarely or Never', score: null, next: 2 }
    ]
  },
  {
    id: 2,
    text: "What is the primary reason you are keeping AI at arm's length right now?",
    options: [
      { id: 'A', text: 'I have real concerns about data privacy, the environmental impacts, or inherent biases in these tools.', personaId: 'ethical_objector' },
      { id: 'B', text: "I trust my own brain! I value human creativity and don't want us to lose our creative edge or converge on the same ideas.", personaId: 'traditionalist' },
      { id: 'C', text: "I'm just busy. I haven't found the time to figure it out or haven't found a good use case for my specific role yet.", personaId: 'curious_onlooker' }
    ]
  },
  {
    id: 3,
    text: "When starting a task (like summarizing a research brief), how do you usually write your initial prompt?",
    options: [
      { id: 'A', text: 'The Quick Ask: Short and sweet. I just type the basic request (e.g., "Draft an email about X") and let it do its thing.', score: 0, next: 4 },
      { id: 'B', text: "The Middle Ground: I give it a solid paragraph of context or paste in a source file, but I don't overthink the exact formatting or rules.", score: 1, next: 4 },
      { id: 'C', text: 'The Framework: I use a structured approach every time, defining the Goal, Context, Source, and Expectations.', score: 2, next: 4 }
    ]
  },
  {
    id: 4,
    text: "The AI generates a full page of text. It reads beautifully. What is your actual next step?",
    options: [
      { id: 'A', text: 'The Skim: I skim it. If it flows well and hits the main points, I accept the raw output and move on.', score: 0, next: 5 },
      { id: 'B', text: 'The Vibe Check: I read it closely to fix the tone and correct obvious weirdness, but I generally trust that the core facts it generated are right.', score: 1, next: 5 },
      { id: 'C', text: 'The Selective Review: I read it carefully and fact-check the claims that matter most, key stats, citations, or anything I\'d be accountable for, but I don\'t verify every sentence.', score: 2, next: 5 },
      { id: 'D', text: 'The Interrogation: I verify every claim against the source, ask it to check its own assumptions, and rigorously fact-check.', score: 3, next: 5 }
    ]
  },
  {
    id: 5,
    text: "The output is just \"okay\" - it missed the mark slightly. How do you fix it?",
    options: [
      { id: 'A', text: "The Manual Override: I just copy it into my document and rewrite the clunky parts myself. It's faster than arguing with a bot.", score: 0, next: null },
      { id: 'B', text: "The Quick Fix: I'll try one quick follow-up prompt (e.g., \"make it shorter\"). If it still fails, I just take over and edit it manually.", score: 1, next: null },
      { id: 'C', text: 'The Dialogue: I iterate. I use follow-up prompts to check its assumptions, clarify gaps, or adjust the tone until it\'s right.', score: 2, next: null }
    ]
  }
];

// =============================================================================
// STORAGE HELPERS
// =============================================================================

/**
 * Save current quiz state to sessionStorage
 * @param {Object} state - Quiz state object
 */
function saveQuizState(state) {
  try {
    sessionStorage.setItem('quizState', JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save quiz state:', error);
  }
}

/**
 * Load quiz state from sessionStorage
 * @returns {Object|null} Quiz state object or null if not found
 */
function loadQuizState() {
  try {
    const stateJson = sessionStorage.getItem('quizState');
    return stateJson ? JSON.parse(stateJson) : null;
  } catch (error) {
    console.error('Failed to load quiz state:', error);
    return null;
  }
}

/**
 * Save final persona ID to sessionStorage
 * @param {string} personaId - The calculated persona identifier
 */
function saveFinalPersona(personaId) {
  try {
    sessionStorage.setItem('finalPersona', personaId);
  } catch (error) {
    console.error('Failed to save final persona:', error);
  }
}

/**
 * Load final persona ID from sessionStorage
 * @returns {string|null} Persona ID or null if not found
 */
function loadFinalPersona() {
  try {
    return sessionStorage.getItem('finalPersona');
  } catch (error) {
    console.error('Failed to load final persona:', error);
    return null;
  }
}

// =============================================================================
// SCORING & CALCULATION
// =============================================================================

/**
 * Calculate prompt intensity score from Q3 and Q5
 * @param {Object} answers - Answer object with q3 and q5
 * @returns {number} Score from 0-4
 */
function calculatePromptIntensity(answers) {
  if (!answers.q3 || !answers.q5) return 0;
  return answers.q3.score + answers.q5.score;
}

/**
 * Calculate trust score from Q4
 * @param {Object} answers - Answer object with q4
 * @returns {number} Score from 0-3
 */
function calculateTrustScore(answers) {
  if (!answers.q4) return 0;
  return answers.q4.score;
}

/**
 * Calculate final persona based on quiz answers
 * @param {Object} answers - Object containing all user answers
 * @returns {string} Persona ID
 */
function calculatePersona(answers) {
  // Non-user path: Direct mapping from Q2
  if (answers.q2) {
    const q2Option = QUESTIONS[1].options.find(opt => opt.id === answers.q2.answerId);
    if (!q2Option || !q2Option.personaId) {
      console.error('Invalid Q2 answer:', answers.q2);
      return 'curious_onlooker'; // Fallback
    }
    return q2Option.personaId;
  }

  // Active user path: Validate all required answers exist
  if (!answers.q3 || !answers.q4 || !answers.q5) {
    console.error('Missing active user answers:', answers);
    return 'curious_onlooker'; // Fallback
  }

  // Calculate scores
  const promptIntensity = answers.q3.score + answers.q5.score; // 0-4
  const trustScore = answers.q4.score; // 0-3

  // Map to 3x3 matrix using three bands on each axis
  // Prompt intensity: low = 0-1, medium = 2, high = 3-4
  // Trust score: high trust behavior = 0-1, medium = 2, low trust behavior = 3
  const promptBand = promptIntensity <= 1 ? 'low' : promptIntensity === 2 ? 'mid' : 'high';
  const trustBand = trustScore <= 1 ? 'high' : trustScore === 2 ? 'mid' : 'low';

  const personaMap = {
    'low-high':  'passive_recipient',
    'low-mid':   'cautious_dabbler',
    'low-low':   'frustrated_rewriter',
    'mid-high':  'efficiency_seeker',
    'mid-mid':   'pragmatist',
    'mid-low':   'skeptical_experimenter',
    'high-high': 'overconfident_automator',
    'high-mid':  'diligent_artisan',
    'high-low':  'strategic_collaborator',
  };

  const key = `${promptBand}-${trustBand}`;
  const result = personaMap[key];

  if (!result) {
    console.error('Unexpected scoring state:', { promptIntensity, trustScore, promptBand, trustBand });
    return 'curious_onlooker';
  }

  return result;
}

/**
 * Calculate progress percentage for current question
 * @param {Object} state - Quiz state with currentQuestionId and path
 * @returns {number} Progress percentage (0-75)
 */
function calculateProgress(state) {
  const progressMappings = {
    'non-user': {
      1: 0,    // Q1 not yet answered
      2: 50    // Q1 answered, on Q2
    },
    'active': {
      1: 0,    // Q1 not yet answered
      3: 25,   // Q1 answered, on Q3
      4: 50,   // Q3 answered, on Q4
      5: 75    // Q4 answered, on Q5
    }
  };

  const pathType = state.path || 'active';
  const questionId = state.currentQuestionId;

  return progressMappings[pathType][questionId] || 0;
}
