// Existing activities keep their original indices and saved draft keys.
(() => {
  'use strict';
  const pictures = [
    ["apple", "Apple", "Write the word for this fruit.", "What colour is the apple? Write a colour word.", "Describe the first bite of an apple. What do you hear and taste?", "An apple rolls out of a lunchbox. Write about where it stops."],
    ["ball", "Ball", "Write the first sound you hear in ball.", "Write a sentence about a ball that can bounce.", "Explain how to play a ball game with a friend.", "A ball bounces over a very high wall. Tell how a child gets it back."],
    ["cat", "Cat", "Write the three sounds in cat using letters.", "Where could a cat nap? Write a word or a sentence.", "Describe a cat getting ready to jump.", "A cat hides in a school bag. Tell what happens when the bag opens."],
    ["dog", "Dog", "Give the puppy a name. Write it with a big first letter.", "Finish this idea in your own words. My dog can …", "Write about two things a dog needs each day.", "A puppy finds a lost shoe. Write how it finds the owner."],
    ["hat", "Hat", "Write a word that rhymes with cat and names the picture.", "Write about when you wear a hat.", "Describe a hat you would like to wear on a sunny walk.", "A hat blows into a tree. Tell how a friend helps."],
    ["egg", "Egg", "Write the letter you hear at the start of egg.", "What might come out of the egg? Write your idea.", "Write about what an eggshell looks and feels like.", "An egg cracks on a cold morning. Tell the story of the little animal inside."],
    ["fish", "Fish", "Write the name of the animal that swims.", "Write one thing a fish can do.", "Describe how a fish moves through the water.", "A little fish wants to see the sky. What happens near the top of the pond?"],
    ["bee", "Bee", "Write the word bee. Look for the two letters that are the same.", "Write the sound a bee makes.", "Describe a bee visiting two different flowers.", "A bee follows a yellow hat instead of a flower. What happens next?"],
    ["goat", "Goat", "Write the first and last letters of goat.", "Write a word for something a goat might eat.", "Write a sign to tell visitors what the goat likes to do.", "A goat slips through a gate and joins a race. Tell how the race ends."],
    ["rabbit", "Rabbit", "Write a word for the way a rabbit moves.", "Write a sentence about the rabbit’s ears.", "Describe a rabbit so a friend could draw it.", "A rabbit finds a carrot longer than its burrow. What does it do?"],
    ["bird", "Bird", "Write the word for a bird’s home in a tree.", "Finish the sentence. The bird is …", "Describe what you might see and hear near a nest.", "A bird drops a shiny key on the grass. Tell who picks it up."],
    ["hen", "Hen", "Write a word that rhymes with pen and names the picture.", "Write a word for a baby hen.", "Write about a hen looking for food in the grass.", "A chick thinks a yellow ball is another chick. What happens?"],
    ["pig", "Pig", "Write the short word for this farm animal.", "Write a sentence about mud and a pig.", "Describe how a muddy pig looks after a bath.", "A little pig follows a trail of wet footprints. Who made them?"],
    ["tiger", "Tiger", "Write the first letter of tiger twice, big and small.", "Write a word for the marks on the tiger’s coat.", "Describe the colours and patterns on a tiger.", "A tiger cub loses its roar and finds a tiny squeak. Tell the story."],
    ["zebra", "Zebra", "Write a big Z and a little z.", "Write two colours you see on a zebra.", "Describe a zebra without using its name. Let a friend guess.", "A zebra wants spots for a day. Explain how it gets them and what it thinks."],
    ["octopus", "Octopus", "Write the round letter at the start of octopus.", "Write what an octopus might hold.", "Describe two jobs an octopus could do with many arms.", "An octopus tries to put on eight socks. Write a funny ending."],
    ["sun", "Sun", "Write the three letters in sun.", "Write something you like to do on a sunny day.", "Write about what changes when the sun comes up.", "The sun peeps through the clouds and sees a surprise. What is it?"],
    ["rain", "Rain", "Write a word for the sound of rain.", "What keeps you dry? Write its name.", "Describe a walk in the rain using sounds and colours.", "Two friends share one umbrella. Tell how they get home."],
    ["rainbow", "Rainbow", "Write your favourite rainbow colour.", "Write a sentence about the sky after rain.", "Describe the colours in the sky after a shower.", "A rainbow lands on the school oval. What do the children find?"],
    ["wave", "Wave", "Write a word for the place where waves roll in.", "Write what a wave does to the sand.", "Describe what you feel when a wave reaches your toes.", "A wave brings a tiny boat to shore. Write about the note inside."],
    ["boots", "Boots", "Write a word for the things you put on before boots.", "Finish this idea. In my boots I can …", "Explain how you get ready to jump in puddles.", "A child puts on two different boots. Where does each boot want to go?"],
    ["bike", "Bike", "Write the letter you hear first in bike.", "Write where you would like to ride.", "Write a few steps for getting ready for a bike ride.", "A bicycle bell rings by itself. Tell how the rider finds out why."],
    ["kite", "Kite", "Write a big K and a little k for kite.", "Write a word that tells how high a kite can fly.", "Describe what a kite does when the wind changes.", "A kite sees the town from above. Tell what it spots."],
    ["train", "Train", "Write the sound a train makes.", "Write who you would like to sit with on a train.", "Write about what you might see from a train window.", "The train stops at a station made of ice. Who gets on?"],
    ["plane", "Paper plane", "Write a word for the thing a paper plane is made from.", "Where will your plane land? Write your idea.", "Write a message to put inside a paper plane.", "A paper plane comes back with an answer. Who sent it?"],
    ["ship", "Ship", "Write the two letters that make the first sound in ship.", "Write a word for something a ship carries.", "Describe a tiny ship inside a bottle.", "A toy captain wants to sail out of a bottle. How does the captain escape?"],
    ["box", "Box", "Write the three letters in box.", "Write one thing you could put in a box.", "Describe a box that holds a special surprise.", "A cardboard box becomes a rocket. Where does it take you?"],
    ["jar", "Jar", "Write the first letter of jar.", "Write a label for a jar of your favourite snack.", "Write a list of small things to keep in a jar and say why.", "A jar fills with light each night. Write how a child uses it."],
    ["key", "Key", "Write a word for what a key can open.", "Finish this idea. My key opens …", "Describe a key that belongs to a castle.", "An old key fits only one lock in the school. What is behind it?"],
    ["gate", "Gate", "Write the first sound in gate using a letter.", "Write what might be behind a garden gate.", "Describe a garden gate that is hard to open.", "A gate opens into a place that changes every day. Tell what is there today."],
    ["garden", "Garden", "Write the name of something that grows in a garden.", "Write a sentence about a tiny garden door.", "Write about two things a small garden needs.", "A tiny visitor leaves a thank-you note near a flower. Tell why."],
    ["grow", "Seedling", "Write the word seed.", "Write a word for something a seed needs.", "Explain what happens after you plant a seed and water it.", "A seed grows while everyone is asleep. What do you find in the morning?"],
    ["oak", "Acorn", "Write a big A and a little a for acorn.", "What can an acorn grow into? Write your answer.", "Describe an acorn and a young tree. How are they different?", "A squirrel forgets where it put an acorn. Tell what grows there later."],
    ["roots", "Tree", "Write the first letter of tree.", "Write something you can see under a tree.", "Describe a cool place under a big tree.", "Two friends find a tiny staircase between the roots. Who uses it?"],
    ["bridge", "Bridge", "Write a word for what might flow under a bridge.", "Write a sentence about crossing a bridge.", "Explain how a bridge helps people get from one side to the other.", "A toy car stops in the middle of a model bridge. Tell the rescue story."],
    ["pencil", "Pencil", "Write the letter at the start of pencil.", "Write the name of something you can draw.", "Describe the pencil you would choose for drawing a map.", "A pencil starts writing all by itself. What message does it leave?"],
    ["draw", "House", "Write the word home.", "Write a sentence about a tree near a house.", "Give a friend steps to draw a house and a tree.", "A tiny house appears in your drawing overnight. Who lives there?"],
    ["letters", "Letters", "Write the first letter of your name.", "Write two words that start with the same letter.", "Write a note to teach someone your favourite letter and two words that use it.", "The letter A goes missing from every book. How does it get back?"],
    ["tiles", "Word tiles", "Use the picture to write cat.", "Change the first letter of cat to make a new word.", "Make three words that end like cat. Use one in a sentence.", "A set of letter tiles spells a secret message. What does it say?"],
    ["note", "Card", "Write a word you could use to say hello.", "Write a short thank-you note.", "Write a card to thank someone for teaching you a skill.", "A card with no name arrives at your door. Tell how you find its owner."],
    ["nook", "Reading corner", "Write the name of something you can read.", "Write where you like to read.", "Describe a comfortable place to read your favourite book.", "A reader opens a book and hears the sea. Tell what happens next."],
    ["glasses", "Glasses", "Write the first letter of glasses.", "Write what you would like to see up close.", "Describe a pair of glasses for a very small mouse.", "Magic glasses let you see yesterday. Write what you see."],
    ["icecream", "Ice cream", "Write a word for how ice cream feels.", "Write your favourite flavour.", "Explain which ice cream flavour you would choose and why.", "An ice cream begins to melt before the picnic starts. How do you save it?"],
    ["shop", "Shop", "Write a word for something you can buy.", "Write a shopping list with two things on it.", "Write a sign that tells people what a beach shop sells.", "A shop sells bottles of sea sounds. Write about the first customer."],
    ["yarn", "Yarn", "Write the first letter of yarn.", "Write something warm you could make with yarn.", "Describe how a ball of yarn looks and feels.", "A ball of yarn rolls through the house. What is at the other end?"],
    ["violin", "Violin", "Write a big V and a little v.", "Write a word for how music can sound.", "Describe music that makes you want to move.", "A violin plays a tune that makes shoes dance. How does the music stop?"],
    ["lantern", "Lantern", "Write a word for what a lantern gives us.", "Write when you might need a light.", "Explain why a lantern is useful on a camping trip.", "A lantern shows a path nobody could see in daylight. Where does it lead?"],
    ["map", "Map", "Write the word map.", "Write a place you would put on a map.", "Write directions from your classroom to the playground.", "A new island appears on a map after lunch. Who lives there?"],
    ["treasure", "Treasure", "Write the name of a shiny thing.", "Write what you would hide in a chest.", "Describe a treasure worth more to you than gold.", "A treasure chest is full of old drawings. Write why they are important."],
    ["puzzle", "Puzzle", "Write a colour you can see on a puzzle piece.", "Write how you feel when a puzzle is done.", "Explain how to start a jigsaw puzzle with a friend.", "The last piece is missing. Tell how the piece finds its way home."]
  ];
  const kinder = DATA.writing.K = [];
  const pictureTasks = [];
  for (const [picture, subject, letters, ideas, real, story] of pictures) {
    kinder.push({
      picture, t:'Sounds and words', group:'Sounds and words', title:subject+' · Word time',
      prompt:letters, goal:'Try a letter or a word.',
      plan:['Look at the picture','Say your answer','Write the sounds you hear'],
      check:['Say each sound slowly','Point to the letters you wrote']
    });
    pictureTasks.push({
      picture, t:'My ideas', group:'My ideas', title:subject+' · My idea',
      prompt:ideas, goal:'Try a word or a short sentence.',
      plan:['Look closely','Say your idea','Write what you can'],
      check:['Leave a gap between words','Read your writing aloud']
    });
  }
  kinder.push(...pictureTasks);

  const workshops = {
  "three": [
    [
      "Stories",
      [
        "Introduce a character",
        "Give them a problem",
        "Show how they solve it"
      ],
      [
        [
          "The vanishing chalk",
          "Each picture drawn on the playground disappears at lunch. Write about the child who discovers where the pictures go."
        ],
        [
          "A parcel for a penguin",
          "A parcel arrives for a penguin at your school. Tell how you find the right penguin."
        ],
        [
          "The newest player",
          "A tiny robot joins the soccer team. Write about a game in which the robot needs help from a friend."
        ],
        [
          "The giant’s glasses",
          "Someone finds a pair of glasses as big as a car. Tell what happens when the owner comes looking for them."
        ],
        [
          "A very polite pirate",
          "A pirate always asks before taking anything. Write about the day someone says no."
        ],
        [
          "The shortcut through the shed",
          "Two friends take a shortcut and end up inside a toy shop after closing time. How do they get out?"
        ],
        [
          "Whose shadow?",
          "A child’s shadow starts copying someone else. Write about the search for the other person."
        ],
        [
          "The last biscuit",
          "Three friends each have a reason to want the last biscuit. Write about their unusual solution."
        ],
        [
          "The dog who delivered books",
          "A dog carries books from the library to people’s homes. One day it refuses to deliver a book. Tell why."
        ],
        [
          "The upside-down umbrella",
          "An umbrella fills with rain and turns into a boat. Write about its first trip."
        ],
        [
          "A visitor at breakfast",
          "You hear a knock at the kitchen window. A tiny person outside is holding a menu. Write the story."
        ],
        [
          "The lost laugh",
          "A character loses their laugh just before a joke competition. Tell how they get it back."
        ],
        [
          "Surprise at the skate park",
          "A skater notices a secret button on a ramp. Write what happens when someone presses it."
        ],
        [
          "The flying carpet sale",
          "A family buys a rug at a market. On the way home it begins to lift off the ground. Tell the adventure."
        ],
        [
          "The empty paint tin",
          "A painter runs out of paint halfway through a magical picture. What can the painter use instead?"
        ],
        [
          "A pocket full of clouds",
          "Your pockets keep filling up with clouds. Write about a time you find a good use for them."
        ],
        [
          "The midnight train set",
          "The tiny passengers on a toy train need your help. Write about the night you hear them calling."
        ],
        [
          "A very big little sister",
          "A girl wakes up taller than her house. Write about how her family helps her get through the day."
        ],
        [
          "The other team",
          "Your team turns up to play a match and discovers the other team plays a different sport. What happens next?"
        ],
        [
          "At the end of the string",
          "A string stretches from your front step to the end of the street. Write about what you find when you follow it."
        ]
      ]
    ],
    [
      "Opinions",
      [
        "Tell the reader your view",
        "Give two reasons",
        "Finish with a strong point"
      ],
      [
        [
          "Pets in stories",
          "Are talking animals more fun to read about than people? Convince another reader."
        ],
        [
          "A classroom job",
          "Which classroom job matters most? Explain why your class should take this job seriously."
        ],
        [
          "The better holiday",
          "Would a holiday by a river or in the mountains be more exciting? Persuade your family."
        ],
        [
          "A new club",
          "Should your school start a drawing club or a dance club? Write to convince your classmates."
        ],
        [
          "Indoor lunch",
          "Should children be allowed to stay inside at lunch even on sunny days? Give reasons for your view."
        ],
        [
          "A special award",
          "What deserves a prize more, helping someone or winning a contest? Defend your choice."
        ],
        [
          "Caring for trees",
          "A small tree near the swings needs a fence while it grows. Should the school put one up even if it takes space away from games?"
        ],
        [
          "A new way to line up",
          "Should classes line up in the same order every day? Persuade your teacher to try your idea."
        ],
        [
          "Best time for reading",
          "Is it better to read a story at the start or end of the school day? Give examples."
        ],
        [
          "A library visitor",
          "Should the library invite a comic artist or a wildlife photographer? Explain which visit would be more useful."
        ],
        [
          "Rainy day games",
          "Choose a game that everyone can play on a rainy day. Convince your class to try it."
        ],
        [
          "Making our own lunch",
          "Should children help pack their school lunches? Write your opinion and explain how it might work."
        ],
        [
          "A class song",
          "Would a song help children remember a new rule? Explain why you agree or disagree."
        ],
        [
          "A weekend adventure",
          "Convince a friend that an adventure can happen close to home. Use a place you know or imagine."
        ],
        [
          "The best collection",
          "Should a class collect shells, stamps or something else for a display? Make a case for your choice."
        ],
        [
          "Watching or doing",
          "Can you learn a game just by watching it? Explain your opinion using a game you know."
        ],
        [
          "A new reading rug",
          "Choose between beanbags and a big rug for the reading corner. Write to persuade the librarian."
        ],
        [
          "The sound of silence",
          "Should there be five quiet minutes after lunch? Explain how your choice might affect learning."
        ],
        [
          "Our next class project",
          "Would you rather build a model town or create a class magazine? Convince your group."
        ],
        [
          "Plant a tree day",
          "Should each class plant a tree before moving up a year? Explain the benefits or problems you see."
        ]
      ]
    ],
    [
      "Instructions and facts",
      [
        "Name the topic",
        "Put the facts or steps in order",
        "Check a reader could follow you"
      ],
      [
        [
          "A paper crown",
          "Explain how to make and decorate a paper crown for a toy. Include the materials needed."
        ],
        [
          "Rules for a new game",
          "Invent a game using two beanbags and a hoop. Explain the aim, turns and how the game ends."
        ],
        [
          "A tidy art table",
          "Write directions for leaving an art table ready for the next class after a painting lesson."
        ],
        [
          "Life inside a pencil case",
          "Write a report about three tools in a pencil case. Explain the different job each tool does."
        ],
        [
          "A welcome tour",
          "Write a guide to three places a visitor should see at your school and how to find them."
        ],
        [
          "A picnic for four",
          "Plan a picnic for four people. Explain what to pack and how to share the food fairly."
        ],
        [
          "Looking after a book",
          "Explain how to borrow, care for and return a library book. Include one problem a reader might have."
        ],
        [
          "The perfect hiding place",
          "Explain how to choose a good hiding place for a toy in a treasure hunt. Include clues for the players."
        ],
        [
          "A mini museum",
          "Choose three ordinary objects for a museum of school life. Write a short information label for each one."
        ],
        [
          "Building a bridge",
          "Explain how to build a bridge for a toy car using blocks and a piece of card. Include a way to test it."
        ],
        [
          "Morning at the market",
          "Explain what a fruit seller does before customers arrive, during the market and at closing time."
        ],
        [
          "Make a greeting card",
          "Write instructions for making a card with a picture on the front and a surprise inside."
        ],
        [
          "A guide to clouds",
          "Imagine you watched clouds change over a day. Write a simple weather report comparing morning and afternoon."
        ],
        [
          "The class timetable",
          "Explain the order of a school day to a younger child. Include how they will know when to change activities."
        ],
        [
          "A toy shop window",
          "Write a plan for arranging toys in a shop window so small and large toys are easy to see."
        ],
        [
          "Joining a relay",
          "Explain how four runners work together in a relay. Describe what happens at each change."
        ],
        [
          "The mystery machine",
          "Invent a machine that does a boring job. Explain what goes in, what happens inside and what comes out."
        ],
        [
          "From yarn to scarf",
          "Someone knits a scarf using yarn and needles. Explain what the scarf looks like, feels like and is used for."
        ]
      ]
    ],
    [
      "Letters and memories",
      [
        "Choose who will read this",
        "Tell what happened in order",
        "Explain why it matters"
      ],
      [
        [
          "A postcard from the moon",
          "Write to a friend about your first day on the moon. Include one surprise and one thing you miss."
        ],
        [
          "A thank-you to the coach",
          "Write a note about a time a coach helped you try again. Explain what changed."
        ],
        [
          "The day I got soaked",
          "Tell a real or imagined memory of getting caught in rain. Describe a moment that makes you smile now."
        ],
        [
          "News for a cousin",
          "Tell a cousin about a new skill you have learnt. Explain which part was difficult and how you practised."
        ],
        [
          "A note to next year’s class",
          "Write to children who will use your classroom next year. Share a tip and a favourite memory."
        ],
        [
          "The missing bag",
          "Write to the lost property desk describing your bag, where you last saw it and what is special about it."
        ],
        [
          "A letter from a toy",
          "Imagine a favourite toy has gone on holiday. Write its letter home describing two adventures."
        ],
        [
          "The best mistake",
          "Tell about a time a mistake led to something good. Explain how you felt before and afterwards."
        ],
        [
          "A surprise for a friend",
          "Write a diary entry about planning a surprise and what happened when your friend found out."
        ],
        [
          "Dear author",
          "Write to a writer about a story you enjoyed. Mention a favourite scene and ask a thoughtful question."
        ],
        [
          "The longest wait",
          "Tell about a time you waited for something exciting. Include details that show time passing."
        ],
        [
          "Our class celebration",
          "Write an invitation to families explaining what the class will celebrate and what visitors can do."
        ],
        [
          "The first ride",
          "Tell a story from your memory or imagination about riding something for the first time. Show how your feelings changed."
        ],
        [
          "A day as a teacher",
          "Imagine you were the teacher for one day. Write a diary entry about your best and hardest moments."
        ],
        [
          "The best seat",
          "Write to a friend about an event you watched from an unusual spot. Describe what you could see and hear."
        ],
        [
          "A message to a hero",
          "Write a letter to someone you admire. Explain one action you would like to copy and why."
        ],
        [
          "A trip without a camera",
          "Describe two moments from a trip so clearly that a friend can picture them without seeing a photo."
        ],
        [
          "A new friend",
          "Write about a first meeting that became a friendship. Include a small detail you still remember."
        ]
      ]
    ],
    [
      "Description and poetry",
      [
        "Pick a feeling",
        "Choose sounds and images",
        "Read your words aloud"
      ],
      [
        [
          "Under the gum tree",
          "Describe a shady spot on a hot day using details a person could see, hear and feel."
        ],
        [
          "The playground wakes up",
          "Write a poem showing a playground changing from empty and still to noisy and busy."
        ],
        [
          "The colour blue",
          "Write a poem about blue without naming the colour until the last line. Use three different images."
        ],
        [
          "A busy ant",
          "Describe a journey across the playground from an ant’s point of view. Make small things seem huge."
        ],
        [
          "The secret snack",
          "Describe a snack without naming it. Give enough clues about smell, taste and texture for someone to guess."
        ],
        [
          "Sounds in the dark",
          "Write a poem about familiar night sounds. Repeat a line to make a rhythm."
        ],
        [
          "The windy oval",
          "Describe wind using only what it does to things on a sports field."
        ],
        [
          "A box of summer",
          "Imagine you could pack summer into a box. Describe what comes out when you open the lid."
        ],
        [
          "A sleepy street",
          "Describe the same street just before sunrise and when the school bus arrives."
        ],
        [
          "The old bicycle",
          "Describe an old bicycle so a reader can tell where it has been. Use clues rather than a list of places."
        ],
        [
          "Shoes in a hurry",
          "Write a poem about rushing to get ready. Use short lines to make it sound fast."
        ],
        [
          "A chorus of frogs",
          "Write a short poem in which different frogs join in after rain. Give each a sound."
        ],
        [
          "Two sides of a window",
          "Describe a warm room and the cold garden outside from the same chair."
        ],
        [
          "The beach in my pocket",
          "Choose three tiny things a character brings back from the beach. Describe the memory each one holds."
        ],
        [
          "An unusual cloud",
          "Describe a cloud that seems to change into three animals as it travels across the sky."
        ],
        [
          "The costume box",
          "Describe the sounds, colours and textures you notice when you open an old costume box."
        ],
        [
          "Painting with words",
          "Describe a favourite place without using the words nice, good or fun. Help a reader imagine being there."
        ]
      ]
    ]
  ],
  "five": [
    [
      "Fiction",
      [
        "Establish a motive",
        "Build tension through a choice",
        "Show its consequences"
      ],
      [
        [
          "The unmarked stop",
          "A bus driver stops beside an empty paddock every Friday. This time a passenger gets off. Write a mystery that explains the routine."
        ],
        [
          "Borrowed courage",
          "A child borrows courage from a friend before a performance. Write about what happens when the friend needs it back."
        ],
        [
          "When the crowd left",
          "Everyone leaves a stadium believing the contest is over. Two people stay behind. Tell their story."
        ],
        [
          "A place for everything",
          "An inventor builds a machine to put things where they belong. One morning it moves a person. Write the story."
        ],
        [
          "The fourth signature",
          "Three friends seal an agreement in a box. When they open it a year later, a fourth signature is on the page. Develop the mystery."
        ],
        [
          "An ocean between us",
          "Two children on opposite sides of the ocean receive pieces of the same puzzle. Write from the viewpoint of one child."
        ],
        [
          "An hour of luck",
          "A character wins an hour of perfect luck. Tell a story about how they choose to use it and what they learn."
        ],
        [
          "Beyond the audience",
          "An actor spots someone in the audience who should be on the other side of the world. Let this change the performance."
        ],
        [
          "A message in the music",
          "A musician hides a warning inside a familiar tune. Write about a listener who understands it just in time."
        ],
        [
          "The rehearsal room",
          "Two rivals are locked out of a competition rehearsal. Show how they must work together to get back in."
        ],
        [
          "A city with no corners",
          "A visitor arrives in a place where every road curves back to its starting point. Write about an attempt to leave."
        ],
        [
          "The smallest detail",
          "A child notices that one detail in a painting changes each morning. Use the changes as clues in a story."
        ],
        [
          "A deal with tomorrow",
          "A student receives tomorrow’s school newsletter today. One item in it sets off a difficult decision."
        ],
        [
          "The forgotten guest",
          "A family reunion is interrupted by a guest whose name everyone remembers but whose face nobody recognises."
        ],
        [
          "The rule of three",
          "A character can ask a talking mirror three questions. The answer to the first question changes the other two."
        ],
        [
          "Half a map",
          "Two explorers each have half a map and different reasons for wanting the treasure. Write a story about trust."
        ],
        [
          "The town’s last train",
          "On the last day of a railway line, a traveller refuses to leave the carriage. Reveal the reason gradually."
        ],
        [
          "A very ordinary cape",
          "A child wears a superhero cape and finds it has no powers at all. Tell how the child becomes a hero anyway."
        ],
        [
          "The library of unfinished stories",
          "A reader finds a shelf of books missing their endings. Write about what happens when the reader tries to finish one."
        ],
        [
          "A missing minute",
          "Everyone in a class remembers a different event during the same minute. Tell the story through one student’s eyes."
        ]
      ]
    ],
    [
      "Arguments",
      [
        "Identify the audience and take a position",
        "Support your claim with specific examples",
        "Answer an objection and conclude"
      ],
      [
        [
          "A fair share of shade",
          "The school can shade the playground or the outdoor lunch area this year. Write to the principal arguing which need should come first."
        ],
        [
          "Giving up a favourite seat",
          "Should students be asked to move seats regularly to meet different classmates? Persuade your class."
        ],
        [
          "Fewer choices at lunch",
          "The canteen proposes a smaller menu to reduce waste. Make a case for or against the change and consider students with different needs."
        ],
        [
          "An audience for art",
          "Should an art competition be decided by a public vote or by a small group of artists? Write to the organisers."
        ],
        [
          "The community noticeboard",
          "Should a town keep its printed noticeboards when most events are advertised online? Address residents with different habits."
        ],
        [
          "A class without marks",
          "Would written feedback alone be more helpful than a mark on a first draft? Persuade a teacher to adopt your preferred method."
        ],
        [
          "Making space for beginners",
          "Should a crowded music club give priority to beginners or experienced performers? Defend a policy for the next term."
        ],
        [
          "A library for lunch",
          "The school wants the library to host lunchtime games. Argue for a policy that considers readers and players."
        ],
        [
          "A second school language",
          "Should all classes learn some sign language? Write to the school council explaining why or why not."
        ],
        [
          "One gift for the school",
          "A leaving class can fund a drinking fountain or outdoor musical instruments. Persuade the class to support your choice."
        ],
        [
          "A shorter season",
          "Should junior sport have a shorter season to allow time for other interests? Address committed players and their families."
        ],
        [
          "A surprise excursion",
          "Would a school excursion be more worthwhile if students helped plan it, or if teachers kept the destination a surprise? Argue your case."
        ],
        [
          "Handmade or bought",
          "Should costumes for the school parade have to use materials already available at home? Consider fairness as well as creativity."
        ],
        [
          "The value of repetition",
          "Is it better to rehearse one piece of music until it is polished or learn several pieces in the same time? Make a case for one approach."
        ],
        [
          "A day with no bells",
          "Should teachers and students manage lesson changes without school bells? Make a proposal and address a likely difficulty."
        ],
        [
          "Repair before replacing",
          "Should local shops be expected to offer a repair service for toys they sell? Write a persuasive article for families."
        ],
        [
          "The right kind of reward",
          "Should students be rewarded for effort even if their work is incomplete? Use a specific classroom example to explain your view."
        ],
        [
          "Open rehearsals",
          "Should families be allowed to watch rehearsals before a school performance? Consider how performers might respond."
        ],
        [
          "The next school captain",
          "Should candidates be judged mainly on a speech or a record of helping others? Convince the election committee."
        ]
      ]
    ],
    [
      "Explanations and reports",
      [
        "State the main finding",
        "Organise the evidence or steps",
        "Explain limits or recommend a next step"
      ],
      [
        [
          "The missing volunteers",
          "Thirty people offered to help at a fair. Twelve arrived early, six arrived late and the rest did not come. Report on the difficulty and recommend improvements."
        ],
        [
          "Two kinds of packaging",
          "A class packed identical biscuits in paper bags and tins. After a trip, 7 of 12 bagged biscuits broke and 2 of 12 in tins broke. Explain what this suggests and what else needs testing."
        ],
        [
          "An empty room",
          "Your school has a spare room, ten folding tables and no extra budget. Report on two possible uses and recommend one."
        ],
        [
          "The long queue",
          "Two windows serve the same number of customers. One has a single line and the other lets friends hold places. Explain how this can affect waiting times and fairness."
        ],
        [
          "A weekly wildlife watch",
          "A class spotted 8 birds on a rainy Monday, 22 on a sunny Tuesday and 11 on a windy Wednesday. Report the observations without assuming the weather was the only cause."
        ],
        [
          "Building a reading trail",
          "Explain how to set up an outdoor story trail using pages posted at different stops. Include a way to check that the route works."
        ],
        [
          "A museum for the future",
          "Write a catalogue entry for three objects that would help a future visitor understand life in a modern classroom."
        ],
        [
          "When the lights failed",
          "A performance stopped at 7.15 pm. Emergency lighting came on, an announcement followed at 7.18 and the show resumed at 7.40. Write a factual report for the organisers."
        ],
        [
          "The travelling bookcase",
          "A mobile library visited three streets and lent 18, 27 and 12 books. Explain what additional information is needed before changing the route."
        ],
        [
          "A better lunch bag",
          "Design a lunch bag that protects soft fruit and keeps different foods apart. Explain how the features work and how to test the design."
        ],
        [
          "The route to school",
          "One route is 900 metres with two busy crossings. Another is 1.2 kilometres with a footbridge. Compare them in a report for families."
        ],
        [
          "One week of waste",
          "The school collected 16 bags of rubbish before a recycling trial and 11 after it. Explain why bag size and attendance could affect the conclusion."
        ],
        [
          "The lost instructions",
          "Invent a simple game played with counters and a grid. Write rules clear enough for two people who cannot ask you questions."
        ],
        [
          "The quiet corner trial",
          "A quiet room had 8 users on day one and 24 on day five. Several students said they could not find it earlier. Report on the trial and suggest a next step."
        ],
        [
          "Protecting a model town",
          "A model town made of paper must travel in a van. Explain how you would pack it, why each step matters and how to check it on arrival."
        ],
        [
          "The island timetable",
          "A ferry carries 30 people. Forty-eight students and six adults need to cross. Write a practical travel plan and explain how the group stays organised."
        ],
        [
          "A playground survey",
          "Forty students voted for swings, 38 for climbing equipment and 12 for a garden. Only Years 5 and 6 voted. Report the results and explain whose views are missing."
        ],
        [
          "A guide to group work",
          "Explain a system for dividing work on a group magazine. Include what happens if someone misses a deadline."
        ]
      ]
    ],
    [
      "Letters and speeches",
      [
        "Establish your purpose and tone",
        "Develop the message for your reader",
        "End with a specific request or thought"
      ],
      [
        [
          "An invitation to return",
          "A former student once planted a tree that now shades the whole courtyard. Invite them to speak at a celebration and explain why their story matters."
        ],
        [
          "A different kind of hero",
          "Write an assembly speech celebrating someone who makes school life better without receiving public thanks."
        ],
        [
          "Apology from the editor",
          "The school newspaper printed a student’s drawing under the wrong name. Write an apology to the artist and explain how you will correct the mistake."
        ],
        [
          "A borrowed space",
          "Your drama group needs a rehearsal room in a community centre already used by several clubs. Write a polite request offering a practical arrangement."
        ],
        [
          "A welcome after a move",
          "Write a letter to a new student arriving in the middle of a school camp. Explain what has happened and help them feel included."
        ],
        [
          "A speech for a reluctant team",
          "A team has to begin a project again after losing its work. Write a short speech that acknowledges the frustration and gives the team a reason to continue."
        ],
        [
          "Advice to my younger self",
          "Write a letter to yourself on your first day of school. Use two memories to explain advice you wish you had heard."
        ],
        [
          "A missing delivery",
          "A class ordered plants for a special event. Half arrived late and several were damaged. Write a firm but fair email asking the nursery to help."
        ],
        [
          "A seat at the meeting",
          "Write a speech asking adults to include children in decisions about the local library. Propose a way to collect their views."
        ],
        [
          "A letter across time",
          "Write to a student who will open your letter in fifty years. Explain an ordinary routine they might find hard to imagine."
        ],
        [
          "Goodbye to the old hall",
          "Write a farewell speech for a school hall about to be rebuilt. Use a personal story to connect the past with the future."
        ],
        [
          "A visitor with a skill",
          "Write to a local craftsperson asking them to run a short workshop. Explain what your class hopes to learn and what it can offer."
        ],
        [
          "A proposal for a pen pal",
          "Invite a class in another region to exchange letters for a term. Describe a shared project that would make the exchange worthwhile."
        ],
        [
          "A surprise change of venue",
          "Write an email telling families that a concert has moved from a park to a hall. Include the reason, practical details and a solution for limited seats."
        ],
        [
          "The first two minutes",
          "Write the opening speech for a student science fair. Use a surprising question and give visitors a reason to explore the exhibits."
        ],
        [
          "A letter from the bench",
          "Imagine you are a bench in a busy park. Write to the council about changes you have witnessed and one thing you want protected."
        ],
        [
          "A difficult thank-you",
          "Write a letter thanking a friend for giving honest feedback that was difficult to hear. Explain how the advice changed your work."
        ],
        [
          "Passing on the badge",
          "As outgoing club leader, write a letter to the new leader. Include one success and one mistake worth learning from."
        ]
      ]
    ],
    [
      "Creative craft",
      [
        "Choose a voice and form",
        "Develop a recurring image or idea",
        "Refine the ending and read aloud"
      ],
      [
        [
          "One scene, two moods",
          "Describe a railway station twice. Make one traveller excited to leave and another reluctant, using the same physical details."
        ],
        [
          "An argument in objects",
          "Write a short script in which a pencil and an eraser disagree about which is more important. Let their actions reveal a shared purpose."
        ],
        [
          "The weather inside",
          "Write a poem in which changing weather reflects a person’s feelings during a difficult day. Avoid naming the feelings."
        ],
        [
          "A review in two voices",
          "Invent a play and write two contrasting reviews, one by an actor and one by a member of the audience."
        ],
        [
          "The day told backwards",
          "Begin with a classroom full of feathers. Work backwards in short scenes to explain how they got there."
        ],
        [
          "A city at ankle height",
          "Describe a crowded footpath from the viewpoint of a lost toy. Use changes in sound and light to show time passing."
        ],
        [
          "A radio mystery",
          "Write a mystery scene for radio using dialogue and sound cues. Give listeners enough clues to work out the setting."
        ],
        [
          "One object, three owners",
          "Trace a battered suitcase through three different owners. Let a mark on the case reveal something about each journey."
        ],
        [
          "A portrait without a face",
          "Describe an absent person through the contents of their desk. Give the reader reasons to rethink their first impression."
        ],
        [
          "A memory in a smell",
          "Write a reflective piece in which a familiar smell returns a character to a forgotten moment. Move clearly between past and present."
        ],
        [
          "A conversation in questions",
          "Write a short scene in which two speakers ask questions to avoid telling a secret. Let one answer change the direction of the scene."
        ],
        [
          "A guide for a visitor from space",
          "Write a humorous guide to an ordinary school lunch for someone who has never seen people eat together."
        ],
        [
          "A word changes everything",
          "Write two versions of a short message that differ by one word. Show how the different versions affect the people who receive them."
        ],
        [
          "A place in four seasons",
          "Write four linked stanzas about the same place. Repeat an image in each stanza and change its meaning by the end."
        ],
        [
          "A small act with a big echo",
          "Write three connected diary entries showing how one quiet act of kindness affects different people."
        ],
        [
          "A scene without speech",
          "Write a scene in which a character apologises without saying a word. Use movement, gesture and setting."
        ],
        [
          "The sound museum",
          "Invent three sounds that an unusual museum has preserved. Write vivid labels explaining the memory behind each one."
        ],
        [
          "The final photograph",
          "A photographer is allowed one image to tell the story of a town. Describe the chosen photograph and explain what remains outside the frame."
        ]
      ]
    ]
  ]
};
  // Called after the core lesson expansion has installed the original activities.
  window.addEnglishWritingTasks = () => {
    const first = DATA.writing[1];
    for (const [kind, field] of [['Everyday writing',4],['Story starters',5]]) {
      for (const row of pictures.slice(0,47)) {
        const story = field === 5;
        first.push({
          picture:row[0], group:kind, t:kind, title:row[1]+(story?' · Story':' · Everyday'),
          prompt:row[field], goal:story?'Try 3 to 5 sentences.':'Try 2 to 4 sentences.',
          plan:story?['Who is in your story?','What goes wrong?','How does it end?']:
            ['Look at the picture','Say your main idea','Add a helpful detail'],
          check:['Start each sentence with a capital','Leave spaces between words','Check the end of each sentence']
        });
      }
    }
    for (const [year, groups] of [[3,workshops.three],[5,workshops.five]]) {
      for (const [group, plan, tasks] of groups) {
        for (const [title,prompt] of tasks) {
          const creative = /poetry|craft/i.test(group);
          const goal = creative ? 'Choose a length that fits your form.' :
            year===3 ? 'Try 80–150 words.' : 'Try 180–300 words.';
          const check = year===3
            ? ['Answer the prompt','Use details that help your reader','Check capitals and punctuation']
            : ['Match your voice to the audience','Connect ideas across the piece','Replace vague expressions','Check punctuation and spelling'];
          DATA.writing[year].push({group, t:group, title, prompt, plan, check, goal});
        }
      }
    }
  };
})();
