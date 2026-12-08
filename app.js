class AppManager {
    canviarPestanya(modul) {
        const tabs = ['mitjana', 'examen', 'test'];
        const resultatBox = document.getElementById('resultat-box');
        if (resultatBox) resultatBox.classList.add('hidden');

        tabs.forEach(t => {
            const btn = document.getElementById(`btn-pestanya-${t}`);
            const panel = document.getElementById(`modul-${t}`);
            if (!btn || !panel) return;

            if (t === modul) {
                btn.className = "flex-1 py-2 px-2 rounded-xl text-xs font-medium transition bg-white text-slate-800 shadow-xs";
                panel.classList.remove('hidden');
            } else {
                btn.className = "flex-1 py-2 px-2 rounded-xl text-xs font-medium transition text-slate-500 hover:text-slate-800";
                panel.classList.add('hidden');
            }
        });
    }
}

window.appManager = new AppManager();

function iniciarFinalMark() {
    if (typeof languageManager !== 'undefined') languageManager.inicialitzar();
    if (typeof themeManager !== 'undefined') themeManager.aplicarEsteticaSerena();
    if (typeof storageManager !== 'undefined') {
        storageManager.carregarEstatInicial();
    } else if (typeof calculatorManager !== 'undefined') {
        calculatorManager.afegirFila("Examen Parcial", 7.5, 40);
        calculatorManager.afegirFila("Treball en grup", 9.0, 60);
    }
    if (typeof authManager !== 'undefined') authManager.verificarEstat();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarFinalMark);
} else {
    iniciarFinalMark();
}
