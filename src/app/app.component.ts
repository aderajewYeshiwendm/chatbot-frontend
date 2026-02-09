import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Fixes *ngIf, *ngFor, [ngClass]
import { FormsModule } from '@angular/forms';   // Fixes [(ngModel)]
import { ChatService, ChatMessage } from './chat.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent { 
  messages: ChatMessage[] = [];
  userInput: string = '';
  isLoading: boolean = false;

  constructor(private chatService: ChatService) {}

  send() {
    if (!this.userInput.trim()) return;

    const userMsg = this.userInput;
    this.messages.push({ text: userMsg, sender: 'user' });
    this.userInput = '';
    this.isLoading = true;

    this.chatService.sendMessage(userMsg).subscribe({
      next: (res) => {
        this.messages.push({ text: res.response, sender: 'ai' });
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.messages.push({ text: 'Error: Could not reach the agent.', sender: 'ai' });
        this.isLoading = false;
      }
    });
  }
}