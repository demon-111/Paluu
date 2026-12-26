# Happy Birthday, Palak

A local birthday website based on the Stitch demo in `demo/demo.html`. The opening greeting comes first, followed by photo sections, a short letter, and a wish finale.

## Run

```powershell
npm install
npm run dev
```

Open the Local URL printed by Vite. For a production build, run `npm run build`.

## Personalize it

- Replace the preview image URLs in `index.html` with photos of Palak and the two of you. Put photos in `public/photos/`, then use paths such as `/photos/our-favorite-day.jpg`. The current remote images are only demo placeholders.
- Update the letter, captions, and accordion text in `index.html` with your own memories.
- Edit the three interactive story notes and final wish message in `src/data/content.js`.
- Adjust colors and type sizes in `src/styles/tokens.css`.

The chapter indicator and reading line update while scrolling. Animations respect reduced motion settings. The original Stitch export remains in `demo/demo.html` as a reference.
