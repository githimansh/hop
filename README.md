# Hop To It! Restro & Hotel

React and Vite frontend based on githimansh/hop-it at c4013b6. The original design and booking flow use local media from the repository, supplied archive and WhatsApp attachments. No external media service or admin setup is needed.

## Run locally

Use Node.js 22.12+ and npm.

    npm ci
    npm run dev

## Production

    npm run build
    npm run preview

Serve the contents of dist at the root of a static host. Enable MP4 byte ranges. Confirm contact details, menu prices and flyer rates before publication.

## Editing

Edit src/App.jsx for the menu, photos, tours and booking links. Styles live in src/App.css. Keep media in public/media. The gallery includes four WhatsApp videos and stills taken from those clips. The two original tours remain in their original sections.
Gallery categories and media are in src/Gallery.jsx. The sticky header, homepage and gallery styles are in src/Home.css. The gallery contains 16 photos and six videos.
