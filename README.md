# For Her ❤️

A small romantic interactive website, ready for GitHub Pages.

## Files
- `index.html` — page content
- `style.css` — design and animations
- `script.js` — envelope, Catch My Heart game, and navigation

## Personalize it before publishing
1. Open `index.html`.
2. Find the message inside the `letter-card` section and replace it with your own words.
3. Replace the final photo placeholder with a photo if you want:
   - Put your photo in the `assets` folder, for example `us.jpg`.
   - In `index.html`, replace the `photo-placeholder` div with:
     `<img class="couple-photo" src="assets/us.jpg" alt="Our favorite memory">`
   - Add this to `style.css`:
     `.couple-photo { width: min(100%, 300px); height: 220px; object-fit: cover; border-radius: 14px; margin: 25px auto 8px; display: block; }`
4. Save and open `index.html` in your browser to test it.

## Publish with GitHub Pages
1. Create a **public** GitHub repository named `for-her`.
2. Upload `index.html`, `style.css`, `script.js`, and the `assets` folder.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then save.
6. After deployment, your site will be at `https://YOUR-USERNAME.github.io/for-her/`.

No build step or backend is required. Google Fonts are optional; the page uses fallback fonts if offline.


## New romantic features
- Virtual rose: tap “Make it bloom”.
- Love counter: open `script.js` and set `LOVE_START_DATE` to your date in `YYYY-MM-DD` format.
- Mystery gifts: edit the three strings in the `giftMessages` array in `script.js`.

After editing, upload the updated `index.html`, `style.css`, and `script.js` to your GitHub repository and commit the changes.
