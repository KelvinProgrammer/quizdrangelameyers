// KLOA v1.0 - 26-item assessment with 5-point Likert scale and subscale scoring

export interface KLOAQuestion {
  id: number
  question: string
  section: string
  reverseCoded: boolean
}

export interface KLOASubscaleResult {
  name: string
  score: number
  maxScore: number
  percentage: number
}

export interface KLOAResult {
  totalScore: number
  maxScore: number
  orientation: string
  subscales: KLOASubscaleResult[]
  description: string
  recommendations: string[]
  color: string
}

export const KLOA_QUESTIONS: KLOAQuestion[] = [
  // Section 1: Knowledge Orientation (Items 1-5)
  {
    id: 1,
    question: "I feel confident when there's a clear right answer to a question.",
    section: "Knowledge Orientation",
    reverseCoded: true,
  },
  {
    id: 2,
    question: "Most problems have a correct solution if you know enough.",
    section: "Knowledge Orientation",
    reverseCoded: true,
  },
  {
    id: 3,
    question: "I believe the best ideas often come from revisiting assumptions.",
    section: "Knowledge Orientation",
    reverseCoded: false,
  },
  {
    id: 4,
    question: "I get excited when a solution challenges the way things have always been done.",
    section: "Knowledge Orientation",
    reverseCoded: false,
  },
  {
    id: 5,
    question: "I'm more comfortable when information is black and white than when it's gray.",
    section: "Knowledge Orientation",
    reverseCoded: true,
  },

  // Section 2: Identity Orientation (Items 6-9)
  {
    id: 6,
    question: "Being seen as an expert in my field is important to me.",
    section: "Identity Orientation",
    reverseCoded: true,
  },
  {
    id: 7,
    question: "I take pride in knowing more than others in a specific area.",
    section: "Identity Orientation",
    reverseCoded: true,
  },
  {
    id: 8,
    question: "I often describe myself as a lifelong learner.",
    section: "Identity Orientation",
    reverseCoded: false,
  },
  {
    id: 9,
    question: "I'd rather explore something new than be recognized as the authority in something old.",
    section: "Identity Orientation",
    reverseCoded: false,
  },

  // Section 3: Curiosity & Openness (Items 10-13)
  {
    id: 10,
    question: "I enjoy learning about topics outside my profession or industry.",
    section: "Curiosity & Openness",
    reverseCoded: false,
  },
  {
    id: 11,
    question: "I often wonder about how unrelated ideas might connect.",
    section: "Curiosity & Openness",
    reverseCoded: false,
  },
  {
    id: 12,
    question: "I'm satisfied sticking to subjects I already understand well.",
    section: "Curiosity & Openness",
    reverseCoded: true,
  },
  {
    id: 13,
    question: "When something unfamiliar comes up, I tend to ignore it unless it's directly relevant to my work.",
    section: "Curiosity & Openness",
    reverseCoded: true,
  },

  // Section 4: Cognitive Flexibility (Items 14-17)
  {
    id: 14,
    question: "Changing my mind when I learn something new is a strength, not a weakness.",
    section: "Cognitive Flexibility",
    reverseCoded: false,
  },
  {
    id: 15,
    question: "I feel uncomfortable when old beliefs are challenged.",
    section: "Cognitive Flexibility",
    reverseCoded: true,
  },
  {
    id: 16,
    question: "I adapt quickly when plans or assumptions shift unexpectedly.",
    section: "Cognitive Flexibility",
    reverseCoded: false,
  },
  {
    id: 17,
    question: "Once I've mastered a concept, I rarely revisit it.",
    section: "Cognitive Flexibility",
    reverseCoded: true,
  },

  // Section 5: Tolerance for Ambiguity (Items 18-21)
  {
    id: 18,
    question: "I'm okay not knowing how a project will turn out at the start.",
    section: "Tolerance for Ambiguity",
    reverseCoded: false,
  },
  {
    id: 19,
    question: "Uncertainty in the workplace makes me anxious.",
    section: "Tolerance for Ambiguity",
    reverseCoded: true,
  },
  {
    id: 20,
    question: "I find joy in exploring ideas that don't have clear answers.",
    section: "Tolerance for Ambiguity",
    reverseCoded: false,
  },
  {
    id: 21,
    question: "I prefer jobs with well-defined expectations and rules.",
    section: "Tolerance for Ambiguity",
    reverseCoded: true,
  },

  // Section 6: Learning Agility (Items 22-26)
  {
    id: 22,
    question: "I'm constantly learning, even outside of formal settings.",
    section: "Learning Agility",
    reverseCoded: false,
  },
  {
    id: 23,
    question: "I get bored when tasks become too repetitive or routine.",
    section: "Learning Agility",
    reverseCoded: false,
  },
  {
    id: 24,
    question: "I thrive when my role requires me to adapt and grow quickly.",
    section: "Learning Agility",
    reverseCoded: false,
  },
  {
    id: 25,
    question: "I'd rather master a single skill deeply than juggle many at once.",
    section: "Learning Agility",
    reverseCoded: true,
  },
  {
    id: 26,
    question: "I actively seek out roles or tasks that push me beyond my comfort zone.",
    section: "Learning Agility",
    reverseCoded: false,
  },
]

export function calculateScore(answers: number[]): { totalScore: number; subscales: KLOASubscaleResult[] } {
  let totalScore = 0
  const subscaleData: { [key: string]: { score: number; count: number } } = {
    "Knowledge Orientation": { score: 0, count: 0 },
    "Identity Orientation": { score: 0, count: 0 },
    "Curiosity & Openness": { score: 0, count: 0 },
    "Cognitive Flexibility": { score: 0, count: 0 },
    "Tolerance for Ambiguity": { score: 0, count: 0 },
    "Learning Agility": { score: 0, count: 0 },
  }

  answers.forEach((answer, index) => {
    if (answer >= 0 && index < KLOA_QUESTIONS.length) {
      const question = KLOA_QUESTIONS[index]
      // Apply reverse coding: convert 1-5 scale to 5-1 scale
      const score = question.reverseCoded ? 6 - (answer + 1) : answer + 1

      totalScore += score
      subscaleData[question.section].score += score
      subscaleData[question.section].count += 1
    }
  })

  const subscales: KLOASubscaleResult[] = Object.entries(subscaleData).map(([name, data]) => ({
    name,
    score: data.score,
    maxScore: data.count * 5,
    percentage: Math.round((data.score / (data.count * 5)) * 100),
  }))

  return { totalScore, subscales }
}

export function getOrientation(score: number): KLOAResult {
  let orientation = ""
  let description = ""
  let recommendations: string[] = []
  let color = ""

  if (score >= 26 && score <= 54) {
    orientation = "Knower"
    description =
      "You tend to prioritize established knowledge and expertise. You value deep mastery in specific domains and prefer structured, clear information. Your strength lies in specialization and domain expertise."
    recommendations = [
      "Embrace opportunities to deepen your expertise in your chosen field",
      "Consider seeking out mentoring relationships to share your knowledge",
      "Explore how your specialized knowledge can solve industry challenges",
      "Document and formalize your expertise for organizational knowledge management",
    ]
    color = "from-blue-500 to-blue-600"
  } else if (score >= 55 && score <= 69) {
    orientation = "Knower-leaning"
    description =
      "You have a moderate preference for established knowledge while showing some openness to new ideas. You balance expertise-building with selective exploration of new domains."
    recommendations = [
      "Gradually expand your expertise into adjacent domains",
      "Seek cross-functional projects that leverage your core knowledge",
      "Create learning goals that build on your existing strengths",
      "Build networks with both specialists and generalists in your field",
    ]
    color = "from-cyan-500 to-cyan-600"
  } else if (score >= 70 && score <= 86) {
    orientation = "Balanced / Bridge"
    description =
      "You have a balanced approach to knowledge and learning. You value both deep expertise and broad exploration, allowing you to bridge different perspectives and domains effectively."
    recommendations = [
      "Leverage your bridging capability to foster cross-team collaboration",
      "Consider roles that require integrating diverse perspectives",
      "Develop expertise in translation between specialized domains",
      "Mentor both specialists and generalists in your organization",
    ]
    color = "from-purple-500 to-purple-600"
  } else if (score >= 87 && score <= 101) {
    orientation = "Learner-leaning"
    description =
      "You strongly prefer continuous learning and growth over static expertise. You're energized by new challenges, diverse experiences, and the opportunity to evolve across multiple domains."
    recommendations: [
      "Seek roles that offer continuous learning and skill development",
      "Build a diverse network of mentors and collaborators across domains",
      "Create personal learning plans with regular skill expansion goals",
      "Share your learning journey and insights with others in your organization",
    ]
    color = "from-green-500 to-green-600"
  } else if (score >= 102 && score <= 130) {
    orientation = "Learner"
    description =
      "You are a true lifelong learner driven by curiosity and growth. You thrive on exploring new ideas, embracing change, and developing diverse capabilities. You see learning as a core identity."
    recommendations = [
      "Pursue roles that demand constant adaptation and learning",
      "Build deep expertise across multiple domains and disciplines",
      "Lead organizational learning and development initiatives",
      "Create thought leadership content on continuous learning and adaptation",
      "Mentor emerging learners and foster a culture of curiosity",
    ]
    color = "from-amber-500 to-amber-600"
  }

  return {
    totalScore: score,
    maxScore: 130,
    orientation,
    subscales: [], // Will be populated by the component
    description,
    recommendations,
    color,
  }
}
