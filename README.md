# Fahh Sound on Click

A lightweight Chrome Extension that plays a satisfying sound whenever you click anywhere on a webpage.

## Features

- **Instant Feedback:** Plays a sound on every mouse click across all webpages.
- **Rapid Click Support:** Sounds overlap smoothly instead of cutting off if you click quickly.
- **Zero Performance Impact:** The sound file is bundled locally within the extension, meaning it requires zero network requests and does not slow down page loading times.
- **Easy Toggle:** Includes a modern, user-friendly popup menu to easily enable or disable the sound at any time.

## Installation

Since this is an unpacked extension, you can easily install it locally in Google Chrome:

1. Open Google Chrome and navigate to `chrome://extensions/`.
2. Turn on **Developer mode** using the toggle switch in the top right corner.
3. Click the **Load unpacked** button in the top left.
4. Select the folder containing the extension files (the folder containing the `manifest.json` file).
5. The extension is now installed! You can pin it to your toolbar for easy access.

## File Structure

- `manifest.json`: The configuration file for the Chrome extension.
- `content.js`: The script injected into webpages that listens for clicks and plays the sound.
- `popup.html` & `popup.js`: The UI and logic for the extension's dropdown menu (the toggle switch).
- `click.mp3`: The local audio file that plays on click.
- `icon.png`: The extension's icon.

## How it Works

The extension works by injecting a lightweight event listener (`content.js`) onto the `document` of every webpage you visit. When a click is detected, it clones the local `click.mp3` audio node and plays it asynchronously. This ensures zero CPU blocking while allowing multiple sounds to overlap naturally. The extension's enabled/disabled state is cached locally and synced instantly via `chrome.storage.sync`.
