<?php /* La vista previa ocupa una columna propia: nunca pertenece al enlace animado. */
use App\Models\Photo;
use App\Services\SiteMenu; ?>
<div class="mv">
    <ul class="mv-list">
        <?php foreach ($galleries as $i => $g): ?>
            <li><a class="mnp-item mv-a<?= $i === 0 ? ' is-active' : '' ?>" style="--i:<?= (int) $i ?>" data-mv-preview="<?= (int) $i ?>" href="<?= e(SiteMenu::url($g)) ?>"<?= ($g['kind'] ?? 'gallery') !== 'slider' && $g['slug'] === $current ? ' aria-current="page"' : '' ?>>
                <span class="mv-index"><?= str_pad((string) ($i + 1), 2, '0', STR_PAD_LEFT) ?></span>
                <span class="mv-copy"><span class="mv-t"><?= e($g['title']) ?></span><span class="mv-kind"><?= e(SiteMenu::label($g)) ?></span></span>
                <span class="mv-count"><?= (int) $g['photo_count'] ?></span>
            </a></li>
        <?php endforeach; ?>
    </ul>
    <a class="mv-stage" href="<?= e(SiteMenu::url($galleries[0])) ?>" aria-label="Abrir <?= e($galleries[0]['title']) ?>">
        <?php foreach ($galleries as $i => $g): ?>
            <div class="mv-shot<?= $i === 0 ? ' is-active' : '' ?>" data-mv-shot="<?= (int) $i ?>" aria-hidden="true">
                <?php if ($g['cover']): ?><img src="<?= e(Photo::thumbUrl($g['cover'])) ?>" alt="" <?= $i < 2 ? 'loading="eager"' : 'loading="lazy"' ?> width="<?= (int) $g['cover_w'] ?>" height="<?= (int) $g['cover_h'] ?>"><?php endif; ?>
                <div class="mv-caption"><small><?= str_pad((string) ($i + 1), 2, '0', STR_PAD_LEFT) ?> / <?= e(SiteMenu::label($g)) ?></small><span><?= e($g['title']) ?></span></div>
            </div>
        <?php endforeach; ?>
    </a>
</div>
