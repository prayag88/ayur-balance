export interface Answer {
  text: string;
  scores: {
    vata?: number;
    pitta?: number;
    kapha?: number;
  };
}

export interface Question {
  id: number;
  category: string;
  question: string;
  answers: Answer[];
}

export const QUESTIONS: Question[] = [
  // Physical Traits
  {
    id: 1,
    category: 'Physical Traits',
    question: 'How would you describe your body build?',
    answers: [
      { text: 'Thin, light frame, difficulty gaining weight', scores: { vata: 2 } },
      { text: 'Medium build, athletic, muscular', scores: { pitta: 2 } },
      { text: 'Larger frame, tendency to gain weight easily', scores: { kapha: 2 } }
    ]
  },
  {
    id: 2,
    category: 'Physical Traits',
    question: 'What best describes your skin type?',
    answers: [
      { text: 'Dry, rough, or flaky skin', scores: { vata: 2 } },
      { text: 'Warm, oily, prone to irritation or redness', scores: { pitta: 2 } },
      { text: 'Smooth, moist, cool, and thick', scores: { kapha: 2 } }
    ]
  },
  {
    id: 3,
    category: 'Physical Traits',
    question: 'How is your hair naturally?',
    answers: [
      { text: 'Dry, brittle, thin, and frizzy', scores: { vata: 2 } },
      { text: 'Fine, oily, thinning, or prone to graying early', scores: { pitta: 2 } },
      { text: 'Thick, lustrous, oily, and wavy', scores: { kapha: 2 } }
    ]
  },

  // Mental & Emotional Traits
  {
    id: 4,
    category: 'Mental & Emotional Traits',
    question: 'How would you describe your mind and thinking style?',
    answers: [
      { text: 'Quick thinking, creative, restless, often anxious', scores: { vata: 2 } },
      { text: 'Sharp, focused, goal-oriented, sometimes irritable', scores: { pitta: 2 } },
      { text: 'Calm, steady, slow to learn but excellent memory', scores: { kapha: 2 } }
    ]
  },
  {
    id: 5,
    category: 'Mental & Emotional Traits',
    question: 'How do you typically handle stress?',
    answers: [
      { text: 'I get anxious, worried, and overwhelmed easily', scores: { vata: 2 } },
      { text: 'I become angry, frustrated, or irritated', scores: { pitta: 2 } },
      { text: 'I withdraw, become lethargic, or emotionally shut down', scores: { kapha: 2 } }
    ]
  },

  // Daily Habits
  {
    id: 6,
    category: 'Daily Habits',
    question: 'What is your appetite like?',
    answers: [
      { text: 'Irregular — sometimes hungry, sometimes not', scores: { vata: 2 } },
      { text: 'Strong and regular — I get irritable if I skip meals', scores: { pitta: 2 } },
      { text: 'Steady but can skip meals without much discomfort', scores: { kapha: 2 } }
    ]
  },
  {
    id: 7,
    category: 'Daily Habits',
    question: 'How is your sleep pattern?',
    answers: [
      { text: 'Light sleeper, wake up easily, trouble falling asleep', scores: { vata: 2 } },
      { text: 'Moderate sleep, wake up refreshed after 6-7 hours', scores: { pitta: 2 } },
      { text: 'Deep sleeper, love long sleep, hard to wake up', scores: { kapha: 2 } }
    ]
  },
  {
    id: 8,
    category: 'Daily Habits',
    question: 'How are your energy levels throughout the day?',
    answers: [
      { text: 'Fluctuating — bursts of energy followed by fatigue', scores: { vata: 2 } },
      { text: 'Consistent and high — I am always on the go', scores: { pitta: 2 } },
      { text: 'Steady and low — I prefer a slow, relaxed pace', scores: { kapha: 2 } }
    ]
  },

  // Environmental Reactions
  {
    id: 9,
    category: 'Environmental Reactions',
    question: 'What type of weather do you prefer?',
    answers: [
      { text: 'Warm and humid — I feel cold easily', scores: { vata: 2 } },
      { text: 'Cool and dry — I overheat easily', scores: { pitta: 2 } },
      { text: 'Warm and dry — I dislike cold, damp weather', scores: { kapha: 2 } }
    ]
  },
  {
    id: 10,
    category: 'Environmental Reactions',
    question: 'How do you respond to change or new situations?',
    answers: [
      { text: 'I adapt quickly but can feel scattered or anxious', scores: { vata: 2 } },
      { text: 'I analyze and take charge, can be impatient', scores: { pitta: 2 } },
      { text: 'I resist change and prefer routine and stability', scores: { kapha: 2 } }
    ]
  }
];

export interface PrakritiResult {
  dominant: string[];
  scores: {
    vata: number;
    pitta: number;
    kapha: number;
  };
  description: string;
  lifestyle: string[];
}

export function calculatePrakriti(scores: { vata: number; pitta: number; kapha: number }): PrakritiResult {
  const maxScore = Math.max(scores.vata, scores.pitta, scores.kapha);
  const dominant: string[] = [];
  
  if (scores.vata === maxScore) dominant.push('Vata');
  if (scores.pitta === maxScore) dominant.push('Pitta');
  if (scores.kapha === maxScore) dominant.push('Kapha');

  const descriptions: Record<string, string> = {
    'Vata': 'You are primarily Vata — characterized by movement, creativity, and air-like qualities. You are quick-thinking, energetic, and adaptable, but may experience anxiety and restlessness.',
    'Pitta': 'You are primarily Pitta — characterized by transformation, fire, and intelligence. You are goal-oriented, passionate, and sharp-minded, but may be prone to anger and impatience.',
    'Kapha': 'You are primarily Kapha — characterized by stability, earth, and calmness. You are steady, compassionate, and nurturing, but may tend toward lethargy and resistance to change.'
  };

  const lifestyles: Record<string, string[]> = {
    'Vata': [
      '🍲 Eat warm, cooked, grounding foods (soups, stews, root vegetables)',
      '🧘 Practice calming routines: meditation, yoga, deep breathing',
      '💤 Maintain regular sleep schedule — aim for 8-9 hours',
      '🌡️ Stay warm — avoid cold, dry, windy weather',
      '🎨 Channel creativity into structured activities',
      '💧 Stay hydrated with warm herbal teas'
    ],
    'Pitta': [
      '🥗 Eat cooling foods: salads, cucumbers, coconut, mint',
      '🧊 Avoid spicy, oily, and fried foods',
      '🏞️ Spend time in nature, near water or in shade',
      '🧘 Practice calming activities: swimming, walking, gentle yoga',
      '⏰ Avoid overworking — take regular breaks',
      '😌 Cultivate patience, forgiveness, and compassion'
    ],
    'Kapha': [
      '🔥 Eat light, spicy, and warm foods (ginger, pepper, greens)',
      '🏃 Engage in regular vigorous exercise — cardio, dancing, running',
      '⏰ Wake up early and avoid excessive sleep',
      '🌶️ Use stimulating spices: ginger, cayenne, turmeric',
      '🧠 Challenge yourself mentally and physically',
      '☀️ Seek warmth, sunlight, and fresh air'
    ]
  };

  const primaryType = dominant[0];
  const description = descriptions[primaryType] || 'You have a balanced constitution.';
  const lifestyle = lifestyles[primaryType] || [];

  return {
    dominant,
    scores,
    description,
    lifestyle
  };
}
