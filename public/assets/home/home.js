(function() {
"use strict";

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


// --- dropcat SVG Animations ---


// Show dropcat SVG
document.getElementById('dropcat-svg').classList.remove('hidden');

// Skip animation if user prefers reduced motion
if (!reduceMotion) {
    const [blink, right, left] = ['drpct-blink', 'drpct-right', 'drpct-left']
        .map(id => document.getElementById(id));

    // Random blink animation
    const randomBlink = () => {
        blink.beginElement();
        if (Math.random() < 0.5) {
            setTimeout(() => blink.beginElement(), 250);
        }
        setTimeout(randomBlink, Math.random() * 4000 + 4000); // 4-8s
    };

    // Random look around animation
    let lookDir = Math.random() < 0.5 ? right : left;
    const randomLook = () => {
        lookDir.beginElement();
        lookDir = lookDir === right ? left : right;
        setTimeout(randomLook, Math.random() * 9000 + 6000); // 6-15s
    };

    setTimeout(randomBlink, Math.random() * 1000 + 2000); // 2-3s
    setTimeout(randomLook, Math.random() * 3000 + 2000); // 2-5s
}


// --- App Intro & Preview Animations ---


const appPreviewMain = document.getElementById('app-preview-main');
const appPreviewWrapper = document.getElementById('app-preview-wrapper');

const appIntros = {
    deflector: document.getElementById('app-intro-deflector'),
    sidesearch: document.getElementById('app-intro-sidesearch'),
    cbnote: document.getElementById('app-intro-cbnote'),
    alare: document.getElementById('app-intro-alare'),
};

const appPreviews = {
    deflector: document.getElementById('app-preview-deflector'),
    sidesearch: document.getElementById('app-preview-sidesearch'),
    cbnote: document.getElementById('app-preview-cbnote'),
    alare: document.getElementById('app-preview-alare'),
};

// Animations
// As a workaround for a bug in macOS Safari 27.3, animations are rendered using requestAnimationFrame.

const progressFor = (timing) => {
    const animation = new Animation(
        new KeyframeEffect(
            document.createElement('div'),
            [{ opacity: 0 }, { opacity: 1 }],
            timing
        )
    );
    animation.pause();

    return (time) => {
        animation.currentTime = time;
        return animation.effect.getComputedTiming().progress ?? 0;
    };
};

const sharedAnimationTiming = {
    duration: 1000,
    easing: 'cubic-bezier(0.2, 0.2, 0.1, 1)',
    fill: 'forwards'
}
const forwardProgress = progressFor(sharedAnimationTiming);

const sharedAnimationTimingReverse = {
    duration: 1000,
    direction: 'reverse',
    easing: 'cubic-bezier(0.8, 0, 0.8, 0.8)',
    fill: 'forwards'
}
const reverseProgress = progressFor(sharedAnimationTimingReverse);

const tracks = new Map();
let frame = 0;

const pump = (now) => {
    for (const [key, track] of [...tracks]) {
        const elapsed = Math.min(sharedAnimationTiming.duration, Math.max(0, now - track.started));
        track.render(track.progress(elapsed));
        if (elapsed < sharedAnimationTiming.duration) { continue; }
        tracks.delete(key);
        track.done?.();
    }
    frame = tracks.size ? requestAnimationFrame(pump) : 0;
};

const play = (key, reverse, render, done) => {
    tracks.delete(key);
    const track = {
        started: performance.now(),
        progress: reverse ? reverseProgress : forwardProgress,
        render,
        done
    };
    tracks.set(key, track);
    render(track.progress(0));
    if (!frame) {
        frame = requestAnimationFrame(pump);
    }
};

const fade = (element, show) => {
    if ((element.dataset.isShown === 'true') === show) { return; }

    element.dataset.isShown = show ? 'true' : 'false';
    play(element, !show, (t) => {
        element.style.opacity = t;
    });
};

// App Preview Slide

const appPreviewSlideRatio = '30%';
const appPreviewSlideMargin = '3%';

const wrapperShift = reduceMotion
    ? '-100% + 30% - 20px'
    : `(-100% + ${appPreviewSlideRatio}) - ${appPreviewSlideMargin}`;

const wrapperTransform = (t) => {
    if (reduceMotion) {
        return t < 0.5 ? 'translateX(0)' : `translateX(calc(${wrapperShift}))`;
    }
    if (t <= 0) { return 'translateX(0)'; }
    if (t >= 1) { return `translateX(calc(${wrapperShift}))`; }
    return `translateX(calc((${wrapperShift}) * ${t}))`;
};

const imageTransform = (t) => {
    if (reduceMotion) {
        return t < 0.5 ? 'translateX(50%)' : 'translateX(50cqw)';
    }
    if (t <= 0) { return 'translateX(50%)'; }
    if (t >= 1) { return 'translateX(50cqw)'; }
    return `translateX(calc(50% * ${1 - t} + 50cqw * ${t}))`;
};

let slidedAppPreview = false;

const slideTo = (slid) => {
    play('slide', !slid, (t) => {
        appPreviewWrapper.style.transform = wrapperTransform(t);
        if (reduceMotion) {
            appPreviewWrapper.style.opacity = Math.abs(t - 0.5) * 2;
        }
        const transform = imageTransform(t);
        Object.values(appPreviews).forEach((element) => {
            element.style.transform = transform;
        });
    }, () => {
        if (reduceMotion) {
            appPreviewWrapper.style.opacity = '';
        }
    });
};

const slideAppPreview = () => {
    if (slidedAppPreview) { return; }
    slideTo(true);
    slidedAppPreview = true;
}

const unslideAppPreview = () => {
    if (!slidedAppPreview) { return; }
    slideTo(false);
    slidedAppPreview = false;
}

const showApp = (introElement, previewElement) => {
    Object.values(appIntros).forEach((element) => {
        fade(element, element === introElement);
    });
    Object.values(appPreviews).forEach((element) => {
        fade(element, element === previewElement);
    });
}

// Initialize Styles

appPreviewMain.classList.remove('hidden');

Object.values(appIntros).forEach((element) => {
    element.style.opacity = 0;
});

Object.values(appPreviews).forEach((element) => {
    element.style.opacity = 0;
});

document.querySelectorAll('[data-script-class]').forEach((element) => {
    const className = element.dataset.scriptClass;
    element.classList.add(className);
});

document.querySelectorAll('[data-script-style]').forEach((element) => {
    const style = element.dataset.scriptStyle;
    element.style.cssText += style;
});

[appIntros.sidesearch, appIntros.cbnote].forEach((element) => {
    element.style.paddingInlineStart = `calc(${appPreviewSlideRatio} + ${appPreviewSlideMargin})`;
});

// Animation Triggers
// rootMargin tops have an additional -5%

// Show Deflector
const observerShowDeflector = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            showApp(appIntros.deflector, appPreviews.deflector);
            unslideAppPreview();
        }
    });
}, {
    rootMargin: `-7% 0px -50% 0px`,
    threshold: 0
});
observerShowDeflector.observe(appIntros.deflector);

// Show Side Search
const observerShowSidesearch = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            showApp(appIntros.sidesearch, appPreviews.sidesearch);
            slideAppPreview();
        }
    });
}, {
    rootMargin: `-30% 0px -48% 0px`,
    threshold: 0
});
observerShowSidesearch.observe(appIntros.sidesearch);

// Show CBNote
const observerShowCbnote = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            showApp(appIntros.cbnote, appPreviews.cbnote);
            slideAppPreview();
        }
    });
}, {
    rootMargin: `-2% 0px -40% 0px`,
    threshold: 0
});
observerShowCbnote.observe(appIntros.cbnote);

// Show Alare
const observerShowAlare = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            showApp(appIntros.alare, appPreviews.alare);
            unslideAppPreview();
        }
    });
}, {
    rootMargin: `0% 0px 0% 0px`,
    threshold: 0
});
observerShowAlare.observe(appIntros.alare);


// --- Fade-In Animations ---


const fadeInClassElements = document.querySelectorAll('.fadein');

const observerShowNormalFade = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            play(entry.target, false, (t) => {
                entry.target.style.opacity = t;
            });
            observerShowNormalFade.unobserve(entry.target);
        }
    });
}, {
    rootMargin: `0% 0px -15% 0px`,
    threshold: 0
});

fadeInClassElements.forEach((element) => {
    element.style.opacity = 0;
    observerShowNormalFade.observe(element);
});

})();
