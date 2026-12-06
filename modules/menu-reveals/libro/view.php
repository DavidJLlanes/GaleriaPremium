<svg class="mnp-book-fold" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <defs>
        <linearGradient id="mn-paper-light" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="#756b5a"/>
            <stop offset=".12" stop-color="#d6cbb6"/>
            <stop offset=".35" stop-color="#fffaf0"/>
            <stop offset=".65" stop-color="#f2eadc"/>
            <stop offset=".88" stop-color="#d6c7ad"/>
            <stop offset="1" stop-color="#9c8b70"/>
        </linearGradient>
        <filter id="mn-paper-shadow" x="-45%" y="-45%" width="190%" height="190%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="17" result="blur"/>
            <feOffset in="blur" dx="-11" dy="14" result="offset"/>
            <feComponentTransfer in="offset"><feFuncA type="linear" slope=".65"/></feComponentTransfer>
        </filter>
        <filter id="mn-paper-soft-glow" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="5"/>
        </filter>
    </defs>
    <path class="mnp-book-shadow" fill="#000" filter="url(#mn-paper-shadow)"/>
    <path class="mnp-book-flap" fill="url(#mn-paper-light)"/>
    <path class="mnp-book-edge" fill="none" stroke="#c9b795" stroke-width="2" stroke-linejoin="round"/>
    <path class="mnp-book-crease" fill="none" stroke="#000" stroke-opacity=".36" stroke-width="13" filter="url(#mn-paper-soft-glow)"/>
    <path class="mnp-book-sheen" fill="none" stroke="#fff8e9" stroke-opacity=".74" stroke-width="5" filter="url(#mn-paper-soft-glow)"/>
</svg>
