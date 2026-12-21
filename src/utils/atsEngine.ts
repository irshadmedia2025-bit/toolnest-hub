import { AtsAnalysisResult } from '../types';

const COMMON_STOP_WORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'aren\'t', 'as', 'at',
  'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by',
  'can', 'can\'t', 'cannot', 'could', 'couldn\'t',
  'did', 'didn\'t', 'do', 'does', 'doesn\'t', 'doing', 'don\'t', 'down', 'during',
  'each',
  'few', 'for', 'from', 'further',
  'had', 'hadn\'t', 'has', 'hasn\'t', 'have', 'haven\'t', 'having', 'he', 'he\'d', 'he\'ll', 'he\'s', 'her', 'here',
  'here\'s', 'hers', 'herself', 'him', 'himself', 'his', 'how', 'how\'s',
  'i', 'i\'d', 'i\'ll', 'i\'m', 'i\'ve', 'if', 'in', 'into', 'is', 'isn\'t', 'it', 'it\'s', 'its', 'itself',
  'let\'s',
  'me', 'more', 'most', 'mustn\'t', 'my', 'myself',
  'no', 'nor', 'not',
  'of', 'off', 'on', 'once', 'only', 'or', 'other', 'ought', 'our', 'ours', 'ourselves', 'out', 'over', 'own',
  'same', 'shan\'t', 'she', 'she\'d', 'she\'ll', 'she\'s', 'should', 'shouldn\'t', 'so', 'some', 'such',
  'than', 'that', 'that\'s', 'the', 'their', 'theirs', 'them', 'themselves', 'then', 'there', 'there\'s', 'these',
  'they', 'they\'d', 'they\'ll', 'they\'re', 'they\'ve', 'this', 'those', 'through', 'to', 'too',
  'under', 'until', 'up',
  'very',
  'was', 'wasn\'t', 'we', 'we\'d', 'we\'ll', 'we\'re', 'we\'ve', 'were', 'weren\'t', 'what', 'what\'s', 'when',
  'when\'s', 'where', 'where\'s', 'which', 'while', 'who', 'who\'s', 'whom', 'why', 'why\'s', 'with', 'won\'t', 'would',
  'wouldn\'t',
  'you', 'you\'d', 'you\'ll', 'you\'re', 'you\'ve', 'your', 'yours', 'yourself', 'yourselves',
  'will', 'also', 'using', 'used', 'across', 'well', 'must', 'able', 'years', 'experience', 'work', 'working',
  'role', 'team', 'teams', 'ideal', 'candidate', 'responsibilities', 'requirements', 'qualifications', 'looking',
  'join', 'opportunity', 'company', 'position', 'duties', 'including', 'help', 'strong', 'skills'
]);

const KNOWN_HARD_SKILLS = new Set([
  'react', 'typescript', 'javascript', 'python', 'sql', 'node.js', 'nodejs', 'aws', 'docker', 'kubernetes',
  'git', 'ci/cd', 'rest', 'graphql', 'next.js', 'vue', 'angular', 'tailwind', 'css', 'html', 'cloud', 'postgresql',
  'mongodb', 'redis', 'microservices', 'devops', 'linux', 'api', 'architecture', 'security', 'testing', 'jest',
  'agile', 'scrum', 'jira', 'figma', 'analytics', 'tableau', 'excel', 'seo', 'sem', 'crm', 'salesforce', 'hubspot',
  'copywriting', 'budgeting', 'forecasting', 'audit', 'p&l', 'sap', 'fintech', 'ai', 'machine learning', 'data science'
]);

const KNOWN_SOFT_SKILLS = new Set([
  'leadership', 'communication', 'collaboration', 'problem solving', 'critical thinking', 'adaptability',
  'time management', 'project management', 'stakeholder management', 'cross-functional', 'mentorship',
  'conflict resolution', 'strategic thinking', 'organization', 'negotiation', 'analytical'
]);

function extractKeywords(text: string): Map<string, number> {
  const clean = text.toLowerCase().replace(/[^a-z0-9#+.\s-]/g, ' ');
  const tokens = clean.split(/\s+/).filter(t => t.length > 1 && !COMMON_STOP_WORDS.has(t));
  
  const frequencyMap = new Map<string, number>();
  for (const token of tokens) {
    frequencyMap.set(token, (frequencyMap.get(token) || 0) + 1);
  }

  // Also look for 2-word key phrases like "machine learning", "problem solving", "node.js"
  for (const phrase of Array.from(KNOWN_HARD_SKILLS).concat(Array.from(KNOWN_SOFT_SKILLS))) {
    if (phrase.includes(' ')) {
      const regex = new RegExp(`\\b${phrase.replace('.', '\\.')}\\b`, 'gi');
      const matches = text.match(regex);
      if (matches && matches.length > 0) {
        frequencyMap.set(phrase, matches.length);
      }
    }
  }

  return frequencyMap;
}

export function analyzeResumeATS(resumeText: string, jobDescriptionText: string): AtsAnalysisResult {
  const resumeWords = resumeText.trim().split(/\s+/).filter(Boolean);
  const jobWords = jobDescriptionText.trim().split(/\s+/).filter(Boolean);

  if (!resumeText.trim() || !jobDescriptionText.trim()) {
    return {
      score: 0,
      grade: 'Needs Improvement',
      totalResumeWords: resumeWords.length,
      totalJobWords: jobWords.length,
      matchedKeywords: [],
      missingKeywords: [],
      matchRatePercent: 0,
      recommendations: ['Paste both your resume and job description to run the ATS analyzer.'],
      readabilityAssessment: 'Insufficient data for readability analysis.'
    };
  }

  const resumeMap = extractKeywords(resumeText);
  const jobMap = extractKeywords(jobDescriptionText);

  // Identify prioritized job keywords
  const prioritizedJobTerms: { term: string; count: number; category: 'hard' | 'soft' | 'domain' }[] = [];

  jobMap.forEach((count, term) => {
    let category: 'hard' | 'soft' | 'domain' = 'domain';
    if (KNOWN_HARD_SKILLS.has(term)) category = 'hard';
    else if (KNOWN_SOFT_SKILLS.has(term)) category = 'soft';

    // prioritize terms that appear more than once or are recognized skills
    if (count >= 1 && (category !== 'domain' || count >= 2 || term.length > 5)) {
      prioritizedJobTerms.push({ term, count, category });
    }
  });

  prioritizedJobTerms.sort((a, b) => {
    // Skills get higher priority
    const scoreA = (a.category === 'hard' ? 3 : a.category === 'soft' ? 2 : 1) * a.count;
    const scoreB = (b.category === 'hard' ? 3 : b.category === 'soft' ? 2 : 1) * b.count;
    return scoreB - scoreA;
  });

  const matchedKeywords: { keyword: string; count: number; category: 'hard' | 'soft' | 'domain' }[] = [];
  const missingKeywords: { keyword: string; category: 'hard' | 'soft' | 'domain'; importance: 'High' | 'Medium' }[] = [];

  let matchedWeight = 0;
  let totalWeight = 0;

  const evaluatedTerms = prioritizedJobTerms.slice(0, 30);

  evaluatedTerms.forEach(item => {
    const weight = item.category === 'hard' ? 3 : item.category === 'soft' ? 2 : 1;
    totalWeight += weight;

    if (resumeMap.has(item.term)) {
      const resumeCount = resumeMap.get(item.term) || 1;
      matchedWeight += weight;
      matchedKeywords.push({
        keyword: item.term,
        count: resumeCount,
        category: item.category
      });
    } else {
      missingKeywords.push({
        keyword: item.term,
        category: item.category,
        importance: weight >= 2 ? 'High' : 'Medium'
      });
    }
  });

  const matchRatePercent = totalWeight > 0 ? Math.round((matchedWeight / totalWeight) * 100) : 50;

  // Additional scoring criteria (formatting, metrics presence, length)
  let scoreAdjustments = 0;

  // Metric presence (% or $ or numbers in bullet points)
  const metricMatches = resumeText.match(/\b\d+(%|\$|k|x|\+)?\b/gi) || [];
  if (metricMatches.length >= 6) {
    scoreAdjustments += 5;
  }

  // Length sanity check (350 - 1000 words standard for 1-2 page resumes)
  if (resumeWords.length >= 350 && resumeWords.length <= 1100) {
    scoreAdjustments += 5;
  } else if (resumeWords.length < 200) {
    scoreAdjustments -= 15;
  }

  const finalScore = Math.min(100, Math.max(10, matchRatePercent + scoreAdjustments));

  let grade: AtsAnalysisResult['grade'] = 'Needs Improvement';
  if (finalScore >= 88) grade = 'A+';
  else if (finalScore >= 75) grade = 'A';
  else if (finalScore >= 60) grade = 'B';
  else if (finalScore >= 45) grade = 'C';

  const recommendations: string[] = [];

  if (missingKeywords.filter(k => k.importance === 'High').length > 0) {
    const highMissing = missingKeywords
      .filter(k => k.importance === 'High')
      .slice(0, 4)
      .map(k => `"${k.keyword}"`)
      .join(', ');
    recommendations.push(`Incorporate key required terms into your experience bullets: ${highMissing}.`);
  }

  if (metricMatches.length < 5) {
    recommendations.push('Strengthen achievements with quantifiable metrics (e.g., "Increased conversion by 28%", "Managed $450k budget").');
  }

  if (resumeWords.length < 350) {
    recommendations.push(`Resume word count (${resumeWords.length} words) is below typical 1-page baseline (400–700 words). Add specific project results.`);
  } else if (resumeWords.length > 1200) {
    recommendations.push(`Resume length (${resumeWords.length} words) might exceed 2 pages. Tighten older roles to keep recruiters focused.`);
  }

  if (matchedKeywords.length >= 8) {
    recommendations.push('Strong alignment detected on core competencies and primary job requirements.');
  }

  const readabilityAssessment = resumeWords.length >= 350 && metricMatches.length >= 5
    ? 'Clean structure with balanced density and quantifiable impact metrics.'
    : 'Moderate readability. We recommend bullet points starting with strong action verbs (Spearheaded, Optimized, Engineered).';

  return {
    score: finalScore,
    grade,
    totalResumeWords: resumeWords.length,
    totalJobWords: jobWords.length,
    matchedKeywords: matchedKeywords.slice(0, 20),
    missingKeywords: missingKeywords.slice(0, 15),
    matchRatePercent,
    recommendations,
    readabilityAssessment
  };
}

export const SAMPLE_JOB_DESCRIPTION = `Senior Full Stack Software Engineer (React / TypeScript / Node.js)
Company: NexaFlow Digital Labs
Location: Remote / New York, NY

About the Role:
We are seeking a Senior Full Stack Engineer experienced in React, TypeScript, Node.js, and cloud architecture (AWS / Docker) to design and scale our customer-facing web applications. You will collaborate closely with product management and UI/UX designers to architect resilient microservices, integrate REST and GraphQL APIs, and optimize frontend web performance.

Key Responsibilities:
• Architect, build, and deploy high-performance user interfaces using React, TypeScript, Next.js, and Tailwind CSS.
• Design robust backend microservices with Node.js, Express, PostgreSQL, and Redis caching.
• Champion Agile and Scrum engineering best practices, conducting code reviews and mentoring junior engineers.
• Maintain CI/CD automated deployment pipelines on AWS using Docker and Kubernetes.
• Drive cross-functional stakeholder management, translating product requirements into technical architecture.

Qualifications:
• 5+ years of software engineering experience with strong proficiency in React, TypeScript, and Node.js.
• Hands-on expertise with AWS, Docker, CI/CD, SQL, and database optimization.
• Solid background in automated testing (Jest, Cypress) and clean architectural patterns.
• Outstanding communication, leadership, and problem solving skills.`;

export const SAMPLE_RESUME_TEXT = `Sarah Jenkins
Senior Software Engineer | New York, NY | sarah.jenkins@example.com | (555) 382-9012 | linkedin.com/in/sarahjenkins

PROFESSIONAL SUMMARY
Results-driven Full Stack Software Engineer with 6+ years of experience engineering scalable web applications. Proficient in React, TypeScript, Node.js, and AWS cloud architecture. Proven track record of reducing latency by 35% and leading cross-functional Agile teams to deliver mission-critical SaaS products.

CORE SKILLS
• Frontend: React, TypeScript, Next.js, Tailwind CSS, HTML5, State Management (Redux/Zustand), Webpack, Jest
• Backend & Data: Node.js, Express, REST APIs, GraphQL, PostgreSQL, Redis, Microservices
• Cloud & DevOps: AWS (EC2, S3, CloudFront), Docker, Git, CI/CD Pipelines
• Professional: Agile/Scrum, Mentorship, Cross-functional Leadership, Problem Solving

PROFESSIONAL EXPERIENCE
Senior Frontend Engineer | CloudScale Systems | 2022 - Present
• Spearheaded migration of legacy frontend to React 18 and TypeScript, boosting Core Web Vitals score from 68 to 96.
• Engineered modern responsive dashboard used by 120,000+ daily active users, increasing customer retention by 18%.
• Collaborated with product designers in Figma to build a unified design system of 40+ reusable components.
• Mentored 4 associate engineers in TypeScript best practices and clean code conventions.

Full Stack Engineer | Apex Digital Solutions | 2019 - 2022
• Developed REST APIs in Node.js and PostgreSQL processing over 4.2 million transactions monthly with 99.98% uptime.
• Containerized microservices using Docker and integrated CI/CD deployment pipelines on AWS.
• Reduced client bundle payload by 42% through strategic code-splitting and asset caching.

EDUCATION
B.S. in Computer Science | Columbia University, New York (Graduated 2019)`;
