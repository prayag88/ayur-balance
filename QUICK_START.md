# 🚀 Quick Start Guide - AyurBalance

## Running the Application

### Option 1: Development Server (Recommended)
```bash
cd ayur-balance
ng serve
```
Then open your browser and navigate to: `http://localhost:4200/`

### Option 2: Development Server with Auto-Open
```bash
cd ayur-balance
ng serve --open
```
This will automatically open the app in your default browser.

### Option 3: Production Build
```bash
cd ayur-balance
ng build
```
The production-ready files will be in `dist/ayur-balance/`

## Project Files Overview

### Core Application Files
- **src/app/app.ts** - Main component with quiz logic
- **src/app/app.html** - Main template with all screens
- **src/app/app.css** - Animations

### Components
- **src/app/components/progress-bar.component.ts** - Progress indicator
- **src/app/components/question-card.component.ts** - Quiz question display
- **src/app/components/result-screen.component.ts** - Results and recommendations

### Data & Logic
- **src/app/models/questions.ts** - All quiz questions and scoring logic

### Styling
- **src/styles.css** - Global TailwindCSS imports
- **tailwind.config.js** - Custom Ayurvedic color palette
- **postcss.config.js** - PostCSS configuration

## Testing the Quiz

1. **Welcome Screen**: Click "Start Assessment"
2. **Quiz**: Answer all 10 questions by selecting one option per question
3. **Results**: View your Prakriti type and lifestyle recommendations
4. **Restart**: Click "Restart Quiz" to try again

## Application Flow

```
Welcome Screen
      ↓
Question 1 (Physical Traits)
      ↓
Question 2 (Physical Traits)
      ↓
Question 3 (Physical Traits)
      ↓
Question 4 (Mental & Emotional)
      ↓
Question 5 (Mental & Emotional)
      ↓
Question 6 (Daily Habits)
      ↓
Question 7 (Daily Habits)
      ↓
Question 8 (Daily Habits)
      ↓
Question 9 (Environmental Reactions)
      ↓
Question 10 (Environmental Reactions)
      ↓
Results Screen
```

## Key Features Demonstrated

✅ **Angular 19** with standalone components
✅ **TailwindCSS v3** for styling
✅ **TypeScript** for type safety
✅ **Reactive UI** with smooth animations
✅ **State Management** in component
✅ **Custom Color Palette** (Ayurvedic theme)
✅ **Progress Tracking** with visual indicator
✅ **Dynamic Scoring** based on answers
✅ **Responsive Design** for all devices
✅ **Share Functionality** using Web Share API

## Troubleshooting

### Port Already in Use
If port 4200 is busy:
```bash
ng serve --port 4300
```

### Styling Not Working
Make sure TailwindCSS is properly installed:
```bash
npm install -D tailwindcss@^3 postcss autoprefixer
```

### Build Errors
Clear node_modules and reinstall:
```bash
rm -r node_modules
npm install
```

## Next Steps

1. ✅ Build is successful
2. ✅ Development server is running
3. ✅ Open `http://localhost:4200/` in your browser
4. ✅ Take the quiz and see your Prakriti result!

## For Your College Project

This complete Angular application includes:
- 📝 All source code with comments
- 🎨 Professional UI with Ayurvedic design
- 🧠 Smart scoring algorithm
- 📊 10 comprehensive questions across 4 categories
- 💡 Detailed lifestyle recommendations
- 📱 Fully responsive design
- ✨ Smooth animations and transitions

**Ready to present for IHWP!** 🪷

---

Need help? Check PROJECT_README.md for detailed documentation.
