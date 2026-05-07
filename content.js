function autoSkipAds() {
    let skipSelectors = [
        '.ytp-ad-skip-button',
        '.ytp-ad-skip-button-modern',
        '.ytp-skip-ad-button',
        '.videoAdUiSkipButton',
        'button.ytp-ad-skip-button-modern'
    ].join(', ');

    let skipBtns = document.querySelectorAll(skipSelectors);
    let clicked = false;

    skipBtns.forEach(btn => {
        if (btn && btn.offsetParent !== null) {
            btn.click();
            clicked = true;
        }
    });

    let video = document.querySelector("video");
    let adShowing = document.querySelector(".ad-showing");

    if (adShowing && video && !clicked) {
        try {
            if (video.duration && video.currentTime < video.duration) {
                video.currentTime = video.duration - 0.1; 
                video.muted = true; 
            }
        } catch (err) {
            console.log("Error in skipping:", err);
        }
    } else if (!adShowing && video) {
        if (video.currentTime < 2 && video.muted) {
            video.muted = false;
        }

        if (video.paused) {
            video.play().catch(e => console.log(e));
        }
    }

    document.querySelectorAll('.ytp-ad-overlay-container, .ytp-ad-player-overlay, .yt-ad-module').forEach(el => {
        el.style.display = 'none';
    });
}

setInterval(autoSkipAds, 500);