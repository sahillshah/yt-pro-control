const RULES = [
    {
        name: "Fast Ad Kill",
        action: () => {
            let v = document.querySelector("video");
            let isAd = document.querySelector(".ad-showing");

            if (v && isAd) {
                try {
                    if (v.duration && v.currentTime < v.duration) {
                        v.currentTime = v.duration - 0.1;
                        v.muted = true;
                    }
                } catch (e) {}
            } else if (v && !isAd) {
                if (v.currentTime < 2 && v.muted) {
                    v.muted = false;
                }
            }
        }
    },
    {
        name: "Force Real Skip Click",
        action: () => {
            let btn = document.querySelector(".ytp-ad-skip-button, .ytp-ad-skip-button-modern, .videoAdUiSkipButton");
            if (btn && btn.offsetParent !== null) {
                btn.click();
            }
        }
    },
    {
        name: "Clean Ads Only",
        action: () => {
            document.querySelectorAll(".ytp-ad-overlay-container, .ytp-ad-player-overlay, .ytp-ad-image-overlay, .yt-ad-module").forEach(el => {
                el.style.display = 'none';
            });
        }
    },
    {
        name: "Close Popups",
        action: () => {
            // Only dismiss ad overlays. Site dialogs can contain unrelated user actions.
            document.querySelectorAll(".ytp-ad-overlay-close-button").forEach(btn => {
                if (btn.offsetParent !== null && !btn.disabled) btn.click();
            });
        }
    }
];

function runRules() {
    RULES.forEach(rule => rule.action());
}

setInterval(runRules, 500);
