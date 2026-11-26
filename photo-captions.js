(function () {
  "use strict";

  // Caption keys are Milan's Czech source labels. Bird names follow IOC 15.2.
  // https://www.worldbirdnames.org/new/ioc-lists/master-list-2/
  // Mammal names follow the Mammal Diversity Database where applicable.
  // https://www.mammaldiversity.org/
  // "group" records stop at a genus or higher rank when a species is uncertain.
  var captions = {
    "Anhinga indomalajská": {"latin": "Anhinga melanogaster", "de": "Orient-Schlangenhalsvogel", "en": "Oriental Darter", "kind": "bird"},
    "Berneška tmavá": {"latin": "Branta bernicla", "de": "Ringelgans", "en": "Brant Goose", "kind": "bird"},
    "Bojga psí": {"latin": "Boiga cynodon", "de": "Hundszahn-Katzennatter", "en": "Dog-toothed Cat Snake", "kind": "animal"},
    "Bulbul zahradní": {"latin": "Pycnonotus barbatus", "de": "Graubülbül", "en": "Common Bulbul", "kind": "bird"},
    "Buvol africký": {"latin": "Syncerus caffer", "de": "Afrikanischer Büffel", "en": "African Buffalo", "kind": "animal"},
    "Camenito del rei": {"latin": "", "de": "Caminito del Rey", "en": "Caminito del Rey", "kind": "place", "cs": "Caminito del Rey"},
    "Chameleon Johnstonův": {"latin": "Trioceros johnstoni", "de": "Johnstons Dreihornchamäleon", "en": "Johnston’s Chameleon", "kind": "animal"},
    "Chřestýšovec Waglerův": {"latin": "Tropidolaemus", "de": "Waglers Tempelotter", "en": "Wagler’s Pit Viper", "kind": "group"},
    "Cistovník šedohnědý": {"latin": "Cisticola", "de": "Braunkopf-Zistensänger", "en": "Neddicky", "kind": "group"},
    "Costa Rica": {"latin": "", "de": "Costa Rica", "en": "Costa Rica", "kind": "place", "cs": "Kostarika"},
    "Dvojzobrožec nosorožčí": {"latin": "Buceros rhinoceros", "de": "Rhinozeroshornvogel", "en": "Rhinoceros Hornbill", "kind": "bird"},
    "Frankolín rudohrdlý": {"latin": "Pternistis afer", "de": "Rotkehlfrankolin", "en": "Red-necked Spurfowl", "kind": "bird"},
    "Fuchsie bolívijská": {"latin": "Fuchsia boliviana", "de": "Bolivianische Fuchsie", "en": "Bolivian Fuchsia", "kind": "plant"},
    "Gorila horská": {"latin": "Gorilla beringei beringei", "de": "Berggorilla", "en": "Mountain Gorilla", "kind": "animal"},
    "Guaréza pláštíková": {"latin": "Colobus guereza", "de": "Mantelaffe", "en": "Mantled Guereza", "kind": "animal"},
    "Hohol severní": {"latin": "Bucephala clangula", "de": "Schellente", "en": "Common Goldeneye", "kind": "bird"},
    "Holub zelený": {"latin": "Treron", "de": "Grüntaube", "en": "Green Pigeon", "kind": "group"},
    "Hortenzie velkokvětá": {"latin": "Hydrangea macrophylla", "de": "Bauernhortensie", "en": "Bigleaf Hydrangea", "kind": "plant"},
    "Hroch obojživelný": {"latin": "Hippopotamus amphibius", "de": "Flusspferd", "en": "Common Hippopotamus", "kind": "animal"},
    "Hulman jávský": {"latin": "Trachypithecus", "de": "Javanischer Haubenlangur", "en": "Javan Langur", "kind": "group"},
    "Hulman stříbrný": {"latin": "Trachypithecus cristatus", "de": "Silberner Haubenlangur", "en": "Sunda Silvery Langur", "kind": "animal"},
    "Husa velká": {"latin": "Anser anser", "de": "Graugans", "en": "Greylag Goose", "kind": "bird"},
    "Husička vdovka": {"latin": "Dendrocygna viduata", "de": "Witwenpfeifgans", "en": "White-faced Whistling Duck", "kind": "bird"},
    "Ibis posvátný": {"latin": "Threskiornis aethiopicus", "de": "Pharaonenibis", "en": "African Sacred Ibis", "kind": "bird"},
    "Impala jižní": {"latin": "Aepyceros melampus", "de": "Impala", "en": "Impala", "kind": "animal"},
    "Jelen sika": {"latin": "Cervus nippon", "de": "Sikahirsch", "en": "Sika Deer", "kind": "animal"},
    "Jestřábek pestrý": {"latin": "Kaupifalco monogrammicus", "de": "Kuckuckshabicht", "en": "Lizard Buzzard", "kind": "bird"},
    "Jeřáb královský": {"latin": "Balearica regulorum", "de": "Grauhals-Kronenkranich", "en": "Grey Crowned Crane", "kind": "bird"},
    "Jeřáb popelavý": {"latin": "Grus grus", "de": "Kranich", "en": "Common Crane", "kind": "bird"},
    "Ještěrka madeirská": {"latin": "Teira dugesii", "de": "Madeira-Mauereidechse", "en": "Madeira Wall Lizard", "kind": "animal"},
    "Kahau nosatý": {"latin": "Nasalis larvatus", "de": "Nasenaffe", "en": "Proboscis Monkey", "kind": "animal"},
    "Kajka mořská": {"latin": "Somateria mollissima", "de": "Eiderente", "en": "Common Eider", "kind": "bird"},
    "Ketupa malajská": {"latin": "Ketupa ketupu", "de": "Sundafischuhu", "en": "Buffy Fish Owl", "kind": "bird"},
    "Kladivouš africký": {"latin": "Scopus umbretta", "de": "Hammerkopf", "en": "Hamerkop", "kind": "bird"},
    "Konopka obecná": {"latin": "Linaria cannabina", "de": "Bluthänfling", "en": "Common Linnet", "kind": "bird"},
    "Kopřivka obecná": {"latin": "Mareca strepera", "de": "Schnatterente", "en": "Gadwall", "kind": "bird"},
    "Kočkodan Rolowayův": {"latin": "Cercopithecus", "de": "Roloway-Meerkatze", "en": "Roloway Monkey", "kind": "group"},
    "Kočkodan červenozelený": {"latin": "Chlorocebus pygerythrus", "de": "Südliche Grünmeerkatze", "en": "Vervet Monkey", "kind": "animal"},
    "Krejčiřík šedý": {"latin": "Orthotomus ruficeps", "de": "Grauschneidervogel", "en": "Ashy Tailorbird", "kind": "bird"},
    "Krokodýl mořský": {"latin": "Crocodylus porosus", "de": "Leistenkrokodil", "en": "Saltwater Crocodile", "kind": "animal"},
    "Kruhoočko žlutozelené": {"latin": "Zosterops senegalensis", "de": "Senegalbrillenvogel", "en": "Northern Yellow White-eye", "kind": "bird"},
    "Kvakoš noční": {"latin": "Nycticorax nycticorax", "de": "Nachtreiher", "en": "Black-crowned Night Heron", "kind": "bird"},
    "Ledňáček azurový": {"latin": "Alcedinidae", "de": "Azurzwergfischer", "en": "Azure Kingfisher", "kind": "group", "roman": true},
    "Ledňáček džunglový": {"latin": "Ceyx erithaca", "de": "Dschungelzwergfischer", "en": "Black-backed Dwarf Kingfisher", "kind": "bird"},
    "Ledňáček modrý": {"latin": "Alcedinidae", "de": "Blauer Eisvogel", "en": "Blue Kingfisher", "kind": "group", "roman": true},
    "Ledňáček rezavolímcový": {"latin": "Actenoides concretus", "de": "Malaienliest", "en": "Rufous-collared Kingfisher", "kind": "bird"},
    "Ledňáček velkozobý": {"latin": "Pelargopsis capensis", "de": "Storchschnabelliest", "en": "Stork-billed Kingfisher", "kind": "bird"},
    "Ledňáček černohlavý": {"latin": "Halcyon pileata", "de": "Kappenliest", "en": "Black-capped Kingfisher", "kind": "bird"},
    "Ledňáček šedohlavý": {"latin": "Halcyon leucocephala", "de": "Graukopfliest", "en": "Grey-headed Kingfisher", "kind": "bird"},
    "Leskoptev savanová": {"latin": "Lamprotornis", "de": "Rotschulter-Glanzstar", "en": "Cape Starling", "kind": "group"},
    "Lev savanový": {"latin": "Panthera leo", "de": "Löwe", "en": "Lion", "kind": "animal"},
    "Linduškovec žlutohrdlý": {"latin": "Macronyx croceus", "de": "Gelbkehlpieper", "en": "Yellow-throated Longclaw", "kind": "bird"},
    "Loboš černožlutý": {"latin": "Eurylaimus ochromalus", "de": "Halsband-Breitrachen", "en": "Black-and-yellow Broadbill", "kind": "bird"},
    "Loboš červeno-černý": {"latin": "Cymbirhynchus macrorhynchos", "de": "Karminbreitrachen", "en": "Black-and-red Broadbill", "kind": "bird"},
    "Loboš žlutočerný": {"latin": "Eurylaimus ochromalus", "de": "Halsband-Breitrachen", "en": "Black-and-yellow Broadbill", "kind": "bird"},
    "Luňák africký": {"latin": "Milvus aegyptius", "de": "Gelbschnabelmilan", "en": "Yellow-billed Kite", "kind": "bird"},
    "Létající veverka": {"latin": "Pteromyini", "de": "Gleithörnchen", "en": "Flying Squirrel", "kind": "group", "roman": true},
    "Majna chocholatá": {"latin": "Acridotheres cristatellus", "de": "Haubenmaina", "en": "Crested Myna", "kind": "bird"},
    "Majna hnědá": {"latin": "Acridotheres", "de": "Dschungelmaina", "en": "Jungle Myna", "kind": "group"},
    "Makak jávský": {"latin": "Macaca fascicularis", "de": "Javaneraffe", "en": "Long-tailed Macaque", "kind": "animal"},
    "Makak magot": {"latin": "Macaca sylvanus", "de": "Berberaffe", "en": "Barbary Macaque", "kind": "animal"},
    "Makak vepří": {"latin": "Macaca nemestrina", "de": "Südlicher Schweinsaffe", "en": "Southern Pig-tailed Macaque", "kind": "animal"},
    "Mandelík skořicový": {"latin": "Eurystomus glaucurus", "de": "Zimtracke", "en": "Broad-billed Roller", "kind": "bird"},
    "Mangusta žíhaná": {"latin": "Mungos mungo", "de": "Zebramanguste", "en": "Banded Mongoose", "kind": "animal"},
    "Marabu africký": {"latin": "Leptoptilos crumenifer", "de": "Marabu", "en": "Marabou Stork", "kind": "bird"},
    "Martináč pajasanový": {"latin": "Saturniidae", "de": "Götterbaumspinner", "en": "Ailanthus Silkmoth", "kind": "group", "roman": true},
    "Meandr Vltavy": {"latin": "", "de": "Moldauschleife", "en": "Vltava River Bend", "kind": "place"},
    "Mlynařík dlouhoocasý": {"latin": "Aegithalos caudatus", "de": "Schwanzmeise", "en": "Long-tailed Tit", "kind": "bird"},
    "Myška drobná": {"latin": "Micromys minutus", "de": "Zwergmaus", "en": "Eurasian Harvest Mouse", "kind": "animal"},
    "Nártoun": {"latin": "Tarsiidae", "de": "Koboldmaki", "en": "Tarsier", "kind": "group", "roman": true},
    "Orangutan bornejský": {"latin": "Pongo pygmaeus", "de": "Borneo-Orang-Utan", "en": "Bornean Orangutan", "kind": "animal"},
    "Orebice rudá": {"latin": "Alectoris rufa", "de": "Rothuhn", "en": "Red-legged Partridge", "kind": "bird"},
    "Orel bojovný": {"latin": "Polemaetus bellicosus", "de": "Kampfadler", "en": "Martial Eagle", "kind": "bird"},
    "Orel chocholatý": {"latin": "Lophaetus occipitalis", "de": "Schopfadler", "en": "Long-crested Eagle", "kind": "bird"},
    "Orel jasnohlavý": {"latin": "Icthyophaga vocifer", "de": "Schreiseeadler", "en": "African Fish Eagle", "kind": "bird", "cs": "Orel jasnohlasý"},
    "Orel rybožravý": {"latin": "Icthyophaga humilis", "de": "Braunschwanz-Seeadler", "en": "Lesser Fish Eagle", "kind": "bird"},
    "Orlík chocholatý": {"latin": "Spilornis cheela", "de": "Haubenschlangenadler", "en": "Crested Serpent Eagle", "kind": "bird"},
    "Ostnák africký": {"latin": "Actophilornis africanus", "de": "Blaustirn-Blatthühnchen", "en": "African Jacana", "kind": "bird"},
    "Oviječ skvrnitý (cibetka)": {"latin": "Paradoxurus", "de": "Palmenroller (Zibetkatze)", "en": "Palm Civet", "kind": "group"},
    "Parthenos Silvia": {"latin": "Parthenos sylvia", "de": "Blauer Clipper", "en": "Clipper", "kind": "animal", "cs": "Motýl rodu Parthenos"},
    "Pavián olivový": {"latin": "Papio anubis", "de": "Anubispavian", "en": "Olive Baboon", "kind": "animal"},
    "Plameňák karibský": {"latin": "Phoenicopterus ruber", "de": "Kubaflamingo", "en": "American Flamingo", "kind": "bird"},
    "Poštolka obecná": {"latin": "Falco tinnunculus", "de": "Turmfalke", "en": "Common Kestrel", "kind": "bird"},
    "Prase savanové": {"latin": "Phacochoerus africanus", "de": "Warzenschwein", "en": "Common Warthog", "kind": "animal"},
    "Pěnice černohlavá": {"latin": "Sylvia atricapilla", "de": "Mönchsgrasmücke", "en": "Eurasian Blackcap", "kind": "bird"},
    "Pěnkava madeirská": {"latin": "Fringilla maderensis", "de": "Madeirabuchfink", "en": "Madeira Chaffinch", "kind": "bird"},
    "Racek chechtavý": {"latin": "Chroicocephalus ridibundus", "de": "Lachmöwe", "en": "Black-headed Gull", "kind": "bird"},
    "Rybařík jižní": {"latin": "Ceryle rudis", "de": "Graufischer", "en": "Pied Kingfisher", "kind": "bird"},
    "Slon bornejský": {"latin": "Elephas maximus borneensis", "de": "Borneo-Zwergelefant", "en": "Bornean Elephant", "kind": "animal"},
    "Slípka modrá": {"latin": "Porphyrio", "de": "Purpurhuhn", "en": "Swamphen", "kind": "group"},
    "Snovač zahradní": {"latin": "Ploceus cucullatus", "de": "Dorfweber", "en": "Village Weaver", "kind": "bird"},
    "Sojka obecná": {"latin": "Garrulus glandarius", "de": "Eichelhäher", "en": "Eurasian Jay", "kind": "bird"},
    "Sovka čokoládová": {"latin": "Ninox", "de": "Schokoladenkauz", "en": "Chocolate Boobook", "kind": "group"},
    "Srnec obecný": {"latin": "Capreolus capreolus", "de": "Europäisches Reh", "en": "European Roe Deer", "kind": "animal"},
    "Stehlík obecný": {"latin": "Carduelis carduelis", "de": "Stieglitz", "en": "European Goldfinch", "kind": "bird"},
    "Strakapoud velký": {"latin": "Dendrocopos major", "de": "Buntspecht", "en": "Great Spotted Woodpecker", "kind": "bird"},
    "Strdimil horský": {"latin": "Cinnyris stuhlmanni", "de": "Stuhlmann-Nektarvogel", "en": "Rwenzori Double-collared Sunbird", "kind": "bird"},
    "Strdimil obojkový": {"latin": "Hedydipna collaris", "de": "Halsband-Nektarvogel", "en": "Collared Sunbird", "kind": "bird"},
    "Sup bělohlavý": {"latin": "Gyps fulvus", "de": "Gänsegeier", "en": "Griffon Vulture", "kind": "bird"},
    "Sýkora babka": {"latin": "Poecile palustris", "de": "Sumpfmeise", "en": "Marsh Tit", "kind": "bird"},
    "Sýkora uhelníček": {"latin": "Periparus ater", "de": "Tannenmeise", "en": "Coal Tit", "kind": "bird"},
    "Tibouchina modrokvětá": {"latin": "Pleroma urvilleanum", "de": "Veilchenbaum", "en": "Princess Flower", "kind": "plant"},
    "Timálie africká": {"latin": "Turdoides jardineii", "de": "Weißstrichel-Drosselhäherling", "en": "Arrow-marked Babbler", "kind": "bird"},
    "Ugandský kob": {"latin": "Kobus kob thomasi", "de": "Uganda-Kob", "en": "Ugandan Kob", "kind": "animal"},
    "Varan skvrnitý": {"latin": "Varanus salvator", "de": "Bindenwaran", "en": "Asian Water Monitor", "kind": "animal"},
    "Veverka obrovská lesní": {"latin": "Ratufa affinis", "de": "Bleiches Riesenhörnchen", "en": "Pale Giant Squirrel", "kind": "animal"},
    "Veverka štíhlá": {"latin": "Sundasciurus tenuis", "de": "Schlankhörnchen", "en": "Slender Squirrel", "kind": "animal"},
    "Vlha malajská": {"latin": "Merops viridis", "de": "Malaienspint", "en": "Blue-throated Bee-eater", "kind": "bird"},
    "Vlha zelená": {"latin": "Merops", "de": "Madagaskarspint", "en": "Olive Bee-eater", "kind": "group"},
    "Voduška velká": {"latin": "Kobus ellipsiprymnus", "de": "Wasserbock", "en": "Waterbuck", "kind": "animal"},
    "Volavka bílá": {"latin": "Ardea alba", "de": "Silberreiher", "en": "Great Egret", "kind": "bird"},
    "Volavka popelavá": {"latin": "Ardea cinerea", "de": "Graureiher", "en": "Grey Heron", "kind": "bird"},
    "Volavka stříbřitá": {"latin": "Egretta garzetta", "de": "Seidenreiher", "en": "Little Egret", "kind": "bird"},
    "Vousák modrolící": {"latin": "Psilopogon", "de": "Blaukehl-Bartvogel", "en": "Blue-throated Barbet", "kind": "group"},
    "Vějířovec malajský": {"latin": "Rhipidura javanica", "de": "Malaienfächerschwanz", "en": "Sunda Pied Fantail", "kind": "bird"},
    "Zebra stepní": {"latin": "Equus quagga", "de": "Steppenzebra", "en": "Plains Zebra", "kind": "animal"},
    "Zmije zelená-jamková": {"latin": "Crotalinae", "de": "Grüne Grubenotter", "en": "Green Pit Viper", "kind": "group", "roman": true},
    "Zoborožec bělolící": {"latin": "Anthracoceros albirostris", "de": "Orienthornvogel", "en": "Oriental Pied Hornbill", "kind": "bird"},
    "Zoborožec šedolící": {"latin": "Bycanistes brevis", "de": "Silberwangen-Hornvogel", "en": "Silvery-cheeked Hornbill", "kind": "bird"},
    "Zrzohlávka rudozobá": {"latin": "Netta rufina", "de": "Kolbenente", "en": "Red-crested Pochard", "kind": "bird"},
    "Zvonohlík zahradní": {"latin": "Serinus serinus", "de": "Girlitz", "en": "European Serin", "kind": "bird"},
    "Čejka bělohlavá": {"latin": "Vanellus crassirostris", "de": "Langzehenkiebitz", "en": "Long-toed Lapwing", "kind": "bird"},
    "Čejka trnitá": {"latin": "Vanellus spinosus", "de": "Spornkiebitz", "en": "Spur-winged Lapwing", "kind": "bird"},
    "České Švýcarsko": {"latin": "", "de": "Böhmische Schweiz", "en": "Bohemian Switzerland", "kind": "place"},
    "Člunozobec africký": {"latin": "Balaeniceps rex", "de": "Schuhschnabel", "en": "Shoebill", "kind": "bird"},
    "Šimpanz učenlivý": {"latin": "Pan troglodytes", "de": "Gemeiner Schimpanse", "en": "Common Chimpanzee", "kind": "animal"},
    "Šoupálek dlouhoprstý": {"latin": "Certhia familiaris", "de": "Waldbaumläufer", "en": "Eurasian Treecreeper", "kind": "bird"},
    "Ťuhýk šedohřbetý": {"latin": "Lanius excubitoroides", "de": "Graumantelwürger", "en": "Grey-backed Fiscal", "kind": "bird"},
    "Ťuhýkovec karmínovobřichý": {"latin": "Laniarius erythrogaster", "de": "Scharlachwürger", "en": "Black-headed Gonolek", "kind": "bird"},
    "Žirafa rothschildova": {"latin": "Giraffa camelopardalis camelopardalis", "de": "Rothschild-Giraffe", "en": "Rothschild’s Giraffe", "kind": "animal", "cs": "Žirafa Rothschildova"},
    "Žluna zelená": {"latin": "Picus viridis", "de": "Grünspecht", "en": "European Green Woodpecker", "kind": "bird"},
    "Berneška velká": {"latin": "Branta canadensis", "de": "Kanadagans", "en": "Canada Goose", "kind": "bird"},
    "Brhlík lesní": {"latin": "Sitta europaea", "de": "Kleiber", "en": "Eurasian Nuthatch", "kind": "bird"},
    "Drozd zpěvný": {"latin": "Turdus philomelos", "de": "Singdrossel", "en": "Song Thrush", "kind": "bird"},
    "Jespák malý": {"latin": "Calidris minuta", "de": "Zwergstrandläufer", "en": "Little Stint", "kind": "bird"},
    "Kavka obecná": {"latin": "Coloeus monedula", "de": "Dohle", "en": "Western Jackdaw", "kind": "bird"},
    "Kačer kachny divoké": {"latin": "Anas platyrhynchos", "de": "Stockente, Erpel", "en": "Male Mallard", "kind": "bird"},
    "Krahujec obecný": {"latin": "Accipiter nisus", "de": "Sperber", "en": "Eurasian Sparrowhawk", "kind": "bird"},
    "Káně lesní": {"latin": "Buteo buteo", "de": "Mäusebussard", "en": "Common Buzzard", "kind": "bird"},
    "Ledňáček říční": {"latin": "Alcedo atthis", "de": "Eisvogel", "en": "Common Kingfisher", "kind": "bird"},
    "Ostrov Runde": {"latin": "", "de": "Insel Runde", "en": "Runde Island", "kind": "place"},
    "Otakárek fenyklový": {"latin": "Papilio machaon", "de": "Schwalbenschwanz", "en": "Old World Swallowtail", "kind": "animal"},
    "Polák velký": {"latin": "Aythya ferina", "de": "Tafelente", "en": "Common Pochard", "kind": "bird"},
    "Rákosník velký": {"latin": "Acrocephalus arundinaceus", "de": "Drosselrohrsänger", "en": "Great Reed Warbler", "kind": "bird"},
    "Skorec vodní": {"latin": "Cinclus cinclus", "de": "Wasseramsel", "en": "White-throated Dipper", "kind": "bird"},
    "Střízlík obecný": {"latin": "Troglodytes troglodytes", "de": "Zaunkönig", "en": "Eurasian Wren", "kind": "bird"},
    "Sýkora modřinka": {"latin": "Cyanistes caeruleus", "de": "Blaumeise", "en": "Eurasian Blue Tit", "kind": "bird"},
    "Sýkořice vousatá - samička": {"latin": "Panurus biarmicus", "de": "Bartmeise, Weibchen", "en": "Female Bearded Reedling", "kind": "bird", "cs": "Sýkořice vousatá, samička"},
    "Včelojed lesní": {"latin": "Pernis apivorus", "de": "Wespenbussard", "en": "European Honey Buzzard", "kind": "bird"},
  };

  function get(source) {
    return Object.prototype.hasOwnProperty.call(captions, source) ? captions[source] : null;
  }

  function commonName(source, language) {
    var caption = get(source);
    return (caption && (caption[language] || caption.cs)) || source;
  }

  function render(element, source, language) {
    var caption = get(source);
    element.lang = caption && caption[language] ? language : "cs";
    element.textContent = commonName(source, language);
    if (caption && caption.latin) {
      var scientificName = document.createElement(caption.roman ? "span" : "i");
      scientificName.className = "scientific-name";
      scientificName.lang = "la";
      scientificName.textContent = caption.latin;
      element.append(" (", scientificName, ")");
    }
  }

  function translatePage(language) {
    document.querySelectorAll(".location-photo-caption, [data-photo-caption]").forEach(function (element) {
      var source = element.getAttribute("data-caption-source");
      if (source === null) {
        source = element.textContent.trim();
        element.setAttribute("data-caption-source", source);
      }
      render(element, source, language);
    });
  }

  function copy(source, destination) {
    destination.lang = source.lang;
    destination.replaceChildren(...Array.from(source.childNodes, function (node) {
      return node.cloneNode(true);
    }));
  }

  window.milanPhotoCaptions = { get: get, commonName: commonName, render: render, translatePage: translatePage, copy: copy };
})();
