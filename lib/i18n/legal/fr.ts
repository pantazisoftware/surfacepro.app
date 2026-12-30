import type { LegalDict } from "./en";

export const legalFr: LegalDict = {
  updated: "Dernière mise à jour : {date}",
  note: "Cette page est une traduction. En cas de différence avec la version anglaise, c’est la version anglaise qui s’applique :",
  privacy: {
    meta: {
      title: "Politique de confidentialité",
      description: "SurfacePro garde vos mesures sur votre téléphone. Ni compte, ni publicité, ni statistiques. À quoi accèdent les apps iPhone et Android, et pourquoi.",
    },
    title: "Confidentialité.",
    tagline: "Vos mesures restent sur votre téléphone.",
    points: [
      { name: "Compte", value: "Aucun" },
      { name: "Publicité", value: "Aucune" },
      { name: "Statistiques et suivi dans l’app", value: "Aucun" },
      { name: "Nos serveurs", value: "Aucun" },
    ],
    body: `
## Présentation
SurfacePro (« nous », « notre », « l’application ») est un outil de mesure de surfaces pour iPhone et Android. La présente politique explique à quoi l’application accède, comment ces données sont utilisées et quels sont vos droits.

## Caméra
- **Finalité :** mesurer des surfaces en réalité augmentée, avec ARKit sur iPhone et les Services Google Play pour la RA sur Android.
- **Stockage :** le flux de la caméra est traité en temps réel sur votre appareil. Nous n’enregistrons, ne transmettons et ne conservons aucune vidéo.
- **Captures d’écran facultatives :** si vous activez la capture d’écran dans « Settings » (réglages), une capture est enregistrée sur votre appareil avec chaque mesure.

## Localisation
- **Finalité :** placer les coins à leurs coordonnées réelles dans les mesures GPS et, si vous le souhaitez, associer un lieu aux mesures AR.
- **Stockage :** les coordonnées sont conservées sur votre appareil avec les mesures enregistrées.
- **Contrôle :** vous pouvez désactiver l’ajout du lieu aux mesures AR dans « Settings ». Le relevé d’un contour à pied nécessite l’accès à la localisation.
- **Noms de lieux :** lorsque vous enregistrez une mesure associée à un lieu, ses coordonnées sont envoyées au service de géocodage du système de votre téléphone (Apple sur iPhone, Google sur Android) afin de trouver la ville et la région.
- **Cartes :** les cartes sont affichées avec Apple Plans sur iPhone et Google Maps sur Android.

## Mouvement et capteurs
Le baromètre, lorsqu’il est disponible, sert à déterminer l’altitude et la pente dans les mesures GPS. Le mode AR utilise les capteurs de mouvement pour suivre les surfaces. Les valeurs d’altitude sont conservées sur votre appareil avec la mesure et ne nous sont pas envoyées.

## Mesures
- **Stockage :** les surfaces, périmètres, points et annotations sont conservés sur votre appareil. Nous ne pouvons pas les voir.
- **Exportation :** les fichiers PDF, KML, GPX et CSV sont créés sur votre appareil et ne sont partagés que lorsque vous les partagez.
- **Liens vers la carte :** si vous choisissez « Share Map Link » (partager le lien vers la carte), les coordonnées de la forme sont inscrites dans un lien vers geojson.io, un service tiers d’affichage de cartes. Elles ne sont partagées que lorsque vous envoyez ou ouvrez ce lien.
- **« Recently Deleted » (supprimées récemment) :** les mesures supprimées restent {trashDays} jours sur votre appareil afin que vous puissiez les restaurer, puis elles sont effacées.
- **Sauvegardes de l’appareil :** si vous sauvegardez votre téléphone avec Apple ou Google, les données de l’application peuvent faire partie de cette sauvegarde.

## Achats
Pro est un achat intégré unique, traité par Apple via l’App Store ou par Google via Google Play. Nous ne recevons et ne conservons aucune donnée de paiement. L’application vérifie votre achat auprès du service de la boutique concernée. Aucun autre service d’achat n’est utilisé.

## Ce que nous ne collectons pas
- Votre nom, votre adresse e-mail ou d’autres identifiants
- Des données statistiques ou publicitaires
- Vos mesures, vos photos ou votre position. Nous n’exploitons aucun serveur susceptible de les recevoir.

## Services d’Apple et de Google
Sur Android, le mode AR repose sur les Services Google Play pour la RA (ARCore), fournis par Google LLC et régis par les [Règles de confidentialité de Google](https://policies.google.com/privacy). Ces mêmes règles s’appliquent à Google Maps et à Google Play. Les services d’Apple sont couverts par la [Politique de confidentialité d’Apple](https://www.apple.com/legal/privacy/).

## Ce site web
Nous n’utilisons pas de cookies publicitaires sur surfacepro.app. Nous comptons les visites avec Repora (repora.ro). Ce service reçoit les pages que vous ouvrez et la page d’où vous venez, jusqu’où vous faites défiler, les clics répétés et les erreurs d’une page, les clics sur les boutons des stores, les outils gratuits que vous utilisez, la largeur de votre écran et des données techniques telles que votre adresse IP et le type de navigateur.

- **Avant votre réponse :** Repora fonctionne dès la première page et ne conserve rien sur votre appareil. Il reconnaît votre navigateur à son adresse IP et à son type jusqu’à la fin de la journée.
- **Si vous acceptez :** votre navigateur garde un identifiant aléatoire, qui nous permet de reconnaître vos visites suivantes.
- **Si vous refusez :** Repora est bloqué et l’identifiant supprimé.
- **Changer de réponse :** utilisez « Réglages des cookies » en bas de chaque page. Seul votre navigateur garde la réponse en mémoire.

Les noms et le contenu des fichiers que vous ouvrez dans les outils de carte, et ce que vous saisissez dans les calculateurs, ne font pas partie des statistiques.

Le site est hébergé par Cloudflare, qui traite des données techniques, telles que les adresses IP, pour fournir les pages. Cloudflare indique également à la page le pays auquel correspond votre adresse IP, afin d’afficher des pieds ou des mètres et de vous proposer votre langue. Nous ne conservons pas cette information. Si vous choisissez une langue, seul votre navigateur la garde en mémoire. Le badge en bas de page est chargé depuis webscore.now. Les outils de carte ouvrent vos fichiers dans le navigateur et ne nous les envoient jamais. Dès que vous ouvrez un fichier ou saisissez des coordonnées dans le lecteur KML ou l’export Google Earth, le fond de carte est chargé depuis OpenStreetMap, qui reçoit alors votre adresse IP et la partie de la carte que vous regardez. Sa [politique de confidentialité](https://osmfoundation.org/wiki/Privacy_Policy) s’applique.

## Enfants
SurfacePro ne collecte pas sciemment de données auprès d’enfants de moins de 13 ans. L’application n’a pas besoin d’informations personnelles pour fonctionner.

## Vos droits
- **Accès :** consultez toutes les mesures enregistrées dans l’application.
- **Suppression :** supprimez des mesures une par une, ou supprimez l’application pour effacer tout ce qui est conservé sur l’appareil.
- **Exportation :** exportez vos mesures à tout moment avec Pro.

## Modifications
Nous pouvons mettre à jour la présente politique. La date en haut de la page indique la version la plus récente.

## Contact
Des questions ? Écrivez à [{email}](mailto:{email}).
`,
  },
  terms: {
    meta: {
      title: "Conditions d’utilisation",
      description: "Conditions d’utilisation de l’application de mesure SurfacePro sur iPhone et Android : précision, achat unique de Pro, remboursements et usages autorisés.",
    },
    title: "Conditions.",
    tagline: "Des estimations, pas un relevé de géomètre.",
    points: [
      { name: "Pro", value: "Un achat, sans abonnement" },
      { name: "Remboursement", value: "Via Apple ou Google" },
      { name: "Droit applicable", value: "Roumanie" },
    ],
    body: `
## 1. Acceptation
En téléchargeant, en installant ou en utilisant SurfacePro (« l’application »), vous acceptez les présentes Conditions d’utilisation. Si vous ne les acceptez pas, n’utilisez pas l’application.

## 2. Le service
SurfacePro est un outil de mesure de surfaces pour iPhone et Android. Il mesure de deux façons :
- **AR :** utilise la caméra et la réalité augmentée pour placer les points de mesure.
- **GPS :** place les points à leurs coordonnées réelles, en parcourant un contour à pied ou en posant des repères sur une carte.

## 3. Précision des mesures
SurfacePro est une aide pratique à la mesure, et non un instrument de topographie certifié.
- Les mesures sont des **estimations**. Elles varient selon le matériel, les conditions, l’éclairage, le type de surface et le signal GPS.
- La précision du mode AR dépend de l’appareil. Le LiDAR et la détection de la profondeur peuvent l’améliorer.
- La précision du GPS dépend du signal des satellites et peut varier de plusieurs mètres. Les images de la carte peuvent être anciennes ou légèrement décalées.
- **Ne vous fiez pas à SurfacePro pour des relevés à valeur légale, des limites de propriété, des études techniques de construction ou tout usage dans lequel une erreur de mesure pourrait entraîner une perte financière, un litige de propriété ou un risque pour la sécurité.**
- Pour un usage professionnel ou légal, consultez un géomètre-expert.

## 4. Achat intégré

### Version gratuite
La version gratuite comprend jusqu’à {freePoints} points par forme et {freeSaves} mesures enregistrées.

### Pro
- Un achat unique débloque toutes les fonctionnalités Pro, notamment jusqu’à {proPoints} points par forme, un nombre illimité de mesures enregistrées, plusieurs formes dans une même mesure, les dossiers, l’exportation en PDF, KML, GPX et CSV, les liens vers la carte, les distances entre les formes et les annotations sur le plan.
- Il n’y a ni abonnement ni frais récurrents.
- Le prix est affiché dans l’application avant l’achat.
- Le paiement est débité de votre compte Apple ou Google lorsque vous confirmez.
- L’App Store et Google Play sont indépendants. Un achat sur l’un ne débloque pas Pro sur l’autre.

### Remboursements
Les achats sont traités par la boutique auprès de laquelle vous avez acheté, et les demandes de remboursement doivent lui être adressées : [remboursements Apple](https://support.apple.com/118223) ou [remboursements Google Play](https://support.google.com/googleplay/answer/2479637).

## 5. Utilisation autorisée
Utilisez SurfacePro uniquement à des fins licites. Il vous est interdit :
- d’utiliser l’application pour pénétrer sans autorisation sur une propriété ou pour mesurer un bien auquel vous n’avez pas le droit d’accéder
- de procéder à l’ingénierie inverse, à la décompilation ou au désassemblage de l’application
- de redistribuer, de concéder en sous-licence ou de revendre l’application ou son contenu
- d’utiliser l’application d’une manière contraire aux lois ou règlements applicables

## 6. Propriété intellectuelle
SurfacePro, y compris sa conception, son code, ses éléments graphiques et son contenu, appartient au développeur et est protégé par le droit d’auteur et les lois relatives à la propriété intellectuelle. Vous recevez une licence limitée, non exclusive et non transférable d’utilisation de l’application pour des mesures personnelles ou professionnelles.

## 7. Confidentialité
Votre utilisation de SurfacePro est également régie par notre [Politique de confidentialité](privacy). En utilisant l’application, vous consentez aux pratiques en matière de données qui y sont décrites.

## 8. Limitation de responsabilité
Dans toute la mesure permise par la loi :
- SurfacePro est fourni « en l’état », sans garantie d’aucune sorte, expresse ou implicite.
- Nous ne garantissons pas que les mesures seront exactes, complètes ou exemptes d’erreurs.
- Nous ne sommes pas responsables des dommages résultant de votre utilisation de l’application ou de l’impossibilité de l’utiliser, y compris les dommages directs, indirects, accessoires ou consécutifs.
- Notre responsabilité totale ne peut dépasser le montant que vous avez payé pour l’application au cours des 12 mois précédant la réclamation.

## 9. Indemnisation
Vous acceptez d’indemniser le développeur et de le dégager de toute responsabilité en cas de réclamations, de pertes ou de dommages résultant de votre utilisation de SurfacePro, y compris de la confiance accordée aux mesures fournies par l’application.

## 10. Résiliation
Nous pouvons résilier ou suspendre votre accès à l’application à tout moment et sans préavis, en cas de comportement que nous estimons contraire aux présentes Conditions ou préjudiciable aux autres utilisateurs ou à l’application.

## 11. Modifications
Nous pouvons mettre à jour les présentes Conditions de temps à autre. Si vous continuez à utiliser l’application après une modification, vous acceptez les nouvelles conditions. Les modifications importantes seront communiquées par le biais des mises à jour de l’application.

## 12. Droit applicable
Les présentes Conditions sont régies par le droit roumain, sans égard aux règles de conflit de lois.

## 13. Conditions des boutiques
Sur iPhone, votre utilisation est également soumise au [Contrat de licence utilisateur final standard](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) d’Apple. Sur Android, les [Conditions d’utilisation de Google Play](https://play.google.com/about/play-terms/) s’appliquent également.

## 14. Contact
Des questions ? Écrivez à [{email}](mailto:{email}).
`,
  },
};
