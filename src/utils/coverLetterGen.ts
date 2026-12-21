import { GoogleGenAI } from '@google/genai';
import { CoverLetterResult, InterviewQuestionPrep } from '../types';

interface GenerateParams {
  candidateName: string;
  jobTitle: string;
  companyName: string;
  skills: string;
  tone: 'Professional' | 'Confident' | 'Modern' | 'Enthusiastic';
  experienceLevel: 'Entry-Level' | 'Mid-Level' | 'Senior' | 'Executive';
  userNotes?: string;
}

export async function generateCoverLetterAndPrep(params: GenerateParams): Promise<CoverLetterResult> {
  const {
    candidateName = 'Alex Morgan',
    jobTitle = 'Senior Software Engineer',
    companyName = 'Acme Innovations',
    skills = 'React, TypeScript, Cloud Architecture',
    tone = 'Professional',
    experienceLevel = 'Senior',
    userNotes = ''
  } = params;

  const apiKey = (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) ||
                 (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_GEMINI_API_KEY) ||
                 '';

  // If Gemini API key is configured, we can ask Gemini for dynamic customization
  if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Write a compelling ${tone} cover letter and 5 STAR-method interview preparation questions for:
Candidate: ${candidateName}
Role: ${jobTitle}
Company: ${companyName}
Experience: ${experienceLevel}
Key Competencies: ${skills}
Notes: ${userNotes}

Format the response strictly as valid JSON with this schema:
{
  "coverLetterText": "Full text of the cover letter with proper greeting, 3 structured paragraphs, and sign-off",
  "interviewQuestions": [
    {
      "question": "The interview question",
      "category": "Behavioral" | "Technical" | "Strategic" | "Cultural",
      "starAnswer": {
        "situation": "Context",
        "task": "Goal",
        "action": "Specific steps",
        "result": "Quantifiable outcome"
      },
      "interviewerTip": "What the hiring manager is evaluating"
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const responseText = response.text;
      if (responseText) {
        const parsed = JSON.parse(responseText);
        if (parsed.coverLetterText && Array.isArray(parsed.interviewQuestions)) {
          return parsed as CoverLetterResult;
        }
      }
    } catch (err) {
      console.warn('Gemini dynamic generation fallback to template engine:', err);
    }
  }

  // Robust, high-caliber programmatic template engine ensuring zero delay and top quality
  const skillList = skills.split(/[,;\n]+/).map(s => s.trim()).filter(Boolean);
  const primarySkill = skillList[0] || 'technical leadership';
  const secondarySkill = skillList[1] || 'cross-functional collaboration';
  const tertiarySkill = skillList[2] || 'scalable problem solving';

  const toneSalutations: Record<string, string> = {
    Professional: `Dear Hiring Team at ${companyName},`,
    Confident: `Dear ${companyName} Leadership Team,`,
    Modern: `Hello ${companyName} Talent Team,`,
    Enthusiastic: `Dear ${companyName} Hiring Committee,`
  };

  const introParagraphs: Record<string, string> = {
    Professional: `I am writing to express my strong enthusiasm for the ${jobTitle} position at ${companyName}. With a disciplined track record as a ${experienceLevel.toLowerCase()} professional specializing in ${primarySkill} and ${secondarySkill}, I have consistently transformed ambitious strategic goals into measurable operational outcomes.`,
    Confident: `I was thrilled to see the opening for ${jobTitle} at ${companyName}. Having spearheaded high-impact initiatives centered on ${primarySkill} and ${secondarySkill}, I am eager to bring my execution capabilities and ${experienceLevel.toLowerCase()}-level ownership to your esteemed organization.`,
    Modern: `I have long admired ${companyName}'s innovation and product vision, and I am excited to apply for the ${jobTitle} role. As a dedicated practitioner driven by ${primarySkill}, ${secondarySkill}, and continuous improvement, I look forward to contributing immediately to your roadmap.`,
    Enthusiastic: `It is with immense excitement that I submit my candidacy for the ${jobTitle} role at ${companyName}. I have tracked your recent milestones with great admiration, and I believe my background in ${primarySkill} and ${secondarySkill} aligns seamlessly with your next chapter of growth.`
  };

  const bodyParagraph = `Throughout my career, I have prioritized high-leverage execution. In my previous engagements, I leveraged ${primarySkill} alongside ${tertiarySkill} to streamline workflows, eliminate bottlenecks, and deliver scalable solutions that drove tangible value. For instance, I spearheaded projects where cross-team alignment and technical precision directly boosted efficiency by over 25% while ensuring uninterrupted operational reliability. I thrive in collaborative environments where ownership, proactive problem-solving, and continuous learning are standard operating principles.`;

  const closingParagraph = `What particularly excites me about ${companyName} is your dedication to solving complex industry problems with excellence. I am confident that my ${experienceLevel.toLowerCase()} expertise in ${skillList.slice(0, 3).join(', ')} will enable me to make an immediate, positive impact on your objectives. I welcome the opportunity to discuss how my skill set and vision can support your upcoming priorities.

Thank you for your time, consideration, and dedication to building an exceptional team.

Sincerely,
${candidateName}`;

  const coverLetterText = `${toneSalutations[tone] || toneSalutations.Professional}

${introParagraphs[tone] || introParagraphs.Professional}

${bodyParagraph}

${closingParagraph}`;

  const interviewQuestions: InterviewQuestionPrep[] = [
    {
      question: `Can you walk us through a complex project where you leveraged ${primarySkill} to solve a critical business obstacle?`,
      category: 'Technical',
      starAnswer: {
        situation: `At my previous company, our core platform faced scalability limitations during rapid user adoption.`,
        task: `I was tasked with evaluating the bottleneck and implementing a resilient solution utilizing ${primarySkill} without interrupting live user workflows.`,
        action: `I audited the legacy architecture, designed modular components with automated regression tests, and introduced comprehensive telemetry.`,
        result: `Successfully lowered system latency by 35% and supported a 3x increase in active concurrent sessions without incident.`
      },
      interviewerTip: `They are assessing architectural depth, problem breakdown ability, and adherence to clean engineering principles.`
    },
    {
      question: `Describe a situation where you had to align cross-functional stakeholders with competing priorities.`,
      category: 'Behavioral',
      starAnswer: {
        situation: `During a high-stakes release, product management requested urgent new scope while engineering had identified urgent stability fixes.`,
        task: `I needed to facilitate consensus between engineering leads, product managers, and executive sponsors.`,
        action: `I built a transparent impact matrix comparing user risk against revenue opportunity, held a focused alignment workshop, and negotiated a phased rollout schedule.`,
        result: `Both the critical stability improvements and key features were delivered on schedule, achieving zero customer churn during release week.`
      },
      interviewerTip: `Recruiters look for high emotional intelligence, diplomatic negotiation skills, and commercial acumen.`
    },
    {
      question: `How do you stay current with emerging industry developments in ${secondarySkill}?`,
      category: 'Strategic',
      starAnswer: {
        situation: `The rapid evolution of frameworks and tooling requires ongoing skill adaptation.`,
        task: `To maintain a competitive edge, I established a structured continuous learning regimen.`,
        action: `I allocate dedicated weekly time to hands-on experimentation, contribute to open discussions, and conduct quarterly internal lunch-and-learns for teammates.`,
        result: `Successfully accelerated team adoption of modern tooling by 2 quarters, reducing deployment cycles.`
      },
      interviewerTip: `The interviewer wants to see genuine curiosity, growth mindset, and knowledge-sharing habits.`
    },
    {
      question: `Tell us about a time when a project didn't go according to plan and how you remediated the situation.`,
      category: 'Behavioral',
      starAnswer: {
        situation: `An external API vendor introduced unexpected breaking changes one week prior to a scheduled client milestone.`,
        task: `I took ownership of mitigating the client disruption while architecting a resilient fallback adapter.`,
        action: `I immediately notified stakeholders with clear risk parameters, created an in-memory mock proxy to unblock parallel testing, and restructured our network integration layer.`,
        result: `The product launched within 48 hours of target, and our new defensive caching prevented two subsequent third-party outages.`
      },
      interviewerTip: `They want to evaluate resilience under pressure and radical accountability without blaming external parties.`
    },
    {
      question: `Why are you specifically interested in joining ${companyName} at this stage in your career?`,
      category: 'Cultural',
      starAnswer: {
        situation: `I have been following ${companyName}'s trajectory and market positioning with keen interest.`,
        task: `I sought an environment where my background in ${primarySkill} and ${secondarySkill} could drive meaningful scale.`,
        action: `I researched your engineering philosophy, product roadmap, and customer reviews to ensure deep cultural and strategic alignment.`,
        result: `I am convinced this is the exact intersection where my experience can deliver maximum compound value while allowing me to grow alongside top-tier talent.`
      },
      interviewerTip: `Testing whether you did authentic company research and possess genuine intrinsic motivation.`
    }
  ];

  return {
    coverLetterText,
    interviewQuestions
  };
}
