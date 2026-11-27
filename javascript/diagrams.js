(async () => {
    const diagrams = [...document.querySelectorAll('.mermaid')];
    if (!diagrams.length) return;
    const originals = diagrams.map(element => element.textContent);
    try {
        const mermaid = window.mermaid;
        mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'default', fontFamily: 'Arial, sans-serif', layout: 'dagre' });
        await mermaid.run({ nodes: diagrams });
    } catch (error) {
        console.error("Mermaid rendering failed:", error);
        diagrams.forEach((element, index) => { element.textContent = originals[index]; });
    }
})();
