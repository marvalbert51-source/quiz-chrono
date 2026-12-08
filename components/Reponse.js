import { Pressable, Text, StyleSheet } from 'react-native';

// Un bouton de réponse.
// Props reçues du parent (App) :
//   - texte   : le texte de la réponse
//   - etat    : 'neutre' | 'bonne' | 'mauvaise' (détermine la couleur)
//   - onPress : fonction à appeler quand on appuie
export default function Reponse({ texte, etat, onPress }) {
    return (
        <Pressable
            onPress={onPress}
            // Pressable donne accès à "pressed" (vrai tant qu'on appuie).
            // Le style est un tableau : les derniers styles écrasent les premiers.
            // "condition && style" n'ajoute le style que si la condition est vraie.
            style={({ pressed }) => [
                styles.bouton,
                etat === 'bonne' && styles.bonne,
                etat === 'mauvaise' && styles.mauvaise,
                pressed && styles.appui,
            ]}>
            <Text style={styles.texte}>{texte}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    bouton: {
        backgroundColor: '#1e293b',
        borderWidth: 2,
        borderColor: '#334155',
        borderRadius: 14,
        paddingVertical: 16,
        paddingHorizontal: 18,
        marginBottom: 12,
    },
    bonne: { backgroundColor: '#14532d', borderColor: '#22c55e' },
    mauvaise: { backgroundColor: '#7f1d1d', borderColor: '#ef4444' },
    appui: { opacity: 0.7, transform: [{ scale: 0.97 }] },
    texte: { color: '#f8fafc', fontSize: 17 },
});