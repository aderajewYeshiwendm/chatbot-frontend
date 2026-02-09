import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
import { ChatService, ChatMessage } from './chat.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './app.html', // Make sure this matches your HTML filename exactly
  styleUrls: ['./app.css']    // Make sure this matches your CSS filename exactly
})
export class App { 
  messages: ChatMessage[] = [];
  userInput: string = '';
  isLoading: boolean = false;

  constructor(private chatService: ChatService, private cdr: ChangeDetectorRef) {}

  send() {
    if (!this.userInput.trim()) return;

    const userMsg = this.userInput;
    // Add User Message
    this.messages = [...this.messages, { text: userMsg, sender: 'user' }];
    
    this.userInput = '';
    this.isLoading = true;

    this.chatService.sendMessage(userMsg).subscribe({
      next: (res) => {
        // Add AI Message
        this.messages = [...this.messages, { text: res.response, sender: 'ai' }];
        this.isLoading = false;
        this.cdr.detectChanges(); 
        console.log(res);

      },
      error: (err) => {
        console.error('Chat Error:', err);
        this.messages = [...this.messages, { text: 'Error: Connection failed.', sender: 'ai' }];
        this.isLoading = false;
      }
    });
  }
}