import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { SessionService } from '../session.service';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-sidebar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {

  userName: string = '';

  constructor(
    private session: SessionService,
    private router: Router
  ) {}

  ngOnInit() {
    this.userName = this.session.getUserName() || 'User';
  }

  logout() {
    this.session.clearSession();
    this.router.navigate(['/']); // back to login
  }
}
