// The artwork supports the question. Diagrams, flags and measurements stay in the lesson.
(() => {
  'use strict';
  const courses = {
    K: [
      'Meet community helpers, spot Australian animals and discover how we travel.',
      'library harbour cockatoo falls party clock train apples globe roo art bag opera shop stars gift',
      'roof graph bus bell snail fruit clock art lens motor',
      'roof'
    ],
    1: [
      'Find your way around town, dive under the sea and travel through space.',
      'opera compass lamb dunes post turtle rain sunrise worldcase harbour mic beans bay savings planets fair',
      'tape globe postcard senses nest shop mic sky clock seedling',
      'postcard'
    ],
    2: [
      'Cross oceans, explore Australian cities and follow inventions from print to space.',
      'melbourne ocean capital reefish plans diary shoes notice passports waratah moonwalk steam andes coins whale paper',
      'andes train compass lens bus sky steam bookshop guitar wool',
      'atlas'
    ],
    3: [
      'Trace a river, uncover ancient stories and find the clues behind a headline.',
      'bush tape weave mangrove scope press earth clean suitcase river parliament pyramid cliffs stall glacier mailbox',
      'river postcard flags bookshop library caterpillar rocket post ball plans',
      'compass'
    ],
    4: [
      'Read the weather, discover Australian landmarks and follow goods around the world.',
      'estuary sail museum forest station council waste radio desert uluru microscope caravan eljem cargo eclipse bookshop',
      'andes bay uluru river station archive apples library lever ball',
      'museum'
    ],
    5: [
      'Follow trade routes, investigate historical evidence and explore space missions.',
      'coast compassball journal junction motor survey graph bike travel gorge court ship silk conference rocket solar',
      'flags river bay quill capital voyage news motor forest art',
      'survey'
    ],
    6: [
      'Explore democracy, compare evidence and discover how cities and countries connect.',
      'capital globe archive creek code news green port atlas bush chamber quill town price galaxy check',
      'flags gorge globe archive ballot satellite stall check green museum',
      'paper'
    ]
  };
  // Three clues in each unit. Geography clues with flags are handled by the atlas.
  const scenes={
    K:'library tap parcel|roo ferry reef|cockatoo pond snail|puddle rain creek|letter gift mailbox|calendar clock ruler|train ferry plane|apples carrot grapes||roo wombat roo|ball plane art|sunrise shoes art|opera postcard worldcase|coins shop savings|earth rocket stars|letter bookshop parcel',
    1:'opera reef uluru|compass tape compass|lamb farm farm|forest diversity dunes|library post museum|octopus turtle crab|puddle wind rain|sunrise hot sky||harbour coast reef|council press guitar|seed pollen beans|postcard bay seaside|coins wallet gift|planets planets moon|library party bookshop',
    2:'harbour melbourne coast|ocean globe sail|capital globe seaside|koala reefish pond|bookshop plans farm|diary journal steam|octopus shoes shoes|calendar notice bag||waratah diversity flags|moonwalk ball art|bookshop archive satellite|andes falls bridge|coins wallet savings|whale ocean feather|mic pencil news',
    3:'bush river coast|tape tape tape|mic weave compass|mangrove seastar estuary|lens scope thermometer|paper calendar notice|sunrise stars sky|clean recycle waste||river estuary dam|quill archive capital|caravan museum colosseum|cliffs town desert|price coins stall|glacier ocean river|check pencil bookshop',
    4:'estuary harbour dunes|compass compass compass|museum mic archive|leaf caterpillar fungi|gauge wind station|council survey price|cup notice clean|waterbottle clock tap||uluru seaside gorge|microscope code fossil|caravan bookshop desert|eljem africa bush|cargo port farm|earth sky eclipse|bookshop library paper',
    5:'river tape coast|globe compassball earth|journal calendar archive|junction river creek|motor meter wind|ball survey ballot|waste recycle clean|bike traffic car||gorge reef ocean|chamber court archive|ship museum capital|bush andes coast|bag suitcase cargo|satellite planets motor|gift tap green',
    6:'parliament bag clean|globe compassball atlas|calendar archive paper|creek junction river|code motor meter|news graph paper|green plans green|port cargo truck||parliament reef court|chamber council parliament|quill ballot archive|town cliffs museum|shop price plans|earth planets scope|paper check survey'
  };
  const neutral = ['pencil','worldcase','lens','collection','notice','pencil','tape','graph','globe','postcard','bookshop','journal','suitcase','price','scope','pencil'];
  const byName = {
    library:'librarian library book fair reading time', bakery:'baker bakery', pipe:'plumber', post:'postal worker post office',
    farm:'farmer harvest', dental:'dentist', bus:'bus driver bus',vet:'vet nurse doctor paramedic',helmet:'firefighter fire station',
    art:'painter artist illustrator art class',needle:'tailor repair',broom:'cleaner broom tidy',roo:'kangaroo joey wallaby',
    koala:'koala',emu:'emu',wombat:'wombat',platypus:'platypus',echidna:'echidna',harbour:'sydney',
    reef:'reef coral',cockatoo:'cockatoo',uluru:'uluru',snail:'snail',bee:'bee pollinator',
    butterfly:'butterfly',feet:'duck duckling',turtle:'turtle',pond:'frog',forest:'forest habitat',falls:'waterfall',
    river:'river murray darling',ocean:'ocean pacific',puddle:'puddle',rain:'rain cloud drizzle',seaside:'beach island sand',
    letter:'invitation greeting letter invite',gift:'gift sharing donate',party:'cake decoration parade banner festival',
    drum:'drum',clock:'clock hour midday noon',calendar:'calendar week month year weekend weekday date',
    ruler:'ruler',umbrella:'umbrella',torch:'torch',comb:'comb',scissors:'scissors',cup:'cup',spoons:'spoon fork',
    pencil:'pencil eraser',towel:'towel',train:'train station',bike:'bicycle',ferry:'ferry',plane:'aeroplane pilot',
    chopper:'helicopter',truck:'truck',canoe:'canoe',scooter:'scooter',melbourne:'tram melbourne victoria',taxi:'taxi',
    skate:'skateboard',sail:'sailboat',sub:'submarine',apples:'apple',carrot:'carrot',banana:'banana',grapes:'grape',
    beans:'pea bean',corn:'corn',pumpkin:'pumpkin',fruit:'lettuce potato',bread:'bread breakfast',orange:'orange',
    berries:'strawberry',eggs:'egg',honey:'honey',ball:'captain coach referee',guitar:'composer conductor musician song',
    mic:'singer reporter interview listen',bookshop:'author biography',microscope:'scientist microscope',shoes:'walk',
    lunch:'lunch recess',coins:'coin cent dollar currency',wallet:'wallet note spending',shop:'shop buyer seller market',
    savings:'saving interest',trolley:'trolley',earth:'earth rotation',stars:'star night midnight bedtime',
    rocket:'rocket astronaut spacesuit',scope:'telescope',moon:'moon crater',planets:'planet ring saturn jupiter',
    shadow:'shadow sundial',recycle:'recycle recycling',compass:'compass north south east west',archive:'archive artefact chronology',
    globe:'globe longitude latitude equator meridian axis',atlas:'map atlas legend border',lamb:'lamb sheep',
    caterpillar:'caterpillar',tadpole:'tadpole',nest:'chick',dunes:'desert dune sahara',diversity:'grassland plain biodiversity',
    creek:'stream',cliffs:'cliff',mangrove:'mangrove wetland',museum:'museum archaeology replica',octopus:'octopus',
    crab:'crab lobster',jellyfish:'jellyfish',seastar:'oyster',whale:'whale',wind:'wind breeze',
    lightning:'lightning thunder',hail:'hail',thermometer:'thermometer',station:'anemometer barometer hygrometer',
    sunrise:'sunrise dawn sunset dusk',seed:'seed',roots:'root',sprout:'shoot replanting',leaf:'leaves producer',
    pollen:'flower bud',capital:'canberra',waratah:'waratah',plans:'architect engineer prototype',press:'journalist photographer',
    diary:'diary photograph',steam:'steam',balloon:'balloon',notice:'poster noticeboard',
    lens:'hand lens',scale:'balance',magnets:'magnets',graph:'tally percentage median mean range ratio data trend',
    paper:'headline byline newsletter editorial caption attribution source',survey:'survey respondent petition sample',
    ballot:'vote majority referendum electorate',parliament:'parliament opposition',chamber:'senate speaker',
    clean:'landfill litter compost composting',waste:'reuse packaging reduce',tap:'refill',gorge:'kimberley',
    council:'mayor council councillor',cargo:'export import trade cargo container shipping containerisation',port:'port',
    sky:'crescent',solar:'renewable',satellite:'satellite',runoff:'erosion runoff sediment',junction:'confluence',
    soil:'infiltration',salt:'salinity',sensor:'sensor',code:'algorithm input output simulation',price:'budget income expense profit loss wage discount',
    green:'sustainability accessibility',drought:'drought',galaxy:'galaxy exoplanet',bridge:'bridge'
  };

  const captions = {
    "library": "Picture books in a library",
    "roo": "Kangaroos in the outback",
    "cockatoo": "A cockatoo on a branch",
    "falls": "A waterfall in a forest",
    "party": "A birthday cake and balloons",
    "clock": "An alarm clock",
    "train": "A passenger train at a platform",
    "apples": "Apples growing on a tree",
    "eucalyptus": "Golden wattle in bloom",
    "art": "Paintbrushes and a palette",
    "bag": "A school bag and lunchbox",
    "opera": "The sails of the Sydney Opera House",
    "shop": "A basket of market fruit",
    "gift": "A present tied with ribbon",
    "globe": "A classroom globe",
    "seaside": "A small tropical island",
    "compass": "A compass on a map",
    "lamb": "A lamb beside a sheep",
    "dunes": "Sand dunes",
    "post": "A red postbox",
    "turtle": "A sea turtle over a reef",
    "sunrise": "The Sun on the horizon",
    "harbour": "Sydney Harbour Bridge",
    "mic": "A microphone and headphones",
    "beans": "Green pods on a plant",
    "bay": "Boats in Hạ Long Bay",
    "savings": "A savings jar",
    "fair": "A community fair",
    "melbourne": "A Melbourne tram",
    "capital": "Parliament House in Canberra",
    "reefish": "A clownfish among anemone tentacles",
    "plans": "A model house on plans",
    "diary": "An open diary and old photographs",
    "shoes": "Pairs of colourful shoes",
    "notice": "A board of notes",
    "waratah": "A red waratah flower",
    "moonwalk": "A boot print on the Moon",
    "steam": "A steam locomotive",
    "andes": "A snowy peak in the Andes",
    "coins": "Stacks of coins",
    "whale": "A whale fluke above the water",
    "paper": "A magnifier on newspapers",
    "river": "A river winding through farmland",
    "tape": "Tools for measuring a route",
    "weave": "A woven basket",
    "mangrove": "Mangrove roots in shallow water",
    "scope": "A telescope under the night sky",
    "press": "A camera and a notebook",
    "clean": "Colourful bins in a park",
    "parliament": "An Australian parliamentary chamber",
    "pyramid": "The pyramids at Giza",
    "cliffs": "The Cliffs of Moher",
    "stall": "A community cake stall",
    "mailbox": "An envelope and pencil",
    "estuary": "A river meeting the sea",
    "sail": "A yacht under sail",
    "museum": "Objects in a museum case",
    "council": "A town hall",
    "waste": "Reusable bags and glass jars",
    "radio": "A radio studio",
    "uluru": "Uluru in the red desert",
    "caravan": "A camel caravan",
    "eljem": "The amphitheatre of El Jem",
    "cargo": "A container ship at sea",
    "bookshop": "Bookshelves and a reading table",
    "coast": "A rocky coastline",
    "journal": "A leather journal and old pictures",
    "junction": "Two streams joining",
    "survey": "A survey sheet and pencils",
    "bike": "A bicycle by a cycle path",
    "gorge": "A river in a rocky gorge",
    "ship": "A tall sailing ship",
    "court": "A gavel and law books",
    "silk": "Colourful textiles at a market",
    "conference": "A round conference table",
    "rocket": "A rocket lifting off",
    "ballot": "A ballot box",
    "archive": "Historical documents in an archive",
    "code": "A programmable robot",
    "news": "A television news camera",
    "green": "Rooftop gardens in a city",
    "port": "Cranes at a shipping port",
    "bush": "Eucalyptus trees in the Blue Mountains",
    "chamber": "A red parliamentary chamber",
    "quill": "A quill and a wax seal",
    "town": "Towers in the old town of Tallinn",
    "price": "Market produce and a calculator",
    "galaxy": "A spiral galaxy",
    "check": "A magnifier on a notebook",
    "compassball": "A globe showing Australia",
    "bakery": "Bread fresh from the oven",
    "pipe": "Pipe fittings and a wrench",
    "parcel": "Parcels by a front door",
    "farm": "Crops growing in rows",
    "dental": "A dental model and mirror",
    "bus": "A bus by the roadside",
    "vet": "A stethoscope and pet collar",
    "helmet": "A firefighter’s helmet and hose",
    "needle": "Thread and sewing tools",
    "carrot": "Carrots",
    "grapes": "Bunches of grapes",
    "corn": "Corn on the cob",
    "berries": "Fresh strawberries",
    "eggs": "Eggs in a carton",
    "banana": "Bananas",
    "pumpkin": "A pumpkin on the vine",
    "orange": "Fresh oranges",
    "honey": "Honey and honeycomb",
    "ferry": "A ferry in Sydney Harbour",
    "plane": "A passenger aeroplane",
    "chopper": "A rescue helicopter",
    "truck": "A delivery truck",
    "canoe": "A red canoe",
    "scooter": "A kick scooter",
    "taxi": "A taxi",
    "skate": "A skateboard",
    "sub": "A submarine at sea",
    "calendar": "A desk calendar",
    "key": "A metal key",
    "comb": "A comb",
    "broom": "A broom",
    "scissors": "Scissors",
    "cup": "A blue cup",
    "letter": "A decorated envelope",
    "wallet": "A wallet and coins",
    "trolley": "A shopping trolley",
    "octopus": "An octopus on a reef",
    "crab": "A red crab",
    "seastar": "A sea star",
    "jellyfish": "A jellyfish",
    "koala": "A koala in a tree",
    "wombat": "A wombat in grass",
    "emu": "An emu on open ground",
    "echidna": "An echidna",
    "platypus": "A platypus swimming",
    "fuji": "Mount Fuji",
    "taj": "The Taj Mahal",
    "eiffel": "The Eiffel Tower",
    "colosseum": "The Colosseum in Rome",
    "wall": "The Great Wall of China",
    "parisclock": "The clock tower at Westminster",
    "bridge": "Chapel Bridge in Lucerne",
    "glacierbay": "Milford Sound",
    "africa": "Kilimanjaro above the plains",
    "passports": "Two passports",
    "postcard": "A coastal postcard",
    "worldcase": "A model ship beside a globe",
    "desert": "Pyramids beyond the desert sands",
    "suitcase": "A suitcase ready for travel",
    "travel": "Terraced fields",
    "atlas": "A magnifier on an atlas",
    "voyage": "Navigation instruments",
    "flags": "Colourful bunting",
    "pano0": "Sydney Harbour",
    "pano1": "A tram in Melbourne",
    "pano2": "An aerial view of a reef",
    "pano3": "Pyramids at sunset",
    "pano4": "A river valley",
    "pano5": "An alpine lake",
    "pano6": "Sunrise from orbit",
    "pano7": "A globe and books",
    "goldfish": "Goldfish in an aquarium",
    "elephant": "An elephant",
    "giraffe": "A giraffe reaching for leaves",
    "zebra": "A zebra",
    "spider": "A spider on a web",
    "rabbit": "A white rabbit",
    "cat": "A ginger kitten",
    "frog": "A green frog",
    "penguin": "A penguin on ice",
    "foal": "A foal",
    "kid": "A young goat",
    "calf": "A calf",
    "puppy": "A puppy",
    "duckling": "A duckling",
    "chick": "A chick",
    "cub": "A lion cub",
    "piglet": "A piglet",
    "fawn": "A young deer",
    "kookaburra": "A kookaburra",
    "dingo": "An Australian dingo",
    "bilby": "A bilby",
    "gum": "A tall gum tree",
    "possum": "A possum",
    "camel": "A camel",
    "eagle": "A soaring eagle",
    "bear": "A polar bear",
    "panda": "A giant panda",
    "rainbow": "A rainbow",
    "valley": "A river valley",
    "lake": "A lake",
    "hill": "A grassy hill",
    "cave": "A cave",
    "fog": "Fog among trees",
    "snow": "Falling snow",
    "cloud": "A fluffy cloud",
    "vane": "A weather vane",
    "seahorse": "A seahorse",
    "oyster": "An oyster",
    "shark": "A whale shark",
    "seal": "A seal",
    "dolphin": "A leaping dolphin",
    "lobster": "A lobster",
    "ray": "A stingray",
    "anemone": "A sea anemone",
    "croc": "A crocodile",
    "school": "A school courtyard",
    "play": "A playground",
    "cinema": "An empty cinema",
    "pool": "Swimming lanes in a pool",
    "theatre": "A theatre stage",
    "hospital": "A hospital ward",
    "pharmacy": "A pharmacy",
    "crossing": "A pedestrian crossing",
    "tunnel": "A road tunnel",
    "cn": "The CN Tower",
    "liberty": "The Statue of Liberty",
    "gate": "Brandenburg Gate",
    "palace": "Gyeongbokgung Palace",
    "table": "Table Mountain",
    "machu": "Machu Picchu",
    "petra": "The Treasury at Petra",
    "burj": "Burj Khalifa",
    "merlion": "The Merlion"
  };
  const shared = {
    "thermometer": [
      "science-y4",
      "A thermometer standing in a beaker of water on a bench."
    ],
    "corridor": [
      "science-y4",
      "A continuous strip of trees crossing open farmland."
    ],
    "flood": [
      "science-y4",
      "Muddy river water spreading across farmland among trees."
    ],
    "leaf": [
      "science-y4",
      "Water droplets on a leaf with a branching network of veins."
    ],
    "fungi": [
      "science-y4",
      "Small mushrooms growing from a log among damp leaves."
    ],
    "slide": [
      "science-y4",
      "A wide scar of exposed soil on a steep forested slope."
    ],
    "lamps": [
      "science-y4",
      "Three small electric lamps on a classroom workbench."
    ],
    "feet": [
      "science-y4",
      "A pair of webbed duck feet under the surface of the water."
    ],
    "digestion": [
      "science-y4",
      "A classroom model showing the stomach and intestines."
    ],
    "traffic": [
      "science-y4",
      "Cars and buses travelling along a broad city road."
    ],
    "earth": [
      "science-y4",
      "Sunlight on the thin blue layer of atmosphere above Earth."
    ],
    "bands": [
      "science-y4",
      "Yellow rubber bands stretched around a blue box."
    ],
    "shade": [
      "science-y4",
      "A broad tree shading benches in a sunny schoolyard."
    ],
    "crackers": [
      "science-y4",
      "Whole crackers and broken pieces on a wooden table."
    ],
    "air": [
      "science-y4",
      "Haze over a city skyline seen from across the harbour."
    ],
    "spoons": [
      "science-y4",
      "A wooden spoon and a metal spoon in the same glass of water."
    ],
    "reef": [
      "science-y4",
      "White branching corals beside coloured corals on a reef."
    ],
    "dam": [
      "science-y4",
      "Water rushing down spillways from a mountain reservoir."
    ],
    "ice": [
      "science-y4",
      "Ice cubes surrounded by a shallow pool of water."
    ],
    "ruler": [
      "science-y4",
      "Three pencils of different lengths beside a ruler."
    ],
    "tap": [
      "science-y4",
      "A droplet falling from a tap towards the water below."
    ],
    "grasshopper": [
      "science-y4",
      "A grasshopper clinging to a green blade of grass."
    ],
    "fault": [
      "science-y4",
      "A model landscape with a road offset across a fault."
    ],
    "fold": [
      "science-y4",
      "A flat sheet of paper beside a sheet folded into ridges."
    ],
    "fire": [
      "science-y4",
      "Smoke and flames in dry grass between eucalyptus trees."
    ],
    "runoff": [
      "science-y4",
      "Muddy water running through channels in exposed soil."
    ],
    "salt": [
      "science-y4",
      "Salt crystals along the edge of a shallow pool."
    ],
    "seeds": [
      "science-y4",
      "Fluffy dandelion seeds drifting away from the seed head."
    ],
    "car": [
      "science-y4",
      "A small toy car positioned on a sloping wooden ramp."
    ],
    "bee": [
      "science-y4",
      "A bee with pollen on its legs visiting a yellow flower."
    ],
    "filter": [
      "science-y4",
      "Cloudy water, clearer water and a funnel holding filter paper."
    ],
    "lunch": [
      "science-y4",
      "An open lunchbox with fruit, sandwiches and cucumber slices."
    ],
    "torch": [
      "science-y4",
      "A torch shining towards a wooden block in a dark room."
    ],
    "tower": [
      "science-y4",
      "A tall tower of coloured wooden blocks on a desk."
    ],
    "graph": [
      "science-y4",
      "Blocks sorted by colour beside a pencil and graph paper."
    ],
    "insulation": [
      "science-y4",
      "Two mugs side by side, one wrapped in a knitted cover."
    ],
    "bowl": [
      "science-y4",
      "A bowl of warm water with wisps of mist above it."
    ],
    "heart": [
      "science-y4",
      "A classroom model of a heart beside a stethoscope."
    ],
    "snail": [
      "science-y4",
      "A freshwater snail resting on a rock covered with green algae."
    ],
    "cyclone": [
      "science-y4",
      "A spiral of white clouds around the eye of a cyclone."
    ],
    "celery": [
      "science-y4",
      "Celery stems standing in blue water on a science bench."
    ],
    "station": [
      "science-y4",
      "A weather station with spinning cups and a wind vane."
    ],
    "ball": [
      "science-y4",
      "A basketball suspended in the air above a school court."
    ],
    "rain": [
      "science-y4",
      "Rain falling from dark clouds over a mountain lake."
    ],
    "roots": [
      "science-y4",
      "A seedling in a glass jar with roots visible below the soil."
    ],
    "circuit": [
      "science-y4",
      "A cell, wires and a small bulb on a blue science bench."
    ],
    "elements": [
      "science-y4",
      "Coiled copper wire beside a dish of different stones."
    ],
    "footprint": [
      "science-y4",
      "A packed lunch with reusable containers and a drink bottle."
    ],
    "tornado": [
      "science-y4",
      "A funnel reaching the ground beneath a thunderstorm."
    ],
    "microscope": [
      "science-y4",
      "A microscope and flask in a sunlit science classroom."
    ],
    "magnets": [
      "science-y4",
      "Two bar magnets beside a scattering of metal clips."
    ],
    "robot": [
      "science-y4",
      "A potted plant with a moisture sensor and a watering tube."
    ],
    "solar": [
      "science-y4",
      "Wind turbines and solar panels in a sunny field."
    ],
    "sprout": [
      "science-k6",
      "A green shoot growing beside a grey stone in dark soil."
    ],
    "jars": [
      "science-k6",
      "Loose sugar and a sugar cube beside a glass of water."
    ],
    "tadpole": [
      "science-k6",
      "A cluster of frog eggs among underwater plants."
    ],
    "surge": [
      "science-k6",
      "Large waves breaking against a concrete sea wall."
    ],
    "towel": [
      "science-k6",
      "A blue cotton towel beside a spill on a table."
    ],
    "roof": [
      "science-k6",
      "Rain running off the roof of a little wooden house."
    ],
    "bird": [
      "science-k6",
      "A long, curved beak reaching into a red flower."
    ],
    "collection": [
      "science-k6",
      "Leaves, cones, stones and shells arranged on a table."
    ],
    "hot": [
      "science-k6",
      "Bright sunshine on a suburban street in summer."
    ],
    "meter": [
      "science-k6",
      "A meter with test leads beside several small resistors."
    ],
    "spring": [
      "science-k6",
      "spring',output:'motor',efficiency:'bulbs"
    ],
    "satellite": [
      "science-k6",
      "A satellite passing above the coastline of Earth."
    ],
    "guitar": [
      "science-k6",
      "Guitar strings stretched across a round sound hole."
    ],
    "shadow": [
      "science-k6",
      "Three wooden blocks casting long shadows in sunlight."
    ],
    "balloon": [
      "science-k6",
      "Air held inside an inflated yellow balloon."
    ],
    "moon": [
      "science-k6",
      "A partly lit Moon with craters visible along its edge."
    ],
    "lungs": [
      "science-k6",
      "A classroom model of the lungs and the airway above them."
    ],
    "sieve": [
      "science-k6",
      "A mesh sieve holding small pebbles above a bowl."
    ],
    "clay": [
      "science-k6",
      "clay',boat:'clay',cork:'float',block:'float"
    ],
    "balance": [
      "science-k6",
      "A toy trolley with strings attached at opposite ends."
    ],
    "autumn": [
      "science-k6",
      "Orange leaves on a tree and on the ground below."
    ],
    "rock": [
      "science-k6",
      "Two rocks with different colours and textures."
    ],
    "foam": [
      "science-k6",
      "A soft foam pad beside a smooth grey stone."
    ],
    "butterfly": [
      "science-k6",
      "An orange butterfly resting with its wings spread."
    ],
    "bread": [
      "science-k6",
      "Slices cut from a loaf of wholegrain bread."
    ],
    "float": [
      "science-k6",
      "A cork at the surface and a stone at the bottom of a tank."
    ],
    "soil": [
      "science-k6",
      "Layers of soil below a patch of green grass."
    ],
    "storage": [
      "science-k6",
      "A battery unit on a house with rooftop solar panels."
    ],
    "eclipse": [
      "science-k6",
      "The bright corona visible during a total solar eclipse."
    ],
    "glass": [
      "science-k6",
      "Sunlit trees visible through a glass window."
    ],
    "feather": [
      "science-k6",
      "A close view of the fine strands of a white feather."
    ],
    "wind": [
      "science-k6",
      "A rainbow windsock stretched out against a blue sky."
    ],
    "puddle": [
      "science-k6",
      "Raindrops making ripples in a shallow puddle."
    ],
    "bell": [
      "science-k6",
      "A brass handbell with a smooth wooden handle."
    ],
    "boots": [
      "science-k6",
      "Yellow gumboots and a red umbrella on wet paving."
    ],
    "steps": [
      "science-k6",
      "A plant leaning towards a bright window."
    ],
    "quadrat": [
      "science-k6",
      "A square sampling frame laid over small plants."
    ],
    "molecule": [
      "science-k6",
      "A model of water with one red and two white spheres."
    ],
    "ai": [
      "science-k6",
      "A camera pointing down at leaves sorted into groups."
    ],
    "diversity": [
      "science-k6",
      "Flowers of several colours and shapes growing in grass."
    ],
    "tanks": [
      "science-k6",
      "Two large tanks collecting rainwater from a roof."
    ],
    "dry": [
      "science-k6",
      "Curled dry leaves covering the forest floor."
    ],
    "ramp": [
      "science-k6",
      "A red ball rolling down a sloping wooden track."
    ],
    "seedling": [
      "science-k6",
      "Three seedlings of different heights in matching pots."
    ],
    "panels": [
      "science-k6",
      "Blue solar panels on the roof of a school building."
    ],
    "dust": [
      "science-k6",
      "Dust particles visible in a shaft of light."
    ],
    "scale": [
      "science-k6",
      "A stoppered glass flask on a laboratory balance."
    ],
    "nest": [
      "science-k6",
      "Speckled eggs in a twig nest among green leaves."
    ],
    "gauge": [
      "science-k6",
      "A clear rain gauge with water collected inside it."
    ],
    "lens": [
      "science-k6",
      "A magnifying glass showing veins in a green leaf."
    ],
    "pollen": [
      "science-k6",
      "Yellow pollen at the centre of a pink flower."
    ],
    "stars": [
      "science-k6",
      "The Milky Way in the night sky above mountains."
    ],
    "drum": [
      "science-k6",
      "A small red drum with two wooden drumsticks."
    ],
    "wave": [
      "science-k6",
      "Ripples spreading out from a drop of water."
    ],
    "lava": [
      "science-k6",
      "A glowing flow of lava surrounded by dark rock."
    ],
    "drought": [
      "science-k6",
      "Deep cracks in dry soil between patches of grass."
    ],
    "drain": [
      "science-k6",
      "Rainwater flowing into a drain beside the road."
    ],
    "torchsun": [
      "science-k6",
      "Rays of sunlight passing through the forest canopy."
    ],
    "fruit": [
      "science-k6",
      "Assorted fresh fruit and vegetables on a table."
    ],
    "states": [
      "science-k6",
      "A solid cube, a glass of water and an inflated balloon."
    ],
    "umbrella": [
      "science-k6",
      "A yellow umbrella casting shade over a table."
    ],
    "run": [
      "science-k6",
      "Running shoes and a ball on a school sports track."
    ],
    "caterpillar": [
      "science-k6",
      "A green caterpillar resting along the edge of a leaf."
    ],
    "motor": [
      "science-k6",
      "A small electric motor with a yellow propeller."
    ],
    "alarm": [
      "science-k6",
      "A round white alarm mounted high on an indoor wall."
    ],
    "fossil": [
      "science-k6",
      "A spiral ammonite fossil preserved in stone."
    ],
    "indicator": [
      "science-k6",
      "A red cabbage beside tubes of differently coloured liquid."
    ],
    "volcano": [
      "science-k6",
      "A column of ash rising above a volcanic mountain."
    ],
    "defence": [
      "science-k6",
      "A white blood cell surrounded by red blood cells."
    ],
    "flaskcup": [
      "science-k6",
      "Water at the same height in two matching jugs."
    ],
    "planets": [
      "science-k6",
      "A space illustration of Saturn and Jupiter lit by the Sun."
    ],
    "seed": [
      "science-k6",
      "A bean seed with a small root emerging from it."
    ],
    "ocean": [
      "science-k6",
      "Rolling blue ocean waves extending to the horizon."
    ],
    "plume": [
      "science-k6",
      "A pale plume drifting sideways from tall chimneys."
    ],
    "creek": [
      "science-k6",
      "A stream running over rocks between green ferns."
    ],
    "hail": [
      "science-k6",
      "Small, round hailstones scattered across green grass."
    ],
    "fan": [
      "science-k6",
      "A folded red paper fan spread out on a blue surface."
    ],
    "wool": [
      "science-k6",
      "A close view of soft curls of white sheep wool."
    ],
    "pencil": [
      "science-k6",
      "A leaf on an open notebook beside a yellow pencil."
    ],
    "lightning": [
      "science-k6",
      "A fork of lightning over a field beneath dark clouds."
    ],
    "lever": [
      "science-k6",
      "A wooden lever supported on a triangular pivot."
    ],
    "forest": [
      "science-k6",
      "Sunlight reaching the floor of a eucalyptus forest."
    ],
    "glacier": [
      "science-k6",
      "A glacier meeting the sea with floating ice nearby."
    ],
    "sparks": [
      "science-k6",
      "Glowing embers with sparks rising above them."
    ],
    "fruitflower": [
      "science-k6",
      "Small green apples and blossoms on one branch."
    ],
    "recycle": [
      "science-k6",
      "A bundle of paper beside a blue recycling bin."
    ],
    "seismo": [
      "science-k6",
      "A recording needle tracing vibrations on paper."
    ],
    "rust": [
      "science-k6",
      "Orange rust covering part of several iron nails."
    ],
    "coil": [
      "science-k6",
      "Copper wire wound around an iron nail beside paper clips."
    ],
    "shell": [
      "science-k6",
      "A spiral seashell on a bed of fine golden sand."
    ],
    "bubbles": [
      "science-k6",
      "A glass flask filled with liquid and foamy bubbles."
    ],
    "sky": [
      "science-k6",
      "A thin crescent Moon above trees at twilight."
    ],
    "rulertrack": [
      "science-k6",
      "A toy car beside a measuring tape on a tiled floor."
    ],
    "sand": [
      "science-k6",
      "Clear jars with layers of gravel and fine sand."
    ],
    "waterbottle": [
      "science-k6",
      "Small water droplets on the outside of a bottle."
    ],
    "senses": [
      "science-k6",
      "A lemon, feather, pine cone and shell on a table."
    ],
    "bulbs": [
      "science-k6",
      "Two different shapes of white LED light bulb."
    ],
    "sensor": [
      "science-k6",
      "Air monitoring instruments on a small outdoor station."
    ],
    "pond": [
      "science-k6",
      "A small pond with lily pads and reeds along its edge."
    ]
  };
  // Ordered like the fifteen fact cards. These are contextual scenes, not source material.
  const examples = {
    'K-2':'roo roo koala emu wombat platypus harbour compassball reef gum cockatoo bilby dingo eucalyptus uluru',
    'K-5':'letter party party letter gift party flags guitar fair letter party party fair drum flags',
    'K-8':'apples banana carrot grapes beans corn pumpkin fruit bread farm orange berries farm eggs honey',
    'K-14':'coins wallet wallet price shop shop weave trolley price coins savings wallet gift tap shop',
    '1-1':'capital harbour atlas pano2 uluru reef eucalyptus kookaburra echidna dingo melbourne atlas globe compassball postcard',
    '1-8':'sunrise hot sky stars calendar diary calendar play diary calendar autumn school diary sunrise sunrise',
    '1-10':'harbour melbourne atlas compassball globe postcard atlas capital seaside uluru reef atlas coast port postcard',
    '1-12':'seed roots sprout leaf fruitflower pollen beans seed beans beans collection graph notice storage seedling',
    '1-15':'scope galaxy earth rocket planets planets scope scope stars sunrise moon galaxy stars stars planets',
    '2-1':'harbour melbourne pano2 atlas compassball globe uluru capital opera melbourne capital atlas globe compassball postcard',
    '2-2':'travel africa eiffel cn andes glacier ocean wave sail glacier compassball glacier seaside globe compassball',
    '2-3':'capital atlas globe eiffel parisclock colosseum globe atlas globe pyramid atlas palace postcard atlas gate',
    '2-6':'diary press train mailbox calendar diary museum mic archive bookshop atlas paper coins museum survey',
    '2-7':'shoes ruler eggs eggs calendar archive calendar clock plans plans ball archive clock plans plans',
    '2-8':'calendar atlas clock bag price postcard train lunch notice bag letter calendar school clock tape',
    '2-10':'waratah diversity pollen gum diversity diversity pollen diversity eucalyptus stars flags flags eucalyptus flags rock',
    '2-11':'moonwalk rocket rocket plane shoes ball forest bookshop hospital library art guitar art journal croc',
    '2-12':'bookshop balloon steam steam press archive mic traffic plane news satellite moonwalk radio code robot',
    '2-15':'whale giraffe feather feather atlas shark elephant croc pollen penguin feather rock forest forest panda',
    '2-16':'mic notice atlas calendar check plans notice paper paper press news mic calendar atlas news',
    '3-1':'atlas globe compassball postcard atlas ocean wave river bush coast harbour melbourne capital reef ocean',
    '3-2':'atlas tape atlas compass globe atlas bookshop estuary plans compass atlas tape compass atlas opera',
    '3-3':'mic weave fair bookshop school museum museum archive letter diary archive bookshop press museum weave',
    '3-7':'globe earth satellite sunrise moon shadow sunrise clock calendar shadow hot shadow earth autumn sunrise',
    '3-8':'waste needle recycle clean waste survey graph clean survey check waste waterbottle clean recycle graph',
    '3-10':'river tape atlas river atlas compassball estuary junction atlas river atlas harbour forest dry gorge',
    '3-11':'quill capital parliament ballot archive bookshop mic chamber quill ballot journal library bus mic school',
    '3-12':'museum archive pyramid museum quill fossil museum ballot museum wall archive colosseum paper museum archive',
    '3-14':'price coins wallet savings price coins wallet price shop farm trolley truck stall shop cargo',
    '3-15':'pano5 ocean wave dunes glacier glacier travel compassball atlas lake river andes globe atlas reef',
    '3-16':'check mic cloud lens pencil survey plans notice letter shop bookshop news mic paper check',
    '4-1':'atlas seaside estuary dry snow pano5 salt bush forest reef river salt coast dunes dunes',
    '4-2':'compass tape compass tape globe compassball atlas earth coast sail atlas seaside globe compassball earth',
    '4-3':'diary bookshop museum quill calendar museum archive library mic journal archive fossil mic museum paper',
    '4-4':'leaf caterpillar fungi bee eagle rabbit frog diversity forest dry bird echidna leaf farm whale',
    '4-5':'station station station gauge vane thermometer cloud satellite station news wind station rain cloud fog',
    '4-6':'council council roof survey price diary journal ballot ballot letter parliament paper conference mic archive',
    '4-7':'solar traffic clean waste parcel waterbottle recycle waste bag seedling needle shoes leaf clean recycle',
    '4-8':'theatre plans notice mic check shop paper press bag notice mic graph lens survey radio',
    '4-10':'uluru atlas mangrove reef seaside coast atlas bush coast coast gorge seaside forest atlas snow',
    '4-11':'flaskcup stars apples rocket code motor leaf microscope hospital molecule fossil diversity lens graph code',
    '4-12':'caravan archive museum bookshop ship paper archive museum atlas quill caravan voyage archive ship globe',
    '4-14':'port cargo silk truck cargo port passports price coins wallet wool motor parcel shop truck',
    '4-15':'earth satellite globe sunrise shadow sky moon moon sky moon eclipse ball coast stars galaxy',
    '4-16':'bookshop globe library atlas bookshop worldcase library compassball bookshop atlas library globe bookshop worldcase library',
    '5-1':'river junction tap ocean reef atlas capital seaside globe coast ocean wave seaside atlas compassball',
    '5-2':'globe earth compassball seaside snow glacier seaside atlas estuary bush globe ocean snow africa dunes',
    '5-3':'diary bookshop museum paper check bookshop mic calendar clock journal museum journal library check paper',
    '5-4':'pano4 creek junction river runoff soil tap junction runoff estuary river estuary tap mangrove creek',
    '5-5':'motor plans ruler meter sensor thermometer clock sensor solar motor plans meter ruler scale plans',
    '5-6':'green survey mic survey pencil survey ballot graph check paper collection survey journal letter graph',
    '5-7':'graph price graph ruler survey clock price journal graph lens collection fruit graph survey tape',
    '5-8':'lens bike traffic graph rain clock paper check bike survey traffic autumn survey journal ruler',
    '5-10':'gorge atlas mangrove uluru river reef grapes farm coast grapes wave atlas ocean coast sail',
    '5-11':'ballot parliament chamber capital chamber court ballot bus bookshop coins plans glacier plane hospital hospital',
    '5-12':'ship voyage ship harbour rock archive radio ballot parliament capital archive ballot capital court chamber',
    '5-14':'school hospital museum bread farm suitcase helmet station forest plane cargo post radio green conference',
    '5-15':'satellite rocket moon moonwalk galaxy planets galaxy stars robot rock motor planets scope galaxy satellite',
    '5-16':'coins farm hospital library school tap solar price code ballot green waste earth reef forest',
    '6-1':'archive parliament chamber paper quill ballot atlas capital conference court capital chamber parliament ballot survey',
    '6-2':'globe compassball globe earth clock atlas voyage globe tape atlas ruler compass compass pano5 satellite',
    '6-3':'archive ship bush journal diary paper archive mic museum check conference quill suitcase museum bookshop',
    '6-4':'earth rain drought pano4 runoff salt diversity solar mangrove seedling runoff creek flaskcup pond river',
    '6-5':'code sensor motor plans meter ruler scale meter graph survey robot check lens code plans',
    '6-6':'paper survey news shop press graph ruler price library paper clock radio mic news check',
    '6-7':'plans pipe recycle cargo price coins crossing forest wallet plans green soil shade train green',
    '6-8':'port cargo truck cargo port ship atlas parcel bag farm port price truck stall paper',
    '6-10':'capital atlas compassball council bush reef forest river eucalyptus bush court conference survey dunes green',
    '6-11':'ballot capital archive quill parliament council conference parliament chamber price capital ballot survey check court',
    '6-12':'quill archive globe hospital ship ballot journal quill conference archive paper africa globe gate earth',
    '6-14':'price trolley savings coins shop price plans truck price wallet farm needle cargo traffic port',
    '6-15':'sunrise rocket satellite ball planets scope earth earth stars galaxy stars eclipse scope planets green',
    '6-16':'calendar clock news press archive check coins paper graph survey ballot price graph station paper'
  };
  const lookup = new Map();
  for (const [k,list] of Object.entries(byName)) {
    for (const term of list.split(' ')) lookup.set(term,k);
  }
  for (const k of Object.keys(captions)) if (!lookup.has(k)) lookup.set(k,k);
  const phrases = {
    'postal worker':'post','post office':'post','bus driver':'bus','fire station':'helmet','teacher':'school',
    'gum tree':'gum','golden wattle':'eucalyptus',wattle:'eucalyptus','great barrier reef':'reef',
    'sea turtle':'turtle','sea star':'seastar','sea anemone':'anemone','whale shark':'shark','shark':'shark',
    'blue whale':'whale','emperor penguin':'penguin','giant panda':'panda','polar bear':'bear',
    'saltwater crocodile':'croc','african bush elephant':'elephant',crocodile:'croc',clownfish:'reefish',
    'duckling':'duckling',chick:'chick',kitten:'cat',frog:'frog',oyster:'oyster',lobster:'lobster',stingray:'ray',
    'town hall':'council','playground':'play','rain gauge':'gauge','wind vane':'vane','weather station':'station',
    'cloud':'cloud','book fair':'library','hand lens':'lens','mountain':'pano5','clouds':'cloud',
    'wake up':'sunrise','brush teeth':'dental','get dressed':'shoes','pack a bag':'bag','walk to school':'school',
    'morning roll':'school','reading time':'library','art class':'art','afternoon play':'ball','home time':'bus',
    'thank-you card':'letter','price tag':'price','thank you':'gift','day':'hot','sun':'sunrise','milk':'calf',
    'basket':'weave','motorbike':'traffic','cashier':'shop','driver':'traffic','principal':'school',
    'chef':'bakery',gardener:'seedling',builder:'plans',gallery:'art',concert:'guitar','sports day':'ball',
    'sydney opera house':'opera','milford sound':'glacierbay','mount fuji':'fuji','taj mahal':'taj',
    'eiffel tower':'eiffel','pyramids of giza':'pyramid','big ben':'parisclock','great wall':'wall',
    'hạ long bay':'bay',aconcagua:'andes','cliffs of moher':'cliffs','el jem':'eljem','tallinn old town':'town',
    kilimanjaro:'africa','cn tower':'cn','statue of liberty':'liberty','brandenburg gate':'gate',
    gyeongbokgung:'palace','table mountain':'table','machu picchu':'machu','burj khalifa':'burj',
    'chapel bridge':'bridge','tasmanian blue gum':'gum','new south wales':'harbour','australian capital territory':'capital',
    'steam locomotive':'steam','hot-air balloon':'balloon','public steam railway':'steam','apollo 11':'moonwalk',
    'neil armstrong':'moonwalk','yuri gagarin':'rocket','valentina tereshkova':'rocket','amelia earhart':'plane',
    'cathy freeman':'shoes','mozart':'guitar','vincent van gogh':'art','jane goodall':'forest',
    'solar system':'planets','milky way':'galaxy','green pod':'beans','dry pod':'seed','harvest':'farm',
    'balance':'scale','camera':'press','decade':'calendar','fortnight':'calendar','quarter-hour':'clock',
    'two dollars':'coins','five dollars':'wallet','ten dollars':'wallet','twenty dollars':'wallet','savings goal':'savings',
    'online':'code','evidence':'check','fact':'check','correction':'check','publication date':'calendar',
    'dolphin':'dolphin','rock pool':'seastar',lagoon:'seaside',headland:'coast','bridge':'harbour',
    'route':'atlas',path:'crossing','sunset':'sunrise',station:'train','storage':'waste','key':'key'
  };
  const related = name => {
    const term = String(name).trim().toLowerCase();
    return Object.hasOwn(phrases,term) ? phrases[term] : lookup.get(term);
  };
  const src = key => 'assets/'+(shared[key]?.[0] || 'gk-gallery')+'/'+key+'.webp';
  const caption = key => captions[key] || shared[key]?.[1];
  const image = (key,lazy=false) => '<img class="s4-image" src="'+src(key)+'" alt="" '+
    (lazy?'loading="lazy" ':'')+'decoding="async" width="502" height="330">';
  const picture = key => '<button type="button" class="gk-photo" data-scene="'+key+'" aria-haspopup="dialog" aria-label="Enlarge illustration. '+
    caption(key)+'">'+image(key)+'<span>⤢ &nbsp;Enlarge</span></button>';
  function openPhoto(button){
    const key=button.dataset.scene;
    const dialog=document.createElement('dialog');
    dialog.className='gk-detail';
    dialog.setAttribute('aria-label','Lesson illustration');
    dialog.innerHTML='<form method="dialog"><button autofocus>Close ×</button></form>'+
      image(key)+'<p></p><small>AI-generated illustration</small>';
    dialog.querySelector('p').textContent=caption(key);
    dialog.addEventListener('close',()=>{dialog.remove();button.focus({preventScroll:true})},{once:true});
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
    document.body.append(dialog);
    dialog.showModal();
  }
  if(typeof document!=='undefined') document.addEventListener('click',event=>{
    const button=event.target.closest('button.gk-photo[data-scene]');
    if(button){event.stopPropagation();openPhoto(button)}
  },true);

  function forYear(year){
    const [intro,units,quizzes,project]=courses[year];
    const covers=units.split(' '), packs=quizzes.split(' '), clues=scenes[year].split('|');
    const cover=n=>covers[n-1],pack=n=>packs[n-1]||'pano7';
    const panorama=src('pano'+(Number(year)||0));
    const clue=(n,i)=>clues[n-1].split(' ')[i]||cover(n);
    const example=(n,name)=>{
      const sequence=examples[year+"-"+n];
      if(sequence){
        const i=window.KnowledgeYear.units[n-1].facts.findIndex(row=>row[0]===name);
        if(i>=0)return sequence.split(" ")[i];
      }
      if(n===9)return cover(n);
      if(n===13)return phrases[String(name).toLowerCase()] || (['colosseum','merlion','petra'].includes(String(name).toLowerCase())?related(name):['postcard','worldcase','atlas','voyage','suitcase','passports'][window.KnowledgeYear.units[12].facts.findIndex(r=>r[0]===name)%6]||'postcard');
      if(year==='1'&&n===2&&name==='Key')return 'atlas';
      if(year==='2'&&n===14)return ['coins','wallet','savings','price','shop'][window.KnowledgeYear.units[13].facts.findIndex(r=>r[0]===name)%5]||'coins';
      return related(name)||cover(n);
    };
    return {intro,cover,panorama,project,image,picture,clue,example,pack,
      test:n=>neutral[n-1],practice:(key,name)=>related(name)||key};
  }
  window.GKGallery={forYear};
})();

