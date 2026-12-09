---
title: 07.04 Sewing Mitred Fabric Tubes
date: 2026-03-16T09:00:00-04:00
lastmod: 2026-12-09T06:13:14-05:00
---

Join a branch tube to the side of a main tube of equal or larger diameter. The calculator drafts the branch and a main tube wrap with 1 inch of finished fabric above and below the opening.

<style>
.pattern-calculator {
    --pc-ink: #203039;
    --pc-muted: #4c5f63;
    --pc-accent: #1c5b54;
    --pc-edge: #cbd7d2;
    --pc-paper: #fffef9;
    container-type: inline-size;
    box-sizing: border-box;
    color: var(--pc-ink);
    background: #f6f8f5;
    border: 1px solid var(--pc-edge);
    border-radius: 12px;
    margin: 1.5rem 0;
    width: 100%;
    text-align: start;
    line-height: 1.45;
}

.pattern-calculator *, .pattern-calculator *::before, .pattern-calculator *::after {
    box-sizing: border-box;
}

.pattern-calculator [hidden] {
    display: none !important;
}

.pattern-calculator .pc-header {
    padding: 1rem clamp(1rem, 3.5cqi, 1.65rem);
    background: #193b39;
    border-radius: 11px 11px 0 0;
}

.pattern-calculator .pc-header h2 {
    color: #fffef9;
    margin: 0;
    padding: 0;
    border: 0;
    font-size: clamp(1.22rem, 3.1cqi, 1.6rem);
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.025em;
}

.pattern-calculator .pc-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "controls" "drawing" "actions";
}

.pattern-calculator .pc-controls, .pattern-calculator .pc-drawing, .pattern-calculator .pc-actions {
    min-width: 0;
    padding: clamp(0.85rem, 3.5cqi, 1.65rem);
}

.pattern-calculator .pc-controls {
    grid-area: controls;
    background: #fff;
}

.pattern-calculator .pc-drawing {
    grid-area: drawing;
    border-top: 1px solid var(--pc-edge);
}

.pattern-calculator .pc-actions {
    grid-area: actions;
    background: #fff;
    border-top: 1px solid var(--pc-edge);
    border-radius: 0 0 11px 11px;
}

@container (min-width: 640px) {
    .pattern-calculator .pc-grid {
        grid-template-columns: minmax(15rem, 0.9fr) minmax(0, 1.55fr);
        grid-template-rows: auto 1fr;
        grid-template-areas: "controls drawing" "actions drawing";
    }

    .pattern-calculator .pc-controls {
        padding-bottom: 0;
    }

    .pattern-calculator .pc-drawing {
        border-top: 0;
        border-inline-start: 1px solid var(--pc-edge);
    }

    .pattern-calculator .pc-actions {
        padding-top: .4rem;
        border-top: 0;
        border-radius: 0 0 0 11px;
    }
}

.pattern-calculator .pc-section-heading {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.15rem 0.65rem;
    margin: 0 0 0.75rem;
}

.pattern-calculator .pc-section-heading h3 {
    color: var(--pc-ink);
    margin: 0;
    padding: 0;
    border: 0;
    font-size: 1rem;
    font-weight: 700;
    line-height: 1.3;
}

.pattern-calculator .pc-note {
    color: var(--pc-muted);
    font-size: 0.8125rem;
    line-height: 1.45;
}

.pattern-calculator .pc-field, .pattern-calculator .pc-conditional {
    margin: 0 0 0.65rem;
}

.pattern-calculator .pc-conditional {
    padding-inline-start: 0.65rem;
    border-inline-start: 2px solid var(--pc-edge);
}

.pattern-calculator .pc-field label {
    display: block;
    margin: 0 0 0.25rem;
    color: var(--pc-ink);
    font-size: 0.875rem;
    font-weight: 650;
    line-height: 1.3;
}

.pattern-calculator .pc-field input, .pattern-calculator .pc-field select {
    display: block;
    width: 100%;
    min-width: 0;
    min-height: 44px;
    background-color: #fff;
    color: var(--pc-ink);
    color-scheme: light;
    border: 1px solid #899e97;
    border-radius: 6px;
    padding: 0.45rem 0.6rem;
    font: inherit;
    font-size: 1rem;
    line-height: 1.25;
}

.pattern-calculator .pc-field .pc-note {
    display: block;
    margin: 0.2rem 0 0;
}

.pattern-calculator .pc-field [aria-invalid="true"] {
    border-color: #9a3325;
}

.pattern-calculator :is(input, select, button):focus-visible {
    outline: 2px solid var(--pc-accent);
    outline-offset: 2px;
}

.pattern-calculator .pc-results {
    background: #eef4f0;
    border-radius: 6px;
    padding: 0.45rem 0.7rem;
    margin: 0 0 0.75rem;
    font-size: 0.8125rem;
}

.pattern-calculator .pc-results > div {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    column-gap: 0.65rem;
    padding: 0.28rem 0;
}

.pattern-calculator .pc-results > div + div {
    border-top: 1px solid #d3dfd8;
}

.pattern-calculator .pc-results :is(dt, dd) {
    color: var(--pc-ink);
    margin: 0;
}

.pattern-calculator .pc-results dt {
    font-weight: 500;
}

.pattern-calculator .pc-results dd {
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
}

.pattern-calculator .pc-error {
    margin: 1rem 0 0.75rem;
    padding: 0.6rem 0.7rem;
    border-radius: 6px;
    color: #872c23;
    background: #fff0eb;
    font-size: 0.875rem;
}

.pattern-calculator .pc-download {
    display: block;
    width: 100%;
    min-height: 46px;
    color: #fff;
    background: var(--pc-accent);
    border: 1px solid var(--pc-accent);
    border-radius: 6px;
    padding: 0.6rem 0.7rem;
    font: inherit;
    font-size: 0.9375rem;
    font-weight: 700;
    cursor: pointer;
}

.pattern-calculator .pc-download:hover:not(:disabled) {
    background: #124940;
}

.pattern-calculator .pc-download:disabled {
    color: #475856;
    background: #e4ebe7;
    border-color: var(--pc-edge);
    cursor: default;
}

.pattern-calculator .pc-print-note {
    margin: 0.55rem 0 0;
}

.pattern-calculator .pc-preview {
    display: grid;
    place-items: center;
    min-height: 10rem;
    padding: clamp(0.35rem, 2cqi, 0.9rem);
    border: 1px solid var(--pc-edge);
    border-radius: 8px;
    background-color: var(--pc-paper);
    background-image: linear-gradient(#e8ece4 1px, transparent 1px),
                      linear-gradient(90deg, #e8ece4 1px, transparent 1px);
    background-size: 20px 20px;
    overflow: hidden;
}

.pattern-calculator .pc-preview svg {
    display: block;
    width: 100%;
    max-width: 100%;
    height: auto;
    max-height: min(64vh, 560px);
    margin: 0;
    overflow: hidden;
}

.pattern-calculator .pc-preview [data-line] {
    vector-effect: non-scaling-stroke;
    stroke-width: 1.4px;
}

.pattern-calculator .pc-preview [data-line="stitch"] {
    stroke-dasharray: 4px 3px;
    stroke-width: 1.2px;
}

.pattern-calculator .pc-preview [data-label] {
    font-size: var(--pc-label-size, 0.22px);
}

.pattern-calculator .pc-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem 1rem;
    margin: 0.65rem 0 0;
    padding: 0;
    list-style: none;
}

.pattern-calculator .pc-legend li {
    display: flex;
    align-items: center;
    gap: 0.38rem;
    margin: 0;
    padding: 0;
    list-style: none;
}

.pattern-calculator .pc-legend li::before {
    content: "";
    width: 1.1rem;
    border-top: 2px solid #23403f;
}

.pattern-calculator .pc-legend .pc-stitch::before {
    border-top-style: dashed;
    border-top-color: #4e7169;
}

.pattern-calculator .pc-legend .pc-marks::before {
    width: 0.6rem;
    border-top-color: #a24529;
}

.pattern-calculator .pc-error:empty {
    margin: 0;
    padding: 0;
}

.pattern-calculator .pc-empty {
    margin-top: 0;
    min-height: 10rem;
    padding: 1rem;
    border: 1px dashed var(--pc-edge);
    border-radius: 8px;
}
</style>

<section id="mitre-calculator" class="pattern-calculator" aria-labelledby="mitre-title">
    <header class="pc-header">
        <h2 id="mitre-title">Mitred tube pattern calculator</h2>
    </header>
    <div class="pc-grid">
        <div class="pc-controls" role="group" aria-labelledby="mitre-measurements">
            <div class="pc-section-heading">
                <h3 id="mitre-measurements">Measurements</h3>
                <span class="pc-note">Lengths in inches</span>
            </div>
            <div class="pc-field">
                <label for="mitre-branchDiameter">Finished branch tube diameter</label>
                <input id="mitre-branchDiameter" data-field="branchDiameter" type="number" value="4" min="0" step="any" inputmode="decimal">
            </div>
            <div class="pc-field">
                <label for="mitre-mainDiameter">Finished main tube diameter</label>
                <input id="mitre-mainDiameter" data-field="mainDiameter" type="number" value="6" min="0" step="any" inputmode="decimal">
            </div>
            <div class="pc-field">
                <label for="mitre-angle">Intersection angle (°)</label>
                <input id="mitre-angle" data-field="angle" type="number" value="90" min="10" max="90" step="any" inputmode="decimal" aria-describedby="mitre-angle-help">
                <span class="pc-note" id="mitre-angle-help">10° to 90°. Use 90° for a perpendicular T-joint.</span>
            </div>
            <div class="pc-field">
                <label for="mitre-length">Shortest finished branch length</label>
                <input id="mitre-length" data-field="length" type="number" value="5" min="0" step="any" inputmode="decimal" aria-describedby="mitre-length-help">
                <span class="pc-note" id="mitre-length-help">Measure from the free end to the closest point of the joint.</span>
            </div>
            <div class="pc-field">
                <label for="mitre-seam">Seam allowance</label>
                <input id="mitre-seam" data-field="seam" type="number" value="0.5" min="0" step="any" inputmode="decimal">
            </div>
            <p class="pc-error" id="mitre-error" data-error role="status"></p>
        </div>
        <div class="pc-drawing" role="group" aria-labelledby="mitre-preview-title">
            <div class="pc-section-heading">
                <h3 id="mitre-preview-title">Pattern preview</h3>
                <span class="pc-note">Scaled to fit</span>
            </div>
            <div class="pc-preview" data-preview hidden></div>
            <p class="pc-empty pc-note" data-empty hidden>Adjust the measurements to see the pattern.</p>
            <ul class="pc-legend pc-note" aria-label="Pattern legend" hidden>
                <li data-cut-key>Cut line</li>
                <li class="pc-stitch" data-stitch-key>Stitch line</li>
                <li class="pc-marks">Matching marks 1–4</li>
            </ul>
            <noscript>Enable JavaScript to calculate and download the pattern.</noscript>
        </div>
        <div class="pc-actions">
            <dl class="pc-results" data-results aria-label="Calculated dimensions" hidden></dl>
            <button class="pc-download" type="button" data-download disabled>Download full-size SVG</button>
            <p class="pc-note pc-print-note">Print at 100% and measure the 1-inch square. Tile large patterns across pages or use a wide-format printer.</p>
        </div>
    </div>
</section>

<script>
(() => {
    const root = document.getElementById('mitre-calculator');
    const fields = Object.fromEntries(
        Array.from(root.querySelectorAll('[data-field]'), field => [field.dataset.field, field])
    );
    const results = root.querySelector('[data-results]');
    const errorMessage = root.querySelector('[data-error]');
    const preview = root.querySelector('[data-preview]');
    const emptyPreview = root.querySelector('[data-empty]');
    const download = root.querySelector('[data-download]');
    const legend = root.querySelector('.pc-legend');
    const cutKey = legend.querySelector('[data-cut-key]');
    const stitchKey = legend.querySelector('[data-stitch-key]');
    const invalidSize = 'These dimensions are too extreme to draw. Check the measurements.';
    const line = {
        cut: 'data-line="cut" fill="none" stroke="#23403f" stroke-width=".018" stroke-linejoin="round"',
        stitch: 'data-line="stitch" fill="none" stroke="#4e7169" stroke-width=".012" stroke-dasharray=".10 .07"',
        mark: 'data-line="mark" fill="none" stroke="#a24529" stroke-width=".018" stroke-linecap="round"'
    };
    const textStyle = 'data-label="" fill="#263c3c" font-family="sans-serif" font-size=".22"';

    class MeasurementError extends Error {
        constructor(message, field) {
            super(message);
            this.field = field;
        }
    }

    function measurement(key, name, { zero = false, min = 0, max = Infinity } = {}) {
        const value = fields[key].valueAsNumber;
        if (!Number.isFinite(value) || (zero ? value < 0 : value <= 0)) {
            throw new MeasurementError(`${name} must be ${zero ? 'zero or greater' : 'greater than zero'}.`, key);
        }
        if (value < min || value > max) {
            throw new MeasurementError(`${name} must be between ${min}° and ${max}°.`, key);
        }
        return value;
    }

    function format(value) {
        return value >= 0.0005 && value < 1e9
            ? value.toLocaleString('en-US', { maximumFractionDigits: 3 })
            : (value === 0 ? '0' : value.toExponential(2));
    }

    const inches = value => `${format(value)} in`;
    const size = (w, h) => `${format(w)} × ${format(h)} in`;
    const xy = ({ x, y }) => `${x} ${y}`;
    const segment = (a, b) => `M ${xy(a)} L ${xy(b)} `;
    const rect = (x, y, w, h, style) =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${style}/>`;
    const path = (d, style) => `<path d="${d}" ${style}/>`;

    // Keep the print sheet and the responsive preview on the same SVG geometry.
    function sheet(description, rows) {
        const margin = .5;
        const gap = 1;
        const rowWidths = rows.map(row =>
            row.reduce((width, piece) => width + Math.max(piece.width, piece.title.length * .15), 0)
            + gap * (row.length - 1)
        );
        const width = Math.max(3.3, ...rowWidths) + 2 * margin;
        let y = 2.25;
        let content = rect(.5, .5, 1, 1, line.cut);
        content += `<text x="1.7" y="1.07" ${textStyle}>1 in scale check</text>`;

        rows.forEach((row, index) => {
            let x = (width - rowWidths[index]) / 2;
            for (const piece of row) {
                const slot = Math.max(piece.width, piece.title.length * .15);
                const left = x + (slot - piece.width) / 2;
                content += `<text x="${x + slot / 2}" y="${y - .32}" ${textStyle} text-anchor="middle" font-weight="700">${piece.title}</text>`;
                content += `<g transform="translate(${left} ${y})" data-piece="${piece.id}">${piece.content}</g>`;
                x += slot + gap;
            }
            y += Math.max(...row.map(piece => piece.height)) + 1;
        });

        const height = y - 1 + margin;
        if (![width, height].every(Number.isFinite) || /(?:NaN|Infinity)/.test(content)) {
            throw new MeasurementError(invalidSize);
        }

        return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}in" height="${height}in" viewBox="0 0 ${width} ${height}" role="img" aria-label="${description}"><title>${description}</title>${content}</svg>`;
    }

    function mount(calculate, filename) {
        let artwork = '';
        let invalidField;

        function fitLabels() {
            const svg = preview.querySelector('svg');
            if (!svg) return;
            const bounds = svg.getBoundingClientRect();
            const { width, height } = svg.viewBox.baseVal;
            const scale = Math.min(bounds.width / width, bounds.height / height);
            if (scale <= 0) return;
            // Shrink the labels again on oversized patterns to leave room for both pieces.
            const minimum = Math.min(10, 360 / width * scale);
            svg.style.setProperty('--pc-label-size', `${Math.max(.22, minimum / scale)}px`);
        }

        function update() {
            invalidField?.removeAttribute('aria-invalid');
            invalidField?.removeAttribute('aria-errormessage');
            invalidField = null;
            try {
                const { svg, dimensions } = calculate();
                artwork = svg;
                const items = dimensions.map(([label, value]) => {
                    const row = document.createElement('div');
                    const term = document.createElement('dt');
                    const detail = document.createElement('dd');
                    term.textContent = label;
                    detail.textContent = value;
                    row.append(term, detail);
                    return row;
                });
                results.replaceChildren(...items);
                if (errorMessage.textContent) errorMessage.textContent = '';
                results.hidden = false;
                preview.hidden = false;
                emptyPreview.hidden = true;
                legend.hidden = false;
                stitchKey.hidden = fields.seam.valueAsNumber === 0;
                cutKey.textContent = stitchKey.hidden ? 'Cut and stitch line' : 'Cut line';
                preview.innerHTML = artwork;
                fitLabels();
                download.disabled = false;
            } catch (error) {
                if (!(error instanceof MeasurementError)) throw error;
                artwork = '';
                preview.replaceChildren();
                preview.hidden = true;
                emptyPreview.hidden = false;
                legend.hidden = true;
                results.hidden = true;
                download.disabled = true;
                errorMessage.textContent = error.message;
                invalidField = fields[error.field];
                invalidField?.setAttribute('aria-invalid', 'true');
                invalidField?.setAttribute('aria-errormessage', errorMessage.id);
            }
        }

        for (const field of Object.values(fields)) {
            field.addEventListener(field.tagName === 'SELECT' ? 'change' : 'input', update);
        }
        download.addEventListener('click', () => {
            if (!artwork) return;
            const url = URL.createObjectURL(new Blob([artwork], { type: 'image/svg+xml;charset=utf-8' }));
            const link = document.createElement('a');
            link.href = url;
            link.download = filename;
            document.body.append(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(url), 30000);
        });

        if ('ResizeObserver' in window) new ResizeObserver(fitLabels).observe(preview);
        update();
    }

    const TAU = 2 * Math.PI;
    const samples = 720;

    function outline(points, style) {
        const coordinates = points.map(({ x, y }) => `${+x.toPrecision(13)} ${+y.toPrecision(13)}`);
        return path(`M ${coordinates.join(' L ')} Z`, style);
    }

    function intersections(branchRadius, mainRadius, angle, length) {
        const ratio = branchRadius / mainRadius;
        const sinAngle = Math.sin(angle);
        const cosAngle = Math.cos(angle);
        const step = TAU * branchRadius / samples;
        const branch = [];
        const opening = [];
        for (let i = 0; i < samples; i++) {
            const theta = TAU * i / samples;
            const sinTheta = Math.sin(theta);
            const transverse = ratio * sinTheta;
            const radial = Math.sqrt((1 - transverse) * (1 + transverse));
            // Distance from the crown of the main tube to this intersection.
            const recession = branchRadius * (ratio * sinTheta ** 2 / (1 + radial));

            // Measure back from a free end beyond the main tube. At theta = 0
            // the intersection is closest to that end, so its sewn length is L.
            branch.push({
                x: step * i,
                y: -length - (recession + branchRadius * (2 * cosAngle * Math.sin(theta / 2) ** 2)) / sinAngle
            });
            opening.push({
                x: mainRadius * Math.asin(transverse),
                y: (recession * cosAngle - branchRadius * Math.cos(theta)) / sinAngle
            });
        }
        return { branch, opening, step };
    }

    // The unrolled receiving opening is convex. Intersect the half-planes
    // moved inward by the seam allowance. Clipping drops collapsed corners.
    function insetOpening(opening, seam) {
        if (seam === 0) return opening;
        let inset = opening;
        for (let i = 0; i < opening.length && inset.length >= 3; i++) {
            const a = opening[i];
            const b = opening[(i + 1) % opening.length];
            const length = Math.hypot(b.x - a.x, b.y - a.y);
            const nx = (a.y - b.y) / length;
            const ny = (b.x - a.x) / length;
            const distance = p => nx * (p.x - a.x) + ny * (p.y - a.y) - seam;
            const clipped = [];
            let previous = inset.at(-1);
            let before = distance(previous);
            for (const point of inset) {
                const after = distance(point);
                if ((before >= 0) !== (after >= 0)) {
                    const t = before / (before - after);
                    clipped.push({
                        x: previous.x + t * (point.x - previous.x),
                        y: previous.y + t * (point.y - previous.y)
                    });
                }
                if (after >= 0) clipped.push(point);
                previous = point;
                before = after;
            }
            inset = clipped;
        }
        return inset;
    }

    // The branch edge is periodic through the longitudinal seam. Take the
    // upper boundary of its outward offset, including the round corners.
    function branchCutEdge(branch, width, step, seam) {
        if (seam === 0) return [...branch, { x: width, y: branch[0].y }];
        const yAt = index => branch[(index % samples + samples) % samples].y;

        function cutAt(x) {
            const first = Math.ceil((x - seam) / step);
            const last = Math.floor((x + seam) / step);
            let y = Infinity;
            for (let i = first - 1; i <= last; i++) {
                const left = i * step;
                const startY = yAt(i);
                const delta = Math.abs(x - left);
                // At a vertex, the outward offset follows a circle.
                if (delta <= seam) {
                    y = Math.min(y, startY - seam * Math.sqrt(1 - (delta / seam) ** 2));
                }

                // Along a segment, move its endpoints by the same normal.
                const dy = yAt(i + 1) - startY;
                const segmentLength = Math.hypot(step, dy);
                const offsetX = left + seam * (dy / segmentLength);
                const along = (x - offsetX) / step;
                if (along >= 0 && along <= 1) {
                    y = Math.min(y, startY - seam * (step / segmentLength) + dy * along);
                }
            }
            return { x, y };
        }

        const edge = [cutAt(-seam)];
        for (let i = Math.ceil(-seam / step); i <= samples + Math.floor(seam / step); i++) {
            const x = step * i;
            if (x > -seam && x < width + seam) edge.push(cutAt(x));
        }
        edge.push(cutAt(width + seam));
        return edge;
    }

    function matchMark(point, nx, ny, number, depth) {
        const end = { x: point.x + depth * nx, y: point.y + depth * ny };
        const x = end.x + .11 * nx;
        const y = end.y + .11 * ny;
        return path(segment(point, end), line.mark)
            + `<text x="${x}" y="${y}" ${textStyle} text-anchor="middle" dominant-baseline="central">${number}</text>`;
    }

    function branchPiece(branch, width, step, length, seam, guides) {
        const cut = branchCutEdge(branch, width, step, seam);
        const minY = Math.min(...cut.map(p => p.y));
        const left = -seam;
        const right = width + seam;
        let content = outline([...cut, { x: right, y: seam }, { x: left, y: seam }], line.cut);
        if (seam > 0) {
            content += outline([...branch, { x: width, y: branch[0].y }, { x: width, y: 0 }, { x: 0, y: 0 }], line.stitch);
        }
        guides.forEach((index, number) => {
            content += matchMark(branch[index], 0, 1, number + 1, Math.min(.18, length / 8));
        });
        return {
            id: 'branch', title: 'Branch tube', width: width + 2 * seam, height: seam - minY,
            content: `<g transform="translate(${seam} ${-minY})">${content}</g>`
        };
    }

    function receiverPiece(opening, cut, wrapWidth, holeHeight, seam, guides) {
        const border = 1;
        const cutWidth = wrapWidth + 2 * seam;
        const cutHeight = holeHeight + 2 * (border + seam);
        const cx = cutWidth / 2;
        const cy = border + seam - opening[0].y;
        let content = rect(0, 0, cutWidth, cutHeight, line.cut);
        if (seam > 0) content += rect(seam, seam, wrapWidth, holeHeight + 2 * border, line.stitch);

        let hole = outline(cut, line.cut);
        if (seam > 0) hole += outline(opening, line.stitch);
        guides.forEach((index, number) => {
            const a = opening[index - 1];
            const b = opening[index + 1];
            const length = Math.hypot(b.x - a.x, b.y - a.y);
            hole += matchMark(opening[index], (b.y - a.y) / length, (a.x - b.x) / length, number + 1, .18);
        });

        return {
            id: 'receiver', title: 'Main tube receiver', width: cutWidth, height: cutHeight,
            content: content + `<g transform="translate(${cx} ${cy})" data-opening="">${hole}</g>`
        };
    }

    function calculate() {
        const branchDiameter = measurement('branchDiameter', 'Branch tube diameter');
        const mainDiameter = measurement('mainDiameter', 'Main tube diameter');
        const angle = measurement('angle', 'Intersection angle', { min: 10, max: 90 });
        const length = measurement('length', 'Shortest branch length');
        const seam = measurement('seam', 'Seam allowance', { zero: true });
        if (branchDiameter > mainDiameter) {
            throw new MeasurementError('The branch tube diameter must be equal to or smaller than the main tube diameter.', 'branchDiameter');
        }

        const branchRadius = branchDiameter / 2;
        const mainRadius = mainDiameter / 2;
        const radians = angle * Math.PI / 180;
        const wrapWidth = Math.PI * mainDiameter;
        const openingWidth = 2 * mainRadius * Math.asin(branchRadius / mainRadius);
        const holeHeight = branchDiameter / Math.sin(radians);
        if (![wrapWidth, openingWidth, holeHeight].every(value => value > 0 && Number.isFinite(value))) {
            throw new MeasurementError(invalidSize);
        }

        function allowanceError() {
            return new MeasurementError('The allowance leaves no cut opening in the main tube. Reduce it or increase the branch diameter.', 'seam');
        }
        if (2 * seam >= Math.min(openingWidth, holeHeight)) throw allowanceError();
        const { branch, opening, step } = intersections(branchRadius, mainRadius, radians, length);
        if (!(step > 0)) throw new MeasurementError(invalidSize);
        const cut = insetOpening(opening, seam);
        if (cut.length < 3) throw allowanceError();

        const guides = [samples / 8, 3 * samples / 8, 5 * samples / 8, 7 * samples / 8];
        const wall = branchPiece(branch, step * samples, step, length, seam, guides);
        const wrap = receiverPiece(opening, cut, wrapWidth, holeHeight, seam, guides);

        return {
            svg: sheet('Mitred tube pattern with branch, main receiver, and a one-inch scale square', [[wall], [wrap]]),
            dimensions: [
                ['Branch cut size', size(wall.width, wall.height)],
                ['Main wrap cut size', size(wrap.width, wrap.height)],
                ['Opening stitch size', size(openingWidth, holeHeight)]
            ]
        };
    }

    mount(calculate, 'tube-templates.svg');
})();
</script>
