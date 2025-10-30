# 🪷 AyurBalance – Ayurvedic Prakriti Self-Assessment

A comprehensive Angular 19 web application for discovering your Ayurvedic body-mind constitution (Prakriti) through an interactive quiz. Built for the IHWP (Indian Health, Wellness and Psychology) college project.

## 🎯 Project Overview

**AyurBalance** helps users understand their unique Ayurvedic constitution through a series of questions about:
- Physical Traits (body build, skin, hair)
- Mental & Emotional Traits (thinking style, stress response)
- Daily Habits (appetite, sleep, energy)
- Environmental Reactions (weather preferences, adaptability)

Based on responses, the app calculates the dominant Prakriti type (Vata, Pitta, or Kapha) and provides personalized lifestyle recommendations.

## ✨ Features

- **Interactive Quiz**: 10 questions with radio-button style selections
- **Progress Tracking**: Visual progress bar showing completion percentage
- **Smooth Animations**: Fade and slide transitions between screens
- **Score Calculation**: Intelligent scoring system for Prakriti determination
- **Result Screen**: 
  - Dominant Prakriti type(s)
  - Score breakdown visualization
  - Detailed lifestyle recommendations
  - Share functionality
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Beautiful UI**: Ayurvedic color palette with TailwindCSS

## 🛠️ Technology Stack

- **Framework**: Angular 19 (Standalone Components)
- **Styling**: TailwindCSS
- **Language**: TypeScript
- **Build Tool**: Angular CLI

## 📁 Project Structure

```
ayur-balance/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── progress-bar.component.ts    # Progress indicator
│   │   │   ├── question-card.component.ts   # Quiz question display
│   │   │   └── result-screen.component.ts   # Final results
│   │   ├── models/
│   │   │   └── questions.ts                 # Question data & logic
│   │   ├── app.ts                           # Main app component
│   │   ├── app.html                         # Main app template
│   │   └── app.css                          # Animations
│   ├── styles.css                           # Global TailwindCSS
│   └── index.html                           # App entry point
├── tailwind.config.js                       # TailwindCSS config
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI

### Installation & Running

1. **Navigate to the project directory**:
   ```bash
   cd ayur-balance
   ```

2. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   ng serve
   ```

4. **Open in browser**:
   Navigate to `http://localhost:4200/`

## 🎨 Custom Ayurvedic Color Palette

The app uses a custom TailwindCSS color palette inspired by Ayurvedic elements:

- `ayur-cream`: #F5F1E8 (soft background)
- `ayur-sage`: #8FAA85 (calming green)
- `ayur-earth`: #A08567 (grounding brown)
- `ayur-sand`: #D4C5B0 (warm beige)
- `ayur-leaf`: #7A9B76 (natural green)

## 📊 Quiz Logic

Each answer contributes points to one or more Prakriti types:
- **Vata** (Air & Space): Quick, creative, anxious tendencies
- **Pitta** (Fire & Water): Sharp, intense, goal-oriented
- **Kapha** (Earth & Water): Stable, calm, grounded

The final score determines the dominant constitution. If there's a tie, both/all types are shown (e.g., "Vata & Pitta").

## 🌿 Prakriti Types & Recommendations

### Vata (Air & Space)
- Warm, grounding foods
- Regular routines
- Calming practices
- Adequate rest

### Pitta (Fire & Water)
- Cooling foods
- Avoid overworking
- Time in nature
- Patience cultivation

### Kapha (Earth & Water)
- Light, spicy foods
- Regular exercise
- Mental challenges
- Early waking

## 📱 Features Breakdown

1. **Welcome Screen**
   - Introduction to the quiz
   - Overview of the three doshas
   - Quiz duration and question count

2. **Quiz Flow**
   - One question per screen
   - Category badges
   - Visual progress indicator
   - Smooth transitions

3. **Result Screen**
   - Dominant Prakriti type(s)
   - Score visualization
   - 6+ lifestyle recommendations per type
   - Restart and share options
   - Educational disclaimer

## 🧪 Testing the App

1. Start the quiz from the welcome screen
2. Answer all 10 questions
3. View your personalized Prakriti result
4. Test the "Restart Quiz" button
5. Try the "Share" functionality

## 📝 Educational Note

This application is designed for educational purposes as part of the IHWP curriculum. For personalized health advice, users should consult qualified Ayurvedic practitioners.

## 🔮 Future Enhancements (Optional)

- Save results to local storage
- Print result as PDF
- Email results functionality
- More detailed dosha descriptions
- Additional question categories
- Multi-language support

## 👨‍💻 Development

Built with Angular 19's standalone component architecture for modern, efficient development. All components are self-contained and follow Angular best practices.

## 📄 License

This project is created for educational purposes as part of college coursework.

---

**Made for IHWP - Indian Health, Wellness and Psychology**
© 2025 AyurBalance • Educational Purpose Only

🪷 Discover Your Balance, Embrace Your Nature
