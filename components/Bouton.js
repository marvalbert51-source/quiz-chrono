import { Pressable, Text, StyleSheet } from 'react-native';

// Bouton réutilisé partout dans l'app.
// Props :
//   - texte      : le texte affiché
//   - onPress    : fonction appelée à l'appui
//   - secondaire : true = bouton discret (contour), sinon bouton plein
export default function Bouton({ texte, onPress, secondaire }) {
    return (
        <Pressable
            onPress={onPress}
            // pressed = vrai tant qu'on appuie : retour visuel.
            style={({ pressed }) => [
                styles.bouton,
                secondaire && styles.secondaire,
                pressed && styles.appui,
            ]}>
            <Text style={[styles.texte, secondaire && styles.texteSecondaire]}>
                {texte}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    bouton: {
        backgroundColor: '#6366f1',
        borderRadius: 14,
        paddingVertical: 16,
        paddingHorizontal: 32,
        alignItems: 'center',
        marginTop: 12,
    },
    secondaire: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: '#475569',
    },
    appui: { opacity: 0.7, transform: [{ scale: 0.97 }] },
    texte: { color: 'white', fontSize: 17, fontWeight: '600' },
    texteSecondaire: { color: '#cbd5e1' },
});