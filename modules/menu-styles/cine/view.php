<?php use App\Models\Photo; use App\Services\SiteMenu; ?>
<ul class="ci">
<?php foreach ($galleries as $i => $g): $slider = ($g['kind'] ?? 'gallery') === 'slider'; ?>
<li><a class="mnp-item ci-a" style="--i:<?= (int) $i ?>" href="<?= e(SiteMenu::url($g)) ?>"<?= !$slider && $g['slug'] === $current ? ' aria-current="page"' : '' ?>>
<span class="ci-photo"><?php if ($g['cover']): ?><img src="<?= e(Photo::thumbUrl($g['cover'])) ?>" alt="" loading="lazy" width="<?= (int) $g['cover_w'] ?>" height="<?= (int) $g['cover_h'] ?>"><?php endif; ?><?php if ($slider): $preview = array_slice(Photo::forGallery((int) $g['id']), 0, 2); if (count($preview) > 1): ?><img class="ci-next" src="<?= e(Photo::thumbUrl($preview[1]['filename'])) ?>" alt="" loading="lazy"><?php endif; endif; ?></span><span class="ci-copy"><small><?= str_pad((string) ($i + 1), 2, '0', STR_PAD_LEFT) ?> / <?= e(SiteMenu::label($g)) ?></small><strong><?= e($g['title']) ?></strong></span>
</a></li>
<?php endforeach; ?>
</ul>
