# CarFlip AI — Mon's Vibe-Coded Reseller Assistant (Gemini)

A small, focused app that helps you price cars, generate ethical listing copy, reply to leads, and prep photos—powered by Google Gemini via Google AI Studio.

## Features
- **Price & Listing Copy**: Get a fair price band, target list price, 3 title options, long-form description, photo ideas, and negotiation talking points.
- **Lead Reply Wizard**: Paste a buyer's message and get 3 response options that nudge toward a test drive (without pressure).
- **Inspection Checklist**: Print-friendly checklist to grade condition before you shoot photos.
- **Bilingual Listings**: Auto-generate English + Spanish ad copy for broader reach.
- **Photo Captions**: 8 honest captions to pair with your photos and build trust.

## Stack
- **Server**: Node + Express + `@google/generative-ai` (Gemini 1.5)
- **Client**: Plain HTML/CSS/JS (no build step)

## Quickstart
1. Create a **Gemini API Key** in Google AI Studio.
2. Open a terminal and run:
   ```bash
   cd server
   cp .env.example .env
   # paste your key into GEMINI_API_KEY=...
   npm install
   npm run dev
   ```
   Your API will be at `http://localhost:8080`.
3. Open `client/index.html` in your browser (e.g., with VS Code Live Server).
4. Use the forms to generate price guidance, listing copy, and replies.

> **Ethics @ Oakwood**: No deceptive claims. Disclose known issues. Keep conversations respectful. No automated impersonation or fake reviews.
