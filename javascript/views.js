/* Reuse the existing Cloudflare Worker and its historical article keys. */
(() => {
    // Show totals everywhere; only production article opens increment them.
    const isProduction = ["luciobaiocchi.com", "www.luciobaiocchi.com"].includes(location.hostname);

    const endpoint = "https://views.luciobaiocchi1.workers.dev/views";

    document.querySelectorAll("[data-view-count]").forEach(async (element) => {
        const slug = element.dataset.viewCount;
        if (!/^[\w/-]{1,120}$/.test(slug)) return;

        try {
            const response = await fetch(`${endpoint}?slug=${encodeURIComponent(slug)}`, {
                method: isProduction && element.hasAttribute("data-record-view") ? "POST" : "GET",
                cache: "no-store",
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: AbortSignal.timeout(8000),
            });
            if (!response.ok) return;

            const { views } = await response.json();
            if (!Number.isSafeInteger(views) || views < 0) return;

            element.textContent = `${views.toLocaleString("en-US")} views`;
            element.hidden = false;
        } catch {
            // Reading the article never depends on the counter being available.
        }
    });
})();
