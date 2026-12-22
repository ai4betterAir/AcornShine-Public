// Shared K–6 gallery. The pictures illustrate the context. Measurements and outcomes
// still come from the live classroom models, never from the generated scenes.
(() => {
  'use strict';
  const yearFour = [
    ['celery', 'Where will the blue water go?'],
    ['lunch', 'What happens after you swallow a bite?'],
    ['snail', 'What does a pond snail need to survive?'],
    ['rain', 'How does lake water get into clouds?'],
    ['insulation', 'Which mug will keep its heat longer?'],
    ['circuit', 'What makes the bulb light up?'],
    ['runoff', 'Where does the rain carry the soil?'],
    ['bridge', 'Can a fold make paper stronger?'],
    ['cyclone', 'How far is the storm from the coast?'],
    ['fault', 'How can a road move sideways?'],
    ['fire', 'How do dry grass and wind affect a fire?'],
    ['flood', 'When will a river spill over its banks?'],
    ['earth', 'What happens to the energy Earth receives?'],
    ['traffic', 'How do journeys change our emissions?'],
    ['slide', 'What makes a slope unstable?'],
    ['tornado', 'Which storm clues can you spot?'],
    ['air', 'Can you see every gas in the air?'],
    ['footprint', 'How far has your lunch travelled?'],
    ['dam', 'What can falling water power?'],
    ['filter', 'What can pass through a filter?'],
    ['reef', 'Why do some corals turn white?'],
    ['corridor', 'Can an animal cross this farmland under cover?'],
    ['heart', 'How many times does your heart beat in a minute?'],
    ['elements', 'What makes a mixture different from an element?'],
    ['lamps', 'Can one lamp go out while the others stay on?'],
    ['robot', 'How does a robot decide when to water a plant?']
  ];
  // Each row follows the unit order in SciencePath. Year 4 keeps its original artwork.
  const years = {
    K: {
      banner:'butterfly', intro:'Watch a seed grow, float a boat and find out what makes a shadow.',
      heading:'Living things and everyday discoveries', project:'boots', field:'fan',
      topics:[
        ['sprout','Which one will grow, the seed or the stone?'],
        ['nest','What makes a good home for a baby bird?'],
        ['senses','How does a feather feel?'],
        ['boots','What would you wear on a wet day?'],
        ['roof','Can a toy house keep the rain out?'],
        ['float','What stays at the top of the water?'],
        ['ramp','Which way will the ball roll?'],
        ['shadow','Where will the shadow fall?'],
        ['wind','How can you tell the wind is blowing?'],
        ['tower','What makes a tower wobble?'],
        ['fire','What can you see above the flames?'],
        ['flood','Where does the extra water go?'],
        ['shade','Which spot looks cooler?'],
        ['air','What could make the sky look hazy?'],
        ['volcano','What can come out of a volcano?'],
        ['lightning','What might you hear after a flash?'],
        ['creek','Which way does water flow?'],
        ['pond','Who might live among these leaves?'],
        ['run','What changes when you run?']
      ]
    },
    1: {
      banner:'pollen', intro:'Follow water up a stem, listen to a vibrating string and race a toy car.',
      heading:'Plants, animals and the world around us', project:'umbrella', field:'ramp',
      topics:[
        ['roots','Which part of a plant takes in water?'],
        ['feet','How do webbed feet help a duck move?'],
        ['drum','What can you hear when a drum is tapped?'],
        ['autumn','What changes can you see in the trees?'],
        ['towel','Which material soaks up a spill?'],
        ['guitar','What happens when you pluck a string?'],
        ['car','Where will the car roll furthest?'],
        ['shadow','When is a shadow shortest?'],
        ['cyclone','What shape do the clouds make?'],
        ['tower','Can a wider base help a tower stand?'],
        ['dry','Why do dry leaves matter in a fire?'],
        ['puddle','What happens when rain hits the ground?'],
        ['earth','What warms our planet?'],
        ['seedling','What helps a bean seed sprout?'],
        ['drought','What happens to soil without rain?'],
        ['hail','How is hail different from rain?'],
        ['solar','What can turn a turbine?'],
        ['ice','What happens when ice warms up?'],
        ['caterpillar','Who eats the leaf?'],
        ['lungs','How does running change your breathing?'],
        ['magnets','Which objects will the magnet pull?']
      ]
    },
    2: {
      banner:'pond', intro:'Explore a pond, measure the rain and follow the Moon through a month.',
      heading:'Life cycles, materials and fair tests', project:'seedling', field:'bowl',
      topics:[
        ['butterfly','What came before the butterfly?'],
        ['pond','Where can a small animal hide?'],
        ['sieve','Which pieces stay in the sieve?'],
        ['ice','Can we turn the water back into ice?'],
        ['magnets','What can a magnet move without touching?'],
        ['gauge','How can you compare two rainy days?'],
        ['moon','How will the Moon look next week?'],
        ['car','What should stay the same in a ramp test?'],
        ['cyclone','Can you spot the eye of the storm?'],
        ['wave','How can a disturbance travel outwards?'],
        ['sparks','How could a fire cross a gap?'],
        ['flood','How quickly can water cover the land?'],
        ['station','What can a weather station record?'],
        ['bridge','Can a fold help paper hold more weight?'],
        ['fault','What can happen when rocks shift?'],
        ['hot','How many hot days came in a row?'],
        ['filter','Where does salt go when it dissolves?'],
        ['storage','Where can energy go until we need it?'],
        ['rain','How does water get back to the ground?'],
        ['reef','What lives beneath the waves?'],
        ['diversity','How many kinds of plants can you spot?'],
        ['digestion','Where does food go when you swallow?'],
        ['circuit','What will make the bulb glow?']
      ]
    },
    3: {
      banner:'collection', intro:'Sort natural objects, track shadows and discover how a robot senses dry soil.',
      heading:'Life, matter and physical changes', project:'torch', field:'bridge',
      topics:[
        ['collection','Which features could you use to make groups?'],
        ['caterpillar','Where does the caterpillar get its energy?'],
        ['states','Which samples can change shape?'],
        ['thermometer','Which way will the reading move?'],
        ['torch','How can you make the shadow bigger?'],
        ['magnets','When will two magnets push apart?'],
        ['autumn','Which changes repeat each year?'],
        ['graph','How can a graph show which car went furthest?'],
        ['cyclone','Does the same storm have different names?'],
        ['seismo','What can a wavy line tell us about a quake?'],
        ['dry','What happens when there is a gap in the fuel?'],
        ['runoff','Which ground lets more water run off?'],
        ['drum','What makes a drum sound louder?'],
        ['ramp','How does a surface slow a moving block?'],
        ['lava','What happens when lava cools?'],
        ['lightning','Why does the flash arrive before the sound?'],
        ['celery','Which part of a stem carries water?'],
        ['insulation','Which wrapping slows the loss of heat?'],
        ['panels','What happens when clouds shade a panel?'],
        ['sand','Where can water collect between grains?'],
        ['glacier','Does melting land ice affect sea level?'],
        ['grasshopper','What happens if one food source disappears?'],
        ['fruit','What does our food supply?'],
        ['pollen','How can pollen move between flowers?'],
        ['circuit','Which materials let current flow?'],
        ['robot','How can a sensor tell when soil is dry?']
      ]
    },
    4: {
      banner:'leaf',intro:'Follow water through a plant, track a cyclone or build a paper bridge.',
      heading:'Living things, materials and forces',project:'runoff',field:'runoff',
      topics:yearFour, challenges:['gauge','torch','nest']
    },
    5: {
      banner:'planets', intro:'Trace a heartbeat, compare planets and investigate how clean water reaches us.',
      heading:'Living systems, energy and investigations', project:'panels',field:'insulation',
      challenges:['tanks','station','storage'],
      topics:[
        ['pollen','How does pollen reach another flower?'],
        ['leaf','Which pathways carry water and sugars?'],
        ['lungs','What connects a breath to a heartbeat?'],
        ['filter','What stays behind in a filter?'],
        ['lamps','Can one lamp fail while another stays lit?'],
        ['planets','How long is a year on another planet?'],
        ['bulbs','Which lamp uses less energy for the same light?'],
        ['graph','Which result would you check again?'],
        ['surge','What happens when a storm meets high tide?'],
        ['seismo','How far can a quake wave travel in a minute?'],
        ['fire','How far did the fire front move?'],
        ['flood','When did the river reach its highest point?'],
        ['glacier','What can long-term temperature records show?'],
        ['panels','How does the source of electricity matter?'],
        ['ocean','How long does a wave take to cross the sea?'],
        ['station','Which readings tell us how the weather changed?'],
        ['sensor','How do particle readings vary between sites?'],
        ['traffic','Which choice reduces emissions most?'],
        ['solar','How does running time affect energy use?'],
        ['creek','Where might rain carry pollution?'],
        ['reef','How does warmer water affect corals?'],
        ['nest','Which changes make a population grow?'],
        ['defence','What helps our bodies fight infection?'],
        ['indicator','What can a colour change reveal about pH?'],
        ['coil','How can a wire turn a nail into a magnet?'],
        ['satellite','How can we track changes in land cover?']
      ]
    },
    6: {
      banner:'eclipse', intro:'Investigate ecosystems, test machines and weigh the evidence for a cooler schoolyard.',
      heading:'Systems, design and evidence', project:'shade',field:'quadrat',
      challenges:['reef','thermometer','corridor'],
      topics:[
        ['leaf','How does light change the gases a plant exchanges?'],
        ['forest','How does one species affect others in a food web?'],
        ['scale','What happens to mass in a closed container?'],
        ['motor','Where does the energy in a motor go?'],
        ['lever','How does the position of a force change its effect?'],
        ['eclipse','What evidence explains an eclipse?'],
        ['shade','Which shade design costs less over time?'],
        ['thermometer','What makes a cooling comparison convincing?'],
        ['cyclone','How can we compare risk across different years?'],
        ['seismo','Can wave arrival times locate a quake?'],
        ['dry','What can a long record tell us about fire weather?'],
        ['drain','How can street design reduce flooding?'],
        ['earth','What happens when Earth gains more energy than it loses?'],
        ['traffic','How much of the emissions budget remains?'],
        ['drought','How far below average was the rainfall?'],
        ['hot','What keeps some neighbourhoods warmer?'],
        ['plume','How does wind spread pollution?'],
        ['solar','What would it take to balance emissions and removals?'],
        ['storage','How much stored energy can we recover?'],
        ['sand','What changes the amount of water underground?'],
        ['reef','What can measurements tell us about a changing reef?'],
        ['quadrat','How can a small sample represent a whole habitat?'],
        ['heart','How do oxygen and nutrients reach our muscles?'],
        ['bubbles','How could escaping gas change a mass reading?'],
        ['meter','What happens to current as resistance changes?'],
        ['ai','How can we check a computer’s predictions?']
      ]
    }
  };
  // Some discovery units switch between unlike objects within one example pair.
  const observations = [
    [/rock at rest|cooled until solid|crystals|solid rock/i,'rock'],
    [/lava on|flowing on land|melted rock reaches/i,'lava'],[/wet soil slides/i,'slide'],
    [/seabed|deep water far/i,'ocean'],[/wave.*sand/i,'shell'],[/ice.*land/i,'glacier'],
    [/bird nesting|nesting in/i,'nest'],[/worm burrowing/i,'soil'],
    [/ice warms|water cools into ice/i,'ice'],[/wet cloth dries/i,'towel'],
    [/little balls of ice|hailstone/i,'hail'],[/water gathered on a path/i,'puddle'],
    [/water running down/i,'creek'],[/drops falling|drops fall from/i,'rain'],
    [/chewing with teeth|chewing food|carbohydrate/i,'bread'],
    [/air goes in|air goes out|breaths in a minute/i,'lungs'],
    [/eyes? of the storm/i,'cyclone'],[/reef images/i,'reef'],
    [/falling water/i,'dam'],[/metal wire made/i,'elements'],
    [/caterpillar chewing/i,'caterpillar'],[/turns of wire/i,'coil']
  ];
  const library = {
    sprout:'A green shoot growing beside a grey stone in dark soil.',
    nest:'Speckled eggs in a twig nest among green leaves.',
    senses:'A lemon, feather, pine cone and shell on a table.',
    boots:'Yellow gumboots and a red umbrella on wet paving.',
    roof:'Rain running off the roof of a little wooden house.',
    float:'A cork at the surface and a stone at the bottom of a tank.',
    ramp:'A red ball rolling down a sloping wooden track.',
    shadow:'Three wooden blocks casting long shadows in sunlight.',
    wind:'A rainbow windsock stretched out against a blue sky.',
    volcano:'A column of ash rising above a volcanic mountain.',
    lightning:'A fork of lightning over a field beneath dark clouds.',
    creek:'A stream running over rocks between green ferns.',
    run:'Running shoes and a ball on a school sports track.',
    drum:'A small red drum with two wooden drumsticks.',
    autumn:'Orange leaves on a tree and on the ground below.',
    towel:'A blue cotton towel beside a spill on a table.',
    guitar:'Guitar strings stretched across a round sound hole.',
    sky:'A thin crescent Moon above trees at twilight.',
    dry:'Curled dry leaves covering the forest floor.',
    puddle:'Raindrops making ripples in a shallow puddle.',
    drought:'Deep cracks in dry soil between patches of grass.',
    hail:'Small, round hailstones scattered across green grass.',
    lungs:'A classroom model of the lungs and the airway above them.',
    butterfly:'An orange butterfly resting with its wings spread.',
    pond:'A small pond with lily pads and reeds along its edge.',
    sieve:'A mesh sieve holding small pebbles above a bowl.',
    gauge:'A clear rain gauge with water collected inside it.',
    moon:'A partly lit Moon with craters visible along its edge.',
    wave:'Ripples spreading out from a drop of water.',
    sparks:'Glowing embers with sparks rising above them.',
    alarm:'A round white alarm mounted high on an indoor wall.',
    hot:'Bright sunshine on a suburban street in summer.',
    dust:'Dust particles visible in a shaft of light.',
    storage:'A battery unit on a house with rooftop solar panels.',
    diversity:'Flowers of several colours and shapes growing in grass.',
    waterbottle:'Small water droplets on the outside of a bottle.',
    collection:'Leaves, cones, stones and shells arranged on a table.',
    caterpillar:'A green caterpillar resting along the edge of a leaf.',
    states:'A solid cube, a glass of water and an inflated balloon.',
    seismo:'A recording needle tracing vibrations on paper.',
    lava:'A glowing flow of lava surrounded by dark rock.',
    panels:'Blue solar panels on the roof of a school building.',
    glacier:'A glacier meeting the sea with floating ice nearby.',
    molecule:'A model of water with one red and two white spheres.',
    motor:'A small electric motor with a yellow propeller.',
    pollen:'Yellow pollen at the centre of a pink flower.',
    planets:'A space illustration of Saturn and Jupiter lit by the Sun.',
    bulbs:'Two different shapes of white LED light bulb.',
    surge:'Large waves breaking against a concrete sea wall.',
    ocean:'Rolling blue ocean waves extending to the horizon.',
    sensor:'Air monitoring instruments on a small outdoor station.',
    defence:'A white blood cell surrounded by red blood cells.',
    indicator:'A red cabbage beside tubes of differently coloured liquid.',
    coil:'Copper wire wound around an iron nail beside paper clips.',
    satellite:'A satellite passing above the coastline of Earth.',
    forest:'Sunlight reaching the floor of a eucalyptus forest.',
    scale:'A stoppered glass flask on a laboratory balance.',
    lever:'A wooden lever supported on a triangular pivot.',
    eclipse:'The bright corona visible during a total solar eclipse.',
    drain:'Rainwater flowing into a drain beside the road.',
    plume:'A pale plume drifting sideways from tall chimneys.',
    quadrat:'A square sampling frame laid over small plants.',
    ai:'A camera pointing down at leaves sorted into groups.',
    rust:'Orange rust covering part of several iron nails.',
    bubbles:'A glass flask filled with liquid and foamy bubbles.',
    meter:'A meter with test leads beside several small resistors.',
    balloon:'Air held inside an inflated yellow balloon.',
    seedling:'Three seedlings of different heights in matching pots.',
    sand:'Clear jars with layers of gravel and fine sand.',
    stars:'The Milky Way in the night sky above mountains.',
    tanks:'Two large tanks collecting rainwater from a roof.',
    umbrella:'A yellow umbrella casting shade over a table.',
    feather:'A close view of the fine strands of a white feather.',
    shell:'A spiral seashell on a bed of fine golden sand.',
    bread:'Slices cut from a loaf of wholegrain bread.',
    seed:'A bean seed with a small root emerging from it.',
    clay:'A blue boat made of modelling clay floating in water.',
    rock:'Two rocks with different colours and textures.',
    fan:'A folded red paper fan spread out on a blue surface.',
    fruit:'Assorted fresh fruit and vegetables on a table.',
    torchsun:'Rays of sunlight passing through the forest canopy.',
    tadpole:'A cluster of frog eggs among underwater plants.',
    wool:'A close view of soft curls of white sheep wool.',
    foam:'A soft foam pad beside a smooth grey stone.',
    glass:'Sunlit trees visible through a glass window.',
    spring:'A small weight suspended from a metal spring.',
    lens:'A magnifying glass showing veins in a green leaf.',
    balance:'A toy trolley with strings attached at opposite ends.',
    fruitflower:'Small green apples and blossoms on one branch.',
    bird:'A long, curved beak reaching into a red flower.',
    pencil:'A leaf on an open notebook beside a yellow pencil.',
    rulertrack:'A toy car beside a measuring tape on a tiled floor.',
    flaskcup:'Water at the same height in two matching jugs.',
    bell:'A brass handbell with a smooth wooden handle.',
    recycle:'A bundle of paper beside a blue recycling bin.',
    fossil:'A spiral ammonite fossil preserved in stone.',
    steps:'A plant leaning towards a bright window.',
    jars:'Loose sugar and a sugar cube beside a glass of water.',
    soil:'Layers of soil below a patch of green grass.'
  };
  const details = {
    Ka0:'seed',Ka1:'steps',Ka2:'seedling',Ka3:'fruitflower',Ka4:'sprout',
    Kf0:'collection',Kf1:'lens',Kf2:'bell',Kf4:'seedling',
    Kb0:'wind',Kb1:'rain',Kb2:'puddle',Kb3:'wind',Kb4:'thermometer',
    Kc0:'roof',Kc1:'bands',Kc2:'glass',Kc3:'foam',Kc4:'float',
    clay:'clay',boat:'clay',cork:'float',block:'float',
    Kd0:'balance',Kd1:'car',Kd2:'ramp',Kd3:'ball',Kd4:'ball',
    Ke0:'earth',Ke1:'shade',Ke2:'shadow',Ke3:'moon',Ke4:'stars',
    '1a2':'pollen','1a3':'nest','1a4':'bee',beak:'bird',coat:'wool',
    '1b0':'drum','1b1':'fruit','1b2':'pollen','1b3':'feather','1b4':'senses',
    '1c0':'wind','1c1':'puddle','1c2':'thermometer','1c3':'autumn','1c4':'torchsun',
    '1d0':'towel','1d1':'foam','1d2':'bands','1d3':'towel','1d4':'glass',
    '1e0':'sky','1e1':'torch','1e2':'shadow','1e3':'moon','1e4':'stars',
    '1f0':'balance','1f1':'car','1f2':'car','1f3':'rulertrack','1f4':'magnets',
    '2a0':'tadpole','2a1':'butterfly','2a2':'seed','2a3':'fruitflower','2a4':'seeds',
    '2b0':'pond','2b1':'caterpillar','2b2':'shade','2b3':'soil','2b4':'bee',
    '2c0':'roof','2c1':'bands','2c2':'foam','2c4':'ice',sieve:'sieve',
    '2d0':'balance','2d1':'car','2d2':'car','2d3':'rulertrack','2d4':'magnets',
    '2e0':'rain','2e1':'puddle','2e2':'wind','2e3':'gauge','2e4':'runoff',
    '2g0':'sky','2g1':'earth','2g2':'shadow','2g3':'moon','2g4':'stars',
    '2f0':'towel','2f1':'towel','2f3':'car','2f4':'graph',
    insect:'grasshopper',leaf:'collection',backbone:'snail',group:'collection',
    '3a0':'bee','3a1':'fruitflower','3a2':'seeds','3a3':'caterpillar','3a4':'diversity',
    '3b0':'ice','3b1':'flaskcup','3b2':'waterbottle','3b3':'jars',gas:'balloon',gap:'float',
    warm:'flaskcup',cool:'thermometer','3c2':'guitar','3c3':'magnets',string:'guitar',
    '3d0':'earth','3d4':'moon','3d1':'shadow','3d2':'shadow',
    '3e0':'autumn','3e1':'sky','3e2':'shadow','3e3':'seedling',
    '3f0':'car','3f1':'car','3f2':'rulertrack','3f3':'rulertrack','3f4':'graph',
    '4d2':'creek',trace:'celery',blocked:'celery',sugar:'leaf',pores:'leaf',
    '5a1':'feet','5a2':'seeds',inhale:'lungs',exchange:'lungs',pump:'heart',tissue:'run',pulse:'heart',
    '5b0':'sand','5b1':'filter','5b2':'bowl','5b3':'salt','5b4':'rust',
    '5c0':'circuit','5c1':'elements','5c3':'balance','5c4':'car',branches:'lamps',
    '5g3':'moon','5g4':'earth','5e0':'recycle','5e1':'recycle','5e2':'footprint','5e3':'tap','5e4':'bulbs',
    '5f0':'rulertrack','5f1':'flaskcup','5f2':'graph','5f3':'ruler','5f4':'graph',
    carbon:'leaf',night:'forest',rates:'leaf',matter:'leaf',
    '6a0':'grasshopper','6a1':'shade','6a2':'seeds','6a3':'forest','6a4':'corridor',
    '6b0':'jars','6b1':'filter','6b2':'salt','6b3':'bubbles','6b4':'scale',
    '6c0':'circuit','6c1':'lamps','6c2':'balance','6c3':'car','6c4':'lever',
    spring:'spring',output:'motor',efficiency:'bulbs',
    '6g0':'eclipse','6g4':'moon','6d0':'earth','6d4':'autumn',climate:'station',
    '6e0':'bridge','6e1':'fold','6e2':'panels','6e3':'traffic','6e4':'sensor',
    '6f0':'thermometer','6f1':'thermometer','6f2':'graph','6f3':'graph','6f4':'insulation'
  };
  const subjects = {
    'Living things':'sprout',Weather:'boots',Materials:'states',Movement:'ramp',
    'Earth & sky':'sky',Investigating:'pencil','Our bodies & senses':'senses',
    'Weather & seasons':'autumn','Forces & movement':'car','Life cycles':'butterfly',
    Habitats:'pond',Forces:'balance','Earth & weather':'station','Living world':'diversity',
    'Material world':'states','Physical world':'magnets','Earth & space':'planets',
    'Patterns in nature':'shell','Scientific inquiry':'graph','Energy & forces':'motor',
    'Science & society':'solar'
  };
  // Extra practice has a separate question bank. Match the object under discussion.
  const clues = [
    [/where do we live|Earth travel around/i,'earth'],[/measure a plant/i,'seedling'],
    [/repeating natural cycle/i,'autumn'],[/grasshopper/i,'grasshopper'],
    [/air.quality|sensors/i,'sensor'],[/graph|results in a table/i,'graph'],
    [/decomposer/i,'fungi'],[/absorbe?nt/i,'foam'],[/metal objects/i,'elements'],
    [/saucepan/i,'spoons'],[/for lighting/i,'bulbs'],[/oceans, rivers/i,'glacier'],
    [/publish methods|repeat an experiment/i,'pencil'],[/parallel circuit/i,'lamps'],
    [/a magnet|magnetic/i,'magnets'],[/helps you hear a bell/i,'bell'],
    [/plant.*window|towards a window/i,'steps'],[/under the soil|plant.*soil|plant.*roots/i,'roots'],
    [/plants? grow|plants receive|plant growth|seedling|plant grows|heights of two plants|fertilisers/i,'seedling'],
    [/flower.*pollination|flower.*fruit/i,'fruitflower'],[/pollinat|bee and a flower/i,'pollen'],
    [/young plant|seed germinates|seed begins/i,'seed'],[/flower/i,'pollen'],
    [/soft towel|cloths absorb|spilled water/i,'towel'],[/soft|cold day/i,'wool'],
    [/window|transparent|drawing underneath|clear cover/i,'glass'],[/flexible|bend/i,'bands'],
    [/lemon|sense|helps you see|helps you hear/i,'senses'],[/bell/i,'bell'],
    [/living thing|not living|leaves are/i,'collection'],[/animal.*fly|birds migrate/i,'feather'],
    [/hatches from a frog/i,'tadpole'],[/pond|frog|fish/i,'pond'],[/caterpillar/i,'caterpillar'],
    [/butterfly/i,'butterfly'],[/birds|as an egg|baby animals/i,'nest'],[/waxy leaves|plant makes|plants need|unknown plant|describing a plant/i,'leaf'],
    [/cactus|camel/i,'drought'],[/food web|food chain|producers|habitat|endangered/i,'forest'],[/biodiversity|selection/i,'diversity'],
    [/rain gauge/i,'gauge'],[/raincoat|umbrella/i,'boots'],[/rain|clouds|lake water/i,'rain'],
    [/puddle/i,'puddle'],[/water vapour cools/i,'waterbottle'],[/liquid to vapour|boiling|heating generally/i,'bowl'],
    [/water freezes|freezes|freezer|ice cube|ice melt|reversible by cooling/i,'ice'],
    [/temperature.*dissol|sugar|stirring/i,'jars'],[/two identical cups/i,'insulation'],
    [/thermometer|temperature rise/i,'thermometer'],[/season|winter|across a year/i,'autumn'],
    [/windy/i,'wind'],[/shadow|upright object|blocks light/i,'shadow'],[/protect your head/i,'shade'],
    [/lunar eclipse/i,'moon'],[/moon.*gravity/i,'ocean'],[/moon/i,'moon'],
    [/night.*round|at night|object is a star/i,'stars'],[/orbit|planet|gravitational force/i,'planets'],
    [/day and night|Earth.*rotate|sun gives|sun across|sun appear/i,'earth'],
    [/sunlight|daylight|clear day|light during/i,'torchsun'],[/fossil/i,'fossil'],
    [/toy cars?|model car|toy rolls/i,'car'],[/how far|how many birds|record|repeat trials|conclusion/i,'pencil'],
    [/force pulls|rolling ball|balls roll|jump/i,'ball'],[/ramp|rolls down/i,'ramp'],
    [/pull|push|force change/i,'balance'],[/acceleration|brakes|opposes motion/i,'car'],
    [/circuit|electric lamp/i,'circuit'],[/magnet/i,'magnets'],[/torch|light travels/i,'torch'],
    [/sound/i,'guitar'],[/solar panel/i,'panels'],
    [/saltwater|salt water/i,'salt'],[/iron filings|sand and water/i,'sand'],[/conserves water/i,'tap'],
    [/recycled|sustainable choice/i,'recycle'],[/pH help/,'indicator'],[/particles|state of matter/i,'states'],
    [/change forms|chemical change|reaction/i,'bubbles'],[/measure|length|longer/i,'ruler']
  ];
  const captions = {
    ...library,
    fungi:'Small mushrooms growing from a log among damp leaves.',
    bowl:'A bowl of warm water with wisps of mist above it.',
    spoons:'A wooden spoon and a metal spoon in the same glass of water.',
    thermometer:'A thermometer standing in a beaker of water on a bench.',
    ruler:'Three pencils of different lengths beside a ruler.',
    shade:'A broad tree shading benches in a sunny schoolyard.',
    graph:'Blocks sorted by colour beside a pencil and graph paper.',
    grasshopper:'A grasshopper clinging to a green blade of grass.',
    fold:'A flat sheet of paper beside a sheet folded into ridges.',
    celery:'Celery stems standing in blue water on a science bench.',
    lunch:'An open lunchbox with fruit, sandwiches and cucumber slices.',
    snail:'A freshwater snail resting on a rock covered with green algae.',
    rain:'Rain falling from dark clouds over a mountain lake.',
    insulation:'Two mugs side by side, one wrapped in a knitted cover.',
    circuit:'A cell, wires and a small bulb on a blue science bench.',
    runoff:'Muddy water running through channels in exposed soil.',
    bridge:'A folded paper bridge between books with counters on top.',
    cyclone:'A spiral of white clouds around the eye of a cyclone.',
    fault:'A model landscape with a road offset across a fault.',
    fire:'Smoke and flames in dry grass between eucalyptus trees.',
    flood:'Muddy river water spreading across farmland among trees.',
    earth:'Sunlight on the thin blue layer of atmosphere above Earth.',
    traffic:'Cars and buses travelling along a broad city road.',
    slide:'A wide scar of exposed soil on a steep forested slope.',
    tornado:'A funnel reaching the ground beneath a thunderstorm.',
    air:'Haze over a city skyline seen from across the harbour.',
    footprint:'A packed lunch with reusable containers and a drink bottle.',
    dam:'Water rushing down spillways from a mountain reservoir.',
    filter:'Cloudy water, clearer water and a funnel holding filter paper.',
    reef:'White branching corals beside coloured corals on a reef.',
    corridor:'A continuous strip of trees crossing open farmland.',
    heart:'A classroom model of a heart beside a stethoscope.',
    elements:'Coiled copper wire beside a dish of different stones.',
    lamps:'Three small electric lamps on a classroom workbench.',
    robot:'A potted plant with a moisture sensor and a watering tube.',
    leaf:'Water droplets on a leaf with a branching network of veins.',
    microscope:'A microscope and flask in a sunlit science classroom.',
    solar:'Wind turbines and solar panels in a sunny field.',
    tower:'A tall tower of coloured wooden blocks on a desk.',
    station:'A weather station with spinning cups and a wind vane.',
    ice:'Ice cubes surrounded by a shallow pool of water.',
    bands:'Yellow rubber bands stretched around a blue box.',
    tap:'A droplet falling from a tap towards the water below.',
    ball:'A basketball suspended in the air above a school court.',
    salt:'Salt crystals along the edge of a shallow pool.',
    roots:'A seedling in a glass jar with roots visible below the soil.',
    crackers:'Whole crackers and broken pieces on a wooden table.',
    digestion:'A classroom model showing the stomach and intestines.',
    feet:'A pair of webbed duck feet under the surface of the water.',
    bee:'A bee with pollen on its legs visiting a yellow flower.',
    seeds:'Fluffy dandelion seeds drifting away from the seed head.',
    torch:'A torch shining towards a wooden block in a dark room.',
    car:'A small toy car positioned on a sloping wooden ramp.',
    magnets:'Two bar magnets beside a scattering of metal clips.'
  };
  const lessons = {
    '4a3':'grasshopper','4b0':'bowl','4f0':'fold','4f2':'fold',conduction:'spoons',
    '1a1':'roots','1a0':'roots',leaves:'leaf',chew:'crackers',stomach:'digestion',
    gut:'digestion',watergut:'digestion','4a0':'feet','4a1':'bee','4a2':'seeds',
    '4a4':'bee','4b1':'leaf','4b2':'ice','3c0':'torch','3c1':'torch','2c3':'torch',
    '4c0':'car','4c1':'car','4c2':'magnets','4g0':'earth','4g1':'earth'
  };
  const labKeys = ['air','earth','flood','tower','solar','rain','traffic','circuit','snail','station'];
  const revision = {'Living systems':'leaf','Materials & change':'ice','Forces & energy':'circuit',
    'Earth systems':'rain',Sustainability:'solar',Investigations:'microscope'};
  const cases = [
    [/decomposers/i,'fungi'],[/liquid water into water vapour/i,'bowl'],
    [/metal spoon/i,'spoons'],[/temperature/i,'thermometer'],[/measurements are/i,'ruler'],
    [/shade trees/i,'shade'],[/graph|results from three/i,'graph'],[/reversible/i,'fold'],
    [/water cycle includes/i,'earth'],[/drives most of the water cycle/i,'rain'],
    [/insects|pollination/i,'bee'],[/food web|adaptation/i,'snail'],
    [/solution|salt water/i,'salt'],[/separates sand/i,'runoff'],[/rubber band/i,'bands'],
    [/gravity|jump/i,'ball'],[/conductor/i,'circuit'],[/weathering|erosion/i,'runoff'],
    [/layer of Earth/i,'earth'],[/packaging|food waste/i,'footprint'],[/leaking tap/i,'tap'],
    [/plants receive/i,'roots']
  ];
  const src = key => 'assets/'+(Object.hasOwn(library,key)?'science-k6/':'science-y4/')+key+'.webp';
  function enable(year) {
    if(!Object.hasOwn(years,year))return null;
    const course=years[year], topics=course.topics;
    const lessonPictures=String(year)==='4'?lessons:{...lessons,...details};
    const photoRules=String(year)==='4'?cases:[...clues,...cases];
    const revisionArt={...subjects,...revision};
    const unitKey = n => topics[n-1]?.[0] || 'microscope';
    const topicKey = topic => revisionArt[topic] || 'microscope';
    function question(q) {
      const key = photoRules.find(([pattern])=>pattern.test(q.text))?.[1] || topicKey(q.topic);
      return {src:src(key),alt:captions[key]};
    }
    function image(key,lazy=false,decorative=false) {
      return '<img class="s4-image" width="502" height="330" decoding="async" '+
        (lazy?'loading="lazy" ':'')+'src="'+src(key)+'" alt="'+(decorative?'':captions[key])+'">';
    }
    function view(key) {
      return '<button type="button" class="s4-picture" data-photo="'+key+'" aria-label="Enlarge illustration. '+captions[key]+'">'+
        image(key,false,true)+'<span aria-hidden="true">⤢ &nbsp; Enlarge</span></button>';
    }
    function lesson(n,ref,cue) {
      if(window.SciencePath?.[year]?.units?.[n-1]?.core)return view(unitKey(n));
      const scene=cue && n>14 && String(year)!=='4' ? observations.find(([rule])=>rule.test(cue)) : null;
      return view(scene?.[1] || lessonPictures[ref] || unitKey(n));
    }
    function renderBanner() {
      const art=document.querySelector('.hero-art');
      if(art)art.innerHTML=image(course.banner,false,true);
      const note=document.querySelector('.hero-proof span');
      if(note)note.textContent='Realistic science illustrations';
    }
    if(!document.body.classList.contains('s4')){
      document.body.classList.add('s4');
      const style=document.createElement('link');
      style.rel='stylesheet';
      style.href='css/science-year4.css?v=k6a';
      document.head.append(style);
      document.addEventListener('click',e=>{
        const button=e.target.closest('button[data-photo]');
        if(!button)return;
        const key=button.dataset.photo;
        if(!Object.hasOwn(captions,key))return;
        const panel=document.createElement('dialog');
        panel.className='s4-detail';
        panel.setAttribute('aria-label','Science illustration');
        panel.innerHTML='<button type="button" autofocus>Close ×</button>'+image(key)+
          '<p>'+captions[key]+'</p><small>AI-generated illustration</small>';
        panel.onclick=event=>{if(event.target===panel||event.target.closest('button'))panel.close()};
        panel.onclose=()=>{panel.remove();button.focus({preventScroll:true})};
        document.body.append(panel);
        panel.showModal();
      });
    }
    return {...course,unitKey,topicKey,image,view,lesson,src,renderBanner,question,labKeys:['2','3'].includes(String(year))?
      labKeys.map((key,i)=>({0:String(year)==='3'?'celery':'bridge',1:'ramp',6:'insulation'})[i]||key):labKeys};
  }
  window.ScienceGallery={enable};
})();
