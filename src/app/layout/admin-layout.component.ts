import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './sidebar.component';
import { ToolbarComponent } from './toolbar.component';

@Component({
  standalone: true,
  selector: 'app-admin-layout',
  imports: [RouterOutlet, SidebarComponent, ToolbarComponent],
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.css']
})
export class AdminLayoutComponent {}
