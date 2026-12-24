(() => {
    const searchInput = document.getElementById("page-search");
    const cards = Array.from(document.querySelectorAll(".page-card"));
    const resultCount = document.getElementById("result-count");
    const emptyState = document.getElementById("empty-state");

    if (!searchInput || !resultCount || !emptyState) return;

    const filterPages = () => {
        const query = searchInput.value.trim().toLocaleLowerCase();
        let visibleCount = 0;

        cards.forEach((card) => {
            const searchableText = `${card.textContent} ${card.dataset.search || ""}`.toLocaleLowerCase();
            const isVisible = searchableText.includes(query);
            card.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
        });

        resultCount.textContent = String(visibleCount);
        emptyState.hidden = visibleCount !== 0;
    };

    searchInput.addEventListener("input", filterPages);
})();
