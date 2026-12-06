<?php /* Controles de categoría para la barra de selección. Params: $all (categorías), [$current] (id de la categoría que se está viendo; 0/null = ninguna). */
$current = (int) ($current ?? 0); ?>
<select class="bk-move bc-add" aria-label="Añadir una categoría"><option value="">+ Añadir categoría…</option><?php foreach ($all as $k): if ((int) $k['id'] === $current) continue; ?><option value="<?= (int) $k['id'] ?>"><?= e($k['name']) ?></option><?php endforeach; ?></select>
<?php if ($current > 0): ?>
<select class="bk-move bc-move" aria-label="Mover a otra categoría"><option value="">↦ Mover a categoría…</option><?php foreach ($all as $k): if ((int) $k['id'] === $current) continue; ?><option value="<?= (int) $k['id'] ?>"><?= e($k['name']) ?></option><?php endforeach; ?></select>
<button type="button" class="bk-btn bc-rem" data-from="<?= $current ?>">Quitar de esta categoría</button>
<?php endif; ?>
<?php if (!empty($manage)): ?>
<?php if (($total ?? 0) > 48): ?><label class="bc-scope" data-total="<?= (int) $total ?>" data-gallery="<?= (int) ($galleryFilter ?? 0) ?>" data-category="<?= ($categoryFilter ?? null) === null ? '' : (int) $categoryFilter ?>" data-query="<?= e($queryFilter ?? '') ?>"><input type="checkbox"> Aplicar cambios de categoría a las <?= (int) $total ?> fotos filtradas (todas las páginas)</label><?php endif; ?>
<select class="bk-move bc-replace" aria-label="Sustituir todas las categorías"><option value="">Sustituir categorías por…</option><?php foreach ($all as $k): ?><option value="<?= (int) $k['id'] ?>"><?= e($k['name']) ?></option><?php endforeach; ?></select>
<select class="bk-move bc-remove-any" aria-label="Quitar una categoría"><option value="">Quitar categoría…</option><?php foreach ($all as $k): ?><option value="<?= (int) $k['id'] ?>"><?= e($k['name']) ?></option><?php endforeach; ?></select>
<button type="button" class="bk-btn bc-clear">Dejar sin categoría</button>
<?php endif; ?>
