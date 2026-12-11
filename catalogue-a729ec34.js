// The complete, grouped reading list remains usable offline and without scripting.
const sourceBrowser = document.querySelector("#source-browser");
if (sourceBrowser) {
    const entries = Array.from(sourceBrowser.querySelectorAll("article"));
    const groups = Array.from(sourceBrowser.querySelectorAll("section"));
    const form = document.createElement("form");
    form.className = "source-filters";
    form.setAttribute("role", "search");
    form.setAttribute("aria-label", "Filter sources");
    const field = (label, control) => {
        const wrapper = document.createElement("label");
        wrapper.append(label, control);
        form.append(wrapper);
        return control;
    };
    const query = field("Search sources", document.createElement("input"));
    query.type = "search";
    query.placeholder = "Author, title or topic";
    const select = (label, values) => {
        const choice = field(label, document.createElement("select"));
        choice.add(new Option("All", ""));
        for (const value of [...new Set(values)].filter(Boolean).sort()) {
            choice.add(new Option(value[0].toUpperCase() + value.slice(1), value));
        }
        return choice;
    };
    const collection = select("Collection", groups.map(group => group.dataset.collection));
    const kind = select("Source type", entries.map(item => item.dataset.kind));
    const basis = select("Evidence", entries.flatMap(item => item.dataset.evidence.split("|")));
    const status = select("Review status", entries.map(item => item.dataset.status));
    const clear = document.createElement("button");
    clear.type = "reset";
    clear.textContent = "Clear filters";
    const count = document.createElement("output");
    count.setAttribute("aria-live", "polite");
    form.append(clear, count);
    sourceBrowser.before(form);
    const index = entries.map(item => item.textContent.toLowerCase());
    function update() {
        const terms = query.value.trim().toLowerCase().split(/\s+/);
        let found = 0;
        entries.forEach((item, i) => {
            item.hidden = !terms.every(term => index[i].includes(term))
                || !!(collection.value && item.parentElement.dataset.collection !== collection.value)
                || !!(kind.value && item.dataset.kind !== kind.value)
                || !!(basis.value && !item.dataset.evidence.split("|").includes(basis.value))
                || !!(status.value && item.dataset.status !== status.value);
            if (!item.hidden) found++;
        });
        for (const group of groups) group.hidden = !group.querySelector("article:not([hidden])");
        count.textContent = found ? `${found} of ${entries.length} sources` : "No matches. Clear a filter or try another term.";
    }
    form.addEventListener("input", update);
    form.addEventListener("submit", event => event.preventDefault());
    form.addEventListener("reset", () => requestAnimationFrame(update));
    update();
}
