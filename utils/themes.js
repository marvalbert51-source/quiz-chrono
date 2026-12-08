// Liste des thèmes proposés sur l'accueil.
// "id" est la valeur envoyée à l'API (paramètre category).
// id: null = pas de filtre = questions mélangées.
const THEMES = [
    { id: null, label: 'Mélange' },
    { id: 'science', label: 'Science' },
    { id: 'jeux_videos', label: 'Jeux vidéo' },
    { id: 'histoire', label: 'Histoire' },
    { id: 'geographie', label: 'Géographie' },
    { id: 'culture_generale', label: 'Culture générale' },
];

export default THEMES;