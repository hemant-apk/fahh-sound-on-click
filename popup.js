const checkbox = document.getElementById('status');
const statusText = document.getElementById('statusText');

function updateStatusText(isEnabled) {
  statusText.textContent = isEnabled ? 'Enabled' : 'Disabled';
  statusText.style.color = isEnabled ? '#1a73e8' : '#666';
}

// Load the current state
chrome.storage.sync.get(['enabled'], (result) => {
  const isEnabled = result.enabled ?? true; // Default to true if not set
  checkbox.checked = isEnabled;
  updateStatusText(isEnabled);
});

// Save the state when toggled
checkbox.addEventListener('change', () => {
  const isEnabled = checkbox.checked;
  chrome.storage.sync.set({ enabled: isEnabled });
  updateStatusText(isEnabled);
});
