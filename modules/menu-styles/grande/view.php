<?php /* Menú «Títulos grandes». Datos: $galleries, $current, $opts (numbers). */ ?>
<ol class="mg">
    <?php foreach ($galleries as $i => $g): ?>
        <li><a class="mnp-item mg-a" style="--i:<?= (int) $i ?>" href="<?= e(\App\Services\SiteMenu::url($g)) ?>"<?= ($g['kind'] ?? 'gallery') !== 'slider' && $g['slug'] === $current ? ' aria-current="page"' : '' ?>>
            <?php if (($opts['numbers'] ?? '1') === '1'): ?><span class="mg-i"><?= str_pad((string) ($i + 1), 2, '0', STR_PAD_LEFT) ?></span><?php endif; ?>
            <span><span class="mg-t"><?= e($g['title']) ?></span><span class="mn-kind"><?= e(\App\Services\SiteMenu::label($g)) ?></span></span>
        </a></li>
    <?php endforeach; ?>
</ol>
