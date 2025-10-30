import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProgressBarComponent } from './components/progress-bar.component';
import { QuestionCardComponent } from './components/question-card.component';
import { ResultScreenComponent } from './components/result-screen.component';
import { QUESTIONS, Answer, PrakritiResult, calculatePrakriti } from './models/questions';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ProgressBarComponent,
    QuestionCardComponent,
    ResultScreenComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Quiz state
  showWelcome = true;
  showQuiz = false;
  showResults = false;
  
  currentQuestionIndex = 0;
  questions = QUESTIONS;
  
  // Scores tracking
  scores = {
    vata: 0,
    pitta: 0,
    kapha: 0
  };
  
  result: PrakritiResult | null = null;

  get currentQuestion() {
    return this.questions[this.currentQuestionIndex];
  }

  get isLastQuestion(): boolean {
    return this.currentQuestionIndex === this.questions.length - 1;
  }

  startQuiz(): void {
    this.showWelcome = false;
    this.showQuiz = true;
    this.showResults = false;
    this.currentQuestionIndex = 0;
    this.scores = { vata: 0, pitta: 0, kapha: 0 };
  }

  onAnswerSelected(answer: Answer): void {
    // Add scores from the selected answer
    if (answer.scores.vata) this.scores.vata += answer.scores.vata;
    if (answer.scores.pitta) this.scores.pitta += answer.scores.pitta;
    if (answer.scores.kapha) this.scores.kapha += answer.scores.kapha;

    // Move to next question or show results
    if (this.isLastQuestion) {
      this.showResults = true;
      this.showQuiz = false;
      this.result = calculatePrakriti(this.scores);
    } else {
      this.currentQuestionIndex++;
    }
  }

  restartQuiz(): void {
    this.showWelcome = true;
    this.showQuiz = false;
    this.showResults = false;
    this.currentQuestionIndex = 0;
    this.scores = { vata: 0, pitta: 0, kapha: 0 };
    this.result = null;
  }
}
