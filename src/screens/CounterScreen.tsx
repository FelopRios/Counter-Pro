/**
 * @file CounterScreen.tsx
 * @description Pantalla principal de la aplicación CounterPro.
 * Orquesta la vista conectando el hook de estado `useCounter` con los componentes
 * presentacionales (`StepSelector`, `FAB`) y una lista virtualizada (`FlatList`) para el historial.
 */
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Pressable,
    SafeAreaView,
    Platform,
    StatusBar as RNStatusBar,
} from 'react-native';
import FAB from '../components/FAB';
import StepSelector from '../components/StepSelector';
import { useCounter } from '../hooks/useCounter';
import { colors } from '../theme/colors';

// Constante fuera del componente para no recrear el arreglo en cada re-renderizado.
const AVAILABLE_STEPS = [1, 5, 10];

/**
 * Componente de pantalla principal del contador con meta visual, selector de paso e historial.
 */
export default function CounterScreen() {
    // Desestructura estados, valores derivados y acciones desde el custom hook `useCounter`.
    const {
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
    } = useCounter(0, 100);

    return (
        // SafeAreaView evita que el contenido se solape con el notch o bordes del sistema (especialmente en iOS).
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* Encabezado con título e instrucción de reinicio */}
                <Text style={styles.headerTitle}>CounterPro</Text>
                <Text style={styles.headerSubtitle}>
                    Mantén presionado cualquier botón para reiniciar
                </Text>

                {/* Tarjeta principal del contador: insignia de meta, número gigante y barra de progreso */}
                <View style={styles.card}>
                    {/* Insignia (badge) que cambia de color azul a verde al cumplir la meta */}
                    <View
                        style={[
                            styles.badge,
                            { backgroundColor: isGoalReached ? '#DCFCE7' : '#DBEAFE' },
                        ]}
                    >
                        <Text
                            style={[
                                styles.badgeText,
                                { color: isGoalReached ? colors.success : colors.primary },
                            ]}
                        >
                            {isGoalReached ? '¡Meta alcanzada!' : `Meta: ${count} / ${goal}`}
                        </Text>
                    </View>

                    {/* Valor numérico actual del contador */}
                    <Text style={styles.textHuge}>{count}</Text>

                    {/* Barra de progreso: el contenedor externo es el riel y el interno crece según `progress%` */}
                    <View style={styles.progressTrack}>
                        <View
                            style={[
                                styles.progressFill,
                                {
                                    width: `${progress}%`,
                                    backgroundColor: isGoalReached ? colors.success : colors.primary,
                                },
                            ]}
                        />
                    </View>
                </View>

                {/* Selector de paso controlado: recibe opciones, el valor actual y el setter */}
                <StepSelector
                    steps={AVAILABLE_STEPS}
                    selectedStep={step}
                    onSelectStep={setStep}
                />

                {/* Cabecera de la sección de historial; el botón "Limpiar" solo aparece si hay registros */}
                <View style={styles.historyHeader}>
                    <Text style={styles.historyTitle}>Historial reciente</Text>
                    {history.length > 0 && (
                        <Pressable onPress={clearHistory}>
                            <Text style={styles.clearText}>Limpiar</Text>
                        </Pressable>
                    )}
                </View>

                {/* Lista virtualizada (FlatList) que renderiza eficientemente las filas del historial */}
                <FlatList
                    data={history}
                    keyExtractor={(item) => item.id}
                    style={styles.historyList}
                    // Espacio inferior extra para que el último ítem no quede tapado por los botones FAB flotantes.
                    contentContainerStyle={{ paddingBottom: 100 }}
                    // Se muestra automáticamente cuando el arreglo `history` está vacío.
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>Aún no hay movimientos registrados.</Text>
                    }
                    renderItem={({ item }) => (
                        <View style={styles.historyRow}>
                            <View>
                                <Text style={styles.historyAction}>{item.action}</Text>
                                <Text style={styles.historyTime}>{item.timestamp}</Text>
                            </View>
                            <Text style={styles.historyValue}>Total: {item.resultingValue}</Text>
                        </View>
                    )}
                />

                {/* Botones flotantes reutilizables (izquierda para restar, derecha para sumar; ambos reinician al mantener) */}
                <FAB
                    label={`-${step}`}
                    position="left"
                    color={colors.danger}
                    onPress={decrement}
                    onLongPress={reset}
                />

                <FAB
                    label={`+${step}`}
                    position="right"
                    color={colors.primary}
                    onPress={increment}
                    onLongPress={reset}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
        // En Android, SafeAreaView no siempre compensa la barra de estado, por eso se suma su altura manualmente.
        paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0,
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 16,
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: colors.textPrimary,
        textAlign: 'center',
    },
    headerSubtitle: {
        fontSize: 13,
        color: colors.textSecondary,
        textAlign: 'center',
        marginBottom: 20,
    },
    card: {
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        marginBottom: 20,
        borderWidth: 1,
        borderColor: colors.border,
        // Sombra sutil multiplataforma (shadow* para iOS, elevation para Android).
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
    },
    badge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        marginBottom: 8,
    },
    badgeText: {
        fontSize: 13,
        fontWeight: '700',
    },
    textHuge: {
        fontSize: 84,
        fontWeight: 'bold',
        color: colors.textPrimary,
    },
    progressTrack: {
        width: '100%',
        height: 10,
        backgroundColor: colors.border,
        borderRadius: 5,
        // `overflow: 'hidden'` recorta la barra interna para que respete las esquinas redondeadas.
        overflow: 'hidden',
        marginTop: 12,
    },
    progressFill: {
        height: '100%',
        borderRadius: 5,
    },
    historyHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    historyTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    clearText: {
        fontSize: 14,
        color: colors.danger,
        fontWeight: '600',
    },
    historyList: {
        flex: 1,
    },
    emptyText: {
        textAlign: 'center',
        color: colors.textSecondary,
        marginTop: 20,
        fontSize: 14,
    },
    historyRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: 12,
        borderRadius: 12,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: colors.border,
    },
    historyAction: {
        fontSize: 15,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    historyTime: {
        fontSize: 12,
        color: colors.textSecondary,
    },
    historyValue: {
        fontSize: 15,
        fontWeight: 'bold',
        color: colors.primary,
    },
});