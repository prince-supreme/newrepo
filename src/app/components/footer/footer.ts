import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {

  currentYear = new Date().getFullYear();
  
  socialLinks = [
    { name: 'GitHub', icon: 'github', url: 'https://github.com' },
    { name: 'Twitter', icon: 'twitter', url: 'https://twitter.com' },
    { name: 'LinkedIn', icon: 'linkedin', url: 'https://linkedin.com' },
    { name: 'YouTube', icon: 'youtube', url: 'https://youtube.com' }
  ];

  footerLinks = {
    resources: [
      { label: 'Swastik Sharma'},
      { label: 'Prince Kumar'},
      { label: 'Lencita Lobo'},
      { label: 'Hari Narayana', route: ''},
      { label: 'Shawn Monterio'}
    ]
  };
}
