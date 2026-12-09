---
title: 07.03 Sewing Cones to Receiving Holes
date: 2026-03-16T09:00:00-04:00
lastmod: 2026-12-09T06:13:14-05:00
---

Use the finished, sewn diameters and vertical height to make a cone or truncated cone pattern. A cap’s cut circle is larger than its stitch circle. A receiving hole’s cut circle is smaller. Square sizes are the **cut dimensions** of the receiving panels.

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

<section id="cone-calculator" class="pattern-calculator" aria-labelledby="cone-title">
    <header class="pc-header">
        <h2 id="cone-title">Cone pattern calculator</h2>
    </header>
    <div class="pc-grid">
        <div class="pc-controls" role="group" aria-labelledby="cone-measurements">
            <div class="pc-section-heading">
                <h3 id="cone-measurements">Measurements</h3>
                <span class="pc-note">Lengths in inches</span>
            </div>
            <div class="pc-field">
                <label for="cone-type">Cone style</label>
                <select id="cone-type" data-field="type">
                    <option value="pointy">Pointed cone</option>
                    <option value="truncated">Truncated cone</option>
                </select>
            </div>
            <div class="pc-field">
                <label for="cone-baseDiameter">Finished base diameter</label>
                <input id="cone-baseDiameter" data-field="baseDiameter" type="number" value="10" min="0" step="any" inputmode="decimal">
            </div>
            <div class="pc-field">
                <label for="cone-baseStyle">Base piece</label>
                <select id="cone-baseStyle" data-field="baseStyle">
                    <option value="cap">Solid cap</option>
                    <option value="hole">Receiving hole in square panel</option>
                </select>
            </div>
            <div class="pc-conditional" data-panel="base" hidden>
                <div class="pc-field">
                    <label for="cone-basePanel">Base square panel cut size</label>
                    <input id="cone-basePanel" data-field="basePanel" type="number" value="12" min="0" step="any" inputmode="decimal">
                </div>
            </div>
            <div class="pc-conditional" data-panel="top" hidden>
                <div class="pc-field">
                    <label for="cone-topDiameter">Finished top diameter</label>
                    <input id="cone-topDiameter" data-field="topDiameter" type="number" value="4" min="0" step="any" inputmode="decimal">
                </div>
                <div class="pc-field">
                    <label for="cone-topStyle">Top piece</label>
                    <select id="cone-topStyle" data-field="topStyle">
                        <option value="cap">Solid cap</option>
                        <option value="hole">Receiving hole in square panel</option>
                    </select>
                </div>
                <div class="pc-conditional" data-panel="topReceiver" hidden>
                    <div class="pc-field">
                        <label for="cone-topPanel">Top square panel cut size</label>
                        <input id="cone-topPanel" data-field="topPanel" type="number" value="6" min="0" step="any" inputmode="decimal">
                    </div>
                </div>
            </div>
            <div class="pc-field">
                <label for="cone-height">Vertical height</label>
                <input id="cone-height" data-field="height" type="number" value="8" min="0" step="any" inputmode="decimal">
            </div>
            <div class="pc-field">
                <label for="cone-seam">Seam allowance</label>
                <input id="cone-seam" data-field="seam" type="number" value="0.5" min="0" step="any" inputmode="decimal">
            </div>
            <p class="pc-error" id="cone-error" data-error role="status"></p>
        </div>
        <div class="pc-drawing" role="group" aria-labelledby="cone-preview-title">
            <div class="pc-section-heading">
                <h3 id="cone-preview-title">Pattern preview</h3>
                <span class="pc-note">Scaled to fit</span>
            </div>
            <div class="pc-preview" data-preview hidden></div>
            <p class="pc-empty pc-note" data-empty hidden>Adjust the measurements to see the pattern.</p>
            <ul class="pc-legend pc-note" aria-label="Pattern legend" hidden>
                <li data-cut-key>Cut line</li>
                <li class="pc-stitch" data-stitch-key>Stitch line</li>
                <li class="pc-marks">Quarter marks</li>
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
    const root = document.getElementById('cone-calculator');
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

    const circle = (x, y, r, style) => `<circle cx="${x}" cy="${y}" r="${r}" ${style}/>`;
    const markDepth = (seam, limit) => Math.min(.125, seam > 0 ? seam / 2 : limit, limit);

    function roundEnd(id, name, diameter, seam, style, panelField) {
        const isHole = style === 'hole';
        const radius = diameter / 2;
        let width = diameter + 2 * seam;
        let cutRadius = radius + seam;
        if (isHole) {
            width = measurement(panelField, `${name} panel cut size`);
            if (width <= diameter) {
                throw new MeasurementError(`${name} panel cut size must exceed the finished diameter of ${inches(diameter)}.`, panelField);
            }
            if (seam >= radius) {
                throw new MeasurementError(`Reduce the seam allowance below ${inches(radius)} to leave a cut opening at ${name.toLowerCase()}.`, 'seam');
            }
            cutRadius = radius - seam;
        }

        const center = width / 2;
        const depth = markDepth(seam, radius / 4) * (isHole ? 1 : -1);
        const marks = [
            [{ x: center + cutRadius, y: center }, { x: center + cutRadius + depth, y: center }],
            [{ x: center, y: center + cutRadius }, { x: center, y: center + cutRadius + depth }],
            [{ x: center - cutRadius, y: center }, { x: center - cutRadius - depth, y: center }],
            [{ x: center, y: center - cutRadius }, { x: center, y: center - cutRadius - depth }]
        ];
        let content = isHole ? rect(0, 0, width, width, line.cut) : '';
        content += circle(center, center, cutRadius, line.cut);
        if (seam > 0) content += circle(center, center, radius, line.stitch);
        content += path(marks.map(([a, b]) => segment(a, b)).join(''), line.mark);
        return {
            id, width, height: width, content,
            title: `${name} ${isHole ? 'receiver' : 'cap'}`,
            dimension: [`${name} ${isHole ? 'hole' : 'cap'} cut diameter`, inches(2 * cutRadius)]
        };
    }

    // Coordinates are relative to the midpoint of the outer stitch arc.
    // This avoids subtracting large, nearly equal radii on a near-cylindrical cone.
    function arcPoint(radius, offset, angle) {
        return {
            x: radius * Math.sin(angle),
            y: offset - (2 * Math.sin(angle / 2) ** 2) * radius
        };
    }

    function arc(radius, offset, halfAngle, reverse = false) {
        const end = arcPoint(radius, offset, reverse ? -halfAngle : halfAngle);
        const sag = 2 * Math.sin(halfAngle / 2) ** 2 * radius;
        // Keep sub-micron arcs straight when the SVG renderer would lose their curvature.
        return sag < .000001 && halfAngle < Math.PI / 2
            ? `L ${xy(end)}`
            : `A ${radius} ${radius} 0 ${halfAngle > Math.PI / 2 ? 1 : 0} ${reverse ? 1 : 0} ${xy(end)}`;
    }

    function sector(outer, inner, slant, halfAngle, seam) {
        const cutOuter = outer + seam;
        const cutInner = inner - seam;
        if (inner && cutInner <= seam) {
            throw new MeasurementError('Reduce the seam allowance or increase the top diameter to keep the top edge of the cone wall open.', 'seam');
        }
        const outerCutAngle = halfAngle + Math.asin(seam / cutOuter);
        const innerCutAngle = inner ? halfAngle + Math.asin(seam / cutInner) : 0;
        if (outerCutAngle >= Math.PI || innerCutAngle >= Math.PI) {
            const message = seam > 0
                ? 'The cone wall overlaps at the side seam. Reduce the seam allowance or increase the vertical height.'
                : 'Increase the vertical height to leave room for the cone’s side seam.';
            throw new MeasurementError(message, 'height');
        }

        const tip = { x: 0, y: -outer - seam / Math.sin(halfAngle) };
        const outerEdge = arcPoint(cutOuter, seam, -outerCutAngle);
        const innerEdge = inner ? arcPoint(cutInner, -slant - seam, innerCutAngle) : tip;
        const minY = Math.min(outerEdge.y, innerEdge.y);
        const extent = Math.max(
            cutOuter * Math.sin(Math.min(outerCutAngle, Math.PI / 2)),
            inner ? cutInner * Math.sin(Math.min(innerCutAngle, Math.PI / 2)) : 0
        );

        let cut = `M ${xy(outerEdge)} ${arc(cutOuter, seam, outerCutAngle)} L ${xy(innerEdge)}`;
        if (inner) cut += ` ${arc(cutInner, -slant - seam, innerCutAngle, true)}`;
        let content = path(`${cut} Z`, line.cut);

        if (seam > 0) {
            const outerStart = arcPoint(outer, 0, -halfAngle);
            const stitchInner = inner ? arcPoint(inner, -slant, halfAngle) : { x: 0, y: -outer };
            let stitch = `M ${xy(outerStart)} ${arc(outer, 0, halfAngle)} L ${xy(stitchInner)}`;
            if (inner) stitch += ` ${arc(inner, -slant, halfAngle, true)}`;
            content += path(`${stitch} Z`, line.stitch);
        }

        const depth = markDepth(seam, slant / 4);
        let marks = '';
        for (const angle of [-halfAngle / 2, 0, halfAngle / 2]) {
            marks += segment(arcPoint(cutOuter, seam, angle), arcPoint(cutOuter - depth, seam - depth, angle));
            if (inner) {
                marks += segment(
                    arcPoint(cutInner, -slant - seam, angle),
                    arcPoint(cutInner + depth, -slant - seam + depth, angle)
                );
            }
        }
        content += path(marks, line.mark);
        return {
            id: 'wall', title: 'Cone wall', width: 2 * extent, height: seam - minY,
            content: `<g transform="translate(${extent} ${-minY})">${content}</g>`
        };
    }

    function calculate() {
        const truncated = fields.type.value === 'truncated';
        const baseStyle = fields.baseStyle.value;
        const topStyle = fields.topStyle.value;
        root.querySelector('[data-panel="base"]').hidden = baseStyle !== 'hole';
        root.querySelector('[data-panel="top"]').hidden = !truncated;
        root.querySelector('[data-panel="topReceiver"]').hidden = topStyle !== 'hole';

        const baseDiameter = measurement('baseDiameter', 'Base diameter');
        const topDiameter = truncated ? measurement('topDiameter', 'Top diameter') : 0;
        const height = measurement('height', 'Vertical height');
        const seam = measurement('seam', 'Seam allowance', { zero: true });
        if (topDiameter >= baseDiameter) {
            throw new MeasurementError('The top diameter must be smaller than the base diameter.', 'topDiameter');
        }

        const radiusDifference = (baseDiameter - topDiameter) / 2;
        const slant = Math.hypot(height, radiusDifference);
        const ratio = radiusDifference / slant;
        const halfAngle = Math.PI * ratio;
        const outer = (baseDiameter / 2) / ratio;
        const inner = (topDiameter / 2) / ratio;
        if (halfAngle <= 0 || ![outer, inner, slant].every(Number.isFinite)) {
            throw new MeasurementError(invalidSize);
        }

        const base = roundEnd('base', 'Base', baseDiameter, seam, baseStyle, 'basePanel');
        const ends = [base];
        if (truncated) ends.push(roundEnd('top', 'Top', topDiameter, seam, topStyle, 'topPanel'));
        const wall = sector(outer, inner, slant, halfAngle, seam);
        const dimensions = [
            ['Slant height', inches(slant)],
            ['Outer stitch radius', inches(outer)]
        ];
        if (truncated) dimensions.push(['Inner stitch radius', inches(inner)]);
        dimensions.push(['Sector angle', `${format(360 * ratio)}°`], ...ends.map(end => end.dimension));

        return {
            svg: sheet('Cone pattern with wall, end pieces, and a one-inch scale square', [[wall], ends]),
            dimensions
        };
    }

    mount(calculate, 'fabric-cone-template.svg');
})();
</script>

Clip the seam allowance around receiving holes to help the curves spread. Stop the clips before the stitch line.
