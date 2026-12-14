# Ticket 4: UI Polish and Responsive Design

## Summary
Polish the user interface with a calm, study-focused design. Make the app responsive and visually appealing.

## Dependencies
- Ticket 1 (App skeleton and decks)
- Ticket 2 (Add cards)
- Ticket 3 (Study mode)

## Acceptance Criteria

### Visual Design
- [ ] Warm off-white background (#FFFBF5 or similar)
- [ ] One strong accent color for buttons and highlights
- [ ] Clean, readable typography
- [ ] Consistent spacing and padding
- [ ] Subtle shadows and rounded corners

### Study Mode Polish
- [ ] Large, centered card that dominates the screen
- [ ] Card flip animation when revealing answer
- [ ] Clear "Got it" (green) and "Missed it" (red) buttons
- [ ] Progress bar or indicator
- [ ] Box number badge on card

### Responsive Design
- [ ] Works on mobile screens (320px+)
- [ ] Works on tablet screens
- [ ] Works on desktop screens
- [ ] Touch-friendly button sizes (min 44px)
- [ ] No horizontal scroll on any screen size

### Navigation
- [ ] Clear header with app name
- [ ] Back buttons where appropriate
- [ ] Breadcrumb or clear navigation path
- [ ] Loading states for async operations

### Empty States
- [ ] Friendly empty state illustrations or icons
- [ ] Clear call-to-action on empty states
- [ ] Helpful messages for new users

## Technical Notes

### Color Palette
```css
--background: #FFFBF5;      /* Warm off-white */
--foreground: #1a1a1a;      /* Near black text */
--accent: #6366f1;          /* Indigo accent */
--accent-hover: #4f46e5;    /* Darker accent */
--success: #22c55e;         /* Green for correct */
--error: #ef4444;           /* Red for wrong */
--muted: #6b7280;           /* Gray for secondary text */
--border: #e5e7eb;          /* Light gray borders */
```

### Component Checklist
- [ ] Button component (primary, secondary, success, danger)
- [ ] Card component (for flashcard display)
- [ ] Input/Textarea components
- [ ] Loading spinner
- [ ] Toast/notification for feedback

### Accessibility
- [ ] Sufficient color contrast (WCAG AA)
- [ ] Focus indicators on interactive elements
- [ ] Semantic HTML elements
- [ ] Alt text for any images/icons

## Files to Update
- `src/app/globals.css` - global styles and CSS variables
- `src/app/layout.tsx` - app layout with header
- All page components - apply consistent styling
- `tailwind.config.ts` - custom color palette
