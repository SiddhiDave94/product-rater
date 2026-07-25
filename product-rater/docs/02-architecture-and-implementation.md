# Architecture & Implementation

## Project Structure

The application follows a modular Angular architecture with clear separation of concerns.

src/
 ├── app/
 │   ├── components/
 │   ├── pages/
 │   │   ├── rate/
 │   │   ├── liked/
 │   │   ├── home/
 │   ├── services/
 │   ├── models/
 │   ├── app.routes.ts
 │   └── app.component.ts

---

## Structure Explanation

components/
Reusable, presentation-focused components (Product Card, Accordion, App Shell)

pages/
Route-level containers (Rate, Liked, Home)

services/
Business logic and centralized state management

models/
Strongly typed TypeScript interfaces

---

## State Management

State is handled via a centralized ProductService:

- RxJS BehaviorSubject stores saved products
- Components subscribe reactively
- UI remains decoupled from business logic

This approach ensures scalability and maintainability.

---

## Component Design Principles

- Clear separation of smart vs presentational components
- Standalone components
- Reusable product card across pages
- Strict typing
- Encapsulated styling

---

## Accessibility (A11y) Best Practices

The following accessibility considerations were implemented:

- Semantic HTML structure
- Proper button elements for interactions
- aria-label usage for icon-only buttons
- Keyboard-friendly interactions
- Focus-aware UI design
- Accessible color contrast
- Screen-reader-friendly labeling

---

## CSS & Styling Best Practices

- SCSS modular structure
- Component-scoped styles
- Responsive-first layout
- Clean spacing system
- Avoided global CSS conflicts
- Minimal DOM depth for performance

---

## Angular Best Practices Followed

- Standalone components
- Route-based separation
- Strong typing (no any usage)
- Service-driven architecture
- Clean template logic
- Separation of UI and business rules

---

## Code Quality

- Consistent naming conventions
- Reusable components
- Maintainable folder hierarchy
- Clean commit history
- Scalable architecture decisions