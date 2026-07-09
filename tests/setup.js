/* Global test environment polyfills for the jsdom-based test suite.
   These run before each test file (Jest `setupFiles`). */

// jsdom does not implement scrolling; provide a no-op so script.js can call it.
window.scrollTo = function () {};

// jsdom does not implement requestAnimationFrame in a useful way for tests.
// Run the callback synchronously so counter animations settle immediately.
window.requestAnimationFrame = function (cb) {
    cb();
    return 0;
};
window.cancelAnimationFrame = function () {};

// Allow tests to control the reported vertical scroll offset.
let scrollYValue = 0;
Object.defineProperty(window, "scrollY", {
    configurable: true,
    get: () => scrollYValue,
});
window.__setScrollY = function (value) {
    scrollYValue = value;
};

// jsdom does not implement innerText; script.js reads/writes it. Mirror it to
// textContent so the counter logic behaves as it would in a real browser.
if (!Object.getOwnPropertyDescriptor(HTMLElement.prototype, "innerText")) {
    Object.defineProperty(HTMLElement.prototype, "innerText", {
        configurable: true,
        get() {
            return this.textContent;
        },
        set(value) {
            this.textContent = value;
        },
    });
}
