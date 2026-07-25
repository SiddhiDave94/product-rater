import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RatingService } from '../../services/rating.service';
import { AppShell } from '../../components/app-shell/app-shell';
import { AccordionComponent } from '../../components/accordion/accordion';
import { Product } from '../../data/products'; // adjust if needed
import { RouterLink } from '@angular/router';
import { Router } from 'express';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, AppShell, AccordionComponent],
  templateUrl: './rate.html',
  styleUrls: ['./rate.scss'],
})
export class RateComponent {
  constructor(public rating: RatingService, private cdr: ChangeDetectorRef) {}

  get current(): Product | null {
    return this.rating.getCurrentProduct();
  }

  transform = 'translate3d(0,0,0) rotate(0deg)';
  transition = 'transform 180ms ease-out';
  label: '' | 'LIKE' | 'NOPE' = '';

  private startX = 0;
  private startY = 0;
  private dx = 0;
  private dy = 0;
  private dragging = false;
  private isAnimating = false;

  private readonly dragStartThreshold = 8;
  private readonly swipeThreshold = 120;
  private readonly maxRotate = 12;
  private readonly flyOutX = 700;

  onPointerDown(e: PointerEvent) {
    if (!this.current || this.isAnimating) return;

    this.dragging = true;
    this.startX = e.clientX;
    this.startY = e.clientY;
    this.dx = 0;
    this.dy = 0;

    this.transition = 'none';
    this.label = '';

    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  }

  onPointerMove(e: PointerEvent) {
    if (!this.dragging || this.isAnimating) return;

    const rawDx = e.clientX - this.startX;
    const rawDy = e.clientY - this.startY;

    if (Math.abs(rawDx) < this.dragStartThreshold && Math.abs(rawDy) < this.dragStartThreshold) {
      return;
    }

    this.dx = rawDx;
    this.dy = rawDy * 0.08;

    const rotate = Math.max(-this.maxRotate, Math.min(this.maxRotate, this.dx / 18));
    this.transform = `translate3d(${this.dx}px, ${this.dy}px, 0) rotate(${rotate}deg)`;

    if (this.dx > 60) this.label = 'LIKE';
    else if (this.dx < -60) this.label = 'NOPE';
    else this.label = '';
  }

  onPointerUp(e: PointerEvent) {
    if (!this.dragging || this.isAnimating) return;
    this.dragging = false;

    try {
      (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId);
    } catch {}

    if (Math.abs(this.dx) < this.dragStartThreshold) {
      this.resetCard();
      return;
    }

    if (this.dx > this.swipeThreshold) return this.commit('like', this.flyOutX);
    if (this.dx < -this.swipeThreshold) return this.commit('dislike', -this.flyOutX);

    this.resetCard();
  }

  like() {
    if (!this.current || this.isAnimating) return;
    this.commit('like', this.flyOutX);
  }

  dislike() {
    if (!this.current || this.isAnimating) return;
    this.commit('dislike', -this.flyOutX);
  }

  private commit(action: 'like' | 'dislike', flyX: number) {
    if (this.isAnimating || !this.current) return;
    this.isAnimating = true;

    this.label = action === 'like' ? 'LIKE' : 'NOPE';
    this.transition = 'transform 200ms ease-out';
    this.transform = `translate3d(${flyX}px, 0, 0) rotate(${flyX > 0 ? 16 : -16}deg)`;

    setTimeout(() => {
      // update data
      this.rating.rateCurrent(action);

      // reset visuals for next card
      this.dx = 0;
      this.dy = 0;
      this.label = '';
      this.transition = 'none';
      this.transform = 'translate3d(0,0,0) rotate(0deg)';

      // ✅ force UI refresh (zoneless fix)
      this.cdr.detectChanges();

      requestAnimationFrame(() => {
        this.transition = 'transform 180ms ease-out';
        this.isAnimating = false;
        this.cdr.detectChanges();
      });
    }, 200);
  }

  private resetCard() {
    this.dx = 0;
    this.dy = 0;
    this.label = '';
    this.transition = 'transform 180ms ease-out';
    this.transform = 'translate3d(0,0,0) rotate(0deg)';
    this.cdr.detectChanges();
  }

  restart() {
  this.rating.reset();

  // Reset swipe UI state
  this.transform = 'translate3d(0,0,0) rotate(0deg)';
  this.transition = 'transform 180ms ease-out';
  this.label = '';

  this.dx = 0;
  this.dy = 0;

  this.cdr.detectChanges();
}
}