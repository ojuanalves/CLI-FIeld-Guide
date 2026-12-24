/* puts the parts of the page in their places */
document.write(`
<a class="skip" href="#main">Skip to content</a>
<svg class="defs" aria-hidden="true"><defs>${PAGE.symbols}</defs></svg>
<div class="fade fm"></div>
${PAGE.bar}
<nav class="side" aria-label="Commands"></nav><div class="fade fs"></div><div class="rz" role="separator" aria-orientation="vertical" tabindex="0" data-tt="rz"></div><div class="scrim"></div>
<main id="main" tabindex="-1" style="outline:0"><div class="wrap"></div></main>
<div class="nts"></div>
${PAGE.notice}
<div class="toast" role="status" aria-live="polite"></div>
`);
