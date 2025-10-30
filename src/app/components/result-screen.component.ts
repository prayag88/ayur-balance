import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrakritiResult } from '../models/questions';

@Component({
  selector: 'app-result-screen',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-3xl animate-fadeIn">
      <!-- Header -->
      <div class="text-center mb-8">
        <div class="inline-block px-6 py-3 bg-gradient-to-r from-ayur-sage to-ayur-leaf text-white rounded-full text-lg font-bold mb-4">
          Your Prakriti Result
        </div>
        <h1 class="text-4xl font-bold text-gray-800 mb-2">
          {{ result.dominant.join(' & ') }}
        </h1>
        <p class="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
          {{ result.description }}
        </p>
      </div>

      <!-- Scores Visualization -->
      <div class="grid grid-cols-3 gap-4 mb-10">
        <!-- Vata -->
        <div class="text-center p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
          <div class="text-3xl mb-2">💨</div>
          <h3 class="font-bold text-gray-700 mb-2">Vata</h3>
          <div class="text-2xl font-bold text-blue-600">{{ result.scores.vata }}</div>
          <div class="text-xs text-gray-500 mt-1">Air & Space</div>
        </div>

        <!-- Pitta -->
        <div class="text-center p-4 bg-orange-50 rounded-xl border-2 border-orange-200">
          <div class="text-3xl mb-2">🔥</div>
          <h3 class="font-bold text-gray-700 mb-2">Pitta</h3>
          <div class="text-2xl font-bold text-orange-600">{{ result.scores.pitta }}</div>
          <div class="text-xs text-gray-500 mt-1">Fire & Water</div>
        </div>

        <!-- Kapha -->
        <div class="text-center p-4 bg-green-50 rounded-xl border-2 border-green-200">
          <div class="text-3xl mb-2">🌍</div>
          <h3 class="font-bold text-gray-700 mb-2">Kapha</h3>
          <div class="text-2xl font-bold text-green-600">{{ result.scores.kapha }}</div>
          <div class="text-xs text-gray-500 mt-1">Earth & Water</div>
        </div>
      </div>

      <!-- Lifestyle Recommendations -->
      <div class="mb-8">
        <h2 class="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span class="mr-3">🌿</span>
          Lifestyle Recommendations
        </h2>
        <div class="space-y-3">
          <div 
            *ngFor="let tip of result.lifestyle"
            class="flex items-start p-4 bg-ayur-cream rounded-lg hover:bg-ayur-sand transition-colors duration-200"
          >
            <span class="text-lg leading-relaxed text-gray-700">{{ tip }}</span>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex gap-4">
        <button
          (click)="onRestart()"
          class="flex-1 py-4 bg-gradient-to-r from-ayur-sage to-ayur-leaf text-white rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
        >
          Restart Quiz
        </button>
        <button
          (click)="onShare()"
          class="px-6 py-4 bg-white border-2 border-ayur-sage text-ayur-earth rounded-xl font-semibold text-lg hover:bg-ayur-sage/10 transition-all duration-300"
        >
          Share
        </button>
      </div>

      <!-- Footer Note -->
      <div class="mt-8 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
        <p class="text-sm text-gray-600">
          <strong>Note:</strong> This assessment is for educational purposes. For personalized health advice, consult an Ayurvedic practitioner.
        </p>
      </div>
    </div>
  `,
  styles: [`
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: scale(0.95);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    .animate-fadeIn {
      animation: fadeIn 0.5s ease-out;
    }
  `]
})
export class ResultScreenComponent {
  @Input() result!: PrakritiResult;
  @Output() restart = new EventEmitter<void>();

  onRestart(): void {
    this.restart.emit();
  }

  onShare(): void {
    const text = `I just discovered my Ayurvedic Prakriti: ${this.result.dominant.join(' & ')}! 🌿 Take the AyurBalance quiz to find yours.`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My Ayurvedic Prakriti',
        text: text
      }).catch(() => {
        this.copyToClipboard(text);
      });
    } else {
      this.copyToClipboard(text);
    }
  }

  private copyToClipboard(text: string): void {
    navigator.clipboard.writeText(text).then(() => {
      alert('Result copied to clipboard! 📋');
    }).catch(() => {
      alert('Unable to share. Please try again.');
    });
  }
}
