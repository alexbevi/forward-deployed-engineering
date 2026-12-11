// Keep native tables for wide screens and give stacked cells a visible label on phones.
for (const table of document.querySelectorAll("main table")) {
    const headers = Array.from(table.querySelectorAll("thead th"));
    if (headers.length < 3) continue;
    const labels = headers.map(header => {
        const text = header.textContent.trim().replace(/^file\.name$/, "title").replaceAll("_", " ");
        header.textContent = text.charAt(0).toUpperCase() + text.slice(1);
        return header.textContent;
    });
    for (const row of table.querySelectorAll("tbody tr")) {
        for (const cell of row.cells) {
            cell.dataset.label = labels[cell.cellIndex];
            if (!cell.textContent.trim()) cell.classList.add("empty-cell");
        }
    }
    table.classList.add("catalogue-table");
}
