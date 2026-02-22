# Quick Testing Guide - Aurelia Bank Design System

## Visual Checklist

### Spacing Verification (8px Grid)
- [ ] Header padding: top/bottom = 24px (--space-6)
- [ ] Card padding: 24px (--pad-regular)
- [ ] Form group gaps: 32px (--margin-block)
- [ ] Section margins: 64px (--margin-section)
- [ ] No oddly-sized margins or padding

### Typography Check
- [ ] Headings (h1-h4) use bold weight
- [ ] Body text is 16px (readable)
- [ ] Line-height is relaxed for body (1.6)
- [ ] Inputs are 44px tall minimum
- [ ] All text is readable (no small unreadable text)

### Color Consistency
- [ ] Dark navy background (#1f2a30)
- [ ] Secondary elevated surfaces (#2a3840)
- [ ] Emerald accents (#10b981) for primary actions
- [ ] Proper text contrast (light text on dark bg)
- [ ] Form inputs have proper background

### Button Quality
- [ ] Minimum 44px height
- [ ] Consistent padding (horizontal + vertical)
- [ ] Hover state shows visual feedback
- [ ] Active state shows different style
- [ ] Focus ring visible (blue outline)
- [ ] Disabled state is grayed out

### Form Quality
- [ ] Label above input (not placeholder)
- [ ] Input has proper border and focus state
- [ ] Help text is small and muted
- [ ] Error messages are visible
- [ ] Proper spacing between fields

### Card Quality
- [ ] Subtle shadow (not heavy)
- [ ] Consistent border (1px, muted color)
- [ ] Rounded corners (12-16px)
- [ ] Proper internal spacing
- [ ] Hover effect is subtle

### Modal Quality
- [ ] Modal-header with title and close button
- [ ] Modal-body with form fields
- [ ] Modal-footer with action buttons
- [ ] Proper spacing throughout
- [ ] Close button works (X and Escape key)
- [ ] Modal backdrop semi-transparent

### Table Quality
- [ ] Header row has uppercase labels
- [ ] Rows have alternating subtle backgrounds
- [ ] Right-aligned numeric columns
- [ ] Monospaced font for numbers
- [ ] Proper cell padding
- [ ] Hover effect on rows

### Responsive Behavior
**Mobile (320px)**:
- [ ] Single column layout (grid-cols-1)
- [ ] Full-width buttons
- [ ] Stack modals full height
- [ ] No horizontal scroll
- [ ] Touch targets ≥48px

**Tablet (768px)**:
- [ ] Two-column cards (grid-cols-2)
- [ ] Form labels still readable
- [ ] Buttons have breathing room
- [ ] Table scrolls horizontally if needed

**Desktop (1024px+)**:
- [ ] Three-column layout (grid-cols-3)
- [ ] Max-width centered (1200px)
- [ ] Balanced whitespace
- [ ] Professional appearance

## Interaction Testing

### Form Submission
1. Click input → Focus ring appears (blue outline)
2. Type text → Input highlights with focus color
3. Tab to next field → Focus moves smoothly
4. Fill required fields → Submit button enables
5. Click submit → Toast appears (success/error)

### Modal Interaction
1. Click action button → Modal slides up
2. Click close (X) → Modal disappears
3. Press Escape → Modal closes
4. Click outside modal → Modal may close (depends on implementation)
5. Fill form → Submit updates data

### Account Selection
1. Click account card → Card gets accent border
2. Border color changes to emerald (#10b981)
3. Quick actions target selected account
4. Click different account → Border moves

### Transaction Operations
1. Deposit → Balance increases + toast appears + table updates
2. Withdrawal → Balance decreases + validation works
3. Transfer → Both accounts update + correct amounts
4. All show transactions in history immediately

## Design System Verification

### CSS Variables Used
Open DevTools → Inspect element → Computed styles

Verify these CSS variables are applied:
- `--color-bg-primary` (#1f2a30)
- `--color-surface-base` (#2a3840)
- `--color-text-primary` (#f8fafc)
- `--color-accent-primary` (#10b981)
- `--space-6` (24px)
- `--text-base` (16px)
- `--text-sm` (14px)
- `--weight-bold` (700)
- `--radius-md` (8px)
- `--shadow-sm` (subtle shadow)

### No Inline Styles
DevTools → Elements tab
- [ ] No `style="..."` attributes on elements
- [ ] All styling via classes and CSS variables
- [ ] Only use `style={{}}` for dynamic values (conditional colors, sizes)

## Accessibility Checks

### Keyboard Navigation
1. Tab through page → Logical tab order
2. All buttons focusable → Blue focus ring visible
3. Forms completable via keyboard → No mouse needed
4. Escape closes modals → Standard behavior
5. Enter submits forms → Standard behavior

### Color Contrast (Using Lighthouse)
1. DevTools → Lighthouse → Accessibility
2. Check color contrast report
3. All text should pass WCAG AA (4.5:1)
4. Large text (18px+) should pass AAA (3:1)

### Screen Reader (if available)
1. Enable VoiceOver (macOS) or NVDA (Windows)
2. Headings should be announced
3. Form labels associated with inputs
4. Buttons have accessible names
5. Error messages announced

## Performance Check

### Lighthouse Score
1. DevTools → Lighthouse
2. Run audit (all categories)
3. Target scores:
   - Performance: 95+
   - Accessibility: 95+
   - Best Practices: 95+
   - SEO: 90+

### Core Web Vitals
1. DevTools → Performance
2. Record page load
3. Check metrics:
   - LCP < 1.8s
   - INP < 100ms
   - CLS < 0.05

## Test Scenarios

### Scenario 1: New User Journey
```
1. Visit localhost:3000 → Redirects to login
2. Click "Create Account" → Register page loads
3. Fill form with valid data
4. Submit → Dashboard loads with new account
5. Verify $1000 welcome bonus
6. Verify account type is "checking"
```

### Scenario 2: Account Operations
```
1. Login with existing account
2. Select account from cards
3. Perform deposit → balance increases
4. Perform withdrawal → balance decreases
5. Transfer to another account → both update
6. All transactions appear in history
```

### Scenario 3: Error Handling
```
1. Try login with invalid email → Error message appears
2. Try login with wrong password → Error message appears
3. Try withdraw > balance → Error message appears
4. Try form submission without required fields → Validation fails
5. All errors display clearly and professionally
```

### Scenario 4: Responsive Design
```
1. Open DevTools
2. Set width to 375px (mobile)
   - Cards stack vertically
   - Buttons are full-width
   - Text is readable
3. Set width to 768px (tablet)
   - Cards in 2 columns
   - Proper spacing maintained
4. Set width to 1024px (desktop)
   - Cards in 3 columns
   - Proper max-width with centered content
```

## Sign-Off Checklist

- [ ] All visual elements match design system
- [ ] Responsive design works on all breakpoints
- [ ] All interactions work smoothly
- [ ] No console errors in DevTools
- [ ] Accessibility meets WCAG AA+
- [ ] Performance Lighthouse score 95+
- [ ] Professional fintech aesthetic achieved
- [ ] Ready for production deployment

---

**Test Date**: ___________  
**Tester Name**: ___________  
**Status**: ☐ Pass ☐ Fail ☐ Needs Revision  
**Notes**: ___________________________________________
