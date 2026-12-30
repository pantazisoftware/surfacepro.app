import type { LegalDict } from "./en";

export const legalIt: LegalDict = {
  updated: "Ultimo aggiornamento: {date}",
  note: "Questa è una traduzione. In caso di differenze, prevale la versione inglese:",
  privacy: {
    meta: {
      title: "Informativa sulla privacy",
      description: "SurfacePro conserva le misurazioni sul tuo telefono. Nessun account, pubblicità o analisi. A cosa accedono le app per iPhone e Android, e perché.",
    },
    title: "Privacy.",
    tagline: "Le tue misurazioni restano sul telefono.",
    points: [
      { name: "Account", value: "Nessuno" },
      { name: "Pubblicità", value: "Nessuna" },
      { name: "Analisi e tracciamento nell’app", value: "Nessuno" },
      { name: "Nostri server", value: "Nessuno" },
    ],
    body: `
## In breve
SurfacePro (“noi”, “nostro”, “l’app”) è uno strumento per misurare superfici su iPhone e Android. Questa informativa spiega a quali dati accede l’app, come vengono usati e quali sono i tuoi diritti.

## Fotocamera
- **Finalità:** misurare superfici in realtà aumentata, con ARKit su iPhone e Google Play Services per AR su Android.
- **Conservazione:** le immagini della fotocamera vengono elaborate in tempo reale sul tuo dispositivo. Non registriamo, trasmettiamo o conserviamo video.
- **Screenshot facoltativi:** se attivi l’acquisizione di screenshot in “Settings” (Impostazioni), con ogni misurazione viene salvato uno screenshot sul tuo dispositivo.

## Posizione
- **Finalità:** collocare gli angoli a coordinate reali nelle misurazioni GPS e, se lo scegli, associare una posizione alle misurazioni AR.
- **Conservazione:** le coordinate sono conservate sul tuo dispositivo come parte delle misurazioni salvate.
- **Controllo:** puoi disattivare l’associazione della posizione alle misurazioni AR in “Settings” (Impostazioni). Per percorrere un confine serve l’accesso alla posizione.
- **Nomi dei luoghi:** quando salvi una misurazione che contiene una posizione, le sue coordinate vengono inviate al servizio di geocodifica del sistema del tuo telefono (Apple su iPhone, Google su Android) per trovare la località e la regione.
- **Mappe:** le mappe sono mostrate con Mappe di Apple su iPhone e Google Maps su Android.

## Movimento e sensori
Il barometro, se disponibile, viene usato per la quota e la pendenza nelle misurazioni GPS. AR usa i sensori di movimento per seguire le superfici. I valori di quota sono conservati sul tuo dispositivo con la misurazione e non ci vengono inviati.

## Misurazioni
- **Conservazione:** aree, perimetri, punti e annotazioni sono conservati sul tuo dispositivo. Noi non possiamo vederli.
- **Esportazione:** i file PDF, KML, GPX e CSV vengono creati sul tuo dispositivo e condivisi solo quando li condividi tu.
- **Link alla mappa:** se scegli “Share Map Link” (Condividi link alla mappa), le coordinate della forma vengono scritte in un link a geojson.io, un visualizzatore di mappe di terze parti. Vengono condivise solo quando invii o apri quel link.
- **“Recently Deleted” (Eliminati di recente):** le misurazioni eliminate restano sul tuo dispositivo per {trashDays} giorni, così puoi ripristinarle, poi vengono rimosse.
- **Backup del dispositivo:** se esegui il backup del telefono con Apple o Google, i dati dell’app possono farne parte.

## Acquisti
Pro è un acquisto in-app una tantum, gestito da Apple tramite App Store o da Google tramite Google Play. Non riceviamo né conserviamo i dati di pagamento. L’app verifica l’acquisto con il servizio dello store stesso. Non viene usato nessun altro servizio di acquisto.

## Dati che non raccogliamo
- Il tuo nome, il tuo indirizzo email o altri identificatori
- Dati di analisi o pubblicitari
- Le tue misurazioni, le tue foto o la tua posizione. Non gestiamo server che potrebbero riceverle.

## Servizi di Apple e Google
Su Android, AR si basa su Google Play Services per AR (ARCore), fornito da Google LLC e regolato dalle [Norme sulla privacy di Google](https://policies.google.com/privacy). Le stesse norme si applicano a Google Maps e Google Play. I servizi di Apple sono coperti dall’[Informativa sulla privacy di Apple](https://www.apple.com/legal/privacy/).

## Questo sito web
Su surfacepro.app non usiamo cookie pubblicitari. Contiamo le visite con Repora (repora.ro). Riceve le pagine che apri e la pagina da cui arrivi, fin dove scorri, i clic ripetuti e gli errori di una pagina, i clic sui pulsanti degli store, quali strumenti gratuiti usi, la larghezza dello schermo e dati tecnici come l’indirizzo IP e il tipo di browser.

- **Prima della risposta:** Repora è attivo dalla prima pagina e non conserva nulla sul tuo dispositivo. Riconosce il browser dall’indirizzo IP e dal tipo fino alla fine della giornata.
- **Se accetti:** il browser conserva un identificativo casuale, così possiamo riconoscere le visite successive.
- **Se rifiuti:** Repora viene bloccato e l’identificativo eliminato.
- **Cambiare risposta:** usa “Impostazioni cookie” in fondo a ogni pagina. La risposta la ricorda solo il tuo browser.

I nomi e i contenuti dei file che apri negli strumenti per le mappe, e ciò che scrivi nei calcolatori, non fanno parte delle statistiche.

Il sito è ospitato da Cloudflare, che tratta dati tecnici come gli indirizzi IP per fornire le pagine. Cloudflare comunica inoltre alla pagina a quale Paese appartiene il tuo indirizzo IP, in modo che la pagina possa mostrare piedi o metri e proporti la tua lingua. Noi non conserviamo questo dato. Se scegli una lingua, la ricorda solo il tuo browser. Il badge a piè di pagina viene caricato da webscore.now. Gli strumenti per le mappe aprono i tuoi file nel browser e non ce li inviano mai. Quando apri un file o inserisci coordinate nel visualizzatore KML o nell’esportazione per Google Earth, la mappa di sfondo viene caricata da OpenStreetMap, che riceve così il tuo indirizzo IP e la parte della mappa che guardi. Si applica la sua [informativa sulla privacy](https://osmfoundation.org/wiki/Privacy_Policy).

## Minori
SurfacePro non raccoglie consapevolmente dati di minori di 13 anni. L’app non ha bisogno di informazioni personali per funzionare.

## I tuoi diritti
- **Accesso:** puoi vedere tutte le misurazioni salvate nell’app.
- **Eliminazione:** puoi eliminare singole misurazioni, oppure rimuovere l’app per eliminare tutto ciò che è conservato sul dispositivo.
- **Esportazione:** con Pro puoi esportare le misurazioni in qualsiasi momento.

## Modifiche
Possiamo aggiornare questa informativa. La data in alto indica la versione più recente.

## Contatti
Hai domande? Scrivi a [{email}](mailto:{email}).
`,
  },
  terms: {
    meta: {
      title: "Termini di servizio",
      description: "Termini di servizio di SurfacePro, l’app per misurare su iPhone e Android: precisione, acquisto una tantum di Pro, rimborsi e uso consentito.",
    },
    title: "Termini.",
    tagline: "I risultati sono stime, non rilievi legali.",
    points: [
      { name: "Pro, una tantum", value: "Senza abbonamento" },
      { name: "Rimborsi", value: "Tramite Apple o Google" },
      { name: "Legge applicabile", value: "Romania" },
    ],
    body: `
## 1. Accettazione
Scaricando, installando o usando SurfacePro (“l’app”), accetti questi Termini di servizio. Se non li accetti, non usare l’app.

## 2. Il servizio
SurfacePro è uno strumento per misurare superfici su iPhone e Android. Misura in due modi:
- **AR:** usa la fotocamera e la realtà aumentata per collocare i punti di misurazione.
- **GPS:** colloca i punti a coordinate reali, percorrendo un confine o segnando i punti su una mappa.

## 3. Precisione delle misurazioni
SurfacePro è un aiuto pratico per misurare, non uno strumento topografico certificato.
- Le misurazioni sono **stime**. Variano in base all’hardware del dispositivo, alle condizioni, alla luce, al tipo di superficie e al segnale GPS.
- La precisione in AR dipende dal dispositivo. Il LiDAR e il rilevamento della profondità possono migliorarla.
- La precisione del GPS dipende dal segnale satellitare e può variare di diversi metri. Le immagini delle mappe possono essere non aggiornate o leggermente spostate.
- **Non fare affidamento su SurfacePro per rilievi legali, confini di proprietà, ingegneria edile o qualsiasi uso in cui un errore di misurazione potrebbe causare perdite economiche, controversie sulla proprietà o rischi per la sicurezza.**
- Per scopi professionali o legali, rivolgiti a un geometra abilitato.

## 4. Acquisto in-app

### Versione gratuita
La versione gratuita include fino a {freePoints} punti per forma e {freeSaves} misurazioni salvate.

### Pro
- Un unico acquisto sblocca tutte le funzioni Pro, tra cui fino a {proPoints} punti per forma, misurazioni salvate illimitate, più forme in una misurazione, cartelle, esportazione in PDF, KML, GPX e CSV, link alla mappa, distanze tra le forme e annotazioni sul disegno.
- Non c’è alcun abbonamento e non ci sono addebiti ricorrenti.
- Il prezzo è mostrato nell’app prima dell’acquisto.
- Il pagamento viene addebitato sul tuo account Apple o Google al momento della conferma.
- App Store e Google Play sono separati. Un acquisto sull’uno non sblocca Pro sull’altro.

### Rimborsi
Gli acquisti sono gestiti dallo store in cui hai comprato e le richieste di rimborso vanno inviate a quello store: [rimborsi Apple](https://support.apple.com/118223) o [rimborsi Google Play](https://support.google.com/googleplay/answer/2479637).

## 5. Uso consentito
Usa SurfacePro solo per scopi leciti. Non puoi:
- Usare l’app per introdurti abusivamente in una proprietà o per misurare proprietà a cui non sei autorizzato ad accedere
- Sottoporre l’app a reverse engineering, decompilarla o disassemblarla
- Ridistribuire, concedere in sublicenza o rivendere l’app o i suoi contenuti
- Usare l’app in qualsiasi modo che violi le leggi o i regolamenti applicabili

## 6. Proprietà intellettuale
SurfacePro, inclusi il design, il codice, la grafica e i contenuti, è di proprietà dello sviluppatore ed è protetta dalle leggi sul diritto d’autore e sulla proprietà intellettuale. Ricevi una licenza limitata, non esclusiva e non trasferibile per usare l’app per misurazioni personali o professionali.

## 7. Privacy
L’uso di SurfacePro è regolato anche dalla nostra [Informativa sulla privacy](privacy). Usando l’app, acconsenti al trattamento dei dati descritto in quel documento.

## 8. Limitazione di responsabilità
Nella misura massima consentita dalla legge:
- SurfacePro è fornita “così com’è”, senza garanzie di alcun tipo, esplicite o implicite.
- Non garantiamo che le misurazioni siano precise, complete o prive di errori.
- Non siamo responsabili di alcun danno derivante dall’uso o dall’impossibilità di usare l’app, inclusi i danni diretti, indiretti, incidentali o consequenziali.
- La nostra responsabilità complessiva non supera l’importo che hai pagato per l’app nei 12 mesi precedenti la richiesta di risarcimento.

## 9. Manleva
Accetti di manlevare e tenere indenne lo sviluppatore da qualsiasi pretesa, perdita o danno derivante dal tuo uso di SurfacePro, incluso l’affidamento sulle misurazioni fornite dall’app.

## 10. Risoluzione
Possiamo interrompere o sospendere il tuo accesso all’app in qualsiasi momento, senza preavviso, per comportamenti che riteniamo violino questi Termini o danneggino altri utenti o l’app.

## 11. Modifiche
Possiamo aggiornare questi Termini periodicamente. Se continui a usare l’app dopo le modifiche, accetti i nuovi termini. Le modifiche sostanziali saranno comunicate tramite gli aggiornamenti dell’app.

## 12. Legge applicabile
Questi Termini sono regolati dalle leggi della Romania, senza riguardo alle norme sui conflitti di leggi.

## 13. Termini degli store
Su iPhone, l’uso dell’app è soggetto anche al [Contratto di licenza con l’utente finale standard](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) di Apple. Su Android si applicano anche i [Termini di servizio di Google Play](https://play.google.com/about/play-terms/).

## 14. Contatti
Hai domande? Scrivi a [{email}](mailto:{email}).
`,
  },
};
