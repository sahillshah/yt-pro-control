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
            let popupBtns = document.querySelectorAll("tp-yt-paper-dialog button, ytd-popup-container button");
            
            popupBtns.forEach(btn => {
                let text = btn.innerText.toLowerCase();
                if (text.includes("skip") || text.includes("dismiss") || text.includes("no thanks") || text.includes("not interested")) {
                    btn.click();
                }
            });

            document.querySelectorAll(".ytd-popup-container, tp-yt-paper-dialog, [role='dialog']").forEach(el => {
                el.style.display = 'none';
            });
        }
    }
];

function runRules() {
    RULES.forEach(rule => rule.action());
}

setInterval(runRules, 500);