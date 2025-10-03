# Smart Video Controller

**Smart Video Controller** is a Firefox extension that automatically fullscreens videos when they play, with optional features like dimming the screen and boosting audio volume. It works with YouTube, Vimeo, and most other video sites, and includes keyboard shortcuts for quick control.

---

## Features

- **Automatic Fullscreen:** Videos enter fullscreen automatically on play.  
- **Smart Exit:** Fullscreen exits when videos are paused or end.  
- **Toolbar Popup:** Manually toggle:
  - Extension on/off  
  - Dim screen for a theater-like experience  
  - Boost video volume beyond the native maximum  
- **Keyboard Shortcuts:** Quickly toggle features without opening the popup.  
- **Dynamic Video Support:** Works with newly added or dynamically replaced `<video>` elements, like YouTube.  

---

## Keyboard Shortcuts

| Action                  | Shortcut             |
|--------------------------|-------------------|
| Toggle Extension         | Ctrl + Shift + E  |
| Toggle Dim Screen        | Ctrl + Shift + D  |
| Toggle Volume Boost      | Ctrl + Shift + V  |

---

## Installation

### Temporary (for testing)

1. Open Firefox and go to `about:debugging`.  
2. Click **“This Firefox” → “Load Temporary Add-on”**.  
3. Select the `manifest.json` from your extension folder.  

> Note: Temporary extensions disappear when Firefox restarts.

### Permanent (for sharing or public use)

1. Package your extension files into a ZIP:

/SmartVideoController
│── manifest.json
│── content.js
│── background.js
│── popup.html
│── popup.js
│── icon.png

2. Create a developer account at [addons.mozilla.org](https://addons.mozilla.org/developers/).  
3. Submit your extension (listed or unlisted) for review.  
4. Once approved, install it from AMO for permanent use.

---

## Usage

1. Click the extension icon in the Firefox toolbar to open the popup menu.  
2. Use the buttons to enable/disable the extension, dim the screen, or boost volume.  
3. Alternatively, use the keyboard shortcuts for quick adjustments while watching videos.  

---

## Notes

- **Dim Screen:** Applies a slight dark filter to the entire page.  
- **Volume Boost:** Uses Web Audio API to amplify audio even if the native volume is at 100%.  
- **Browser Limitations:** Some websites may restrict fullscreen or audio control for security reasons.  
- **Dynamic Sites:** Works on sites that dynamically replace video elements (like YouTube).  
