/**
 * @file counter.types.ts
 * @description Define los tipos e interfaces de TypeScript compartidos en toda la aplicación.
 * Centralizar los tipos garantiza seguridad de tipado (type safety) y autocompletado entre
 * componentes, hooks y pantallas.
 */

/**
 * Posiciones horizontales válidas para ubicar el botón flotante (FAB).
 * Es un tipo unión literal (Union Type) que restringe los valores posibles únicamente a 'left' o 'right'.
 */
export type FABPosition = 'left' | 'right';

/**
 * Representa un registro individual dentro del historial de movimientos del contador.
 */
export interface HistoryItem {
    /** Identificador único del registro (usado como `key` en el FlatList para optimizar el renderizado). */
    id: string;
    /** Descripción legible de la acción ejecutada (ej. "Sumó +5", "Restó -1", "Reiniciado a 0"). */
    action: string;
    /** Valor numérico con el que quedó el contador inmediatamente después de la acción. */
    resultingValue: number;
    /** Hora formateada en texto en la que ocurrió el evento (ej. "10:15:30 p. m."). */
    timestamp: string;
}