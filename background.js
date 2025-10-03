chrome.commands.onCommand.addListener((command) => {
  chrome.storage.local.get(['enabled', 'dim', 'volume'], (data) => {
    if (command === "toggle-extension") {
      chrome.storage.local.set({enabled: !data.enabled});
    } else if (command === "toggle-dim") {
      chrome.storage.local.set({dim: !data.dim});
    } else if (command === "toggle-volume") {
      chrome.storage.local.set({volume: !data.volume});
    }
  });
});
