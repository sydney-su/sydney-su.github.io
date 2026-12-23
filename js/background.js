/* Faint field of digits behind every page. Decorative only. */
(() => {
    const CELL_W = 20;
    const CELL_H = 26;
    const MAX_ALPHA = 0.16;

    const canvas = document.createElement('canvas');
    canvas.className = 'digit-field';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let cols = 0;
    let rows = 0;
    let width = 0;
    let height = 0;

    // Overlapping waves give drifts of denser and emptier digits.
    const density = (c, r) => {
        const wave = Math.sin(c * 0.17 + r * 0.09) + Math.sin(r * 0.23 - c * 0.07) + Math.sin((c + r) * 0.05);
        return Math.max(0, (wave + 1.2) / 4.2);
    };

    const drawCell = (c, r, lit) => {
        const x = c * CELL_W;
        const y = r * CELL_H;
        ctx.clearRect(x, y, CELL_W, CELL_H);
        const alpha = density(c, r) * MAX_ALPHA;
        if (alpha < 0.015) return;
        ctx.fillStyle = `rgba(52, 211, 153, ${lit ? alpha * 2 : alpha})`;
        ctx.fillText(Math.floor(Math.random() * 10), x + CELL_W / 2, y + CELL_H / 2);
    };

    const draw = () => {
        const scale = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * scale;
        canvas.height = height * scale;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.scale(scale, scale);
        ctx.font = '12px "JetBrains Mono", ui-monospace, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        cols = Math.ceil(width / CELL_W);
        rows = Math.ceil(height / CELL_H);
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) drawCell(c, r, false);
        }
    };

    draw();

    // Ignore the small height changes mobile browsers fire while scrolling.
    window.addEventListener('resize', () => {
        if (window.innerWidth !== width || window.innerHeight > height) draw();
    });

    setInterval(() => {
        if (document.hidden || reduceMotion.matches) return;
        const changes = Math.ceil((cols * rows) / 300);
        for (let i = 0; i < changes; i++) {
            drawCell(Math.floor(Math.random() * cols), Math.floor(Math.random() * rows), Math.random() < 0.3);
        }
    }, 180);
})();
