import type { CareerPath, InterviewQuestion } from '../data/careers';

export interface UserProfile {
  name: string;
  branch: string;
  year: string;
  gpa: number;
  skills: { [skillName: string]: number }; // skillName -> level (1-5)
  interests: {
    coding: number;        // 0-10
    analytical: number;    // 0-10
    communication: number; // 0-10
    hardware: number;      // 0-10
    research: number;      // 0-10
    design: number;        // 0-10
    management: number;    // 0-10
  };
}

export interface CompatibilityResult {
  careerId: string;
  careerTitle: string;
  overallScore: number;
  skillMatchScore: number;
  interestMatchScore: number;
  educationMatchScore: number;
  skillGaps: { skillName: string; current: number; required: number }[];
}

export interface ResumeAnalysisResult {
  score: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  formattingScore: number;
  contentScore: number;
  improvements: string[];
  recommendations: string[];
}

export interface InterviewGradingResult {
  score: number;
  rating: 'Needs Improvement' | 'Average' | 'Good' | 'Excellent';
  feedback: string;
  matchedKeywords: string[];
  missingKeywords: string[];
}

/**
 * Calculates career path compatibility scores based on a user's profile.
 */
export function calculateCompatibility(profile: UserProfile, career: CareerPath): CompatibilityResult {
  // 1. Skill Match Score (40% weight)
  let skillPoints = 0;
  let maxSkillPoints = 0;
  const skillGaps: { skillName: string; current: number; required: number }[] = [];

  career.coreSkills.forEach(req => {
    const userLevel = profile.skills[req.name] || 0;
    maxSkillPoints += req.requiredLevel;
    
    // Cap user level at requiredLevel for scoring, so they don't get bonus points that skew results
    skillPoints += Math.min(userLevel, req.requiredLevel);

    if (userLevel < req.requiredLevel) {
      skillGaps.push({
        skillName: req.name,
        current: userLevel,
        required: req.requiredLevel
      });
    }
  });

  const skillMatchScore = maxSkillPoints > 0 ? Math.round((skillPoints / maxSkillPoints) * 100) : 0;

  // 2. Interest Match Score (40% weight)
  // Compute dot product of user interests and career weights
  let dotProduct = 0;
  let userMagnitudeSq = 0;
  let careerMagnitudeSq = 0;

  const interestKeys: (keyof typeof profile.interests)[] = [
    'coding', 'analytical', 'communication', 'hardware', 'research', 'design', 'management'
  ];

  interestKeys.forEach(key => {
    const userVal = profile.interests[key] || 0;
    const careerVal = career.interestWeights[key] || 0;

    dotProduct += userVal * careerVal;
    userMagnitudeSq += userVal * userVal;
    careerMagnitudeSq += careerVal * careerVal;
  });

  const userMag = Math.sqrt(userMagnitudeSq);
  const careerMag = Math.sqrt(careerMagnitudeSq);
  let interestMatchScore = 0;

  if (userMag > 0 && careerMag > 0) {
    // Cosine similarity ranges from -1 to 1, since all inputs are positive (0-10), it ranges from 0 to 1
    const similarity = dotProduct / (userMag * careerMag);
    interestMatchScore = Math.round(similarity * 100);
  }

  // 3. Education/Branch Match Score (20% weight)
  let educationMatchScore = 50; // default medium base

  const b = profile.branch.toUpperCase();
  if (career.id === 'fullstack' || career.id === 'aiml' || career.id === 'datascientist') {
    if (b === 'CSE' || b === 'IT' || b === 'COMPUTER SCIENCE' || b === 'INFORMATION TECHNOLOGY') {
      educationMatchScore = 100;
    } else if (b === 'ECE' || b === 'EE' || b === 'ELECTRONICS' || b === 'ELECTRICAL') {
      educationMatchScore = 80;
    } else {
      educationMatchScore = 60;
    }
  } else if (career.id === 'devops') {
    if (b === 'CSE' || b === 'IT' || b === 'COMPUTER SCIENCE') {
      educationMatchScore = 100;
    } else if (b === 'ECE' || b === 'EE') {
      educationMatchScore = 85;
    } else {
      educationMatchScore = 65;
    }
  } else if (career.id === 'cybersecurity') {
    if (b === 'CSE' || b === 'IT' || b === 'COMPUTER SCIENCE') {
      educationMatchScore = 100;
    } else if (b === 'ECE' || b === 'EE') {
      educationMatchScore = 80;
    } else {
      educationMatchScore = 60;
    }
  } else if (career.id === 'embedded') {
    if (b === 'ECE' || b === 'EE' || b === 'ELECTRONICS' || b === 'ELECTRICAL' || b === 'ENI') {
      educationMatchScore = 100;
    } else if (b === 'CSE' || b === 'IT' || b === 'COMPUTER SCIENCE') {
      educationMatchScore = 75;
    } else if (b === 'ME' || b === 'MECH' || b === 'MECHANICAL') {
      educationMatchScore = 65;
    } else {
      educationMatchScore = 50;
    }
  } else if (career.id === 'productmanager') {
    // Product management values diversity of background
    educationMatchScore = 90; // highly welcoming to all fields
  } else if (career.id === 'higherstudies') {
    // Open to everyone, slightly higher weight if CGPA is high
    educationMatchScore = profile.gpa >= 8.5 ? 100 : (profile.gpa >= 7.5 ? 85 : 70);
  }

  // Calculate overall score (40% skills, 40% interests, 20% education)
  const overallScore = Math.round(
    (skillMatchScore * 0.40) +
    (interestMatchScore * 0.40) +
    (educationMatchScore * 0.20)
  );

  return {
    careerId: career.id,
    careerTitle: career.title,
    overallScore: Math.min(overallScore, 100),
    skillMatchScore,
    interestMatchScore,
    educationMatchScore,
    skillGaps: skillGaps.sort((a, b) => (b.required - b.current) - (a.required - a.current))
  };
}

/**
 * Analyzes raw resume text and calculates scores relative to a target career path.
 */
export function analyzeResume(resumeText: string, career: CareerPath): ResumeAnalysisResult {
  const text = resumeText.toLowerCase();
  
  // Find matches
  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  // Specifically check core skills
  const coreSkillNames = career.coreSkills.map(s => s.name);
  coreSkillNames.forEach(skill => {
    const skillLower = skill.toLowerCase();
    
    // Handle cases where multiple words or shorthand matches (e.g. "JS" for "JavaScript")
    let hasMatch = text.includes(skillLower);
    if (skillLower.includes('javascript') && text.includes('js')) hasMatch = true;
    if (skillLower.includes('react') && text.includes('next.js')) hasMatch = true;
    if (skillLower.includes('node') && text.includes('express')) hasMatch = true;
    if (skillLower.includes('database') && (text.includes('sql') || text.includes('mongodb') || text.includes('postgres'))) hasMatch = true;
    if (skillLower.includes('cloud') && (text.includes('aws') || text.includes('gcp') || text.includes('azure'))) hasMatch = true;
    
    if (hasMatch) {
      matchedKeywords.push(skill);
    } else {
      missingKeywords.push(skill);
    }
  });

  // Structural scores
  let formattingScore = 60; // base score
  const improvements: string[] = [];
  const recommendations: string[] = [];

  // Check section headings (typical resume sections)
  const sections = ['education', 'projects', 'skills', 'experience', 'achievements', 'certifications', 'internship'];
  let sectionCount = 0;
  sections.forEach(s => {
    if (text.includes(s)) {
      sectionCount++;
    }
  });

  formattingScore += (sectionCount * 5.5);
  formattingScore = Math.min(Math.round(formattingScore), 100);

  if (!text.includes('project')) {
    improvements.push('Add a dedicated "Projects" section. Practical engineering projects are critical for B.Tech portfolios.');
  }
  if (!text.includes('experience') && !text.includes('internship')) {
    improvements.push('Add an "Experience" or "Internships" section, even if it is college lab projects or volunteer experience.');
  }
  if (!text.includes('skill')) {
    improvements.push('Include a clear "Skills" grid with technical proficiencies categorized.');
  }

  // Analyze content depth (word count, action verbs)
  const words = text.split(/\s+/).filter(w => w.length > 0);
  let contentScore = 50; // base

  if (words.length > 100 && words.length < 500) {
    contentScore += 25;
  } else if (words.length >= 500) {
    contentScore += 35; // optimal length is 300-600 words
  } else {
    improvements.push('The resume is very short (under 100 words). Add details about your coursework, technical stacks, and labs.');
  }

  // Check for action verbs or metrics
  const actionVerbs = ['developed', 'built', 'created', 'optimized', 'reduced', 'increased', 'managed', 'deployed', 'implemented', 'designed'];
  let verbCount = 0;
  actionVerbs.forEach(v => {
    const matches = text.match(new RegExp('\\b' + v, 'g'));
    if (matches) verbCount += matches.length;
  });

  if (verbCount > 0) {
    contentScore += Math.min(verbCount * 3, 15);
  } else {
    improvements.push('Use strong action verbs (e.g., "Implemented", "Optimized", "Designed") at the start of your project bullet points.');
  }

  // Check for quantitative metrics (numbers, percentages)
  const metricsCount = (text.match(/\b\d+(%|ms|s|x|gb|mb|%|percent)\b/g) || []).length;
  if (metricsCount > 0) {
    contentScore += Math.min(metricsCount * 4, 15);
  } else {
    improvements.push('Incorporate metrics to quantify your achievements (e.g., "optimized query loading time by 30%", "built a system serving 100+ requests").');
  }

  contentScore = Math.min(contentScore, 100);

  // Overall Resume Score
  const keywordMatchRatio = coreSkillNames.length > 0 ? (matchedKeywords.length / coreSkillNames.length) : 1;
  const keywordScore = Math.round(keywordMatchRatio * 100);

  const overallScore = Math.round((formattingScore * 0.2) + (contentScore * 0.4) + (keywordScore * 0.4));

  // Construct recommendations
  if (missingKeywords.length > 0) {
    recommendations.push(`Add skills like: **${missingKeywords.slice(0, 3).join(', ')}** to match the ${career.title} profile.`);
  }
  
  if (career.projects.length > 0) {
    recommendations.push(`Consider building projects like **"${career.projects[0].name}"** to demonstrate hands-on capacity.`);
  }

  if (overallScore < 70) {
    recommendations.push('Follow the suggested learning roadmap to bridge core gaps before applying to competitive placements.');
  } else {
    recommendations.push('Your resume is solid! Keep practicing technical mock interviews to ace your upcoming interviews.');
  }

  return {
    score: overallScore,
    matchedKeywords,
    missingKeywords,
    formattingScore,
    contentScore,
    improvements,
    recommendations
  };
}

/**
 * Grades user's mock interview answers based on keyword coverage, length, and depth.
 */
export function gradeInterviewAnswer(question: InterviewQuestion, answer: string): InterviewGradingResult {
  const ans = answer.toLowerCase();
  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  // Match keywords
  question.idealKeywords.forEach(kw => {
    const kwLower = kw.toLowerCase();
    // Use word boundaries or sub-substring matching
    if (ans.includes(kwLower)) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  });

  // Calculate base score from keyword match ratio (60% weight)
  const keywordMatchRatio = question.idealKeywords.length > 0 
    ? (matchedKeywords.length / question.idealKeywords.length) 
    : 1;
  let score = keywordMatchRatio * 60;

  // Answer length and quality multiplier (40% weight)
  const words = ans.split(/\s+/).filter(w => w.length > 0);
  let depthPoints = 0;

  if (words.length < 10) {
    depthPoints = 5; // Too brief
  } else if (words.length >= 10 && words.length < 35) {
    depthPoints = 20; // Short
  } else if (words.length >= 35 && words.length < 90) {
    depthPoints = 35; // Good detail
  } else {
    depthPoints = 40; // Elaborate explanation
  }
  score += depthPoints;

  // Caps
  let finalScore = Math.min(Math.round(score), 100);

  // Construct feedback
  let rating: InterviewGradingResult['rating'] = 'Needs Improvement';
  let feedback = '';

  if (finalScore >= 85) {
    rating = 'Excellent';
    feedback = 'Fantastic answer! You hit all key technical concepts and explained them thoroughly. Great depth of explanation and terminology usage.';
  } else if (finalScore >= 70) {
    rating = 'Good';
    feedback = `Good answer. You covered key terms like ${matchedKeywords.slice(0, 3).join(', ')}. To make it excellent, try to elaborate more on the underlying architecture or mechanics.`;
  } else if (finalScore >= 45) {
    rating = 'Average';
    feedback = `A decent start, but your answer is a bit brief. You mentioned ${matchedKeywords.length > 0 ? matchedKeywords.join(', ') : 'few key concepts'}. Be sure to address: ${missingKeywords.slice(0, 3).join(', ')} in your response.`;
  } else {
    rating = 'Needs Improvement';
    feedback = `Your response is too short or missing core technical concepts. In a real interview, you should explain details. Try to cover topics like: ${missingKeywords.slice(0, 4).join(', ')}.`;
  }

  return {
    score: finalScore,
    rating,
    feedback,
    matchedKeywords,
    missingKeywords
  };
}
