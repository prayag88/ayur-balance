# 📂 AyurBalance - Complete File Structure

```
ayur-balance/
│
├── src/                                    # Source code directory
│   ├── app/                                # Application code
│   │   ├── components/                     # Reusable components
│   │   │   ├── progress-bar.component.ts   # Progress indicator (Step X of Y)
│   │   │   ├── question-card.component.ts  # Question display with answer options
│   │   │   └── result-screen.component.ts  # Final result with recommendations
│   │   │
│   │   ├── models/                         # Data models and business logic
│   │   │   └── questions.ts                # Quiz questions, scoring, Prakriti calculation
│   │   │
│   │   ├── app.ts                          # Main app component (quiz orchestration)
│   │   ├── app.html                        # Main template (welcome, quiz, results)
│   │   ├── app.css                         # Component animations
│   │   ├── app.config.ts                   # App configuration
│   │   └── app.spec.ts                     # Unit tests
│   │
│   ├── styles.css                          # Global styles (TailwindCSS imports)
│   ├── index.html                          # App entry point
│   └── main.ts                             # Bootstrap file
│
├── public/                                 # Static assets
│   └── favicon.ico                         # App icon
│
├── node_modules/                           # Dependencies (auto-generated)
│
├── .vscode/                                # VS Code settings
│   ├── extensions.json                     # Recommended extensions
│   ├── launch.json                         # Debug configuration
│   └── tasks.json                          # Task runner
│
├── dist/                                   # Build output (auto-generated)
│   └── ayur-balance/                       # Production build
│
├── angular.json                            # Angular CLI configuration
├── package.json                            # Dependencies and scripts
├── package-lock.json                       # Locked dependency versions
├── tsconfig.json                           # TypeScript configuration
├── tsconfig.app.json                       # App-specific TypeScript config
├── tsconfig.spec.json                      # Test TypeScript config
├── tailwind.config.js                      # TailwindCSS configuration (custom colors)
├── postcss.config.js                       # PostCSS configuration
├── .editorconfig                           # Code formatting rules
├── .gitignore                              # Git ignore rules
├── README.md                               # Angular default readme
├── PROJECT_README.md                       # 📖 Detailed project documentation
├── QUICK_START.md                          # 🚀 Quick start guide
└── FILE_STRUCTURE.md                       # 📂 This file
```

## 📝 Key Files Explained

### Application Core

#### `src/app/app.ts` (80 lines)
The main application component that:
- Manages quiz state (welcome/quiz/results screens)
- Tracks current question index
- Calculates and stores Vata/Pitta/Kapha scores
- Handles quiz flow and navigation
- Computes final Prakriti result

**Key Methods:**
- `startQuiz()` - Initialize quiz
- `onAnswerSelected(answer)` - Process answer and update scores
- `restartQuiz()` - Reset to welcome screen

#### `src/app/app.html` (95 lines)
The main template containing:
- Welcome screen with dosha overview
- Quiz screen with progress bar and questions
- Results screen with recommendations
- Conditional rendering using *ngIf

#### `src/app/models/questions.ts` (189 lines)
The data layer containing:
- Question interface definitions
- 10 quiz questions across 4 categories
- Scoring weights for each answer
- `calculatePrakriti()` function
- Result descriptions and lifestyle tips

**Question Categories:**
1. Physical Traits (3 questions)
2. Mental & Emotional Traits (2 questions)
3. Daily Habits (3 questions)
4. Environmental Reactions (2 questions)

### Components

#### `src/app/components/progress-bar.component.ts` (35 lines)
**Purpose:** Visual progress indicator
**Features:**
- Shows "Step X of Y"
- Displays percentage completion
- Animated progress bar with gradient

#### `src/app/components/question-card.component.ts` (77 lines)
**Purpose:** Display individual questions
**Features:**
- Category badge
- Question text
- Radio-button style answer options
- Selected state highlighting
- Next/Submit button

#### `src/app/components/result-screen.component.ts` (138 lines)
**Purpose:** Display final results
**Features:**
- Prakriti type heading
- Score visualization for all three doshas
- Lifestyle recommendations (6 per type)
- Restart quiz button
- Share functionality
- Educational disclaimer

### Configuration Files

#### `tailwind.config.js`
Defines custom Ayurvedic color palette:
- `ayur-cream`: #F5F1E8
- `ayur-sage`: #8FAA85
- `ayur-earth`: #A08567
- `ayur-sand`: #D4C5B0
- `ayur-leaf`: #7A9B76

#### `postcss.config.js`
Configures PostCSS to use:
- TailwindCSS v3
- Autoprefixer

#### `angular.json`
Angular CLI configuration for:
- Build settings
- Development server
- Testing
- File replacements

#### `package.json`
Lists all dependencies:
- Angular 19 core packages
- TailwindCSS v3
- TypeScript
- Development tools

## 🎯 File Size Summary

| File | Lines | Purpose |
|------|-------|---------|
| questions.ts | 189 | Quiz data & logic |
| result-screen.component.ts | 138 | Results display |
| app.html | 95 | Main template |
| app.ts | 80 | App logic |
| question-card.component.ts | 77 | Question display |
| progress-bar.component.ts | 35 | Progress bar |
| app.css | 29 | Animations |
| styles.css | 9 | Global styles |

**Total Application Code: ~650 lines**

## 🔄 Data Flow

```
User Input (Answer Selection)
        ↓
QuestionCardComponent
        ↓
app.ts (onAnswerSelected)
        ↓
Score Update (vata/pitta/kapha)
        ↓
Next Question OR Calculate Result
        ↓
calculatePrakriti() function
        ↓
ResultScreenComponent
        ↓
Display Recommendations
```

## 🎨 Styling Architecture

```
Global Styles (styles.css)
        ↓
TailwindCSS Base, Components, Utilities
        ↓
Custom Ayurvedic Colors (tailwind.config.js)
        ↓
Component-Specific Animations (app.css)
        ↓
Inline Tailwind Classes (HTML templates)
```

## 🚀 Build Process

```
Source Code (.ts, .html, .css)
        ↓
TypeScript Compilation
        ↓
TailwindCSS Processing
        ↓
Angular Build Pipeline
        ↓
Optimized Bundle (dist/)
```

## 📦 Output Files

After running `ng build`, you get:
- `main-*.js` (~138 KB) - Application code
- `polyfills-*.js` (~35 KB) - Browser compatibility
- `styles-*.css` (~13 KB) - Compiled styles

**Total Bundle Size: ~185 KB (54 KB gzipped)**

---

All files are well-organized, commented, and follow Angular best practices! 🪷
