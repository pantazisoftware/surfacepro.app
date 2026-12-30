import type { LegalDict } from "./en";

export const legalRo: LegalDict = {
  updated: "Ultima actualizare: {date}",
  note: "Aceasta este o traducere. Dacă diferă de versiunea în limba engleză, se aplică versiunea în limba engleză:",
  privacy: {
    meta: {
      title: "Politica de confidențialitate",
      description: "SurfacePro păstrează măsurătorile pe telefonul tău. Fără cont, fără reclame, fără statistici. Ce accesează aplicațiile pentru iPhone și Android și de ce.",
    },
    title: "Confidențialitate.",
    tagline: "Măsurătorile tale rămân pe telefon.",
    points: [
      { name: "Cont", value: "Nu există" },
      { name: "Reclame", value: "Nu există" },
      { name: "Statistici și urmărire în aplicație", value: "Nu există" },
      { name: "Serverele noastre", value: "Nu există" },
    ],
    body: `
## Prezentare generală
SurfacePro („noi”, „aplicația”) este un instrument de măsurare a suprafețelor pentru iPhone și Android. Această politică explică ce accesează aplicația, cum sunt folosite datele și ce drepturi ai.

## Camera telefonului
- **Scop:** măsurarea suprafețelor în realitate augmentată, cu ARKit pe iPhone și cu Servicii Google Play pentru RA pe Android.
- **Stocare:** imaginea de la cameră este procesată în timp real pe dispozitivul tău. Nu înregistrăm, nu transmitem și nu stocăm materiale video.
- **Capturi de ecran opționale:** dacă activezi capturile de ecran în „Settings” (Setări), la fiecare măsurătoare se salvează o captură pe dispozitivul tău.

## Locația
- **Scop:** plasarea colțurilor la coordonate reale în măsurătorile GPS și, dacă alegi acest lucru, adăugarea locației la măsurătorile AR.
- **Stocare:** coordonatele sunt stocate pe dispozitivul tău, ca parte a măsurătorilor salvate.
- **Control:** poți dezactiva adăugarea locației la măsurătorile AR în „Settings” (Setări). Măsurarea la pas are nevoie de acces la locație.
- **Nume de locuri:** când salvezi o măsurătoare care are o locație, coordonatele ei sunt trimise serviciului de geocodare al sistemului de operare (Apple pe iPhone, Google pe Android), pentru a afla localitatea și regiunea.
- **Hărți:** hărțile sunt afișate cu Apple Maps pe iPhone și cu Google Maps pe Android.

## Mișcare și senzori
Barometrul, acolo unde există, este folosit pentru altitudine și pantă în măsurătorile GPS. AR folosește senzorii de mișcare pentru a urmări suprafețele. Valorile de altitudine sunt stocate pe dispozitivul tău, împreună cu măsurătoarea, și nu ne sunt trimise.

## Măsurători
- **Stocare:** suprafețele, perimetrele, punctele și adnotările sunt stocate pe dispozitivul tău. Noi nu le putem vedea.
- **Export:** fișierele PDF, KML, GPX și CSV sunt create pe dispozitivul tău și ajung la alții numai când le trimiți tu.
- **Linkuri către hartă:** dacă alegi „Share Map Link” (Trimite linkul către hartă), coordonatele conturului sunt scrise într-un link către geojson.io, un serviciu terț de vizualizare a hărților. Ele sunt transmise numai când trimiți sau deschizi acel link.
- **„Recently Deleted” (Șterse recent):** măsurătorile șterse rămân pe dispozitivul tău {trashDays} de zile, ca să le poți recupera, apoi sunt eliminate.
- **Copii de rezervă:** dacă faci copii de rezervă ale telefonului prin Apple sau Google, datele aplicației pot fi incluse în ele.

## Achiziții
Pro este o achiziție unică în aplicație, procesată de Apple prin App Store sau de Google prin Google Play. Nu primim și nu stocăm date de plată. Aplicația verifică achiziția prin serviciul magazinului respectiv. Nu este folosit niciun alt serviciu de achiziții.

## Ce nu colectăm
- Numele, adresa de e-mail sau alte date de identificare
- Statistici de utilizare sau date publicitare
- Măsurătorile, fotografiile sau locația ta. Nu avem servere care să le poată primi.

## Servicii de la Apple și Google
Pe Android, AR funcționează cu Servicii Google Play pentru RA (ARCore), oferite de Google LLC și reglementate de [Politica de confidențialitate Google](https://policies.google.com/privacy). Aceeași politică se aplică și pentru Google Maps și Google Play. Serviciile Apple sunt reglementate de [Politica de confidențialitate Apple](https://www.apple.com/legal/privacy/).

## Acest site
Pe surfacepro.app nu folosim cookie-uri de publicitate. Numărăm vizitele cu Repora (repora.ro). Repora primește paginile pe care le deschizi și pagina de pe care vii, cât de mult derulezi, clicurile repetate și erorile dintr-o pagină, clicurile pe butoanele magazinelor, ce unelte gratuite folosești, lățimea ecranului și date tehnice, cum ar fi adresa IP și tipul browserului.

- **Înainte să răspunzi:** Repora rulează de la prima pagină și nu păstrează nimic pe dispozitivul tău. Îți recunoaște browserul după adresa IP și tip până la sfârșitul zilei.
- **Dacă accepți:** browserul tău păstrează un identificator aleatoriu, ca să putem recunoaște vizitele următoare.
- **Dacă refuzi:** Repora este blocat, iar identificatorul este șters.
- **Schimbarea răspunsului:** folosește „Setări cookie-uri” din josul fiecărei pagini. Doar browserul tău ține minte răspunsul.

Numele și conținutul fișierelor pe care le deschizi în uneltele pentru hărți și ce scrii în calculatoare nu fac parte din statistici.

Site-ul este găzduit de Cloudflare, care prelucrează date tehnice, cum ar fi adresele IP, pentru a livra paginile. Cloudflare îi comunică paginii și țara căreia îi aparține adresa ta IP, pentru ca pagina să afișeze picioare sau metri și să îți propună limba ta. Noi nu stocăm această informație. Dacă alegi o limbă, doar browserul tău o ține minte. Insigna din subsol este încărcată de pe webscore.now. Uneltele pentru hărți deschid fișierele în browser și nu ni le trimit niciodată. Când deschizi un fișier sau introduci coordonate în pagina Vizualizare KML sau în Export Google Earth, harta din fundal este încărcată de la OpenStreetMap, care primește atunci adresa ta IP și partea de hartă pe care o privești. Se aplică [politica de confidențialitate OpenStreetMap](https://osmfoundation.org/wiki/Privacy_Policy).

## Copii
SurfacePro nu colectează cu bună știință date de la copii sub 13 ani. Aplicația nu are nevoie de date personale pentru a funcționa.

## Drepturile tale
- **Acces:** poți vedea toate măsurătorile salvate în aplicație.
- **Ștergere:** poți șterge măsurători individuale sau poți elimina aplicația, pentru a șterge tot ce este stocat pe dispozitiv.
- **Export:** cu Pro, poți exporta măsurătorile oricând.

## Modificări
Putem actualiza această politică. Data din partea de sus indică cea mai recentă versiune.

## Contact
Ai întrebări? Scrie-ne la [{email}](mailto:{email}).
`,
  },
  terms: {
    meta: {
      title: "Termeni și condiții",
      description: "Termenii și condițiile aplicației de măsurat SurfacePro pe iPhone și Android: precizia, plata unică pentru Pro, rambursările și utilizarea permisă.",
    },
    title: "Termeni.",
    tagline: "Rezultatele sunt estimări, nu măsurători cadastrale.",
    points: [
      { name: "Pro", value: "Plată unică, fără abonament" },
      { name: "Rambursări", value: "Prin Apple sau Google" },
      { name: "Legea aplicabilă", value: "România" },
    ],
    body: `
## 1. Acceptare
Prin descărcarea, instalarea sau utilizarea SurfacePro („aplicația”), accepți acești Termeni și condiții. Dacă nu ești de acord, nu folosi aplicația.

## 2. Serviciul
SurfacePro este un instrument de măsurare a suprafețelor pentru iPhone și Android. Măsoară în două moduri:
- **AR:** folosește camera telefonului și realitatea augmentată pentru a plasa puncte de măsurare.
- **GPS:** plasează puncte la coordonate reale, mergând pe contur sau marcând colțurile pe hartă.

## 3. Precizia măsurătorilor
SurfacePro este un ajutor practic la măsurat, nu un instrument topografic certificat.
- Măsurătorile sunt **estimări**. Ele variază în funcție de dispozitiv, condiții, lumină, tipul suprafeței și semnalul GPS.
- Precizia AR depinde de dispozitiv. LiDAR și senzorii de adâncime o pot îmbunătăți.
- Precizia GPS depinde de semnalul de la sateliți și poate varia cu câțiva metri. Imaginile de pe hartă pot fi vechi sau ușor deplasate.
- **Nu te baza pe SurfacePro pentru măsurători cadastrale, limite de proprietate, proiectare în construcții sau orice utilizare în care o eroare de măsurare ar putea cauza pierderi financiare, litigii de proprietate sau pericole pentru siguranță.**
- Pentru scopuri profesionale sau legale, consultă un topograf autorizat.

## 4. Achiziția în aplicație

### Versiunea gratuită
Versiunea gratuită include până la {freePoints} puncte pe contur și {freeSaves} măsurători salvate.

### Pro
- O singură achiziție deblochează toate funcțiile Pro, inclusiv până la {proPoints} de puncte pe contur, măsurători salvate nelimitate, mai multe contururi într-o măsurătoare, foldere, export PDF, KML, GPX și CSV, linkuri către hartă, distanțe între contururi și adnotări pe desen.
- Nu există abonament și nu există plăți recurente.
- Prețul este afișat în aplicație înainte de cumpărare.
- Plata se face prin contul tău Apple sau Google, în momentul confirmării.
- App Store și Google Play sunt separate. O achiziție făcută într-unul nu deblochează Pro în celălalt.

### Rambursări
Achizițiile sunt procesate de magazinul din care ai cumpărat, iar cererile de rambursare se trimit acelui magazin: [rambursări Apple](https://support.apple.com/118223) sau [rambursări Google Play](https://support.google.com/googleplay/answer/2479637).

## 5. Utilizare permisă
Folosește SurfacePro numai în scopuri legale. Nu ai voie:
- Să folosești aplicația pentru a pătrunde fără drept pe o proprietate sau pentru a măsura o proprietate la care nu ai permisiunea de acces
- Să aplici inginerie inversă, să decompilezi sau să dezasamblezi aplicația
- Să redistribui, să sublicențiezi sau să revinzi aplicația ori conținutul ei
- Să folosești aplicația în orice mod care încalcă legile sau reglementările aplicabile

## 6. Proprietate intelectuală
SurfacePro, inclusiv designul, codul, grafica și conținutul, aparține dezvoltatorului și este protejată de legislația privind drepturile de autor și proprietatea intelectuală. Primești o licență limitată, neexclusivă și netransferabilă de a folosi aplicația pentru măsurători personale sau profesionale.

## 7. Confidențialitate
Utilizarea SurfacePro este reglementată și de [Politica de confidențialitate](privacy). Prin folosirea aplicației, ești de acord cu practicile privind datele descrise acolo.

## 8. Limitarea răspunderii
În măsura maximă permisă de lege:
- SurfacePro este oferită „ca atare”, fără garanții de niciun fel, exprese sau implicite.
- Nu garantăm că măsurătorile vor fi precise, complete sau fără erori.
- Nu răspundem pentru niciun fel de daune rezultate din utilizarea aplicației sau din imposibilitatea de a o utiliza, inclusiv daune directe, indirecte, accidentale sau subsecvente.
- Răspunderea noastră totală nu va depăși suma plătită de tine pentru aplicație în cele 12 luni dinaintea cererii.

## 9. Despăgubire
Ești de acord să despăgubești dezvoltatorul și să îl exonerezi de răspundere pentru orice pretenții, pierderi sau daune rezultate din utilizarea SurfacePro de către tine, inclusiv din faptul că te-ai bazat pe măsurătorile oferite de aplicație.

## 10. Încetare
Îți putem suspenda sau închide accesul la aplicație oricând, fără notificare prealabilă, pentru un comportament despre care considerăm că încalcă acești Termeni sau dăunează altor utilizatori ori aplicației.

## 11. Modificări
Putem actualiza periodic acești Termeni. Dacă folosești în continuare aplicația după modificări, înseamnă că accepți noii termeni. Modificările importante vor fi comunicate prin actualizări ale aplicației.

## 12. Legea aplicabilă
Acești Termeni sunt guvernați de legile din România, fără a ține seama de normele privind conflictul de legi.

## 13. Termenii magazinelor
Pe iPhone, utilizarea este supusă și [Acordului standard de licență pentru utilizatorul final](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) al Apple. Pe Android se aplică și [Termenii și condițiile Google Play](https://play.google.com/about/play-terms/).

## 14. Contact
Ai întrebări? Scrie-ne la [{email}](mailto:{email}).
`,
  },
};
