import { Injectable } from '@angular/core';
import { Product, PRODUCTS } from '../data/products'; // adjust path if your file is elsewhere

@Injectable({ providedIn: 'root' })
export class RatingService {
  private index = 0;
  private likedIds = new Set<string>();

  // Fixed order, no random
  private readonly products: Product[] = PRODUCTS;

  getCurrentProduct(): Product | null {
    return this.index < this.products.length ? this.products[this.index] : null;
  }

  getNextProduct(): Product | null {
    const next = this.index + 1;
    return next < this.products.length ? this.products[next] : null;
  }

  rateCurrent(action: 'like' | 'dislike') {
    const current = this.getCurrentProduct();
    if (!current) return;

    if (action === 'like') this.likedIds.add(current.id);

    // move to next ALWAYS
    this.index += 1;
  }

  // Liked page helpers
  getLikedProducts(): Product[] {
    return this.products.filter(p => this.likedIds.has(p.id));
  }

  removeLiked(id: string) {
    this.likedIds.delete(id);
  }

  // Optional: restart demo
  reset() {
    this.index = 0;
    //this.likedIds.clear();
  }
}