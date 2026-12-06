<?php use App\Models\Photo; use App\Services\SiteMenu; ?>
<ul class="au">
<?php foreach ($galleries as $i => $g): $slider = ($g['kind'] ?? 'gallery') === 'slider'; ?>
<li><a class="mnp-item au-a" style="--i:<?= (int) $i ?>" href="<?= e(SiteMenu::url($g)) ?>"<?= !$slider && $g['slug'] === $current ? ' aria-current="page"' : '' ?>>
<span class="au-photo"><?php if ($g['cover']): ?><img src="<?= e(Photo::thumbUrl($g['cover'])) ?>" alt="" loading="lazy" width="<?= (int) $g['cover_w'] ?>" height="<?= (int) $g['cover_h'] ?>"><?php endif; ?></span><span class="au-copy"><small><?= e(SiteMenu::label($g)) ?> · <?= (int) $g['photo_count'] ?> fotos</small><strong><?= e($g['title']) ?></strong><?php if (trim((string) ($g['description'] ?? '')) !== ''): ?><span><?= e($g['description']) ?></span><?php endif; ?></span>
</a></li>
<?php endforeach; ?>
</ul>
