import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Question, Answer } from '../models/questions';

@Component({
  selector: 'app-question-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-2xl shadow-lg p-8 w-full max-w-2xl transition-all duration-300">
      <!-- Category Badge -->
      <div class="inline-block px-4 py-2 bg-ayur-sage/20 text-ayur-earth rounded-full text-sm font-semibold mb-6">
        {{ question.category }}
      </div>

      <!-- Question -->
      <h2 class="text-2xl font-bold text-gray-800 mb-8">
        {{ question.question }}
      </h2>

      <!-- Answer Options -->
      <div class="space-y-4">
        <button
          *ngFor="let answer of question.answers; let i = index"
          (click)="selectAnswer(answer)"
          class="w-full text-left p-5 rounded-xl border-2 transition-all duration-200 hover:scale-[1.02] hover:shadow-md"
          [class.border-ayur-sage]="selectedAnswer === answer"
          [class.bg-ayur-sage/10]="selectedAnswer === answer"
          [class.border-gray-200]="selectedAnswer !== answer"
          [class.hover:border-ayur-sage/50]="selectedAnswer !== answer"
        >
          <div class="flex items-center">
            <div 
              class="w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-all"
              [class.border-ayur-sage]="selectedAnswer === answer"
              [class.bg-ayur-sage]="selectedAnswer === answer"
              [class.border-gray-300]="selectedAnswer !== answer"
            >
              <div 
                *ngIf="selectedAnswer === answer"
                class="w-3 h-3 rounded-full bg-white"
              ></div>
            </div>
            <span class="text-gray-700 font-medium">{{ answer.text }}</span>
          </div>
        </button>
      </div>

      <!-- Navigation Button -->
      <button
        *ngIf="selectedAnswer"
        (click)="onNext()"
        class="mt-8 w-full py-4 bg-gradient-to-r from-ayur-sage to-ayur-leaf text-white rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
      >
        {{ isLastQuestion ? 'See My Prakriti' : 'Next Question' }}
      </button>
    </div>
  `
})
export class QuestionCardComponent {
  @Input() question!: Question;
  @Input() isLastQuestion: boolean = false;
  @Output() answerSelected = new EventEmitter<Answer>();
  
  selectedAnswer: Answer | null = null;

  selectAnswer(answer: Answer): void {
    this.selectedAnswer = answer;
  }

  onNext(): void {
    if (this.selectedAnswer) {
      this.answerSelected.emit(this.selectedAnswer);
      this.selectedAnswer = null;
    }
  }
}
