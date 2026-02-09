import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface User {
  id: number;
  name: string;
  role: string;
}

interface Subscription {
  id: number;
  userId: number;
  plan: string;
  status: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  users: User[] = [];
  selectedUser: User | null = null;
  subscriptions: Subscription[] = [];
  loading = false;
  error = '';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.http.get<User[]>('http://localhost:3000/api/users').subscribe({
      next: (data) => {
        this.users = data;
        this.cdr.detectChanges();
      },
      error: () => this.error = 'Failed to load users'
    });
  }

  selectUser(user: User) {
    this.selectedUser = user;
    this.loading = true;
    this.http.get<Subscription[]>(`http://localhost:3000/api/users/${user.id}/subscriptions`).subscribe({
      next: (data) => {
        this.subscriptions = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Failed to load subscriptions';
        this.loading = false;
      }
    });
  }

  toggleStatus(sub: Subscription) {
    const newStatus = sub.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    this.http.patch<any>(`http://localhost:3000/api/subscriptions/${sub.id}`, { status: newStatus }).subscribe({
      next: (res) => {
        sub.status = res.subscription.status;
        this.cdr.detectChanges();
      },
      error: () => this.error = 'Failed to update'
    });
  }
}
