import { View, Text, FlatList, StyleSheet } from 'react-native';
import Bouton from '../components/Bouton';

// Page 3 : historique des parties.
// Props :
//   - parties  : tableau d'objets { id, score, total, theme }
//   - onRetour : retour à l'accueil
export default function HistoriqueScreen({ parties, onRetour }) {
    return (
        <View style={styles.ecran}>
            <Text style={styles.titre}>Historique</Text>

            {/* État "liste vide" : un ternaire choisit quoi afficher. */}
            {parties.length === 0 ? (
                <Text style={styles.vide}>Aucune partie jouée pour l'instant.</Text>
            ) : (
                <FlatList
                    data={parties}                          // les données à afficher
                    keyExtractor={(p) => String(p.id)}      // clé unique de chaque ligne
                    renderItem={({ item }) => (             // comment dessiner UNE ligne
                        <View style={styles.ligne}>
                            <Text style={styles.theme}>{item.theme}</Text>
                            <Text
                                style={[
                                    styles.score,
                                    item.score / item.total >= 0.7 && styles.scoreBon, // style conditionnel
                                ]}>
                                {item.score} / {item.total}
                            </Text>
                        </View>
                    )}
                />
            )}

            <Bouton texte="Retour" secondaire onPress={onRetour} />
        </View>
    );
}

const styles = StyleSheet.create({
    ecran: { flex: 1, padding: 20 },
    titre: { color: '#f8fafc', fontSize: 30, fontWeight: '800', marginBottom: 16 },
    ligne: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#1e293b',
        borderRadius: 14,
        padding: 16,
        marginBottom: 10,
    },
    theme: { color: '#cbd5e1', fontSize: 17 },
    score: { color: '#f8fafc', fontSize: 20, fontWeight: '700' },
    scoreBon: { color: '#22c55e' },
    vide: { color: '#94a3b8', fontSize: 17, textAlign: 'center', marginTop: 40 },
});