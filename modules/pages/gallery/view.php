<?php use App\Core\Module;
echo Module::render('sections/gallery-head', ['gallery' => $gallery]);
if (empty($photos)) {   // Sin fotos no se pinta ningún diseño (ni lightbox): los diseños suponen al menos una foto
    echo '<section class="gpe"><p>Esta galería aún no tiene fotos.</p><a href="/" class="gpe-back">← Volver al inicio</a></section>';
    return;
}
echo Module::render('galleries/' . $style, ['gallery' => $gallery, 'photos' => $photos, 'options' => $options ?? []]);
echo Module::render('components/lightbox', ['fx' => $gallery['lightbox'] ?? 'fade']);
echo Module::render('components/lightbox-extras', ['photos' => $photos, 'showExif' => $showExif ?? true]);
