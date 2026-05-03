import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartConfiguration, Chart, registerables } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { Router } from '@angular/router';
import { SessionService } from '../session.service';

// ✅ Chart register
Chart.register(...registerables);

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  constructor(
    private router: Router,
    private session: SessionService
  ) {}

  // =========================
  // ✅ PAGE LOAD CHECK (SECURITY)
  // =========================
  ngOnInit() {
    if (!this.session.isLoggedIn()) {
      this.router.navigate(['/']); // 🔐 redirect to login
    }
  }

  // =========================
  // ✅ LOGOUT FUNCTION
  // =========================
  logout() {
     console.log('Logout clicked');
     this.session.clearSession();
     this.router.navigateByUrl('/');   // go to login
  }

  // =========================
  // ✅ CHART DATA
  // =========================

  barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['2016', '2017', '2018', '2019'],
    datasets: [
      {
        data: [100, 200, 300, 400],
        label: 'Paris',
        backgroundColor: '#4CAF50'
      },
      {
        data: [150, 250, 200, 350],
        label: 'Bangkok',
        backgroundColor: '#2196F3'
      },
      {
        data: [50, 100, 250, 300],
        label: 'San Francisco',
        backgroundColor: '#9C27B0'
      }
    ]
  };

  barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  };

  pieChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['KFC', 'FIAT', 'KLM', 'Aeroflot'],
    datasets: [
      {
        data: [20, 15, 25, 40],
        backgroundColor: ['#ff6384', '#ffcd56', '#36a2eb', '#4bc0c0']
      }
    ]
  };

  pieChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  };

  // =========================
  // ✅ RISKS & ACTIONS
  // =========================

  risks: string[] = [];
  actions: string[] = [];

  // =========================
  // ✅ ADD WIDGET
  // =========================

  addWidget() {
    const type = prompt('Type "risk" or "action"');

    if (type === 'risk') {
      const r = prompt('Enter Risk');
      if (r) this.risks.push(r);
    }
    else if (type === 'action') {
      const a = prompt('Enter Action Item');
      if (a) this.actions.push(a);
    }
    else {
      alert('Invalid type! Please enter "risk" or "action"');
    }
  }
}
