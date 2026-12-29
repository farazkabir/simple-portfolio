document.getElementById("copyright-year").textContent = new Date().getFullYear();
document.getElementById("print").addEventListener("click", () => window.print());

const menu = document.getElementById("navbarNav");
menu.addEventListener("click", event => {
    if (event.target.closest("a") && menu.classList.contains("show")) {
        window.bootstrap?.Collapse.getInstance(menu)?.hide();
    }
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
