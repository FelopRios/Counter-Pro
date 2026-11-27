/**
 * @file colors.ts
 * @description Paleta de colores centralizada (Design Tokens) de la aplicación.
 * Mantener los colores en un único objeto facilita la consistencia visual y permite
 * modificar el tema completo desde un solo lugar sin buscar códigos hexadecimales dispersos.
 */
export const colors = {
    /** Color principal de la marca; usado en botones de acción positiva, chips activos y progreso normal. */
    primary: '#2563EB',
    /** Color semántico de alerta/peligro; usado en el botón de decremento y la opción de limpiar historial. */
    danger: '#DC2626',
    /** Color semántico de éxito; se activa cuando el contador alcanza o supera la meta definida. */
    success: '#16A34A',
    /** Color de fondo general de la pantalla (gris muy claro). */
    background: '#F8FAFC',
    /** Color de superficie para tarjetas, botones tipo chip y filas del historial. */
    surface: '#FFFFFF',
    /** Color principal para títulos y valores numéricos de alto contraste. */
    textPrimary: '#0F172A',
    /** Color secundario para subtítulos, etiquetas descriptivas y marcas de tiempo. */
    textSecondary: '#64748B',
    /** Color sutil para bordes de tarjetas, chips y pistas de barra de progreso. */
    border: '#E2E8F0',
    /** Blanco puro para textos sobre fondos de color sólido (como en el FAB o chip activo). */
    white: '#FFFFFF',
};