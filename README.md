# Simple Portfolio

Faraz Kabir Khan's standalone CV covers AI research, web development, education, technical skills, and three publications on IEEE Xplore. It began as the CV page of a university course assignment.

[View the full-page screenshot](docs/cv.png)

## Open the portfolio

Download or clone the repository, keep the folders together, and open [index.html](index.html) in a browser. No package installation, build step, or local server is required.

- Use the navigation links to jump between sections. As you scroll, the current section is underlined in green.
- Select a role in **Experience** to expand or collapse its responsibilities.
- Select **New Quote** to load another quotation.
- Select **Print CV** under **Contact** to print or save a PDF. The print layout expands all roles, includes the contact links, and omits the portrait, navigation, and quote. Turn off browser headers and footers to keep the local file path out of the PDF.

The portrait and skill icons are stored locally. Connect to the internet for the original layout, fonts, and interactive features. The page loads Bootstrap, Poppins, AOS, and jQuery from external hosts and fetches quotes from [DummyJSON](https://dummyjson.com/quotes/random).

## Update the page

| File | Contents |
| --- | --- |
| [index.html](index.html) | Biography, education, experience, skills, publications, and contact links |
| [css/style.css](css/style.css) | Responsive layout, colors, typography, and scrolling skill rows |
| [css/print.css](css/print.css) | Print and PDF layout |
| [js/cv.js](js/cv.js) | Quote refresh, mobile navigation, print button, and current copyright year |
| [js/reveal.js](js/reveal.js) | Scroll animations |
| [images/](images/) | Portrait and local [Devicon](https://devicon.dev/) skill icons |

## Preview

![Full CV with biography, timelines, skills and publications](docs/cv.png)
