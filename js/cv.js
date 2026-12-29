document.getElementById("copyright-year").textContent = new Date().getFullYear();
document.getElementById("print").addEventListener("click", () => window.print());

const menu = document.getElementById("navbarNav");
const navbar = menu.closest("nav");
const topLink = menu.querySelector('a[href="#top"]');
const sections = Array.from(document.querySelectorAll("main section[id]"), section => ({
    section,
    link: menu.querySelector(`a[href="#${section.id}"]`)
})).filter(item => item.link);

// Layout offsets ignore temporary transforms from the scroll animations.
function sectionTop(element) {
    let top = 0;
    for (let node = element; node; node = node.offsetParent) top += node.offsetTop;
    return top;
}

let activeLink = topLink;
function updateScrollspy() {
    const marker = window.scrollY + navbar.offsetHeight + Math.min(window.innerHeight * 0.2, 180);
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let current = topLink;
    for (const { section, link } of sections) {
        if (sectionTop(section) <= marker || atBottom) current = link;
    }
    if (current === activeLink) return;
    activeLink.classList.remove("active");
    activeLink.removeAttribute("aria-current");
    current.classList.add("active");
    current.setAttribute("aria-current", "location");
    activeLink = current;
}

window.addEventListener("scroll", updateScrollspy, { passive: true });
window.addEventListener("resize", updateScrollspy);
window.addEventListener("pageshow", updateScrollspy);
new ResizeObserver(updateScrollspy).observe(document.body);
updateScrollspy();

menu.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !menu.classList.contains("show") || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const collapse = window.bootstrap?.Collapse.getInstance(menu);
    if (!collapse) return;

    // The expanded mobile menu changes the position of every section below it.
    event.preventDefault();
    menu.addEventListener("hidden.bs.collapse", () => {
        if (location.hash === link.hash) {
            document.querySelector(link.hash).scrollIntoView();
        } else {
            location.hash = link.hash;
        }
    }, { once: true });
    collapse.hide();
});

$(function () {
    const quoteText = $("#quote-text");
    const quoteAuthor = $("#quote-author");
    const newQuoteBtn = $("#new-quote-btn");

    const setLoadingState = (isLoading) => {
        newQuoteBtn.prop("disabled", isLoading);
        newQuoteBtn.text(isLoading ? "Loading..." : "New Quote");
    };

    const cleanText = value => String(value).replace(/\s*\u2014\s*/g, " - ");

    const renderQuote = (quote, author) => {
        quoteText.text(`"${cleanText(quote)}"`);
        quoteAuthor.text(`- ${cleanText(author || "Unknown")}`);
    };

    const renderError = () => {
        quoteText.text("Could not load a quote right now.");
        quoteAuthor.text("- Please try again");
    };

    const fetchRandomQuote = () => {
        setLoadingState(true);
        // Lightweight public endpoint used for random quote refreshes.
        $.ajax({
            url: "https://dummyjson.com/quotes/random",
            method: "GET",
            dataType: "json",
            timeout: 8000,
        })
            .done((response) => {
                if (response && response.quote) {
                    renderQuote(response.quote, response.author);
                } else {
                    renderError();
                }
            })
            .fail(() => {
                renderError();
            })
            .always(() => {
                setLoadingState(false);
            });
    };

    newQuoteBtn.on("click", fetchRandomQuote);
    fetchRandomQuote();
});
