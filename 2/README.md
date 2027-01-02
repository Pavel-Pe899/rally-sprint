# Rally Sprint

3D rallye a F1 hra v prohlížeči. **Hraj na https://pavel-pe899.github.io/rally-sprint/2/**

Na iPhonu: otevři odkaz v Safari, otoč telefon na šířku a přes Sdílet → Přidat na plochu si hru dej jako ikonu.
Hra pro dva: v menu „Proti sobě“ → jeden ťukne na „Založit hru“ a řekne kód, druhý ho napíše a ťukne na „Připojit“
(telefony se spojí napřímo přes WebRTC, k nalezení se používá bezplatný server PeerJS).

Hra je v `index.html`, modely aut, textury a mapy se stahují ze složky `data/`, až když jsou potřeba. Zdrojový kód je v soukromém
repozitáři autora, sem se nahrává jen hotová stránka. Hra je nekomerční.

## Práva

© 2026–2027 Rally Sprint. Kód hry a její původní obsah: všechna práva vyhrazena. Kopírovat, upravovat a nahrávat hru jinam je bez svolení autora zakázané. / All rights reserved. Díla jiných autorů (README.md, autori.txt) mají vlastní licence.

## Autoři použitých děl
- **Písma nálepek ve druhé verzi (Rally Sprint, `web/zmena/`):** Exo 2, Russo One, Racing Sans One, Playfair Display, Kaushan Script, Baloo 2, Noto Emoji a Inter – vše SIL Open Font License 1.1.
- **Zvuk formulí (skutečné nahrávky z okruhů, [Freesound](https://freesound.org)):** [Formula F1 Racing.wav](https://freesound.org/people/monkeyman535/sounds/400130/) – monkeyman535 (Montreal),
  [F1 Single Car Pass.wav](https://freesound.org/people/WebbFilmsUK/sounds/200810/) – WebbFilmsUK (Silverstone 2012), [BCR F1 Car 17.wav](https://freesound.org/people/LG/sounds/77917/) – LG (Alonsův Renault v Rotterdamu 2009),
  vše [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Upravené (`tools/zvuk-formule.py`): krátké výřezy srovnané na stálou výšku, odšuměné a spojené do smyček.
- **Zvuky štěrku, smyku, bláta, deště a nárazů (Freesound, vše CC0):** [Tires on Gravel Road 2](https://freesound.org/people/OBXJohn/sounds/251662/) – OBXJohn, [gravel drive](https://freesound.org/people/cognito%20perceptu/sounds/97605/) – cognito perceptu, [Brake Gravel](https://freesound.org/people/P%C3%B3l/sounds/385934/) – Pól, [Stone Crumble](https://freesound.org/people/Kastenfrosch/sounds/521955/) – Kastenfrosch, [falling stones](https://freesound.org/people/iwanPlays/sounds/567249/) – iwanPlays, [Landcruiser, dirt road, mud](https://freesound.org/people/felix.blume/sounds/668552/) – felix.blume, [tire squeal 04](https://freesound.org/people/audible-edge/sounds/71739/) – audible-edge, [Car Crash](https://freesound.org/people/squareal/sounds/237375/) – squareal, [Car Crash (with Glass)](https://freesound.org/people/magnuswaker/sounds/592388/) – magnuswaker, [Metal Impact](https://freesound.org/people/RyanKingArt/sounds/620077/) – RyanKingArt, [Wood Impact](https://freesound.org/people/michorvath/sounds/269717/) – michorvath, [Wood Crack 1](https://freesound.org/people/utsuru/sounds/183453/) – utsuru, [Water Splash 1](https://freesound.org/people/qubodup/sounds/210428/) – qubodup, [Rain from inside car](https://freesound.org/people/jankooiker/sounds/237941/) – jankooiker.
  Upravené (`tools/zvuk-zeme.py`): výřezy srovnané na stálou hlasitost a spojené do smyček.
- **Bugina:** „Apocalyptic Off Road Buggy“ od geevisual55, <https://sketchfab.com/3d-models/apocalyptic-off-road-buggy-5aacc30acdc5455aac98f44f5bc8c043>, CC BY 4.0. Úpravy: převod do hry, pohyblivé zavěšení, kola a pneumatiky hry (tools/auto-buggy.py).
- **Rally Hatchback, Hypercar, Super Saloon a V12 Grand Coupe:** modely od [vinish.dev](https://vinish.dev/free-3d-models/),
  licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Úpravy (`tools/vinish-auta.mjs`): zjednodušeno ze 130–145 tisíc na 56–66 tisíc
  trojúhelníků, 60 materiálů sloučeno do 12 a barevné palety, bez skrytých dílů podvozku, lak se dá přebarvit.
- **Diváci:** Man in Flannel Shirt, Man in Hoodie, Man in Shorts and Cap, Older Man in Cardigan, Woman in Denim Jacket, Woman in Dungarees a Woman in Oversized Sweater
  od [vinish.dev](https://vinish.dev/free-3d-models/), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Úpravy (`tools/lide.mjs`): zjednodušeno ze 13–19 tisíc
  na 1 700 a 380 trojúhelníků, látky jen barvou, svršek se přebarvuje, postoje zapečené do vrcholů.
- **Textury navíc (tlačítko Textury v lobby):** Basalt Columns, Cracked Dry Mud, Cracked Lake Ice, Desert Sand Ripples, Forest Dirt Path, Fresh Snow, Glowing Lava, Grey Gravel,
  Lush Green Grass, Mossy Stones, Wet Mud and Puddles a shadery Ground Mist, Molten Lava, Ocean Waves a Wind Grass od [vinish.dev](https://vinish.dev/free-3d-models/),
  licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Úpravy: `tools/povrchy-tex.py` (1024 px, webp), shadery přepsané do materiálů hry (`web/povrchy.js`).
- **Rostliny k texturám:** Cattails, Clover Patch, Dandelions and Weeds, Dry Grass, Grass Tuft, Moss Patch, Reeds, Rushes, Sedum Mat a Tall Grass od [vinish.dev](https://vinish.dev/free-3d-models/),
  licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Úpravy (`tools/rostliny.mjs`): dvě lehčí sítě (600–1 300 a 130–350 trojúhelníků), barvy ve vrcholech.
- **Hudba v lobby:** „Neon Alley“, nahrávku dodal majitel hry (`tools/hudba.sh`).
- **Příroda a chaty:** Autumn Beech, Autumn Oak, Beech Tree, Berry Bush, Boxwood Ball, Coconut Palm, Date Palm, Elm Tree, Fan Palm Clump, Golden Cane Palm,
  Red Autumn Bush, Snow-Laden Spruce, Spreading Juniper, Spreading Oak, Bur-Reed, Eelgrass Clump, Horsetail Clump, Grass Tuft, Meadow Patch, Snowy Rocks, Ice Crystal Cluster,
  Iceberg, Snow-Covered Log, Snowdrift,
  Log Cabin, Woodland Cabin, Hunting Cabin, Firewood Store, House Sparrow, Robin a Mallard Duck od [vinish.dev](https://vinish.dev/free-3d-models/),
  licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Úpravy (`tools/vinish-stromy.mjs`, `vinish-obrazky.mjs`, `vinish-ptaci.mjs`): zjednodušené sítě
  ve třech stupních, listy v jedné textuře, smrk i bez sněhu, buk i s růžovými květy, přeslička zvětšená na bambus, animace ptáků upečené do pár poloh.
- **Další stromy, stavby, zvířata a kulisy:** Fig, Cherry, Lemon, Orange, Peach, Pear a Plum Tree; Winter Fir, Small Winter Fir, Winter Fir Group, Winter Pine;
  Ash, Lime, Lombardy Poplar, Plane Tree, Pollard Willow; Adobe Courtyard House, Mud Brick House, Shaduf Well, Desert Oasis, Animal Skeleton in Sand,
  Bleached Dead Tree, Dry Desert Bush, Saguaro Cactus, Tumbleweed; Tyrannosaurus Rex; African Bush Elephant, Common Hippopotamus, Yawning Hippo, Giraffe, Lion, Zebra;
  Erupting Volcano, Glowing Magma Boulders, Lava Lake Pool, Lava River Tile, Lavafall Cliff, Lightning-Struck Tree, Obsidian Shard Cluster, Twisted Dead Oak;
  Habitat Dome, Power Unit, Solar Array od [vinish.dev](https://vinish.dev/free-3d-models/), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  Úpravy (`tools/vinish-stromy.mjs`, `vinish-zver.mjs`, `vinish-kulisy.mjs`): zjednodušené sítě, zmenšené textury.
- **Miami Brickell:** Brickell, Miami, Classic Station Wagon, Classic Taxi, Fin-Tail Sedan, Seventies Pickup Truck a Seventies Rally Hatchback od
  [vinish.dev](https://vinish.dev/free-3d-models/), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); mapové podklady USGS 3D Elevation Program
  a US Census Bureau. Úpravy (`tools/mesto-brickell.mjs`): zjednodušené a zabalené.
- **Expedition 4×4, Track Day Coupe a Widebody Drift Coupe:** modely od [vinish.dev](https://vinish.dev/free-3d-models/),
  licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Upravené: zjednodušené, barvy místo textur, bez značek.
- **Dune V10:** model [„Car Concept“](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept),
  Eric Chadwick / Darmstadt Graphics Group, licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Upravené:
  nový lak, zjednodušený, přidané křídlo. Všechna čtyři auta jsou převzatá ze Snow Drift, vlastní hry autora
  (`tools/snowdrift-auta.mjs`).
- **Nábytek a kytky v autosalonu:** „Sofa 02“ a „Coffee Table Round 01“, „Mid Century Lounge Chair“ (Kuutti Siitonen), „Potted Plant 01/02“ a ořechová dýha z
  [Poly Haven](https://polyhaven.com), licence [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), z balíčku npm `fitout-assets`; zmenšuje je `tools/salon.mjs`.
- **Fotografické stromy, louka, trsy trávy, hory a mraky:** podklady jsou převzaté z Alba Rush, vlastní verze hry od autora;
  materiály a panoramata v ní pocházejí z [Poly Haven](https://polyhaven.com), licence
  [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Do atlasů je skládají skripty v `tools/les/`.
- **Italské domy a střešní tašky na ostrově:** fotografické fasády jsou převzaté z Alba Rush, vlastní verze hry od autora;
  atlas skládá `tools/les/domy.py`, domy z něj staví `web/domy.js`.
- **T-rex (Džungle):** Tyrannosaurus Rex od vinish.dev (viz výš), kostra a animace upravené pro hru. Zvuky T-rexe jsou vlastní syntéza.
- **Okruhy formule a Monako podle skutečnosti:** půdorysy okruhů [bacinger/f1-circuits](https://github.com/bacinger/f1-circuits) (MIT, © Tomislav Bacinger); výšky z
  [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (AWS Open Data; podklady SRTM a GMTED2010 – USGS/NASA, EU-DEM – vytvořeno s využitím dat EU Copernicus, LIDAR © Environment Agency, © offene Daten Österreichs).
  Město Monako (domy, ulice, parky, stromy, pobřeží): **© přispěvatelé [OpenStreetMap](https://www.openstreetmap.org/copyright), [Overture Maps Foundation](https://overturemaps.org)**, licence [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/);
  odvozená data jsou v `web/assets/monako.json`, skládá je `tools/monako.py`.
  Okolí ostatních okruhů F1 (budovy, tribuny, silnice, lesy a voda kolem Monzy, Silverstonu, Red Bull Ringu, Spa, Suzuky, Zandvoortu a Interlagosu): půdorysy a výšky **© přispěvatelé OpenStreetMap / Overture Maps Foundation** (ODbL 1.0; část budov **Microsoft ML Buildings**, ODbL, a **Google Open Buildings**, CC BY 4.0),
  odvozená data jsou v `web/assets/okruhy-okoli.json`, skládá je `tools/okruhy-okoli.py`, vykresluje `web/okoli.js`; průčelí a střechy jsou vlastní.
  Okolí Monaka (hory, domy na svazích, snímek krajiny): výšky **Terrain Tiles** (AWS Open Data), půdorysy **Overture Maps Foundation** / **© přispěvatelé OpenStreetMap** / **Microsoft ML Buildings** (ODbL), snímek „Contains modified **Copernicus Sentinel** data 2026“.
- **Průčelí domů a vybavení boxů z [Poly Haven](https://polyhaven.com) (CC0 1.0):** Modular Urban Apartments Facade, Modular Factory Facade, Exterior Aircon Unit, Fire Hydrant, Metal Trash Can, Utility Box 01 a 02, Planter Box 01 a 02, Outdoor Table Chair Set 01, Water Manhole Cover, Modular Fire Escape, Modular Airduct Rectangular 01, White Stucco, White Plaster 02, White Sandstone Blocks 02, Pavement 03, Clay Roof Tiles 02,
  Ribbed Concrete Wall, Yellow Bricks (`tools/fasady.mjs`); Tool Cart, Metal Tool Chest, Korean Fire Extinguisher 01, Industrial Storage Cart, Plastic Jerrycan, Worn Metal Rack, Plastic Crate 02, Metal Toolbox (`tools/boxy-vybava.mjs`).
- **Rally Brutal, stromy, listí, větvičky a kůra z [EZ-Tree](https://github.com/dgreenheck/ez-tree)** (Copyright (c) 2024 Daniel Greenheck, licence MIT, úplné znění v `web/assets/EZ-TREE-LICENSE.txt`):
  duby, jasan, osika, bříza, smrky, borovice, topol, vrba a keř; kůra Poly Haven a TextureCan. Skládá je `tools/eztree.mjs`, z téhož projektu je i třepotání větviček ve větru.
- **Povrchy rally tratí, [Poly Haven](https://polyhaven.com) (vše CC0 1.0):** Dry Mud Field 001, Dirt, Red Laterite Soil Stones, Sandy Gravel 02, Snow 02. Koleje, otisky pneumatik a díry v asfaltu počítá `web/ryhy.js`, zvuk šotoliny a bláta skládá `web/zem-zvuk.js`.
- **Rally Brutal, [Poly Haven](https://polyhaven.com) (vše CC0 1.0):** Jacaranda Tree, Island Tree 01 až 03, Celandine 01, Flower Gazania a Ursinia (kopretina a chrpa jsou jejich přebarvené květy), Fern 02, Nettle Plant,
  Grass Medium 01, Weed Plant 02, Dandelion 01, Anthurium Botany 01 (Rob Tuytel, Rico Cilliers); Tree Small 02, Shrub 02–04, Grass Medium 02 (Rico Cilliers);
  Searsia Burchellii a Lucida, Wild Rooibos Bush (James Ray Cock, Jenelle van Heerden); Othonna Cerarioides, Quiver Tree 01 (James Ray Cock); Quiver Tree 02 (Dario Barresi);
  Periwinkle Plant, Red Laterite Soil Stones (Amal Kumar); Namaqualand Boulder 02 (Greg Zaal, Rico Cilliers), 03 a 05 (Jenelle van Heerden, Dario Barresi), Cliff 01, Root Cluster 01 (Jenelle van Heerden, Rico Cilliers),
  Cliff 02 (Dario Barresi, Rico Cilliers), Stones 01 (Greg Zaal, Jenelle van Heerden); Moon Rock 04–06 (Greg Zaal); Rock Moss Set 01 a 02 (Kless Gyzen);
  Dead Tree Trunk, Tree Stump 02, Calathea Orbifolia 01, Forest Ground 01, Snow 02, Sand 01, Rock 08 (Rob Tuytel); Leafy Grass, Withered Grass (Charlotte Baglioni); Gray Rocks (Dimitrios Savva).
  Zmenšují je `tools/polyhaven.mjs`, `tools/polyhaven-tex.py` a `tools/brutal.mjs`.
- **Okruhy Velkých cen z [Poly Haven](https://polyhaven.com) (vše CC0 1.0):** oblohy (Pure Sky) Sunflowers, Kloofendal 43d Clear, Kloppenheim 03, Kloofendal 48d Partly Cloudy, Farm Field, Pizzo Pernice, Kloofendal 38d Partly Cloudy,
  Aristea Wreck, Autumn Field, Kloppenheim 06, Belfast Sunset, Industrial Sunset, Qwantani Night a Mud Road; povrchy Asphalt Track, Asphalt Pit Lane, Gravel Floor a Hangar Concrete Floor; modely Flood Lights, Street Lamp 01, Security Camera 01,
  Concrete Road Barrier 01 a 02, Modular Chainlink Fence, Portable Generator, Drill Press 01, Fire Alarm, Projector Screen a Modular Electric Cables. Zmenšují je `tools/okruhy-textury.py` a `tools/okruhy-veci.mjs`.
- **Rally Brutal, cesty z [Poly Haven](https://polyhaven.com) (CC0 1.0):** Asphalt 02, Worn Asphalt, Cobblestone Floor 08, Rocky Trail, Stony Dirt Path, Leaf Scattered Gravel, Red Laterite Soil Stones, Sandy Gravel 02, Snow 05; upravuje je `tools/cesty-tex.py`.
- **Rally Brutal, stromy, které Poly Haven nemá (CC0 1.0, přes [3D Valley](https://3dvalley.com)):** cypřiš a deštníková akácie – Riley Brown.
- **Rally Brutal, skeny Quixel Megascans** (© Epic Games, z obchodu [Fab](https://www.fab.com), podle licence Fab; ve hře jsou jen zmenšené a zapečené části): Stone Wall, Red Roof Tiles. Kůra sakury: HighPoly Tree (Next Spring, Fab).
- **Modely od uživatele bez uvedeného autora v souboru:** Grábrók Crater (Island, sopka na obzoru), Simple Farm House (stažený přes Fab), kmen sakury Beech Tree a kvetoucí větvička sakury. Autora a licenci je potřeba doplnit podle stránky, odkud byly stažené.
- **3D textury povrchů (CC0 1.0, volná díla):** fotografické PBR textury s normálovými mapami z [Poly Haven](https://polyhaven.com)
  – „Rocky Trail“ (štěrková cesta), „Rock Face 03“ (Dario Barresi a Rico Cilliers, skály), „Aerial Rocks 02“, „Dirt Aerial 02“
  a „Aerial Beach 01“ (Rob Tuytel), „Sparse Grass“ (Amal Kumar), „Rock Boulder Cracked“ – a z [ambientCG](https://ambientcg.com)
  („Ground 092 C“ duny, „Ice 002“ led). Staženo z GitHubu: [playcanvas/engine](https://github.com/playcanvas/engine)
  (`examples/assets/textures`, včetně záznamu o původu) a [mrdoob/three.js](https://github.com/mrdoob/three.js)
  (`examples/textures/ambientcg`). Zmenšené a převedené skriptem `tools/prep-tex.py`; normálové mapy štěrku, balvanu
  a betonu dopočtené z jasu fotky.
- **Povrchy cest na ostrově a rally tratích (sníh, písek, bláto, polní cesta, asfalt) a reliéf sněhu:** skeny „Snow 01“, „Aerial Sand“,
  „Muddy Tracks“ a „Rocky Trail 02“ z [Poly Haven](https://polyhaven.com) a „Road 013 B“, „Road 015 B“ a „Snow 010 A“
  z [ambientCG](https://ambientcg.com), všechno [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) (volná díla).
  Koleje, okraje a dlaždice z nich počítá `tools/cesty-tex.py`.
- **Rodinné domky na ostrově:** `house_a`–`house_d` a garáž z [Starter Kit City Builder](https://github.com/KenneyNL/Starter-Kit-City-Builder)
  od [Kenney](https://kenney.nl), licence MIT (Copyright (c) 2025 Kenney), převod `tools/props-to-json.mjs` → `web/assets/props.json`.
- **Valník na ostrově:** kabina rozvážkové dodávky z Car Kit (Kenney, CC0, viz auta v provozu), korba dřevěná s bočnicemi (vlastní).
- **Budovy a příroda na ostrově:** domy (building a–h), stromy, palmy, keře, květiny a kameny od [Kenney](https://kenney.nl),
  licence [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Staženo z GitHubu: [netnetdev/net-forge](https://github.com/netnetdev/net-forge)
  (`packages/asset-library-files/library/lowpoly`, licence balíčků v `NOTICE`). Převod: `tools/props-to-json.mjs` → `web/assets/props.json`.
- **Auta v provozu na ostrově:** modely sedan, sportovní sedan, SUV, luxusní SUV, taxi, dodávka a rozvozová dodávka
  z [Car Kit](https://kenney.nl/assets/car-kit) od [Kenney](https://kenney.nl), licence
  [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) (volné dílo). Staženo z GitHubu:
  [netnetdev/net-forge](https://github.com/netnetdev/net-forge) (`packages/asset-library-files/library/lowpoly`,
  seznam balíčků a licencí v `NOTICE`). `tools/traffic-to-json.mjs` je převádí do čitelného JSON (`web/assets/traffic.json`).
- **Formule** (veřejné ukázky na GitLabu a GitHubu):
  - [„Formula 1 Car (Version 1)“](https://sketchfab.com/3d-models/formula-1-car-version-1-84423c99221240c497f38a549ea50a2a)
    od Snoozy, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (z gitlab.com/dev.keshwani345/termf1);
    obarveno do barev zvoleného týmu, bez log
  - [„RB22 Blender model“](https://github.com/LonlySteve/RB22-blender) od LonlySteve, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/):
    formule týmu Red Bull a kola s pneumatikami všech formulí. Úpravy: zmenšeno z 2,9 milionu na asi 76 tisíc trojúhelníků, lak a nápisy převedené do jedné textury,
    pneumatiky postavené znovu (`tools/rb22-blender.py`, `tools/rb22-glb.mjs`). Neoficiální model; názvy a loga patří svým majitelům,
    hra s nimi není nijak spojená
  - Polepy formulí obkreslené z předloh (podrobně `tools/formule-fotky/README.md`):
    Aston Martin z fotky „FIA F1 Austria 2026 Nr. 14 Alonso (1)“ od Lukase Raicha
    (<https://commons.wikimedia.org/wiki/File:FIA_F1_Austria_2026_Nr._14_Alonso_(1).jpg>, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)),
    Alpine z fotky „2026 Chinese GP - Alpine - Franco Colapinto - Qualifying“ od Liauzh
    (<https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Alpine_-_Franco_Colapinto_-_Qualifying.jpg>, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/));
    upraveno: vyříznutá loga, vyrovnaná a přebarvená. Výřezy Astonu zůstávají pod CC BY-SA 4.0. Red Bull, McLaren a Ferrari z modelů uvedených zde
  - Formule týmů (CC BY 4.0, <http://creativecommons.org/licenses/by/4.0/>; staženo z <https://github.com/AarushShetty346/motorsport-viz>):
    „2025 McLaren MCL39“ od Abu Saif (<https://sketchfab.com/3d-models/2025-mclaren-mcl39-710fc591067848d0b3068ae3fb160ede>),
    „Ferrari SF-25“ od Abu Saif (<https://sketchfab.com/3d-models/ferrari-sf-25-11b53fd8dc324ab7b7fed6b43c62e398>),
    „Aston Martin Aramco AMR25“ od Abu Saif (<https://sketchfab.com/3d-models/aston-martin-aramco-amr25-be45a8647a8d4770a85acecfee77e781>),
    „2025 alpine A525“ od Abu Saif (<https://sketchfab.com/3d-models/2025-alpine-a525-5f029644bc2d4eaebbec88712ea46dfa>),
    „Mercedes W15“ od Abu Saif (<https://sketchfab.com/3d-models/mercedes-w15-0c6b95f5329f4a4e8c3f039d890ee193>),
    „2025 Racing-bulls F1 car.“ od Abu Saif (<https://sketchfab.com/3d-models/2025-racing-bulls-f1-car-39cedcf2f8d845c09f2a72d0a873622f>),
    „williams fw47 2025“ od MattDoesBlender (<https://sketchfab.com/3d-models/williams-fw47-2025-7bddd35e8e0e4aa49d80881a5306ef10>)
    a „c45“ od MattDoesBlender (<https://sketchfab.com/3d-models/c45-60526d0d43fe4551b35ac7c6c6dd3087>; karoserie pro Audi a Haas); kola těchto pěti vozů jsou z modelu Ferrari SF-25 uvedeného výš).
    Karoserii FW47 s vlastním lakem (`tools/formule-malba.mjs`) mají Alpine, Williams, Racing Bulls a Haas; z ostatních modelů zůstaly kola a volanty.
  - Rally „Nová auta“: „WRC TOYOTA GR YARIS RALLY1“ (<https://sketchfab.com/3d-models/wrc-toyota-gr-yaris-rally1-99acc44d75bc47de9bd4b55da6a4c6f1>) od [BOOST7](https://sketchfab.com/bogdanvelia64), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Úpravy (`tools/auto-yaris.mjs`): zjednodušeno, bez motoru a antén, menší obrázky.
  - Rally „Nová auta“: „Audi Quattro Race Car“ (<https://sketchfab.com/3d-models/audi-quattro-race-car-2242b1502ab6476f8a7df89b2b09d715>) od [Nieve5677](https://sketchfab.com/iori308408), přes „Audi Sport Quattro S1 Group B“ od [Mona x Supercars](https://sketchfab.com/Car2022), licence CC BY 4.0, zjednodušený převod z <https://github.com/kafka4711/Rally-Game>. Úpravy (`tools/auto-quattro.py`): oranžovobílý lak, nálepky kreslené ve hře.
  - Rally „Nová auta“: Lancia Delta HF Integrale, BMW M3 E30, Ford Escort RS1800 a Mitsubishi Lancer Evo VIII od aaflak6443, Toyota Celica WRT od MEGA MODELS, vše z <https://downloadfree3d.com> (stránka uvádí jen autora, licenci neuvádí). Úpravy (`tools/auta-rally.py`): vyhlazené hrany, zvětšené textury, světla a okna zvlášť, kola a ráfky ze hry.
  - Subaru Impreza OffRoad z <https://downloadfree3d.com> (licenci stránka neuvádí). Úpravy (`tools/auto-impreza.py`): cigaretová reklama nahrazená nápisem IMPREZA, zjednodušené drobné díly, kola ze hry.
  - Safety car: Mercedes Benz AMG GT 2015 od Márcia Meirelese z <https://downloadfree3d.com/3d-models/vehicles/car/mercedes-benz-amg-gt-2015/> (licenci stránka neuvádí). Úpravy (`tools/safety-car.py`): majáky, polepy, oddělená kola.
  - „Subaru Impreza" (modrá Impreza WRC) od Mateusze Wolińského (<https://sketchfab.com/jeandiz>), <https://sketchfab.com/3d-models/subaru-impreza-7fb4298d5d8f4185b25bb2c43d7f3787>, CC BY-NC 4.0. Úpravy (`tools/auto-impreza98.py`): průhledná skla, závodní kabina, kola ze hry, spojené textury.
  - „Tyres-Buggy car-2" od StarTone (<https://sketchfab.com/StarTone>), <https://sketchfab.com/3d-models/tyres-buggy-car-2-0e64b8a0549c4e8c8097c56a4934489d>, CC BY 4.0. Úpravy: zjednodušená síť, barva gumy; pneumatiky buginy na nejvyšším vylepšení.
  - Osy okruhů F1: © přispěvatelé OpenStreetMap (ODbL), <https://www.openstreetmap.org/copyright>, přes Daylight Map Distribution.
  - „OZ Rim - Rally Car" od tomkart (<https://sketchfab.com/tomkart>), <https://sketchfab.com/3d-models/oz-rim-rally-car-7f01c0ed691d4b93abb10a5e6d8982ee>, CC BY 4.0. Úpravy (`tools/kolo-oz.py`): jen ráfek, zmenšená textura.
  - „Hoonicorn- A tribute to Ken Block (Updated)" od Chaser-fan (<https://sketchfab.com/Chaserfan>), <https://sketchfab.com/3d-models/hoonicorn-a-tribute-to-ken-block-updated-e645466636304e5c86e91103608aed38>, CC BY-NC 4.0. Úpravy (`tools/auto-hoonicorn.py`): bez nálepek Forza Horizon, průhledná skla, závodní kabina, kola ze hry, zjednodušené drobné díly.
  - „Toyota GR Supra GT300" od vecarz (<https://sketchfab.com/vecarz>), <https://sketchfab.com/3d-models/toyotagr-supra-gt300-wwwvecarzcom-1666c35171b649a8a927da53bdadf228>, CC BY 4.0. Úpravy (`tools/auto-supra.py`): vynechaný vnitřek, displeje, podvozek a kola (jsou ze hry), nové projektorové světlomety, zjednodušené drobné díly.
  - Díly do záložky Tuning (`tools/dily.py`, `tools/dily.mjs`), poslal je uživatel jako stažené modely; soubory autora ani licenci neuváděly: kola „Meister L1 3P", „Tuner Wheel", „E30 M5 rim", „NWB race car wheels", „RAYS G025", „Wheel TG004 Kivishi 19"; výfuky „Exhaust TG001", „NHRC racing exhaust", „Valvetronic quad exhaust system", „Car muffler exhaust"; křídla „2F2F R34 spoiler", „Big Country Labs style spoiler wing", „Porsche GT3RS spoiler" (bez nápisu); „Blue coilovers", „Suspension", „Neonstick". Úpravy: jen vybrané díly, méně trojúhelníků, menší textury.
  - Další díly do záložky Tuning (`tools/dily2.py`; poslal je uživatel, Sketchfab, CC BY 4.0): kola „BBS LM" (Lexyc16), „Volk Racing TE37 low poly" (IvOfficial), „Work Emotion CR-Kai" (GORDEYKOMARK), „Rim MK18" (JakobEriksson), „All-terrain wheel" (SDC PERFORMANCE), „Wheel Rim" (boiledblood); výfuky „AMG dual exhaust" (Artyom), „Exhaust tip" (VR Designer); křídlo „Universal spoiler 1" (the 86 guy); „BC Racing coilover" (dermaks). Úpravy: jen vybrané díly, méně trojúhelníků, vlastní barvy, menší textury. Nasávání na kapotu (`web/kapota.js`) a brzdy (`web/brzdy.js`) jsou vlastní modely.
  - Formule 2026 od Dave Love ([@Tyler_Dave](https://sketchfab.com/Tyler_Dave)), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), staženo z <https://github.com/BreyeFoka/pitwall>:
    „Red Bull RB22“ (<https://sketchfab.com/3d-models/0a3d24a58e0549d591a5a48c22eec383>),
    „Ferrari SF-26“ (<https://sketchfab.com/3d-models/e5ca6cecdc42449283f4bed27360f2a7>),
    „Mercedes W17“ (<https://sketchfab.com/3d-models/b806f1e70aa343219e7158169549b97b>),
    „McLaren MCL40“ (<https://sketchfab.com/3d-models/96214ad5624f42a0861f77008f8d29e7>),
    „Aston Martin AMR26“ (<https://sketchfab.com/3d-models/a50d1c7bc086455c9412470d93fc3fc7>),
    „Audi R26“ (<https://sketchfab.com/3d-models/32bf228264b047669b100b0f1b8769ac>),
    „Cadillac MAC-26“ (<https://sketchfab.com/3d-models/95bcd37aa7c649779efc33b90b6c023e>).
    Úpravy (`tools/formule-2026.mjs`): zjednodušeno z asi 270 tisíc na 61 tisíc trojúhelníků, vynechané díly, které nejsou vidět, obrázky poskládané do dvou, hladké pneumatiky ze hry.
  - **loga sponzorů** (`tools/loga.json`): [Simple Icons](https://github.com/simple-icons/simple-icons) (CC0), [gilbarbara/logos](https://github.com/gilbarbara/logos) (CC0),
    Custom Brand Icons a Web3 Icons Branded (MIT, z balíčků `@iconify-json`), `kapow-stickers` (MIT, KA-POW! contributors: býci a štít) a `car-brand-logos` (MIT); ostatní značky jsou složené z písem Google Fonts (OFL). Názvy a loga patří svým majitelům, hra s nimi není nijak spojená.
    Upraveno: zjednodušená síť, jedna společná textura, nápravy posunuté na místa ve hře (`tools/formule-tymy.mjs`);
    volanty v kabině jsou ze stejných modelů a navíc z „F1-2025 Redbull RB21“ od Abu Saif (<https://sketchfab.com/3d-models/f1-2025-redbull-rb21-418c3b3cdf9d41ea8beb15076d875a86>) a „c45“ od MattDoesBlender (<https://sketchfab.com/3d-models/c45-60526d0d43fe4551b35ac7c6c6dd3087>), obojí CC BY 4.0, narovnané a s živým displejem (`tools/volanty.mjs`). Neoficiální modely; názvy a loga patří svým majitelům.
  - **kabiny rallyových aut**: „Ferrari 458 Italia“ od vicent091036 (<https://sketchfab.com/models/57bf6cc56931426e87494f554df1dab6>, z ukázek three.js)
    a „Car Concept“ od Erica Chadwicka, © 2024 Darmstadt Graphics Group GmbH (Khronos glTF Sample Assets,
    <https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept>, CC BY 4.0); jen vnitřek, zjednodušený, bez log a v jiných barvách (`tools/interiery.mjs`)
  - změny: odstraněný interiér, motor, podvozek, značky a loga (kde byla samostatným dílem), zjednodušená geometrie,
    menší textury, vlastní lak a rallyové doplňky. Formule 1 a jména týmů
    (Ferrari, Mercedes, Red Bull, Aston Martin, Alpine, McLaren, Williams, Racing Bulls, Haas, Audi) a názvy sponzorů na vozech jsou ochranné známky svých vlastníků;
    hra s nimi není nijak spojená.
- **Ruce v kabině:** „generic-hand“ z [WebXR Input Profiles](https://github.com/immersive-web/webxr-input-profiles), licence MIT, © 2019 Amazon; ohnuté kolem volantu, vlastní rukavice.
- **Mechanici a jezdci na pódiu:** tělo ze základní sítě [MakeHuman](https://github.com/makehumancommunity/makehuman) (CC0), upravené v `tools/mechanik.py`.
- **Postava jezdce:** X Bot z [Adobe Mixamo](https://www.mixamo.com), převzatý z ukázek [three.js](https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf) (Mixamo dovoluje postavy použít ve hrách a projektech bez poplatků); zjednodušená síť, vlastní barvy a helma.
- **Domy kolem okruhů F1** (poslal uživatel, Sketchfab, CC BY 4.0; zjednodušené a zapečené do jednoho atlasu, `tools/domy-peci.py`, `tools/domy-okruhy.py`): průčelí od alwayshasbean, chalupa a chalet od Gerhald, cihlový dům od Vitalii.Sandula, bytový dům od mertart3D, dřevěná chata od donnichols, japonské domy od Morrissey Alexander.
- **Auto Nissan S14:** „Nissan GTS14 Drift" od VTDAT23, <https://sketchfab.com/3d-models/nissan-gts14-drift-0875adba1a2444ef8699037c4dc6de09>, CC BY 4.0. Úpravy: zjednodušená síť, oddělená kola, doplněný výfuk, vlastní lak a polepy.
- **Díly do záložky Tuning ze Sketchfabu, licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), zmenšené:** turba Angus Whitburn a _JooL_; brzdové třmeny Vladi, st.Angelo (Brembo) a GiuliaM (Brembo GT);
  volanty Robert Prispilović (RPD), Sukimoto (Momo Mod 08) a st.Angelo (Momo); sedačky Anton Suetnoi (Recaro), Sukimoto (Recaro Speed) a Dharaneesh (karbonová).
- **Výbava kufru v salonu, [Poly Haven](https://polyhaven.com) (CC0 1.0):** Metal Toolbox, Metal Jerrycan, Korean Fire Extinguisher 01, Medical Box, Ratchet Wrench, Lubricant Spray (`tools/kufr.py`).
- **Zvířata na rally mapách** (poslal uživatel, Sketchfab, CC BY 4.0; zmenšené sítě, vybrané úseky animací, `tools/zvirata.py`, `tools/zvirata.mjs`): velbloud „Camel“ od [eb78](https://sketchfab.com/E.A.Cornell), <https://sketchfab.com/3d-models/camel-99af7daa5baf450ea7b809937937e6d5>; kráva od creosine; sob od soufiane oujihi; jelen „Deer“, kanec „Boar“, vlk „Wolf“, ovce „Sheep pack“ a motýli „Buterfly“ a „New buterfly“ od autorů na Sketchfabu (jména doplníme, v souborech nejsou).
- **Písek a štěrk u okruhů:** textura „Stadium Limestone Gravel Floor“, [Poly Haven](https://polyhaven.com/a/stadium_limestone_gravel_floor), CC0. Úpravy: světlejší odstín, bez velkých skvrn, stíny mezi kamínky.
- **Stromy a rostliny pro nejvyšší grafiku** (poslal uživatel, Sketchfab, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); zmenšené sítě a textury, `tools/nove-rostliny.py`): „Five Birch trees pack“ od LOLIPOP (<https://sketchfab.com/3d-models/five-birch-trees-pack-lowpoly-lods-08fe5117138e4fdaa7ca440ef1201e07>), „Realistic fir trees pack“ od LOLIPOP (<https://sketchfab.com/3d-models/realistic-fir-trees-pack-lods-gameready-f58e8b6d733e4b0586e5b7db847b89e7>), „Locust Tree Pack“ od Jagobo (<https://sketchfab.com/3d-models/locust-tree-pack-7784d6ccdf314618aa3eb390808521c6>), „Palm Tree Pack LOWPOLY“ od EvanLegrand (<https://sketchfab.com/3d-models/palm-tree-pack-lowpoly-fd439b0f82c34497aabb21c68ad2fb34>), „HIGH QUALITY TREE 6/6“ od EFX (<https://sketchfab.com/3d-models/high-quality-tree-66-221b8943cc514162a05be24b7ba35430>), „Free Bamboo Set“ od JonhGillessen (<https://sketchfab.com/3d-models/free-bamboo-set-e9f9fa5397814f81bf85ad06acf5bf30>), „FantasyAssets – Vol3: Trees and Bushes“ od forge_of_fantasy (<https://sketchfab.com/3d-models/fantasyassets-vol3-trees-and-bushes-74b55ab3337e4a8996d00a862d4a4311>).
- **Sakura na Suzuce (nejvyšší grafika):** „Sakura Tree 01 Low Poly Model“ od Jogoss, Sketchfab, CC BY 4.0, zmenšená.
- **Dům na Riviéře:** „Realistic House (With Interior)“ od [Blender Studio™](https://sketchfab.com/Blend_GUY), <https://sketchfab.com/3d-models/realistic-house-with-interior-c57c2019e5c84e1a8cd0c37c5b87b7ec>, licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Úpravy (`tools/dum-riviera.py`, `tools/dum-dily.py`): jen vnější strana, méně trojúhelníků, víc barev omítky.
- **Motory pod kapotou** (poslal uživatel, Sketchfab, licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); zmenšené, V8 přebarvené na kov a popuštěnou ocel, `tools/motory.py`): „Toyota 2JZ GTE Engine [FREE]“ od autoNgraphic, <https://sketchfab.com/3d-models/toyota-2jz-gte-engine-free-7ebc9741434540c4831453066d7ae057>, a „V8 Engine - Audi R8“ od Dorin.Stoica, <https://sketchfab.com/3d-models/v8-engine-audi-r8-a65a75c5f60e46498a504e2600137ea7>.
- **Tvary okruhů Miami, Monza, Silverstone, Red Bull Ring, Spa, Suzuka, Zandvoort a Interlagos:** [bacinger/f1-circuits](https://github.com/bacinger/f1-circuits) od Tomislava Bacingera, licence MIT.
- **Fotografické textury:** skeny Asphalt033, Ground111, Grass005 a Concrete034 z [ambientCG](https://ambientcg.com) (CC0, volné dílo),
  převzaté z repozitáře [amazingsammed/mini_textures](https://github.com/amazingsammed/mini_textures)
  a zmenšené na 512 px (`web/assets/tex/`).
- **three.js** (MIT) včetně doplňků z `examples/jsm` (EffectComposer, UnrealBloomPass).
- **PeerJS** (MIT) – přímé spojení telefonů pro hru s kamarádem.
