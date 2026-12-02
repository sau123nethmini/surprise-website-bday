# 💌 Interactive Surprise Website

An animated, interactive **surprise website** for birthdays, anniversaries and other special days.
It's styled like a cute retro browser window, with a vinyl record that plays *your song*, a gift to unwrap, a letter that types itself and a folder full of memories.

![Surprise website screens](screenshots/preview.jpg)

🔗 **Live demo:** https://sau123nethmini.github.io/surprise-website-bday/

---

## ✨ What's inside
| Screen | What happens |
|---|---|
| 🎀 **Start** | "Happy BIRTHDAY" title, cute bear & bunny, wiggling START button |
| 📷 **Scrapbook** | First pictures as taped polaroids on a gingham page |
| 💿 **Menu** | Tap the camera for a flash. Tap the vinyl to spin it and play your song |
| 🎁 **Gift** | Unwrap the gift box, then blow out the cake candle → *"Make a wish!"* + confetti |
| ✉️ **Letter** | The wax-sealed envelope opens and the letter types itself out |
| 🗂 **Memories** | A folder with 3 icons ↓ |
| 🖼 photos | Swipeable 3D photo carousel with captions |
| 💙 reasons | "Why I love you" list that appears line by line |
| 🎟 coupons | Love coupons that flip to reveal a surprise |

Also: hearts & stars confetti, smooth screen transitions, keyboard and swipe support, and a fully responsive layout for phones.

## ✏️ Make it your own
Everything is controlled from the **`CONFIG`** block at the top of [`script.js`](script.js):

```js
const CONFIG = {
  titleScript: "Happy",
  titleBig: "BIRTHDAY",        // or ANNIVERSARY, GRADUATION…
  name: "Amaya",
  from: "Kavin",
  song: "music/our-song.mp3",
  letter: "Happy birthday to the person who…",
  reasons: ["Your smile", "The way you make me laugh", …],
  coupons: [{ title: "Free hug", note: "valid forever" }, …],
  photos: [{ src: "images/photo-1.jpg", caption: "The day we met" }, …]
};
```

1. **Photos:** replace the 5 images in `images/` (portrait photos look best).
2. **Song:** add an MP3 to `music/` named `our-song.mp3`, or change `song` in CONFIG.
   It plays when the vinyl is clicked, because browsers block music from playing automatically.
3. **Colours:** edit the variables at the top of `style.css`.

## 🛠 Built with
HTML5 · CSS3 (3D transforms, clip-path, keyframes) · Vanilla JavaScript · SVG

All illustrations (bear & bunny, cake, gift box, roses, camera, paper plane) are **original SVG drawings** in [`art.js`](art.js), so there are no image files to load and they stay sharp on every screen.

## 📁 Project structure
```
surprise-website/
├── index.html      # all screens
├── style.css       # retro window design & animations
├── art.js          # SVG illustrations
├── script.js       # CONFIG + interactions
├── images/         # your photos
├── music/          # your song (our-song.mp3)
└── screenshots/
```

---

### 👩‍💻 Designed & developed by Saumya
IT undergraduate and web developer from Colombo, Sri Lanka.

© 2026 Saumya. All rights reserved.