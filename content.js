const audioUrl = chrome.runtime.getURL("click.mp3");
const clickSound = new Audio(audioUrl);

let isSoundEnabled = true;

// Fetch initial state
chrome.storage.sync.get(['enabled'], (result) => {
  isSoundEnabled = result.enabled ?? true;
});

// Listen for state changes from the popup
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'sync' && changes.enabled !== undefined) {
    isSoundEnabled = changes.enabled.newValue;
  }
});

document.addEventListener('click', (event) => {
  if (isSoundEnabled) {
    // Clone the audio node so rapid clicks overlap instead of cutting each other off
    const soundClone = clickSound.cloneNode();
    soundClone.play().catch(err => console.log("Audio play blocked:", err));
  }
});
