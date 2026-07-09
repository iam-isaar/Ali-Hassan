const path = require("path");
const { buildFixture } = require("./fixture");

const SCRIPT_PATH = path.resolve(__dirname, "../script.js");

/**
 * Injects the fixture into the DOM and (re)loads script.js so it binds to the
 * freshly created elements. script.js has no exports; it wires everything up
 * as side effects at load time, so we require it inside isolateModules after
 * the DOM is in place.
 */
function loadScript(options) {
    document.body.innerHTML = buildFixture(options);
    window.__setScrollY(0);
    jest.isolateModules(() => {
        require(SCRIPT_PATH);
    });
}

function scrollTo(y) {
    window.__setScrollY(y);
    window.dispatchEvent(new Event("scroll"));
}

describe("script.js", () => {
    beforeEach(() => {
        window.__setScrollY(0);
    });

    describe("mobile navigation toggle", () => {
        test("clicking the menu button toggles the .active class on nav", () => {
            loadScript();
            const menuBtn = document.querySelector(".menu-btn");
            const nav = document.querySelector("nav");

            expect(nav.classList.contains("active")).toBe(false);

            menuBtn.dispatchEvent(new Event("click"));
            expect(nav.classList.contains("active")).toBe(true);

            menuBtn.dispatchEvent(new Event("click"));
            expect(nav.classList.contains("active")).toBe(false);
        });

        test("clicking a nav link closes (removes .active from) the nav", () => {
            loadScript();
            const nav = document.querySelector("nav");
            nav.classList.add("active");

            document.querySelector("nav a").dispatchEvent(new Event("click"));
            expect(nav.classList.contains("active")).toBe(false);
        });
    });

    describe("sticky header", () => {
        test("adds .sticky when scrolled past 80px and removes it above", () => {
            loadScript();
            const header = document.querySelector("header");

            scrollTo(100);
            expect(header.classList.contains("sticky")).toBe(true);

            scrollTo(50);
            expect(header.classList.contains("sticky")).toBe(false);
        });

        test("does not add .sticky at exactly the 80px threshold", () => {
            loadScript();
            const header = document.querySelector("header");

            scrollTo(80);
            expect(header.classList.contains("sticky")).toBe(false);
        });
    });

    describe("scroll-to-top button", () => {
        test("creates a #scrollTop button appended to the body", () => {
            loadScript();
            const btn = document.getElementById("scrollTop");
            expect(btn).not.toBeNull();
            expect(btn.tagName).toBe("BUTTON");
            expect(btn.parentElement).toBe(document.body);
        });

        test("is shown after 400px of scroll and hidden below", () => {
            loadScript();
            const btn = document.getElementById("scrollTop");

            scrollTo(500);
            expect(btn.style.display).toBe("block");

            scrollTo(100);
            expect(btn.style.display).toBe("none");
        });

        test("clicking it scrolls smoothly to the top", () => {
            loadScript();
            const spy = jest.spyOn(window, "scrollTo");
            const btn = document.getElementById("scrollTop");

            btn.dispatchEvent(new Event("click"));

            expect(spy).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
            spy.mockRestore();
        });
    });

    describe("reveal animation", () => {
        test("adds .active to revealable elements on load", () => {
            loadScript();
            window.dispatchEvent(new Event("load"));

            document
                .querySelectorAll("section, .card, .skill-card, .timeline-item, .stat")
                .forEach((el) => {
                    expect(el.classList.contains("active")).toBe(true);
                });
        });

        test("adds .active to revealable elements on scroll", () => {
            loadScript();
            scrollTo(10);

            const first = document.querySelector(".card");
            expect(first.classList.contains("active")).toBe(true);
        });
    });

    describe("active navigation highlighting", () => {
        test("highlights the nav link matching the current section on scroll", () => {
            loadScript();
            // Push every section below the fold, then bring #home to the top so
            // it is the only section that qualifies as "current" at scrollY=10.
            document.querySelectorAll("section").forEach((section) => {
                Object.defineProperty(section, "offsetTop", {
                    configurable: true,
                    value: section.id === "home" ? 0 : 2000,
                });
            });

            scrollTo(10);

            const homeLink = document.querySelector('nav ul li a[href="#home"]');
            expect(homeLink.classList.contains("active")).toBe(true);
        });
    });

    describe("animated counter", () => {
        test("counts numeric stats up to their target value", () => {
            loadScript();
            const stats = document.querySelector(".stats");
            Object.defineProperty(stats, "offsetTop", {
                configurable: true,
                value: 0,
            });

            scrollTo(600);

            const values = [...document.querySelectorAll(".stat h2")].map(
                (h) => h.innerText
            );
            // "3" is numeric and animates to its target; non-numeric stats
            // ("6+", "100%") are left as parsed integers by the counter.
            expect(values[0]).toBe("3");
        });

        test("only runs once (guarded by the started flag)", () => {
            loadScript();
            const stats = document.querySelector(".stats");
            Object.defineProperty(stats, "offsetTop", {
                configurable: true,
                value: 0,
            });

            scrollTo(600);
            const firstH2 = document.querySelector(".stat h2");
            firstH2.innerText = "SENTINEL";

            // A second qualifying scroll must not re-run the counter.
            scrollTo(700);
            expect(firstH2.innerText).toBe("SENTINEL");
        });
    });

    describe("footer year", () => {
        test("sets the copyright year to the current year", () => {
            loadScript();
            const year = new Date().getFullYear();
            const footerLine = document.querySelector("footer p:last-child");
            expect(footerLine.innerHTML).toBe(`© ${year} All Rights Reserved.`);
        });
    });

    describe("contact form", () => {
        test("prevents default, alerts, and resets on submit", () => {
            window.alert = jest.fn();
            loadScript({ withForm: true });

            const form = document.querySelector("form");
            const resetSpy = jest.spyOn(form, "reset");
            const submitEvent = new Event("submit", { cancelable: true });

            form.dispatchEvent(submitEvent);

            expect(submitEvent.defaultPrevented).toBe(true);
            expect(window.alert).toHaveBeenCalledWith(
                "Thank you! Your message has been received."
            );
            expect(resetSpy).toHaveBeenCalled();
        });

        test("does nothing when no form is present", () => {
            expect(() => loadScript({ withForm: false })).not.toThrow();
            expect(document.querySelector("form")).toBeNull();
        });
    });

    describe("button hover effect", () => {
        test("lifts the button on mouseenter and resets on mouseleave", () => {
            loadScript();
            const btn = document.querySelector(".btn");

            btn.dispatchEvent(new Event("mouseenter"));
            expect(btn.style.transform).toBe("translateY(-3px)");

            btn.dispatchEvent(new Event("mouseleave"));
            expect(btn.style.transform).toBe("translateY(0px)");
        });
    });
});
