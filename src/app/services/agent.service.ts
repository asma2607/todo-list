import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AgentService {
  private suggestionSubject = new BehaviorSubject<string | null>(null);
  suggestions$ = this.suggestionSubject.asObservable();

  private goalsSubject = new BehaviorSubject<string[]>([]);
  goals$ = this.goalsSubject.asObservable();

  private subtasksSubject = new BehaviorSubject<string[]>([]);
  subtasks$ = this.subtasksSubject.asObservable();

  private goals: string[] = [];

  addGoal(goal: string) {
    this.goals.push(goal);
    this.goalsSubject.next([...this.goals]);
    this.suggestionSubject.next(`Goal "${goal}" added. Would you like a breakdown?`);
  }

  getSubtasks(goal: string) {
    // Mock "AI logic" – replace with API call to GPT later
    const subtasks = [
      `Understand "${goal}"`,
      `Plan steps for "${goal}"`,
      `Execute "${goal}"`,
      `Review progress on "${goal}"`
    ];
    this.subtasksSubject.next(subtasks);
  }

  recordActivity() {
    console.log('User activity detected');
    // Implement idle logic if needed
  }
}
