<?php use App\Models\Photo; use App\Services\SiteMenu; ?>
<ul class="fp">
<?php foreach ($galleries as $i => $g): $slider = ($g['kind'] ?? 'gallery') === 'slider'; ?>
<li><a class="mnp-item fp-a" style="--i:<?= (int) $i ?>" href="<?= e(SiteMenu::url($g)) ?>"<?= !$slider && $g['slug'] === $current ? ' aria-current="page"' : '' ?>>
<span class="fp-frame<?= $slider ? ' is-slider' : '' ?>"><?php if ($g['cover']): ?><img src="<?= e(Photo::thumbUrl($g['cover'])) ?>" alt="" loading="lazy" width="<?= (int) $g['cover_w'] ?>" height="<?= (int) $g['cover_h'] ?>"><?php endif; ?></span><span class="fp-copy"><small><?= str_pad((string) ($i + 1), 2, '0', STR_PAD_LEFT) ?> · <?= e(SiteMenu::label($g)) ?></small><strong><?= e($g['title']) ?></strong><small><?= (int) $g['photo_count'] ?> fotografías</small></span>
</a></li>
<?php endforeach; ?>
</ul>
