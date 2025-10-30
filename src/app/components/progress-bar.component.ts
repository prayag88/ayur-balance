import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="w-full mb-8">
      <div class="flex justify-between items-center mb-2">
        <span class="text-sm font-medium text-ayur-earth">
          Step {{ currentStep }} of {{ totalSteps }}
        </span>
        <span class="text-sm font-medium text-ayur-sage">
          {{ percentage }}% Complete
        </span>
      </div>
      <div class="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div 
          class="bg-gradient-to-r from-ayur-sage to-ayur-leaf h-full rounded-full transition-all duration-500 ease-out"
          [style.width.%]="percentage"
        ></div>
      </div>
    </div>
  `
})
export class ProgressBarComponent {
  @Input() currentStep: number = 0;
  @Input() totalSteps: number = 0;

  get percentage(): number {
    if (this.totalSteps === 0) return 0;
    return Math.round((this.currentStep / this.totalSteps) * 100);
  }
}
