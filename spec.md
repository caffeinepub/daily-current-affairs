# Daily Current Affairs

## Current State
New project. No existing frontend or backend code.

## Requested Changes (Diff)

### Add
- Home screen with featured top headline card
- Category filter pills (All, Politics, Sports, Science, Technology, World, Analysis)
- Article card grid (2-col) with image, category tag, title, excerpt, metadata
- Sidebar: Trending Now list, Editor's Picks list, newsletter signup
- Dark navy sticky header with logo, nav links, search input
- Footer with sitemap, social links, copyright
- Backend: articles stored in Motoko with fields: id, title, excerpt, category, author, imageUrl, publishedAt, readTime
- Admin ability to add/edit/remove articles
- Sample articles seeded per category

### Modify
- N/A

### Remove
- N/A

## Implementation Plan
1. Generate Motoko backend with Article data model and CRUD queries/commands
2. Build React frontend with:
   - Header component with nav, search
   - Hero featured article card
   - Category filter pill row with article count badges
   - Article grid with cards
   - Sidebar with trending, editor's picks, newsletter form
   - Footer
3. Wire frontend to backend actor for article data
