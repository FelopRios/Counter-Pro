/**
 * @file StepSelector.tsx
 * @description Componente controlado tipo "chips" que permite al usuario elegir
 * el tamaño del paso (incremento/decremento) del contador a partir de una lista de opciones.
 */
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

/**
 * Propiedades del selector de incremento.
 */
interface Props {
    /** Arreglo con los valores numéricos disponibles para seleccionar (ej. `[1, 5, 10]`). */
    steps: number[];
    /** Valor del paso actualmente activo, usado para resaltar visualmente el chip correspondiente. */
    selectedStep: number;
    /** Función callback que notifica al componente padre cuando el usuario elige un nuevo paso. */
    onSelectStep: (step: number) => void;
}

/**
 * Renderiza una fila horizontal de botones tipo píldora (chips) para cambiar el paso del contador.
 */
export default function StepSelector({ steps, selectedStep, onSelectStep }: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Incremento:</Text>
            <View style={styles.row}>
                {/* Itera dinámicamente sobre `steps` para renderizar un chip por cada opción disponible */}
                {steps.map((value) => {
                    const isActive = value === selectedStep;
                    return (
                        <Pressable
                            // `key` única requerida por React para identificar cada elemento de la lista.
                            key={value}
                            onPress={() => onSelectStep(value)}
                            style={({ pressed }) => [
                                styles.chip,
                                // Resalta el fondo y borde si este chip corresponde al paso seleccionado.
                                isActive && styles.chipActive,
                                // Atenúa ligeramente el botón mientras está siendo presionado.
                                pressed && { opacity: 0.7 },
                            ]}
                        >
                            <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                                ±{value}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: 20,
        alignItems: 'center',
    },
    title: {
        fontSize: 14,
        color: colors.textSecondary,
        marginBottom: 8,
        fontWeight: '600',
    },
    row: {
        flexDirection: 'row',
        // `gap` separa uniformemente los elementos hijos en Flexbox sin usar márgenes manuales.
        gap: 10,
    },
    chip: {
        paddingVertical: 8,
        paddingHorizontal: 18,
        borderRadius: 20,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },
    chipActive: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    chipText: {
        fontSize: 15,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    chipTextActive: {
        color: colors.white,
    },
});