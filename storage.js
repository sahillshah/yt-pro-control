let ENABLED = true;

chrome.storage.sync.get(["enabled"], (res) => {
    if (res.enabled !== undefined) ENABLED = res.enabled;
});

function isEnabled() {
    return ENABLED;
}