<?php use App\Core\Module; use App\Services\{Csrf, ModuleOptions, SiteMenu};
$titles = ['icon' => 'Icono del botón', 'reveal' => 'Despliegue del menú', 'style' => 'Diseño visual'];
$qs = http_build_query(['menu_preview' => 1, 'menu_open' => 1, 'mi' => $m['icon'], 'mr' => $m['reveal'], 'ms' => $m['style'], 'mv' => $m['speed']]); ?>
<h1>Configuración del menú</h1>
<p class="pnl-sub">Combina libremente el icono, la apertura y el diseño. Galerías y pases fotográficos aparecen juntos en el orden de la portada; cada pase lleva a su sección.</p>
<form method="post" action="/admin/configuracion-menu" id="menuForm">
    <input type="hidden" name="_csrf" value="<?= e(Csrf::token()) ?>">
    <section class="pnl-card mn-prevcard">
        <h2>Vista previa</h2>
        <iframe class="mn-prev" id="mnPrev" title="Vista previa del menú" src="/?<?= e($qs) ?>" loading="eager"></iframe>
        <p class="pnl-hint">Selecciona una combinación para verla aquí. También puedes cerrar y abrir el menú en la vista previa.</p>
    </section>
    <?php foreach ($kinds as $k => $mods): ?>
        <section class="pnl-card">
            <h2><?= e($titles[$k]) ?></h2>
            <?= Module::render('components/style-picker', ['styles' => $mods, 'name' => "menu_$k", 'selected' => $m[$k]]) ?>
        </section>
    <?php endforeach; ?>
    <section class="pnl-card">
        <h2>Velocidad de apertura</h2>
        <div class="mn-speed">
        <?php foreach (SiteMenu::SPEEDS as $id => $label): ?>
            <label><input type="radio" name="menu_speed" value="<?= e($id) ?>" <?= $m['speed'] === $id ? 'checked' : '' ?>> <?= e($label) ?></label>
        <?php endforeach; ?>
        </div>
    </section>
    <?php foreach ($kinds as $k => $mods): foreach ($mods as $id => $mm): if (empty($mm['options'])) continue; ?>
        <section class="pnl-card" data-opts-kind="<?= e($k) ?>" data-opts-id="<?= e($id) ?>" hidden>
            <h2>Ajustes: «<?= e($mm['label']) ?>»</h2>
            <?= Module::render('components/option-fields', ['spec' => $mm['options'], 'values' => $id === $m[$k] ? $m['opts'][$k] : ModuleOptions::values(SiteMenu::KINDS[$k], $id, "menu_{$k}_opt"), 'name' => "opt_{$k}[$id]"]) ?>
        </section>
    <?php endforeach; endforeach; ?>
    <p class="pnl-hint">Las tipografías del menú se eligen en <a href="/admin/sitio">Sitio → Tipografías</a>. La marca y los colores de la barra superior están en <a href="/admin/menu">Barra</a>.</p>
    <button class="pnl-btn">Guardar configuración</button>
    <a class="pnl-btn is-ghost" href="/" target="_blank" rel="noopener" style="margin-left:.5rem">Ver la web ↗</a>
</form>
