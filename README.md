# Go-Find-Me

Looking for your next favorite brand, but don't know who to trust? **Go-Find-Me** is a brand discovery and verified shopper review platform built to help users explore authentic products, check real ratings from other shoppers, and connect startups with customers.

## Architecture

The project is built as a lightweight static web application using vanilla **HTML**, **CSS**, and **JavaScript**:

- `index.html` — Main application markup, including category navigation, brand search bar, catalog/brand cards, user profile view, and authentication modal.
- `styles.css` — Styling, responsive layout, commercial tier card layouts, and modal/profile UI.
- `app.js` — Client-side logic for brand filtering, search, profile management, review rendering (with HTML escaping), and backend integration.
- `images/` & `logos/` — Static visual assets and brand logos.

## Backend & Authentication (Supabase)

**Supabase** powers authentication and data persistence:
- User sign-up, sign-in, email verification/resend, and session management via the Supabase JS client.
- Storage and retrieval of user profiles and verified brand reviews/ratings.

## Deployment (GitHub Pages)

The application is deployed as a static site via **GitHub Pages** directly from the repository, requiring no build step.

## Usage Instructions

1. **Browse & Search:** Open the live GitHub Pages site (or serve `index.html` locally with any static HTTP server, e.g. `npx serve .` or `python3 -m http.server`). Use the category buttons or the search bar to filter brands.
2. **Sign In / Sign Up:** Click **Sign In** in the header to create an account or log in via Supabase authentication.
3. **Profile & Reviews:** Access your profile view, explore brand details, and share or check verified shopper ratings.
