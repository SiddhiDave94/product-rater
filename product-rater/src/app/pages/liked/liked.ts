import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RatingService } from '../../services/rating.service';
import { AppShell } from '../../components/app-shell/app-shell';

@Component({
  standalone: true,
  imports: [CommonModule, AppShell],
  templateUrl: './liked.html',
  styleUrls: ['./liked.scss'],
})
export class LikedComponent {
  constructor(public rating: RatingService) {}

  get liked() {
    return this.rating.getLikedProducts();
  }

  remove(id: string) {
    this.rating.removeLiked(id);
  }

  onImgError(e: Event) {
    (e.target as HTMLImageElement).src = 'https://picsum.photos/120/120';
  }
}