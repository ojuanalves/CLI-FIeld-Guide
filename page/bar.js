/* top bar: robot, search, notes, theme, language and stop debug */
PAGE.bar=`
<header class="bar"><canvas class="gl" aria-hidden="true"></canvas>
<div class="pill p-brand"><button class="btn sq menu" id="b-menu" data-tt="menu"><svg class="ui" aria-hidden="true"><use href="#u-menu"/></svg></button><a class="brand" href="#overview" aria-label="CLI Assistant">${PAGE.robot}<span>CLI Assistant</span></a></div>
<div class="pill search" role="search"><label><svg class="ui" aria-hidden="true"><use href="#u-search"/></svg><input id="q" type="search" role="combobox" autocomplete="off" spellcheck="false" aria-controls="rl" aria-expanded="false"><span class="wh" hidden></span><kbd>/</kbd></label><canvas class="gl2 gr" aria-hidden="true"></canvas><div class="results" hidden></div></div>
<div class="acts"><button class="lk" id="b-lock" aria-describedby="ltip"><svg class="ui" aria-hidden="true"><use href="#u-lock"/></svg></button><div class="pill"><button class="btn txt-ic" id="b-notes" aria-expanded="false"><svg class="ui" aria-hidden="true"><use href="#u-sticky-note"/></svg><span class="tx" data-t="notes"></span></button></div><div class="pill"><button class="btn sq" id="b-theme" data-tt="theme"></button><button class="btn lang" id="b-lang" data-tt="lang"></button></div><div class="pill p-stop"><button class="btn stop" id="b-stop" title="diagnose debug disable + reset"><svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><rect width="12" height="12" rx="2.5" fill="currentColor"/></svg><span class="tx" data-t="stop"></span></button></div></div>
</header>
`;
