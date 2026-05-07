document.getElementById("toggle").onclick = () => {
    chrome.storage.sync.get(["enabled"], (res) => {
        const newState = !res.enabled;
        chrome.storage.sync.set({ enabled: newState });
        alert("Ad Blocker " + (newState ? "ON" : "OFF"));
    });
};
