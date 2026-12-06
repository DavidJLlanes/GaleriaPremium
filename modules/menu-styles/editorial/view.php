<?php use App\Models\Photo; use App\Services\SiteMenu; ?>
<ul class="ed">
<?php foreach ($galleries as $i => $g): $slider = ($g['kind'] ?? 'gallery') === 'slider'; ?>
<li><a class="mnp-item ed-a" style="--i:<?= (int) $i ?>" href="<?= e(SiteMenu::url($g)) ?>"<?= !$slider && $g['slug'] === $current ? ' aria-current="page"' : '' ?>>
<span class="ed-n"><?= str_pad((string) ($i + 1), 2, '0', STR_PAD_LEFT) ?></span><span class="ed-copy"><strong><?= e($g['title']) ?></strong><small><?= e(SiteMenu::label($g)) ?> · <?= (int) $g['photo_count'] ?> fotos</small></span><span class="ed-arrow" aria-hidden="true">↗</span>
</a></li>
<?php endforeach; ?>
</ul>
