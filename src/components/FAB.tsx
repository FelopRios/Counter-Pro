/**
 * @file FAB.tsx
 * @description Componente reutilizable de Botón de Acción Flotante (Floating Action Button).
 * Permite posicionarse a la izquierda o derecha de la pantalla, personalizar su color
 * y responder tanto a toques cortos (`onPress`) como a pulsaciones largas (`onLongPress`).
 */
import { Text, Pressable, StyleSheet } from 'react-native';
import { FABPosition } from '../types/counter.types';
import { colors } from '../theme/colors';

/**
 * Propiedades aceptadas por el componente `FAB`.
 */
interface Props {
    /** Texto o símbolo mostrado dentro del botón (ej. "+1", "-5"). */
    label: string;
    /** Lado de la pantalla donde flota el botón ('left' o 'right'). Por defecto 'right'. */
    position?: FABPosition;
    /** Color de fondo del botón. Por defecto usa el color primario del tema. */
    color?: string;
    /** Callback ejecutado al presionar brevemente el botón. */
    onPress?: () => void;
    /** Callback ejecutado al mantener presionado el botón (usado aquí para reiniciar el contador). */
    onLongPress?: () => void;
}

/**
 * Botón flotante con retroalimentación visual al presionarse (opacidad y escala).
 */
export default function FAB({
    label,
    position = 'right',
    color = colors.primary,
    onPress,
    onLongPress,
}: Props) {
    return (
        // Pressable recibe una función en `style` que expone el estado `pressed` en tiempo real.
        <Pressable
            style={({ pressed }) => [
                styles.floatingButton,
                { backgroundColor: color },
                // Aplica el anclaje lateral según la prop `position`.
                position === 'right' ? styles.positionRight : styles.positionLeft,
                // Micro-interacción táctil: reduce levemente opacidad y tamaño mientras el dedo presiona.
                pressed ? { opacity: 0.7, transform: [{ scale: 0.96 }] } : { opacity: 1 },
            ]}
            onPress={onPress}
            onLongPress={onLongPress}
        >
            <Text style={styles.label}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    floatingButton: {
        // `position: 'absolute'` saca al botón del flujo normal para que flote sobre el contenido.
        position: 'absolute',
        bottom: 28,
        minWidth: 68,
        height: 60,
        borderRadius: 18,
        paddingHorizontal: 18,
        alignItems: 'center',
        justifyContent: 'center',
        // Propiedades `shadow*` generan sombra en iOS.
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        // `elevation` es la propiedad nativa equivalente para generar sombra en Android.
        elevation: 5,
    },
    positionRight: {
        right: 24,
    },
    positionLeft: {
        left: 24,
    },
    label: {
        color: colors.white,
        fontSize: 22,
        fontWeight: 'bold',
    },
});