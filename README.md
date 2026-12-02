# Interactive Surprise Website

An animated "surprise" website for birthdays, anniversaries and other special days,
made with HTML, CSS and JavaScript. No frameworks, no build step.

## Screens
1. **Start**: "Happy BIRTHDAY" title, cute characters, START button
2. **Scrapbook**: first pictures as taped polaroids
3. **Menu**: photo, camera (tap for a flash), vinyl record that plays your song
4. **Gift**: tap the gift box, then blow out the cake candle → "Make a wish!"
5. **Letter**: envelope with wax seal opens and the letter types itself out
6. **Memories folder** with 3 icons:
   - **photos**: swipeable 3D photo carousel with captions
   - **reasons**: "Why I love you" list on torn paper
   - **coupons**: love coupons that flip to reveal

## Customise for each client
Edit only the **CONFIG** block at the top of `script.js`:
- `titleScript` / `titleBig`: e.g. "Happy" + "ANNIVERSARY"
- `name`, `from`, `letter`, `reasons`, `coupons`, `giftWish`
- `photos`: put images in `images/` (5 photos, portrait looks best)
- `song`: put an mp3 in `music/` (default name: `our-song.mp3`)

Colours are at the top of `style.css`. The illustrations are SVG code in `art.js`.

## Put it online (free)
Netlify Drop (drag the folder) or GitHub Pages, then send the link.
