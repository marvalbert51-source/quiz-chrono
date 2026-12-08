import { useState } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import Bouton from '../components/Bouton';
import { THEMES } from '../utils/themes';

// Page 1 : accueil.
// Props :
//   - parties      : historique des parties (pour les stats)
//   - onJouer      : appelée avec le thème choisi pour lancer le jeu
//   - onHistorique : ouvre la page historique
export default function AccueilScreen({ parties, onJouer, onHistorique }) {
    // State local : le thème sélectionné (seul cet écran en a besoin).
    const [theme, setTheme] = useState(THEMES[0]);

    // Meilleur score : valeur déduite de "parties" (pas de state).
    let meilleur = null;
    for (const p of parties) {
        if (meilleur === null || p.score > meilleur) {
            meilleur = p.score;
        }
    }

    return (
        <ScrollView style={styles.scroll}>
            <View style={styles.ecran}>
                <Text style={styles.titre}>Quiz Chrono</Text>
                <Text style={styles.sousTitre}>10 questions · 15 secondes chacune</Text>

                <Text style={styles.section}>Choisis un thème</Text>

                {/* Un Pressable par thème, créé avec map (key unique obligatoire). */}
                {THEMES.map((t) => {
                    const actif = theme.label === t.label;
                    return (
                        <Pressable
                            key={t.label}
                            onPress={() => setTheme(t)}
                            style={({ pressed }) => [
                                styles.choix,
                                actif && styles.choixActif,   // style conditionnel
                                pressed && styles.appui,      // retour visuel à l'appui
                            ]}>
                            <Text style={[styles.choixTexte, actif && styles.choixTexteActif]}>
                                {t.label}
                            </Text>
                        </Pressable>
                    );
                })}

                <View style={styles.stats}>
                    <Text style={styles.statTexte}>Parties jouées : {parties.length}</Text>
                    <Text style={styles.statTexte}>
                        Meilleur score : {meilleur === null ? '—' : meilleur}
                    </Text>
                </View>

                {/* () => onJouer(theme) : on n'appelle pas la fonction à l'affichage. */}
                <Bouton texte="Jouer" onPress={() => onJouer(theme)} />
                <Bouton texte="Historique" secondaire onPress={onHistorique} />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scroll: { flex: 1 },
    ecran: { padding: 24 },
    titre: { color: '#f8fafc', fontSize: 38, fontWeight: '800', textAlign: 'center' },
    sousTitre: { color: '#94a3b8', fontSize: 16, textAlign: 'center', marginBottom: 24 },
    section: { color: '#cbd5e1', fontSize: 16, marginBottom: 12 },
    choix: {
        borderWidth: 2,
        borderColor: '#334155',
        borderRadius: 14,
        paddingVertical: 14,
        paddingHorizontal: 18,
        marginBottom: 10,
    },
    choixActif: { backgroundColor: '#6366f1', borderColor: '#6366f1' },
    choixTexte: { color: '#cbd5e1', fontSize: 17 },
    choixTexteActif: { color: 'white', fontWeight: '600' },
    appui: { opacity: 0.7 },
    stats: {
        backgroundColor: '#1e293b',
        borderRadius: 14,
        padding: 16,
        marginTop: 8,
        marginBottom: 8,
    },
    statTexte: { color: '#cbd5e1', fontSize: 16, marginVertical: 2 },
});