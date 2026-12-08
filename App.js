import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AccueilScreen from './screens/AccueilScreen';
import JeuScreen from './screens/JeuScreen';
import HistoriqueScreen from './screens/HistoriqueScreen';
import { THEMES } from './utils/themes';

// Contenu : décide quelle page afficher et garde l'historique
// (partagé entre l'accueil, le jeu et la page historique).
function Contenu() {
  // Zone sûre : marges à laisser sous l'encoche et la barre du bas.
  const insets = useSafeAreaInsets();

  const [ecran, setEcran] = useState('accueil'); // 'accueil' | 'jeu' | 'historique'
  const [theme, setTheme] = useState(THEMES[0]); // thème de la partie en cours
  const [parties, setParties] = useState([]);    // historique des parties

  // lancer : appelée par l'accueil avec le thème choisi.
  const lancer = (themeChoisi) => {
    setTheme(themeChoisi);
    setEcran('jeu');
  };

  // enregistrer : appelée par JeuScreen à la fin d'une partie.
  // concat crée un NOUVEAU tableau (un push ne redessinerait rien).
  const enregistrer = (score, total) => {
    const partie = { id: parties.length + 1, score, total, theme: theme.label };
    setParties([partie].concat(parties)); // la plus récente en premier
  };

  // Choix de la page à afficher.
  let contenu;
  if (ecran === 'jeu') {
    contenu = (
        <JeuScreen
            theme={theme}
            onTerminer={enregistrer}
            onQuitter={() => setEcran('accueil')}
        />
    );
  } else if (ecran === 'historique') {
    contenu = (
        <HistoriqueScreen parties={parties} onRetour={() => setEcran('accueil')} />
    );
  } else {
    contenu = (
        <AccueilScreen
            parties={parties}
            onJouer={lancer}
            onHistorique={() => setEcran('historique')}
        />
    );
  }

  return (
      <View style={[styles.app, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
        <StatusBar style="light" />
        {contenu}
      </View>
  );
}

// App : enveloppe tout dans SafeAreaProvider, nécessaire pour useSafeAreaInsets.
export default function App() {
  return (
      <SafeAreaProvider>
        <Contenu />
      </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: '#0f172a' },
});