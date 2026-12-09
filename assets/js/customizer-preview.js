/**
 * Customizer preview only (loaded by inc/customizer.php, never on the normal site).
 *
 * Our menus are printed with our own loop, not wp_nav_menu(), so WordPress does not
 * update the preview when a menu item is added, edited or moved in Customizer > Menus.
 * Reload the preview ourselves when that happens.
 */
(function (api) {
    api.bind('change', function (setting) {
        if (/^nav_menu_item\[/.test(setting.id)) {
            api.selectiveRefresh.requestFullRefresh();
        }
    });
})(wp.customize);
