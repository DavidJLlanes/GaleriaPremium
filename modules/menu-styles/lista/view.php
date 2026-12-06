<?php /* Menú «Lista fina». Datos: $galleries, $current. Ítems: clase .mnp-item y --i. */ ?>
<ul class="ml">
    <?php foreach ($galleries as $i => $g): ?>
        <li><a class="mnp-item ml-a" style="--i:<?= (int) $i ?>" href="<?= e(\App\Services\SiteMenu::url($g)) ?>"<?= ($g['kind'] ?? 'gallery') !== 'slider' && $g['slug'] === $current ? ' aria-current="page"' : '' ?>>
            <span><span class="ml-t"><?= e($g['title']) ?></span><span class="mn-kind"><?= e(\App\Services\SiteMenu::label($g)) ?></span></span><span class="ml-n"><?= (int) $g['photo_count'] ?></span>
        </a></li>
    <?php endforeach; ?>
</ul>
