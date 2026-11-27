/**
 * @file useCounter.ts
 * @description Custom Hook (Hook personalizado) que encapsula toda la lógica de negocio
 * y el estado del contador. Separar esta lógica de la interfaz gráfica (CounterScreen)
 * sigue el principio de responsabilidad única (SRP) y facilita pruebas y mantenimiento.
 */
import { useState } from 'react';
import { HistoryItem } from '../types/counter.types';

/**
 * Hook personalizado para gestionar el conteo, el tamaño de paso (step),
 * el progreso hacia una meta y el historial reciente de operaciones.
 *
 * @param initialValue Valor inicial del contador (por defecto `0`).
 * @param goal Meta numérica a alcanzar para calcular el porcentaje de progreso (por defecto `100`).
 * @returns Objeto con los estados actuales, valores calculados y funciones de control.
 */
export const useCounter = (initialValue = 0, goal = 100) => {
    // Valor actual del contador en pantalla.
    const [count, setCount] = useState<number>(initialValue);
    // Magnitud del incremento o decremento por cada pulsación (por defecto 1).
    const [step, setStep] = useState<number>(1);
    // Lista cronológica inversa (del más reciente al más antiguo) de las acciones realizadas.
    const [history, setHistory] = useState<HistoryItem[]>([]);

    /**
     * Registra una nueva entrada al principio del historial manteniendo un máximo de 15 elementos.
     * Se usa una actualización inmutable del estado (`prev => ...`) para que React detecte el cambio.
     *
     * @param action Descripción de la operación realizada.
     * @param resultingValue Valor final del contador tras la operación.
     */
    const addHistoryEntry = (action: string, resultingValue: number) => {
        const newEntry: HistoryItem = {
            // Combina la marca de tiempo en ms y un número aleatorio para evitar colisiones de claves en el mismo milisegundo.
            id: `${Date.now()}-${Math.random()}`,
            action,
            resultingValue,
            timestamp: new Date().toLocaleTimeString(),
        };
        // Inserta el nuevo elemento al inicio y conserva solo los primeros 14 previos (máximo 15 en total).
        setHistory((prev) => [newEntry, ...prev.slice(0, 14)]);
    };

    /**
     * Suma el `step` actual al contador y registra la operación en el historial.
     */
    const increment = () => {
        const nextValue = count + step;
        setCount(nextValue);
        addHistoryEntry(`Sumó +${step}`, nextValue);
    };

    /**
     * Resta el `step` actual al contador sin permitir valores negativos (límite inferior en 0).
     */
    const decrement = () => {
        // Math.max asegura que el contador nunca baje de 0.
        const nextValue = Math.max(0, count - step);
        // Cláusula de guarda: si ya estaba en 0 y no hubo cambio, evita actualizar estado y ensuciar el historial.
        if (nextValue === count) return;
        setCount(nextValue);
        addHistoryEntry(`Restó -${step}`, nextValue);
    };

    /**
     * Restablece el contador a 0 y deja constancia en el historial (si no estaba ya en 0).
     */
    const reset = () => {
        // Evita registrar reinicios redundantes cuando el contador ya vale 0.
        if (count === 0) return;
        setCount(0);
        addHistoryEntry('Reiniciado a 0', 0);
    };

    /**
     * Vacía por completo el arreglo del historial.
     */
    const clearHistory = () => setHistory([]);

    // Estado derivado: porcentaje de avance hacia la meta, limitado a un tope máximo del 100% para la barra visual.
    const progress = Math.min((count / goal) * 100, 100);
    // Estado derivado: bandera booleana que indica si el contador alcanzó o superó la meta.
    const isGoalReached = count >= goal;

    return {
        count,
        step,
        goal,
        history,
        progress,
        isGoalReached,
        setStep,
        increment,
        decrement,
        reset,
        clearHistory,
    };
};