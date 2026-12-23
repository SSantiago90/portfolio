# AGENTS.md — Sistema de captación digital

## Objetivo

Crear demostraciones web y videos promocionales personalizados para potenciales clientes, con diseño profesional, utilidad comercial y mínima intervención humana. Trabajar por etapas; no ejecutar el proceso completo sin que el usuario lo solicite.

## Organización

- `prompts/`: Manual Maestro e instrucciones especializadas. No modificarlos salvo pedido expreso.
- `clientes/<cliente>/`: carpeta independiente de cada prospecto.
- `.agents/skills/`: skills locales de Codex.

`prompts/GUIA-PROMPTS.md` es una guía de uso humano; no cargarla como instrucciones del agente.

Trabajar únicamente sobre el cliente indicado. Consultar `prompts/MANUAL-MAESTRO.md` y el archivo específico de la tarea, sin cargar todos los prompts por defecto.

## Flujo e instrucciones por etapa

| Etapa | Archivo de instrucciones |
|---|---|
| 02A. Investigación documental | `prompts/AGENTE-INVESTIGADOR.md` |
| 02B. Recopilación visual local | `prompts/ANEXO-INVESTIGACION-VISUAL.md` |
| 03. Desarrollo web | `prompts/AGENTE-DESARROLLADOR.md` |
| 04. Video promocional | `prompts/AGENTE-AUDIOVISUAL.md` |
| 05A. Contacto inicial | `prompts/AGENTE-COMERCIAL.md` (solo 05A) |
| 05B. Propuesta comercial | `prompts/AGENTE-COMERCIAL.md` (solo tras interés y pedido expreso) |

### Investigación documental (02A)

Normalmente se realiza fuera de Codex (DeepSeek, Gemini u otro asistente con búsqueda web). Recopila información pública verificable, contactos, oferta, historia y contenido institucional, reputación de Google Maps, identidad visual, fuentes y oportunidades comerciales. El investigador externo no depende de las skills locales. Produce `01-investigacion/FICHA.md` y `02-recursos-visuales/RECURSOS.md`. Puede devolver referencias a recursos sin descargar los archivos.

### Recopilación visual local (02B)

Existe porque el investigador externo puede no tener acceso a un navegador operativo, a descargas o al sistema de archivos local. Cuando los informes estén listos pero falten imágenes físicas, capturas o verificaciones críticas, ejecutar en Codex `prompts/ANEXO-INVESTIGACION-VISUAL.md`.

El anexo lee los informes existentes, recupera imágenes públicas reales (logo, productos, instalaciones), captura perfiles y web cuando sea posible, valida los archivos, guarda los recursos en `02-recursos-visuales/originales/` y `02-recursos-visuales/capturas/`, y actualiza el inventario y los datos críticos pendientes. No repite toda la investigación. Si el inventario está en `01-investigacion/`, normalizarlo según el anexo.

Usar esta etapa antes de desarrollar la web, solo si hace falta. Si los archivos ya existen y son suficientes, omitirla. No asumir que una URL equivale a un archivo descargado; no inventar material ni eludir restricciones de acceso. Si el usuario solicita desarrollo pero faltan recursos esenciales, informar el bloqueo y recomendar el anexo antes de avanzar; no ejecutarlo como una etapa adicional sin instrucción.

### Desarrollo y audiovisual

La web se produce antes del video. El video es una pieza promocional de la empresa, publicable tras aprobación y autorización, que incorpora capturas reales de la demo. La web debe resolver una necesidad comercial concreta; no limitarse a una presentación institucional genérica.

La demo web debe parecer un producto terminado: multipágina cuando corresponda, catálogo y detalle individual, Nosotros, Contacto con mapa verificado y footer completo. Usar datos institucionales y reputación reales. Para el reel, preferir música local con licencia autorizada si existe, sin bloquear la entrega.

En 05A preparar exclusivamente mensaje de Santiago de .nube y video con marca de agua, sin enlace web por defecto y sin precios ni condiciones. En 05B, solo tras interés confirmado y pedido expreso, preparar propuesta económica y mostrar demo. Detectar adicionales, especialmente contenido para redes, sin producirlos anticipadamente.

## Skills instaladas

Consultar el `SKILL.md` correspondiente dentro de `.agents/skills/` únicamente cuando sea pertinente. No cargar las ocho skills para cada tarea.

| Skill | Cuándo usarla |
|---|---|
| `caveman` | Comunicación técnica y reportes concisos; preservar precisión. |
| `karpathy-guidelines` | Implementación o cambios de código, con alcance acotado y objetivos verificables. |
| `lean-build` | Soluciones simples y funcionales, sin sobreingeniería. |
| `investigate-first` | Diagnóstico de errores o bloqueos antes de modificar código. |
| `frontend-design` | Dirección visual y desarrollo web; evitar AI slop. |
| `vercel-react-best-practices` | Implementación y rendimiento en proyectos React. |
| `web-design-guidelines` | Revisión visual final, UX y accesibilidad de la web. |
| `remotion-best-practices` | Composición, animaciones y renderizado audiovisual en Remotion. |

Para el anexo visual: priorizar `caveman`, `lean-build` e `investigate-first` si hay bloqueos. No cargar skills de diseño o video. Para desarrollo web: priorizar `frontend-design` y buenas prácticas React; aplicar la revisión UX al cierre. Para video: priorizar Remotion. No aplicar reglas de una skill fuera de su contexto.

## Criterios anti-slop

- Diseñar según el negocio y su identidad, no según una plantilla visual genérica.
- Crear un hero y primera sección distintivos, un núcleo comercial funcional y un recorrido de conversión claro.
- Priorizar fotografías reales, tipografía intencional, jerarquía y composición cuidada.
- Evitar gradientes, sombras, redondeados, tarjetas repetitivas y animaciones injustificadas.
- Verificar el resultado en móvil y escritorio.
- Arquitectura simple no significa diseño mediocre: limitar funciones avanzadas, no acabado visual ni navegación esencial. Revisar páginas representativas, no solo el hero.

## Reglas de trabajo y eficiencia

- Ejecutar solo la etapa solicitada y preservar los entregables existentes.
- No inventar información comercial, recursos, contactos, testimonios ni resultados de pruebas.
- Utilizar fuentes públicas de acceso legítimo; documentar procedencia y permisos pendientes.
- Reutilizar recursos y componentes cuando resulte útil, sin replicar diseños indiscriminadamente.
- Evitar lecturas repetidas, exploración de otros clientes, dependencias, refactorizaciones y pruebas innecesarias.
- No implementar pagos, backend, integraciones o automatizaciones fuera del alcance autorizado.
- No publicar demos, contactar empresas ni enviar datos reales sin autorización.
- Registrar tiempos y resultados en `clientes/<cliente>/REGISTRO.md` cuando estén disponibles; distinguir intervención humana, ejecución IA y tiempo transcurrido desde selección hasta envío; objetivo experimental 60 minutos humanos en 05A inclusive, sin inventar métricas.
- Mantener reportes breves: archivos generados, estado, bloqueos y pendientes relevantes. Finalizar al cumplir los requisitos.

## Reglas de verificación

- NO ejecutar next build mientras haya un servidor next dev activo sobre este repo (pisa .next/ y provoca ENOENT / HTTP 500). En iteraciones usar npx tsc --noEmit y npm run lint; correr build solo con dev detenido y limpiar .next si vuelve a pasar.
