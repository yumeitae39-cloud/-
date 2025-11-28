# Design Guidelines: AI School Scheduling System

## Design Approach
**System-Based Approach**: Following shadcn/ui design principles with Material Design patterns for data-dense educational applications. This ensures consistency, accessibility, and optimal performance for information-heavy interfaces.

## Core Design Principles
1. **Clarity Over Decoration**: Information hierarchy drives every decision
2. **Density Control**: Balance between data visibility and breathing room
3. **Institutional Trust**: Professional, reliable aesthetic for educational settings
4. **Efficiency First**: Quick scanning, minimal clicks, clear actions

---

## Typography System

**Font Stack**: System fonts via shadcn/ui defaults
- **Headings**: Font weight 600-700, clear size progression
- **H1**: 2.25rem (36px) - Page titles
- **H2**: 1.875rem (30px) - Section headers
- **H3**: 1.5rem (24px) - Card titles, subsections
- **Body Text**: 0.875rem-1rem (14-16px), weight 400
- **Data Tables**: 0.875rem (14px), weight 400-500
- **Labels**: 0.75rem-0.875rem (12-14px), weight 500, uppercase tracking
- **Buttons**: 0.875rem (14px), weight 500

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16**
- Micro spacing: `p-2`, `gap-2` (component internals)
- Standard spacing: `p-4`, `gap-4`, `mb-4` (cards, forms)
- Section spacing: `p-6`, `py-8` (content containers)
- Large spacing: `p-12`, `py-16` (page sections)

**Grid Strategy**:
- Dashboard: 12-column grid with responsive breakpoints
- Data tables: Full-width with horizontal scroll on mobile
- Forms: Single column mobile, 2-column tablet/desktop (md:grid-cols-2)
- Schedule grid: 7-day × 8-period matrix with fixed headers

**Container Widths**:
- Full dashboard: `max-w-7xl mx-auto px-4`
- Content sections: `max-w-6xl`
- Forms: `max-w-2xl`
- Modals: `max-w-lg` to `max-w-2xl` based on content

---

## Component Library

### Navigation
**Top Navigation Bar**:
- Fixed header with logo, main nav, user profile dropdown
- Height: `h-16`, horizontal padding `px-6`
- Sticky positioning with shadow on scroll

**Sidebar Navigation** (Admin):
- Width: `w-64`, collapsible to `w-16` on mobile
- Icon + label pattern, active state indicators
- Grouped sections with subtle dividers

### Data Tables
**Schedule Grid**:
- Sticky column headers (days) and row headers (periods)
- Cell size: `min-w-32 h-20`, hoverable with cursor pointer
- Dense information display with teacher name, subject, class code
- Empty cells with dashed borders and add button on hover

**Teacher/Course Lists**:
- Sortable column headers with icons
- Row height: `h-12` to `h-16`
- Alternating row treatment for scannability
- Action buttons (edit, delete) aligned right
- Pagination: 10-25-50 items per page options

### Forms
**Input Fields**:
- Height: `h-10` for text inputs
- Border radius: `rounded-md`
- Clear labels above inputs, error messages below
- Focus states with ring styling
- Required field indicators

**Multi-step Forms** (Teacher/Course Creation):
- Progress indicator at top
- Card-based step containers with `p-6`
- Navigation: Previous/Next buttons, bottom-right aligned

### Cards & Containers
**Dashboard Cards**:
- Rounded corners: `rounded-lg`
- Padding: `p-6`
- Header with title + action button
- Content area with appropriate spacing

**Analytics Cards**:
- Metric number: Large display (2.5rem), weight 700
- Label below: Small text, muted treatment
- Optional trend indicator (icon + percentage)

### Modals & Dialogs
**Confirmation Dialogs**: `max-w-md`, centered, `p-6`
**Data Entry Modals**: `max-w-2xl`, scrollable content
**Schedule Conflict Resolution**: `max-w-3xl`, split-view layout

### Buttons & Actions
**Primary Actions**: Medium size (`h-10 px-4`), prominent treatment
**Secondary Actions**: Outline variant, same sizing
**Icon Buttons**: Square `h-10 w-10`, icon-only for compact spaces
**Dropdown Menus**: Consistent `w-48` minimum width

### Status Indicators
**Badges**: Rounded full (`rounded-full`), small padding (`px-2 py-1`), 0.75rem text
**Progress Bars**: Height `h-2`, rounded, percentage-based width
**Satisfaction Meters**: Horizontal bar with segments, labeled endpoints

---

## Page-Specific Layouts

### Login Page
Centered card on full-height page, `max-w-md`, logo above form, clean footer links

### Dashboard (Admin)
- Grid layout: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Quick stats cards at top (4 metrics in row)
- Recent activity list below
- Action shortcuts in sidebar

### Schedule View
- Full-width grid with day columns
- Time slots in left column (fixed width `w-24`)
- Teacher filter dropdown, date selector top-right
- Export button (PDF/Excel) in header

### Teacher Management
- Search/filter bar at top with add button
- Data table with columns: Name, Subject, Grade, Preferences, Actions
- Expandable rows for preference details
- Batch actions toolbar when rows selected

### Analytics Page
- Multi-tab interface: Overview, Teacher Satisfaction, Fairness Metrics
- Chart cards: `h-80` minimum height
- Legend positioned right or bottom
- Data export options per chart

---

## Responsive Behavior
- **Mobile (< 768px)**: Single column, collapsible sidebar, stacked cards
- **Tablet (768-1024px)**: 2-column grids, visible sidebar
- **Desktop (> 1024px)**: Full 3-column layouts, expanded tables

## Accessibility
- WCAG AA contrast ratios throughout
- Keyboard navigation for all interactive elements
- Focus indicators on all form fields and buttons
- Semantic HTML with proper heading hierarchy
- Screen reader labels for icon-only buttons

## Images
**No hero images required** - this is a utility application focused on data and functionality.

**Icons**: Use Lucide React icons consistently:
- Navigation: 20-24px size
- Table actions: 16-18px size  
- Status indicators: 14-16px size

---

This design system prioritizes information density, scanning efficiency, and professional reliability suitable for educational institutions while maintaining modern web standards and accessibility.