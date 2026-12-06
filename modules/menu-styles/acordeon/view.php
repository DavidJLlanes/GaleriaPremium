<?php use App\Models\Photo; use App\Services\SiteMenu; ?>
<ul class="ac">
<?php foreach ($galleries as $i => $g): $slider = ($g['kind'] ?? 'gallery') === 'slider'; ?>
<li><a class="mnp-item ac-a" style="--i:<?= (int) $i ?>" href="<?= e(SiteMenu::url($g)) ?>"<?= !$slider && $g['slug'] === $current ? ' aria-current="page"' : '' ?>>
<span class="ac-head"><small><?= str_pad((string) ($i + 1), 2, '0', STR_PAD_LEFT) ?></small><strong><?= e($g['title']) ?></strong><small>↗</small></span><span class="ac-preview"><span class="ac-img"><?php if ($g['cover']): ?><img src="<?= e(Photo::thumbUrl($g['cover'])) ?>" alt="" loading="lazy" width="<?= (int) $g['cover_w'] ?>" height="<?= (int) $g['cover_h'] ?>"><?php endif; ?></span><span><?= e(SiteMenu::label($g)) ?> · <?= (int) $g['photo_count'] ?> fotografías</span></span>
</a></li>
<?php endforeach; ?>
</ul>
