---
title: "WebGIS"
date: "2026-12-01T22:30:39.035Z"
updated: "2026-12-24T12:00:00.000Z"
excerpt: "Een webGIS is een geografisch informatiesysteem dat in de browser werkt. Je bekijkt, doorzoekt en deelt kaarten en geodata via een website, zonder software te installeren. Daardoor kunnen ook collega's zonder GIS-kennis met geodata werken."
children: ["/webgis/overstappen/"]
---

Een webGIS is een geografisch informatiesysteem dat in de browser werkt. Je bekijkt, doorzoekt en deelt kaarten en geodata via een website, zonder software te installeren. Daardoor kunnen ook collega's zonder GIS-kennis met geodata werken.

## WebGIS en desktop-GIS: wat is het verschil?

Met een desktop-GIS zoals QGIS of ArcGIS Pro maken, bewerken en analyseren GIS-specialisten geodata op hun eigen computer. Een webGIS zet die data online, zodat anderen er in de browser mee kunnen werken.

<div class="table-scroll" tabindex="0" role="region" aria-label="Desktop-GIS en webGIS vergeleken">

| Kenmerk | Desktop-GIS | WebGIS |
| --- | --- | --- |
| **Waar het draait** | Op je eigen computer | In de browser, op elke computer, tablet of telefoon |
| **Gebruikers** | GIS-specialisten | Iedereen in de organisatie, en soms ook inwoners |
| **Waarvoor** | Data maken, bewerken en analyseren | Data bekijken, zoeken en delen |
| **Installatie** | Software per werkplek | Geen; je opent een link |
| **Training** | Vaak nodig | Bij een goede viewer niet nodig |

</div>

In de praktijk gebruik je ze samen: de GIS-afdeling beheert de data in een desktop-GIS, en de rest van de organisatie gebruikt diezelfde data via een webGIS.

## Hoe werkt een webGIS?

Een webGIS bestaat meestal uit drie lagen:

1.  **De data:** geodata in een database zoals PostGIS, of in bestanden zoals GeoJSON of GeoPackage.
2.  **De geoservices:** een server, zoals GeoServer of ArcGIS Server, publiceert de data als webservice. Bekende standaarden zijn WMS (kaartbeelden), WFS (objecten met hun gegevens) en WMTS (vooraf gemaakte kaarttegels).
3.  **De kaartviewer:** de applicatie in de browser die de services ophaalt en als kaart toont. Hier zoekt, klikt en filtert de gebruiker.

Veel geodata van de overheid is al als geoservice beschikbaar. PDOK publiceert bijvoorbeeld de BAG, de BGT en de luchtfoto's van Nederland. Een webGIS kan die services direct tonen, naast de eigen data van de organisatie.

## Kaartbeelden of vectordata

Er zijn twee manieren waarop een webGIS een kaart in de browser kan tonen:

-   **Kant-en-klare kaartbeelden:** de server maakt een afbeelding van de kaart en stuurt die naar de browser. De server bepaalt hoe de kaart eruitziet. Zo werkt WMS.
-   **Vectordata:** de server stuurt de objecten zelf, en de browser tekent de kaart. De gebruiker kan dan de opmaak aanpassen, objecten filteren en selecteren, en de kaart blijft scherp op elk scherm.

Veel webGIS-pakketten gebruiken beide. Vraag bij het kiezen welke manier een pakket voor welke lagen gebruikt, en wat de gebruiker daardoor zelf kan aanpassen.

## Waarvoor gebruiken organisaties een webGIS?

-   Gemeenten delen kaarten van de openbare ruimte, parkeerzones en beleidsgebieden, intern en met inwoners. Zie bijvoorbeeld hoe [Gemeente Haarlem](/gemeente-haarlem/) haar open geodata publiceert.
-   Veiligheidsregio's volgen evenementen, weer- en natuurbrandrisico's en delen informatie met gemeenten en hulpdiensten. Lees hoe [Veiligheidsregio Drenthe](/veiligheidsregio-drenthe/) dat doet.
-   Waterschappen delen data en prognoses op één kaart. In de [afvalwater-prognoseviewer](/afvalwater-prognoseviewer/) voorspellen waterschappen en gemeenten de afvalwaterstromen, om investeringen in zuiveringen te plannen.
-   Bedrijven combineren projectlocaties met eigen en openbare data. [Van 't Hek Groep](/van-t-hek-groep/) zet bijvoorbeeld bodemgegevens, kabels en leidingen en eerdere projecten op één kaart.

## Open standaarden

Een webGIS op open standaarden kan data van verschillende bronnen combineren, en je zit niet vast aan één leverancier. De belangrijkste:

-   **WMS, WFS en WMTS:** de standaarden van het Open Geospatial Consortium (OGC) voor kaartbeelden, objecten en kaarttegels.
-   **OGC API:** de opvolgers van deze standaarden, die werken met JSON en REST, net als gewone web-API's.
-   **3D Tiles:** een standaard om grote 3D-modellen in de browser te tonen.
-   **NEN 3610:** het Nederlandse basismodel voor geo-informatie, waar onder meer de BAG en de BGT op zijn gebaseerd.
-   **SLD:** een standaard om de opmaak van kaartlagen vast te leggen en uit te wisselen.

## Waar let je op bij het kiezen van een webGIS?

De belangrijkste vragen gaan over prijs (per gebruiker of per organisatie), gebruiksgemak voor collega's zonder GIS-kennis, ondersteunde standaarden, rechten, beveiliging en toegankelijkheid. In onze [keuzehulp](/kaartviewer/kaartviewer-keuzehulp/) staan 13 vragen om aan een leverancier te stellen. Vergelijk [OneMap, KaartViewer, Spaqo en ArcGIS Online](/kaartviewer/alternatieven-kaartviewer/) op deze punten.

## MapGallery als webGIS

MapGallery is een webGIS voor de hele organisatie. Het koppelt jouw bestaande geoservices en tekent de kaart in de browser. Collega's gebruiken het zonder training. Lees meer over [de kaartviewer van MapGallery](/kaartviewer/).

## Veelgestelde vragen

:::faq
### Is een webGIS hetzelfde als een kaartviewer?

Niet helemaal. Een webGIS is het hele systeem: de data, de geoservices en de viewer. De kaartviewer is het deel dat de gebruiker in de browser ziet. In de praktijk worden de woorden vaak door elkaar gebruikt.

### Heb ik GIS-kennis nodig om een webGIS te gebruiken?

Voor het bekijken en doorzoeken van kaarten niet, als de viewer goed is opgezet. Voor het inrichten van een webGIS en het beheren van de data is wel kennis van geodata nodig. Die ligt meestal bij de GIS-afdeling of bij de leverancier.

### Wat kost een webGIS?

Dat hangt af van het prijsmodel. Sommige leveranciers rekenen per gebruiker, andere per organisatie, en open source software is gratis maar vraagt eigen hosting en beheer. MapGallery kost een vast bedrag per organisatie, vanaf €5.000 per jaar.

### Wat is PDOK?

PDOK (Publieke Dienstverlening Op de Kaart) is het platform waarop de Nederlandse overheid geodata als open geoservices publiceert, zoals de BAG, de BGT, de kadastrale kaart en luchtfoto's. Een webGIS kan die services direct tonen.

### Kan ik data bewerken in een webGIS?

Dat verschilt per pakket. Sommige webGIS-pakketten kunnen data bewerken, andere richten zich op raadplegen en delen. MapGallery hoort bij die tweede groep: bewerken doe je in QGIS, en in het veld met de app Cogo Collect.
:::

<a href="/contact/?van=webgis&onderwerp=demo" class="btn">Plan een demo</a> <a href="/zo-werkt-mapgallery/" class="btn btn--outlined">Bekijk de kaartviewer</a>
