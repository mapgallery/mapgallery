---
title: "Kaartviewer keuzehulp"
date: "2026-11-27T14:37:33.377Z"
updated: "2026-12-24T12:00:00.000Z"
excerpt: "Een kaartviewer of geoplatform kies je meestal voor jaren. Op deze pagina staan de vragen die je een leverancier kunt stellen, waarom ze ertoe doen, en hoe MapGallery ze beantwoordt. Gebruik ze gerust ook als je andere pakketten vergelijkt."
---

Een kaartviewer of geoplatform kies je meestal voor jaren. Op deze pagina staan de vragen die je een leverancier kunt stellen, waarom ze ertoe doen, en hoe MapGallery ze beantwoordt. Gebruik ze gerust ook als je andere pakketten vergelijkt.

## De vragen op een rij

<div class="table-scroll" tabindex="0" role="region" aria-label="De vragen op een rij">

| Vraag aan de leverancier | Bij MapGallery |
| --- | --- |
| Wat kost het, en hangt de prijs af van het aantal gebruikers? | Vast bedrag per organisatie, vanaf €5.000 per jaar, ongeacht het aantal gebruikers |
| Kunnen collega's zonder GIS-kennis ermee werken? | Ja, zonder training |
| Welke standaarden en services worden ondersteund? | WMS, WFS, WMTS, TMS, Esri REST, GeoJSON, 3D Tiles |
| Kan ik mijn bestaande stijlen meenemen? | Ja, SLD en Mapbox/MapLibre JSON |
| Kan de gebruiker zelf de opmaak van kaartlagen aanpassen? | Ja, de browser tekent de kaart zelf |
| Zijn 3D en live data mogelijk? | Ja, ook samen: live data in 3D |
| Hoe fijn kan ik rechten instellen? | Tot op veldniveau, per gebruikersgroep |
| Kan ik meerdere organisaties beheren? | Ja, vanuit één omgeving |
| Kan ik het platform automatiseren of er zelf op bouwen? | Ja, met de REST API en webhooks |
| Waar staat mijn data, en hoe is die beveiligd? | Nederlandse datacenters, ISO 27001, geen data buiten de EU |
| Is de viewer toegankelijk? | Ja, WCAG 2.2 AA |
| Kan ik data bewerken, ook in het veld? | Niet in de viewer; daarvoor gebruik je QGIS of de veld-app Cogo Collect |
| Is de software open source? | Nee, wel gebouwd op open standaarden |

</div>

## Prijs en licentie

Sommige leveranciers rekenen per gebruiker of per module, en de meeste noemen geen prijs op hun website. Dan weet je pas na de eerste factuur wat het kost. Vraag daarom of de prijs meegroeit met het aantal gebruikers, en welke modules je los moet afnemen.

MapGallery kost een vast bedrag per organisatie, vanaf €5.000 per jaar. Het aantal gebruikers maakt niet uit, en de prijs staat op onze site. Bij een overstap betaal je eenmalig voor de inrichting; dat bedrag hangt af van het aantal kaartlagen.

## Gebruiksgemak voor de hele organisatie

Een kaartviewer wordt pas breed gebruikt als ook collega's buiten de GIS-afdeling er hun weg in vinden: de bestuurder, de vergunningverlener, de medewerker in de buitendienst. Laat in een demo daarom iemand zonder GIS-kennis een adres zoeken en een kaartlaag aanzetten.

MapGallery heeft één zoekbalk voor adressen, percelen, kaartlagen en metadata, en is gemaakt om zonder training te gebruiken. Naast de kaart bekijk je straatbeelden en luchtfoto's van Google Street View, Cyclomedia StreetSmart en Kavel10.

## Open standaarden en jouw bestaande data

Een pakket dat open standaarden ondersteunt, kan jouw bestaande services hergebruiken. En als je later wilt overstappen, neem je die services gewoon mee.

MapGallery koppelt services via WMS, WFS, WMTS, TMS en Esri REST, en leest GeoJSON en 3D Tiles. Stijlen importeer en exporteer je als SLD of Mapbox/MapLibre JSON. Losse datasets uploaden gebruikers en beheerders zelf. MapGallery werkt volgens de principes van Common Ground.

## Zelf de kaart opmaken, filteren en selecteren

Veel viewers laden kaartlagen als kant-en-klare afbeeldingen van een server. De server bepaalt dan hoe een laag eruitziet, en de gebruiker kan daar weinig aan veranderen. Tekent de browser de kaart zelf, dan kan de gebruiker de opmaak aanpassen en objecten op de kaart filteren en selecteren.

In MapGallery tekent de browser de kaart zelf. Je past als gebruiker kleuren en stijlen aan, filtert en selecteert objecten op de kaart, en de kaart blijft scherp op een 4K-scherm. Met templates bepaal je hoe de informatie over een object eruitziet.

## 3D en live data

Wil je naast vaste kaartlagen ook 3D-modellen tonen, of gegevens die voortdurend veranderen, zoals verkeer, storingen of de positie van voertuigen? Vraag dan of dat in dezelfde viewer kan, of dat je er een apart pakket voor nodig hebt.

MapGallery toont 2D-kaarten en 3D-modellen in dezelfde viewer. Live data koppel je via WebSockets, MQTT, Kafka of polling, en die werkt ook in 3D.

## Rechten en beheer

Vraag hoe fijn je rechten kunt instellen: alleen per kaartlaag, of ook per veld van een dataset. Dat maakt verschil als een kaartlaag persoonsgegevens bevat die maar een deel van de organisatie mag zien. Werk je samen met andere organisaties, vraag dan ook of je die vanuit één omgeving kunt beheren.

In MapGallery stel je naast de rollen gebruiker, redacteur en beheerder per gebruikersgroep in welke velden zichtbaar zijn. Meerdere organisaties beheer je vanuit één omgeving. In het beheerdashboard zie je hoe de omgeving wordt gebruikt, en welke services goed werken en welke falen.

## Koppelen en zelf bouwen

Vraag of je kaarten kunt insluiten in je website, intranet of zaaksysteem, en of je het platform kunt koppelen aan andere systemen.

Met de REST API van MapGallery automatiseer je de omgeving met een script of een AI-agent, en bouw je eigen viewers en dashboards. Via dezelfde API sluit je kaartlagen in op je website of in een andere applicatie. Met webhooks haal je informatie uit andere systemen op of stuur je die erheen. Een standaardkoppeling met bijvoorbeeld SAP of SharePoint is er niet; die maak je via de API of webhooks.

## Veiligheid, hosting en toegankelijkheid

Overheden stellen in aanbestedingen vaak harde eisen aan de plek waar de data staat, aan certificeringen en aan toegankelijkheid.

MapGallery is ISO 27001-gecertificeerd en wordt gehost in Nederlandse datacenters. Er gaat geen data naar partijen buiten de EU. Collega's loggen in met OIDC of Microsoft Entra ID, en de viewer voldoet aan WCAG 2.2 AA.

## Data bewerken en inwinnen

Sommige pakketten combineren raadplegen, bewerken en inwinnen in het veld in één product. Dat is handig als je alles bij één leverancier wilt afnemen, maar dan zit je ook voor alles aan die leverancier vast.

MapGallery richt zich op raadplegen, delen en beheren. Data bewerk je in een GIS-pakket als QGIS. Voor het werk in het veld werkt MapGallery samen met [Cogo Collect](https://cogocollect.nl/), een app waarmee je punten, lijnen en vlakken inwint, ook offline. Werken QGIS of Cogo Collect met dezelfde bron als MapGallery, bijvoorbeeld je eigen GIS-server, dan zie je de wijzigingen daarna in MapGallery.

## Open source

Voor sommige organisaties is open source een harde eis. MapGallery is geen open source, maar een beheerde dienst die op open standaarden werkt. Jouw stijlen exporteer je als SLD of Mapbox/MapLibre JSON, en gekoppelde services blijven bij de bron. Zo blijft overstappen naar een ander pakket mogelijk.

## Veelgestelde vragen

:::faq
### Wat is het verschil tussen een kaartviewer en een GIS-pakket?

Met een GIS-pakket als ArcGIS of QGIS maken en bewerken GIS-specialisten geodata. Met een kaartviewer bekijkt, zoekt en deelt iedereen in de organisatie die data in de browser. MapGallery is een kaartviewer met de beheerkant van een geoplatform: je uploadt er datasets, regelt rechten tot op veldniveau en beheert meerdere organisaties vanuit één omgeving.

### Wat kost een kaartviewer?

Dat verschilt per leverancier, en de meeste noemen geen prijs. MapGallery kost een vast bedrag per organisatie, vanaf €5.000 per jaar, ongeacht het aantal gebruikers.

### Ik gebruik al een andere kaartviewer. Kan ik overstappen?

Ja. Services via WMS, WFS, WMTS, TMS of Esri REST koppel je direct, en stijlen in SLD of Mapbox/MapLibre JSON importeer je. Staat jouw data al in een geoservice, dan ben je binnen 4 weken live. Zie [Overstappen naar MapGallery](/webgis/overstappen/).

### Kan ik als gebruiker zelf de kaartstijl aanpassen?

Ja. MapGallery laadt geen kant-en-klare afbeeldingen van een server; de browser tekent de kaart zelf. Daardoor pas je kleuren en stijlen zelf aan, en blijft de kaart scherp op een 4K-scherm.

### Kan ik per gebruikersgroep bepalen welke gegevens zichtbaar zijn?

Ja, tot op veldniveau. Zo ziet de ene afdeling bijvoorbeeld wel de eigenaar van een object en de andere niet.

### Kan ik MapGallery automatiseren of er zelf toepassingen op bouwen?

Ja. Met de REST API automatiseer je de omgeving met een script of een AI-agent. Op dezelfde API bouw je eigen viewers en dashboards.

### Is MapGallery toegankelijk?

Ja. MapGallery voldoet aan WCAG 2.2 AA.

### Kan ik in MapGallery data bewerken?

Nee. Bewerken doe je in een GIS-pakket als QGIS, of in het veld met Cogo Collect, waarmee MapGallery samenwerkt. Werken ze met dezelfde bron, bijvoorbeeld je eigen GIS-server, dan zie je de wijzigingen daarna in MapGallery.

### Kan ik een demo zien?

Ja, [boek een demo van 20 minuten](/contact/?van=keuzehulp&onderwerp=demo). Als je wilt, maken we de demo met jouw eigen data. Een proefperiode of pilot is ook mogelijk.
:::

<a href="/kaartviewer/alternatieven-kaartviewer/" class="btn btn--outlined">Vergelijk kaartviewers</a> <a href="/contact/?van=keuzehulp&onderwerp=demo" class="btn">Plan een demo</a>
