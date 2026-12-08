import { View, Text, StyleSheet } from 'react-native';

// Barre de temps qui se vide + secondes restantes.
// Props : temps (secondes restantes), duree (secondes au départ).
export default function ChronoBarre({ temps, duree }) {
    // Valeur déduite des props : pas besoin de state.
    const urgent = temps <= 5;

    return (
        <View style={styles.conteneur}>
            {/* Deux View côte à côte : "flex" donne à chacune une part de la largeur.
          La première (colorée) = temps restant, la seconde (vide) = temps écoulé. */}
            <View style={styles.piste}>
                <View style={[styles.rempli, { flex: temps }, urgent && styles.urgent]} />
                <View style={{ flex: duree - temps }} />
            </View>
            <Text style={[styles.secondes, urgent && styles.secondesUrgent]}>
                {temps} s
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    conteneur: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
    piste: {
        flex: 1,
        flexDirection: 'row',
        height: 10,
        backgroundColor: '#1e293b',
        borderRadius: 5,
    },
    rempli: { backgroundColor: '#6366f1', borderRadius: 5 },
    urgent: { backgroundColor: '#ef4444' },
    secondes: { color: '#94a3b8', fontSize: 16, width: 44, textAlign: 'right' },
    secondesUrgent: { color: '#ef4444', fontWeight: '700' },
});