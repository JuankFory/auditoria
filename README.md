# Biblia de Auditoría de Sistemas — COSO 2013

Aplicación web académica de consulta rápida para el marco COSO 2013. Incluye los cinco componentes, los 17 principios, búsqueda en tiempo real, filtros por componente, 25 palabras clave y fichas con cinco campos orientados a auditoría de sistemas.

## Ejecutar localmente
1. Descargue o clone este repositorio.
2. Abra `index.html` en un navegador moderno.
3. No requiere instalación de dependencias ni servidor backend.

También puede usar la extensión **Live Server** de Visual Studio Code para ejecutar la web localmente.

## Publicar en GitHub Pages
1. Cree un repositorio público en GitHub.
2. Suba `index.html`, `styles.css`, `app.js` y este `README.md` a la raíz.
3. En GitHub, entre a **Settings → Pages**.
4. En **Build and deployment**, seleccione **Deploy from a branch**.
5. Seleccione la rama `main` y la carpeta `/ (root)`, guarde y espere el despliegue.
6. Copie la URL pública que GitHub Pages genere.

## Alcance
Herramienta estrictamente de consulta. No realiza transacciones, no genera informes complejos y no simula auditorías. Las recomendaciones de evidencia, pruebas y riesgos son ejemplos académicos de aplicación al entorno tecnológico; no reemplazan el texto oficial de COSO ni el juicio profesional del auditor.

## Fuentes de referencia
- COSO, *Internal Control — Integrated Framework* (2013): https://www.coso.org/internal-control
- The Institute of Internal Auditors, ficha del marco COSO 2013: https://www.theiia.org/en/products/bookstore/coso---internal-control--integrated-framework-2013-framework/
- American Accounting Association, recursos académicos COSO: https://aaahq.org/COSO

## Personalización
Edite el arreglo `principles` al inicio de `app.js` para ajustar la síntesis de cada ficha. Mantenga los 17 principios y valide las referencias antes de publicar.
