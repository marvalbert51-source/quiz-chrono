import { Modal, View, Text, StyleSheet } from 'react-native';
import Bouton from './Bouton';

// Fenêtre affichée à la fin d'une partie.
// Props :
//   - visible   : true = la modale est affichée
//   - score, total : résultat de la partie
//   - onRejouer : relance une partie
//   - onFermer  : retour à l'accueil
export default function ModalFin({ visible, score, total, onRejouer, onFermer }) {
    // Message déduit du score (pas de state).
    const ratio = total > 0 ? score / total : 0;
    let message = 'Retente ta chance !';
    if (ratio >= 0.7) {
        message = 'Bravo !';
    } else if (ratio >= 0.4) {
        message = 'Pas mal !';
    }

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            // Sortie ANDROID : bouton retour du téléphone.
            onRequestClose={onFermer}>
            <View style={styles.fond}>
                <View style={styles.boite}>
                    <Text style={styles.titre}>Partie terminée</Text>
                    <Text style={styles.score}>{score} / {total}</Text>
                    <Text style={styles.message}>{message}</Text>
                    <Bouton texte="Rejouer" onPress={onRejouer} />
                    {/* Sortie iOS (et Android) : bouton visible. */}
                    <Bouton texte="Retour à l'accueil" secondaire onPress={onFermer} />
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    fond: {
        flex: 1, backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center', padding: 24,
    },
    boite: { backgroundColor: '#1e293b', borderRadius: 20, padding: 24 },
    titre: { color: '#f8fafc', fontSize: 24, fontWeight: '700', textAlign: 'center' },
    score: { color: '#6366f1', fontSize: 48, fontWeight: '800', textAlign: 'center', marginVertical: 8 },
    message: { color: '#94a3b8', fontSize: 18, textAlign: 'center', marginBottom: 8 },
});