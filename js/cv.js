const printButton = document.querySelector('#print');
printButton.hidden = false;
printButton.addEventListener('click', () => window.print());

// Reveal all roles for printing, then restore the reader's previous selection.
const collapsedRoles = new Set();
window.addEventListener('beforeprint', () => {
    for (const role of document.querySelectorAll('details:not([open])')) {
        collapsedRoles.add(role);
        role.open = true;
    }
});
window.addEventListener('afterprint', () => {
    for (const role of collapsedRoles) role.open = false;
    collapsedRoles.clear();
});
