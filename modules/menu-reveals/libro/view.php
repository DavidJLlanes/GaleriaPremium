<?php /* Esquina doblada: el reverso del papel, su sombra y el sombreado del pliegue los dibuja script.js. */ ?>
<svg class="mnp-book-fold" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <defs>
        <linearGradient id="mn-bk-paper" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="#6e634b"/>
            <stop offset=".06" stop-color="#b3a483"/>
            <stop offset=".2" stop-color="#ece1c9"/>
            <stop offset=".4" stop-color="#fffaee"/>
            <stop offset=".75" stop-color="#f1e7d0"/>
            <stop offset="1" stop-color="#d8cbad"/>
        </linearGradient>
        <linearGradient id="mn-bk-under" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="#000" stop-opacity=".55"/>
            <stop offset=".5" stop-color="#000" stop-opacity=".16"/>
            <stop offset="1" stop-color="#000" stop-opacity="0"/>
        </linearGradient>
        <filter id="mn-bk-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="13"/></filter>
    </defs>
    <path class="mnp-bk-under" fill="url(#mn-bk-under)"/>
    <path class="mnp-bk-shadow" fill="#000" fill-opacity=".62" filter="url(#mn-bk-blur)"/>
    <path class="mnp-bk-paper" fill="url(#mn-bk-paper)" stroke="#f6eed9" stroke-opacity=".55" stroke-width="1" stroke-linejoin="round"/>
    <path class="mnp-bk-crease" fill="none" stroke="#000" stroke-opacity=".38" stroke-width="1.2"/>
</svg>
