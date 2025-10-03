let currentFullscreenVideo = null;
let extensionEnabled = true;
let dimScreen = false;
let boostVolume = false;

let audioContext = null;
let gainNode = null;

// Load settings from storage
chrome.storage.local.get(['enabled', 'dim', 'volume'], (data) => {
  extensionEnabled = data.enabled ?? true;
  dimScreen = data.dim ?? false;
  boostVolume = data.volume ?? false;
  applyEffects(getActiveVideo());
});

// Apply dim screen and volume boost effects
function applyEffects(video) {
  if (!video) return;

  // Dim screen
  document.body.style.filter = dimScreen ? "brightness(50%)" : "";

  // Setup Web Audio API for volume boost
  setupAudioBoost(video);
}

// Setup Web Audio API for boosting video volume
function setupAudioBoost(video) {
  if (!video) return;

  if (!audioContext) {
    audioContext = new AudioContext();
    const source = audioContext.createMediaElementSource(video);
    gainNode = audioContext.createGain();
    source.connect(gainNode).connect(audioContext.destination);
  }

  gainNode.gain.value = boostVolume ? 1.5 : 1.0; // 1.5× boost
}

// Request fullscreen for a video
function requestFullscreen(video) {
  if (!document.fullscreenElement && extensionEnabled) {
    video.requestFullscreen()
      .then(() => {
        currentFullscreenVideo = video;
        applyEffects(video);
      })
      .catch(err => console.error("Fullscreen request failed:", err));
  }
}

// Exit fullscreen for a video
function exitFullscreen(video) {
  if (currentFullscreenVideo === video && document.fullscreenElement) {
    document.exitFullscreen()
      .then(() => {
        currentFullscreenVideo = null;
        document.body.style.filter = ""; // Reset brightness
        if (gainNode) gainNode.gain.value = 1.0; // Reset volume
      })
      .catch(err => console.error("Exit fullscreen failed:", err));
  }
}

// Get the currently active video on the page
function getActiveVideo() {
  return document.querySelector('video');
}

// Attach play/pause/end listeners to a video
function attachVideoListeners(video) {
  if (!video) return;

  video.addEventListener("play", () => requestFullscreen(video));
  video.addEventListener("pause", () => exitFullscreen(video));
  video.addEventListener("ended", () => exitFullscreen(video));
}

// Attach listeners to the initial video
attachVideoListeners(getActiveVideo());

// Observe dynamically added videos (e.g., YouTube)
const observer = new MutationObserver(() => {
  const video = getActiveVideo();
  if (video && video !== currentFullscreenVideo) {
    attachVideoListeners(video);
    applyEffects(video);
  }
});

observer.observe(document.body, { childList: true, subtree: true });

// Listen to storage changes from popup or keyboard shortcuts
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local") {
    if (changes.enabled) extensionEnabled = changes.enabled.newValue;
    if (changes.dim) dimScreen = changes.dim.newValue;
    if (changes.volume) boostVolume = changes.volume.newValue;
    applyEffects(getActiveVideo());
  }
});
