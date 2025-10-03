const toggleExtensionBtn = document.getElementById("toggleExtension");
const toggleDimBtn = document.getElementById("toggleDim");
const toggleVolumeBtn = document.getElementById("toggleVolume");

// Load current settings
chrome.storage.local.get(['enabled', 'dim', 'volume'], (data) => {
  toggleExtensionBtn.textContent = data.enabled ? "Disable Extension" : "Enable Extension";
  toggleDimBtn.textContent = data.dim ? "Undim Screen" : "Dim Screen";
  toggleVolumeBtn.textContent = data.volume ? "Normal Volume" : "Boost Volume";
});

// Toggle extension
toggleExtensionBtn.addEventListener("click", () => {
  chrome.storage.local.get('enabled', (data) => {
    const newState = !data.enabled;
    chrome.storage.local.set({enabled: newState});
    toggleExtensionBtn.textContent = newState ? "Disable Extension" : "Enable Extension";
  });
});

// Toggle dim screen
toggleDimBtn.addEventListener("click", () => {
  chrome.storage.local.get('dim', (data) => {
    const newState = !data.dim;
    chrome.storage.local.set({dim: newState});
    toggleDimBtn.textContent = newState ? "Undim Screen" : "Dim Screen";
  });
});

// Toggle volume boost
toggleVolumeBtn.addEventListener("click", () => {
  chrome.storage.local.get('volume', (data) => {
    const newState = !data.volume;
    chrome.storage.local.set({volume: newState});
    toggleVolumeBtn.textContent = newState ? "Normal Volume" : "Boost Volume";
  });
});
