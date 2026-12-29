# Interactive CV

Faraz Kabir Khan's standalone CV covers AI research, web development, education, technical skills, and three publications on IEEE Xplore. It began as the CV page of a university course assignment.

[View the full-page screenshot](docs/cv.png)

## Open the CV

Download or clone the repository, keep the folders together, and open [index.html](index.html) in a browser. No package installation, build step, or local server is required.

- Use the navigation links to jump between sections.
- Select a role in **Experience** to expand or collapse its responsibilities.
- Select **Print CV** to print or save a PDF. The print layout expands all roles and omits the portrait and navigation. Turn off browser headers and footers to keep the local file path out of the PDF.

The CV text, portrait, and skill icons work offline. The browser uses a system font if it cannot load Poppins from Google Fonts. Opening the publication links requires an internet connection.

## Update the page

| File | Contents |
| --- | --- |
| [index.html](index.html) | Biography, education, experience, skills, and publication links |
| [css/style.css](css/style.css) | Responsive layout, colors, typography, and print styles |
| [js/cv.js](js/cv.js) | Print button and restoration of expanded roles after printing |
| [images/](images/) | Portrait and local [Devicon](https://devicon.dev/) skill icons |

## Preview

![Full CV with biography, timelines, skills and publications](docs/cv.png)
