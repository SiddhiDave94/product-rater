import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppShell } from '../../components/app-shell/app-shell';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, AppShell],
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
})
export class HomeComponent {}