import { useState, useEffect } from 'react';
import { ScrollView, View, Text, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import Reponse from '../components/Reponse';
import Bouton from '../components/Bouton';
import ChronoBarre from '../components/ChronoBarre';
import ModalFin from '../components/ModalFin';

const API = 'https://quizzapi.jomoreschi.fr/api/v2/quiz';
const DUREE = 15;                         // secondes par question
const TEMPS_ECOULE = '__temps_ecoule__';  // valeur spéciale de "choix"

// melanger : met un tableau dans un ordre aléatoire.
// (sort modifie le tableau : on lui passe toujours un tableau tout neuf.)
function melanger(tableau) {
    return tableau.sort(() => Math.random() - 0.5);
}

// normaliser : transforme une question de l'API en { id, question, bonne, reponses }.
// [q.answer].concat(q.badAnswers) crée un NOUVEAU tableau avec les 4 réponses.
function normaliser(q) {
    return {
        id: q.id,
        question: q.question,
        bonne: q.answer,
        reponses: melanger([q.answer].concat(q.badAnswers)),
    };
}

// Page 2 : le jeu. Cet écran DÉTIENT l'état de la partie.
// Props :
//   - theme      : { id, label } choisi sur l'accueil
//   - onTerminer : prévient le PARENT (App) du score final (remontée d'état)
//   - onQuitter  : retour à l'accueil
export default function JeuScreen({ theme, onTerminer, onQuitter }) {
    // --- STATES ---
    const [questions, setQuestions] = useState([]);      // les questions
    const [chargement, setChargement] = useState(true);  // appel API en cours
    const [erreur, setErreur] = useState(null);          // message d'erreur
    const [index, setIndex] = useState(0);               // question en cours
    const [score, setScore] = useState(0);               // bonnes réponses
    const [choix, setChoix] = useState(null);            // réponse cliquée (null = aucune)
    const [temps, setTemps] = useState(DUREE);           // secondes restantes
    const [fini, setFini] = useState(false);             // partie terminée ? (affiche la modale)
    const [partie, setPartie] = useState(0);             // compteur : relance le chargement

    // ---------------------------------------------------------------
    // useEffect n°1 : appel API (schéma du cours).
    // Dépendances [partie, theme.id] : il s'exécute au montage, puis quand
    // on rejoue (partie change) ou si le thème change.
    // Sans tableau, chaque setState relancerait l'effet : boucle infinie.
    // ---------------------------------------------------------------
    useEffect(() => {
        const controller = new AbortController();

        const charger = async () => {
            try {
                const url = theme.id
                    ? `${API}?limit=10&category=${theme.id}`
                    : `${API}?limit=10`;
                const r = await fetch(url, { signal: controller.signal });
                if (!r.ok) throw new Error(`Erreur API : ${r.status}`);
                const data = await r.json();
                if (data.quizzes.length === 0) throw new Error('Aucune question reçue.');
                setQuestions(data.quizzes.map(normaliser));
            } catch (err) {
                // Ajout au schéma du prof : si l'appel a été annulé volontairement
                // par le nettoyage, ce n'est pas une vraie erreur.
                if (controller.signal.aborted) return;
                setErreur(err.message);
            } finally {
                if (!controller.signal.aborted) setChargement(false);
            }
        };

        charger();
        return () => controller.abort(); // nettoyage
    }, [partie, theme.id]);

    // ---------------------------------------------------------------
    // useEffect n°2 : le chrono (notion hors cours : setTimeout).
    // On lance un timer d'1 seconde : quand il se déclenche, on retire 1 à
    // "temps". À 0, la question est comptée fausse (choix = TEMPS_ECOULE).
    // Dépendances : l'effet se relance à chaque changement de "temps" (nouveau
    // timer) et s'arrête dès qu'on répond ou que la partie finit.
    // Le return annule le timer en cours : sans lui, des timers
    // s'empileraient (ex. si on répond avant la fin de la seconde).
    // ---------------------------------------------------------------
    useEffect(() => {
        // Pas de chrono pendant le chargement, l'erreur, après une réponse ou à la fin.
        if (chargement || erreur || fini || choix !== null) return;

        const timer = setTimeout(() => {
            if (temps <= 1) {
                setTemps(0);
                setChoix(TEMPS_ECOULE);
            } else {
                setTemps(temps - 1);
            }
        }, 1000);

        return () => clearTimeout(timer);
    }, [temps, choix, chargement, erreur, fini]);

    // rejouer : remet tout à zéro puis relance le chargement (via "partie").
    const rejouer = () => {
        setQuestions([]);
        setIndex(0);
        setScore(0);
        setChoix(null);
        setErreur(null);
        setTemps(DUREE);
        setFini(false);
        setChargement(true);
        setPartie(partie + 1);
    };

    // abandonner : demande confirmation avec une Alert.
    // La suite (quitter) est dans le onPress du bouton : l'Alert n'attend pas.
    const abandonner = () => {
        Alert.alert('Abandonner la partie ?', 'Ton score ne sera pas enregistré.', [
            { text: 'Continuer', style: 'cancel' },
            { text: 'Abandonner', style: 'destructive', onPress: onQuitter },
        ]);
    };

    // --- ÉTAT : chargement ---
    if (chargement) {
        return (
            <View style={styles.centre}>
                <ActivityIndicator size="large" color="#6366f1" />
                <Text style={styles.info}>Chargement des questions…</Text>
            </View>
        );
    }

    // --- ÉTAT : erreur réseau / API ---
    if (erreur) {
        return (
            <View style={styles.centre}>
                <Text style={styles.erreur}>{erreur}</Text>
                <Bouton texte="Réessayer" onPress={rejouer} />
                <Bouton texte="Retour à l'accueil" secondaire onPress={onQuitter} />
            </View>
        );
    }

    // --- ÉTAT : jeu ---
    // q = question en cours (valeur déduite, pas de state).
    const q = questions[index];

    // etatDe : couleur d'une réponse (neutre / bonne / mauvaise).
    const etatDe = (rep) => {
        if (choix === null) return 'neutre';
        if (rep === q.bonne) return 'bonne';
        if (rep === choix) return 'mauvaise';
        return 'neutre';
    };

    // repondre : appelée à l'appui sur une réponse.
    const repondre = (rep) => {
        if (choix !== null) return;               // déjà répondu
        setChoix(rep);
        if (rep === q.bonne) setScore(score + 1);
    };

    // suivante : question suivante, ou fin de partie.
    const suivante = () => {
        if (index + 1 === questions.length) {
            setFini(true);                          // ouvre la modale
            onTerminer(score, questions.length);    // prévient le parent (App)
        } else {
            setChoix(null);
            setTemps(DUREE);
            setIndex(index + 1);
        }
    };

    return (
        <ScrollView style={styles.scroll}>
            <View style={styles.ecran}>
                <View style={styles.entete}>
                    <Text style={styles.compteur}>
                        {theme.label} · Question {index + 1} / {questions.length}
                    </Text>
                    <Text style={styles.compteur}>Score : {score}</Text>
                </View>

                <ChronoBarre temps={temps} duree={DUREE} />

                <View style={styles.carte}>
                    <Text style={styles.question}>{q.question}</Text>
                </View>

                {/* Les 4 réponses : un composant Reponse par réponse (map + key). */}
                {q.reponses.map((rep) => (
                    <Reponse
                        key={rep}
                        texte={rep}
                        etat={etatDe(rep)}
                        onPress={() => repondre(rep)}
                    />
                ))}

                {choix === TEMPS_ECOULE && (
                    <Text style={styles.tempsEcoule}>Temps écoulé !</Text>
                )}

                {choix !== null && !fini && (
                    <Bouton
                        texte={index + 1 === questions.length ? 'Voir le score' : 'Question suivante'}
                        onPress={suivante}
                    />
                )}

                <Bouton texte="Abandonner" secondaire onPress={abandonner} />

                {/* Modale de fin : "visible" est piloté par le state "fini". */}
                <ModalFin
                    visible={fini}
                    score={score}
                    total={questions.length}
                    onRejouer={rejouer}
                    onFermer={onQuitter}
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scroll: { flex: 1 },
    ecran: { padding: 20 },
    centre: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
    entete: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
    compteur: { color: '#94a3b8', fontSize: 15 },
    carte: {
        backgroundColor: '#1e293b',
        borderRadius: 18,
        padding: 22,
        marginBottom: 20,
        minHeight: 130,
        justifyContent: 'center',
    },
    question: { color: '#f8fafc', fontSize: 21, fontWeight: '600', textAlign: 'center' },
    info: { color: '#94a3b8', fontSize: 17, marginTop: 12 },
    erreur: { color: '#ef4444', fontSize: 18, textAlign: 'center', marginBottom: 12 },
    tempsEcoule: {
        color: '#ef4444',
        fontSize: 18,
        fontWeight: '700',
        textAlign: 'center',
        marginTop: 4,
    },
});