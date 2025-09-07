import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { AuthService } from '../core/auth';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-topics',
  standalone: true,
  imports: [CommonModule, SidebarComponent],
  templateUrl: './topics.html',
  styleUrls: ['./topics.css']
})
export class TopicsComponent implements OnInit {
  topics: any[] = [];
  pageTitle = '';
  constructor(private authService: AuthService, private route: ActivatedRoute) {}
  ngOnInit() {
    const type = this.route.snapshot.data['type'];
    this.pageTitle = type === 'all' ? 'All Topics' : 'My Topics';
    if (type === 'all') this.authService.getAllTopics().subscribe(data => this.topics = data);
    else this.authService.getUserTopics().subscribe(data => this.topics = data);
  }
}
