import { Component, HostListener } from '@angular/core';
import { AgentService } from '../../services/agent.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  suggestion: string | null = null;
  goals: string[] = [];
  subtasks: string[] = [];

  constructor(private agent: AgentService) {
    this.agent.suggestions$.subscribe((msg: string | null) => this.suggestion = msg);
    this.agent.goals$.subscribe((goals: string[]) => this.goals = goals);
    this.agent.subtasks$.subscribe(subs => this.subtasks = subs);
  }

  @HostListener('document:mousemove')
  @HostListener('document:keydown')
  handleActivity() {
    this.agent.recordActivity();
  }

  addGoal() {
    const goal = prompt('What task should I remind you about?');
    if (goal) this.agent.addGoal(goal);
  }

  getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }
  breakdownGoal(goal: string) {
    this.agent.getSubtasks(goal);
  }
}
