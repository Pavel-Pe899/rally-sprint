# Rally Sprint

3D rallye a F1 hra v prohlížeči. **Hraj na https://pavel-pe899.github.io/rally-sprint/**

Druhá hra **Velký Ostrov** (volná jízda, drift, derby, autofotbal, drag, megarampa, honička): https://pavel-pe899.github.io/rally-sprint/ostrov.html

Na iPhonu: otevři odkaz v Safari, otoč telefon na šířku a přes Sdílet → Přidat na plochu si hru dej jako ikonu.
Hra pro dva: v menu „Proti sobě“ → jeden ťukne na „Založit hru“ a řekne kód, druhý ho napíše a ťukne na „Připojit“
(telefony se spojí napřímo přes WebRTC, k nalezení se používá bezplatný server PeerJS).

Hra je v `index.html`, modely aut, textury a mapy se stahují ze složky `data/`, až když jsou potřeba. Zdrojový kód je v soukromém
repozitáři autora, sem se nahrává jen hotová stránka. Hra je nekomerční.

## Autoři použitých děl
- **Rally Hatchback, Hypercar, Super Saloon, V12 Grand Coupe a Desert Buggy:** modely od [vinish.dev](https://vinish.dev/free-3d-models/),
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
- **Režim Brutal (vše CC0 1.0, přes [3D Valley](https://3dvalley.com)):** stromy (dub, jasan, cypřiš, smrk, bříza, javor, akácie, osika, jalovec),
  svízel, trsy trávy, celosie a kapradí – Riley Brown; z [Poly Haven](https://polyhaven.com): Rock Moss Set 01 a 02 (Kless Gyzen), Boulder 01 a Grass Medium 02 (Rico Cilliers),
  Rock 09 a Dead Tree Trunk 02 (Jenelle van Heerden), Tree Stump 01 a Calathea Orbifolia 01 (Rob Tuytel), Quiver Tree 02 a Rock Face 01 (Dario Barresi),
  Othonna Cerarioides (James Ray Cock), Moon Rock 04–06 a Namaqualand Rocks 01 (Greg Zaal). Zmenšují je `tools/brutal.mjs` a `tools/brutal-tex.py`.
- **Režim Brutal, skeny Quixel Megascans** (© Epic Games, z obchodu [Fab](https://www.fab.com), podle licence Fab; ve hře jsou jen zmenšené a zapečené části): Dead Tree, Spruce Bark,
  Grass Clumps, Uncut Grass, Grass, Bigleaf Hydrangea, Forest Rocky Ground, Forest European Broadleaf Ground Rock M 03, Sandstone Rocky Ground, Fresh Snow, Modular Snow Road, Snow Hill, Snowy Rocks Pile,
  Hawaiian Lava Stone, Icelandic Lava Sand, Icelandic Rocky Surface, Volcanic Dolerite Cliff a Rocks, Stone Wall, Red Roof Tiles; strom Aleppo Pine 01 (Epic Games). Topol: HighPoly Tree (Next Spring, Fab).
  Toulcovník Quiver Tree 01 – James Ray Cock (Poly Haven, CC0 1.0).
- **Modely od uživatele bez uvedeného autora v souboru:** Grábrók Crater (Island, sopka na obzoru), Simple Farm House a Gravel Ground (stažené přes Fab), Beech Tree kvetoucí větvička sakury a textura Weathered Rock 02 (Mat 027). Autora a licenci je potřeba doplnit podle stránky, odkud byly stažené.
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
  - změny: odstraněný interiér, motor, podvozek, značky a loga (kde byla samostatným dílem), zjednodušená geometrie,
    menší textury, vlastní lak a rallyové doplňky. Formule 1 a jména týmů
    (Ferrari, Mercedes, Red Bull, Aston Martin, Alpine, McLaren, Williams, Racing Bulls, Haas, Audi) a názvy sponzorů na vozech jsou ochranné známky svých vlastníků;
    hra s nimi není nijak spojená.
- **Postava jezdce:** X Bot z [Adobe Mixamo](https://www.mixamo.com), převzatý z ukázek [three.js](https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf) (Mixamo dovoluje postavy použít ve hrách a projektech bez poplatků); zjednodušená síť, vlastní barvy a helma.
- **Tvary okruhů Miami, Monza, Silverstone, Red Bull Ring a Spa:** [bacinger/f1-circuits](https://github.com/bacinger/f1-circuits) od Tomislava Bacingera, licence MIT.
- **Fotografické textury:** skeny Asphalt033, Ground111, Grass005 a Concrete034 z [ambientCG](https://ambientcg.com) (CC0, volné dílo),
  převzaté z repozitáře [amazingsammed/mini_textures](https://github.com/amazingsammed/mini_textures)
  a zmenšené na 512 px (`web/assets/tex/`).
- **three.js** (MIT) včetně doplňků z `examples/jsm` (EffectComposer, UnrealBloomPass).
- **PeerJS** (MIT) – přímé spojení telefonů pro hru s kamarádem.
