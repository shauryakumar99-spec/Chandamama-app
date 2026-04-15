// ═══════════════════════════════════════════
// STORY DATA
// ═══════════════════════════════════════════
const STORIES = [
  {
    id:'hanuman', emoji:'🐒', age:'5-8', cat:'epic', mood:'exciting', moodClass:'m-e',
    title:'Hanuman and the Sun', desc:'The mighty devotee who swallowed the sun as a fruit.',
    source:'Ramayana', durationLabel:'~4 min', teaches:'Devotion & Courage', cover:"assets/images/hanuman.jpg",
    coverGrad:'linear-gradient(135deg,#2d1b4e,#8B2FC9)',
    wonder:['What makes Hanuman so special despite his mischief?','How does devotion give us strength?'],
    content:[
      {
        title:'The Curious Morning',
        text:`Long ago, in the forest kingdom of the vanaras, there lived a young monkey child named Hanuman. His mother Anjana called him her little storm, for he never sat still. From the treetops to the riverbanks, from the mountain peaks to the valley floors, Hanuman leaped and somersaulted with a joy that seemed to have no beginning and no end.

One golden morning, the infant Hanuman awoke before the sun itself. He stretched his tiny arms, yawned wide enough to swallow a mango whole, and peered up at the horizon. There, just cresting the edge of the world, glowed a great burning orb of deep orange and crimson.

"A ripe fruit!" thought little Hanuman, his eyes wide with wonder. "The most magnificent fruit I have ever seen!"

Without a moment's hesitation — for Hanuman never hesitated when his heart spoke — he flexed his tiny legs and leaped. Up, up, up into the sky he soared, the wind rushing through his fur, the clouds parting in surprise before him.

Surya, the sun god, saw the little monkey boy hurtling toward him and felt a warmth in his chest that had nothing to do with his own fire. "What a fearless little soul," Surya thought, raising golden hands to slow the child gently.

But brave little Hanuman was not to be stopped so easily.`
      },
      {
        title:'The Gift of the Wind',
        text:`Indra, the king of the gods, saw the commotion from his celestial palace. A small monkey child was reaching for the sun! He sent his thunderbolt streaking through the sky. It struck Hanuman's chin and sent him tumbling down, down, down to the earth below.

Vayu, the wind god — Hanuman's divine father — caught his child before he could be hurt. But his heart burned with grief and fury. "If my son is harmed," Vayu declared, withdrawing his breath from all the worlds, "then let everything stand still."

And indeed, everything did. The trees stopped swaying. The rivers paused mid-ripple. Every living creature gasped for the breath that would not come.

Brahma, the creator, hurried to soothe the wind god. Indra looked upon the brave child and was filled with admiration. "This boy shall be invincible," Indra declared. "My thunderbolt struck his chin — so let that chin be strong as iron forever."

Surya himself came and blessed the child. "I shall give him one-hundredth of my brilliance, and one day he shall learn from me as my student."

Vayu breathed again, and the world exhaled with relief. Little Hanuman woke, touched the chin that had been struck by lightning, and grinned his wide, wonderful grin. He had reached for the sun — and the sun had given him its blessing.`
      }
    ]
  },
  {
    id:'krishna', emoji:'🦚', age:'2-5', cat:'epic', mood:'calming', moodClass:'m-c',
    title:'Krishna and the Butter Thief', desc:'The beloved blue god and his most mischievous moonlit adventure.',
    source:'Bhagavatam', durationLabel:'~3 min', teaches:'Joy & Innocence', cover:"assets/images/krishna.jpg",
    coverGrad:'linear-gradient(135deg,#0d2f5e,#1a6bb5)',
    wonder:['Why do you think Krishna always smiled even when caught?','What is your favourite food that you love to sneak?'],
    content:[
      {
        title:'The Moonlit Kitchen',
        text:`In the village of Vrindavan, nestled in the curve of the Yamuna river, the moonlight fell like silver silk every night. The cows slept peacefully, the jasmine breathed its sweet breath into the air, and all the gopas and gopis of the village were tucked into their beds.

All, that is, except one small blue boy named Krishna.

Krishna lay in his cradle, listening to the sound of his mother Yashoda's gentle snoring in the next room. His eyes, which were the colour of the evening sky just before the first star appears, sparkled with mischief. His small lips curled into a smile that could melt the heart of the sternest elephant.

"Makhan," he whispered to himself. Butter. The most golden, most creamy, most delicious butter in all three worlds, that his mother hung in clay pots from the ceiling so he could not reach it.

But Krishna was not discouraged by ceilings.

He rolled out of his cradle without making a sound. On the tips of his little blue feet, he padded to the kitchen, his peacock feather gleaming softly in the moonlight. He tilted his head and regarded the hanging pots thoughtfully. Then he called softly to his band of friends — the monkeys of the forest who always came when Krishna called.`
      },
      {
        title:'Caught by Love',
        text:`The monkeys arrived on silent paws, their eyes shining. Together they made a tower — one monkey climbed upon another's shoulders, and Krishna, nimble as moonlight on water, climbed to the very top. He reached up and broke the pot with one delicate tap.

The butter fell in great golden cascades, and Krishna laughed softly as he caught it in his palms, feeding some to himself, some to his monkey friends, and some to the calves who had gathered quietly at the kitchen door.

Then a lamp flickered on.

Yashoda stood in the doorway, her face trying very hard to be stern. Butter was in Krishna's hair, on his cheeks, on his dimpled chin. The monkeys scattered into the shadows. The calves pretended they had always been sleeping.

"Krishna," said Yashoda. But she could not finish the sentence, because her little son turned to her with those eyes — those deep, fathomless eyes that held all the stars of the universe — and smiled at her.

It was not a sorry smile. It was the smile of pure, complete joy. The smile of one who is utterly and absolutely at home in the world.

Yashoda felt her pretend-sternness melt like butter in summer. She crossed the kitchen, gathered her blue boy into her arms, and held him close. He smelled of milk and moonlight and something she could not name — something vast and ancient and infinitely tender.

"Come," she whispered. "To bed, little thief."

And Krishna went, still smiling, as the whole village dreamed peacefully around them.`
      }
    ]
  },
  {
    id:'birbal', emoji:'👑', age:'8-10', cat:'wisdom', mood:'funny', moodClass:'m-f',
    title:"Birbal's Khichdi", desc:'A clever minister proves a simple but brilliant point to his emperor.',
    source:'Akbar-Birbal', durationLabel:'~4 min', teaches:'Wit & Lateral Thinking', cover:"assets/images/birbal.jpg",
    coverGrad:'linear-gradient(135deg,#3d1a02,#C9983A)',
    wonder:['Can you think of another clever answer Birbal could have given?','When have you solved a problem by thinking differently?'],
    content:[
      {
        title:'The Emperor\'s Wager',
        text:`Emperor Akbar was known throughout his vast empire for two things: his love of justice, and his love of testing people. He particularly loved testing Birbal, his most trusted and brilliantly witty minister.

One bitter winter morning, the emperor stood at the window of his palace, watching the Yamuna river below. It was so cold that ice crystals floated at the river's edges and the palace guards stamped their feet and blew into their hands to keep warm.

"Birbal," said Akbar, his eyes glinting with the particular gleam that meant he had a new scheme, "I wonder if any man could stand in the river through this entire night without feeling cold."

"With respect, Jahangir," said Birbal carefully, "a man who needed to do so, for a great reward, might manage it."

Akbar smiled. "Very well. Let it be announced: any man who can stand in the Yamuna from sunset to sunrise, in water up to his neck, shall receive one thousand gold coins and land enough for his whole family."

A poor man from the poorest part of the city heard the announcement and came forward. His name was Ramu, and he had six children and a leaking roof, and one thousand gold coins seemed like all the gold in the world.

That night, Ramu stood in the freezing river, shivering so hard his teeth clattered like small bells. He endured the long darkness by watching, far across the bank, a lamp in a distant window.`
      },
      {
        title:'The Pot of Khichdi',
        text:`By sunrise, Ramu had done it. Cold to his very bones, shaking like a leaf in a storm, he climbed out of the river and came before the emperor.

But the emperor's ministers had investigated. "Your Majesty," one of them said, "this man cheated. There was a lamp burning on the far riverbank all night. He warmed himself by looking at it!"

Akbar frowned. "Is this true?" Ramu hung his head. "There was a lamp, Your Majesty, but it was far across the river. It gave no heat. I only looked at it to keep my spirits up."

But the emperor, in a moment of stubbornness, ruled against Ramu. No gold coins. The poor man trudged home in defeat.

Birbal said nothing. But the next day, the emperor sent for him and was told: "Birbal is cooking. He asks that Your Majesty wait."

Curious, Akbar went to find Birbal. In the courtyard, Birbal had lit a small fire and hung a pot of khichdi — rice and lentils — from a rope attached to a branch ten feet above the fire.

"Birbal," said the emperor, baffled, "your pot is ten feet above the flame. The khichdi will never cook."

"But Your Majesty," said Birbal, turning with a smile as bright as the sun, "if a lamp far across the river can warm a man enough to cheat him of his reward — surely a fire ten feet below a pot is warm enough to cook khichdi?"

There was a long, perfect silence.

Then Akbar laughed — the big, rolling laugh of a man who has been outmanoeuvred by someone he loves. He sent for Ramu that very afternoon, gave him the thousand gold coins, and added a warm shawl for good measure.

And Birbal ate his khichdi — which eventually did cook, after a fashion — with great satisfaction.`
      }
    ]
  },
  {
    id:'tenali', emoji:'🎭', age:'8-10', cat:'folk', mood:'funny', moodClass:'m-f',
    title:'Tenali Rama and the Thieves', desc:'How a quick-witted poet outwitted a gang of clever robbers.',
    source:'Tenali Rama', durationLabel:'~3 min', teaches:'Quick Thinking & Courage', cover:"assets/images/tenali.jpg",
    coverGrad:'linear-gradient(135deg,#1a3a1a,#2d8a3e)',
    wonder:['What would you have done if you were Tenali Rama?','How can humour be a kind of bravery?'],
    content:[
      {
        title:'A Dark and Stormy Night',
        text:`Tenali Rama, court jester and poet of the great Vijayanagara emperor Krishnadevaraya, was a man whose mind worked faster than most people's feet. He had outwitted courtiers, confounded astrologers, and once convinced the emperor's entire royal elephant corps that they were afraid of mice — just to settle a philosophical argument.

But on this particular night, Tenali Rama faced a new challenge: thieves.

A group of seven robbers had been watching his house for a week. They knew he had recently received a large reward from the emperor. They waited for a dark, rainy night — the kind of night that swallows sound and hides footprints — and they crept to his door.

Now, Tenali Rama's wife had heard them coming. With the particular intuition of a woman who has lived with a prankster for twenty years, she shook her husband awake. "Tenali! Thieves!"

Tenali Rama did not reach for a weapon. He sat up in bed and smiled — the slow, satisfied smile of a man who has just been handed an opportunity.

"Wife," he said in a loud, clear voice — loud enough to carry right through the thin walls — "I have been worried about our valuables. Tonight, let us put all our gold and jewellery into that large trunk and throw it down the well in the courtyard. It will be far safer there."`
      },
      {
        title:'The Well of Surprises',
        text:`Outside, the seven thieves looked at one another with delight. Down the well! How convenient! They would wait until the household slept again, then fish the trunk out at their leisure.

There was much thumping and grunting inside, and then a magnificent splash.

The thieves waited. One hour. Two. At last, when all was quiet, they crept to the well. The leader peered down. There was indeed something large at the bottom.

"We must empty this well to reach the trunk," he said. And so the seven thieves — all seven of them — began to haul water out of the well, bucket by bucket, in the pouring rain, all through the night.

By dawn, the well was dry, and they could see clearly that what lay at the bottom was not a trunk at all — it was a large round stone, wrapped in an old blanket.

But the well was empty! And Tenali Rama's garden was magnificently watered. Every plant stood tall and refreshed in the morning sun.

The thieves, soaked to the skin and exhausted, looked up to find Tenali Rama seated on his veranda, a cup of warm tea in his hand, watching them with enormous contentment.

"Thank you, friends," he called pleasantly. "I had been meaning to empty that well for the monsoon irrigation. You have saved me a great deal of trouble. My garden thanks you."

The thieves looked at one another. Then, one by one, they began to laugh — for there is a certain kind of person whose cleverness is so complete and so cheerful that even its victims cannot help but admire it.

They left the garden as the sun rose, wiser and considerably wetter, and never returned.`
      }
    ]
  },
  {
    id:'rabbit', emoji:'🐰', age:'2-5', cat:'folk', mood:'touching', moodClass:'m-t',
    title:'The Rabbit in the Moon', desc:'Why we see a rabbit\'s shadow in the face of the moon every night.',
    source:'Jataka Tales / Panchatantra', durationLabel:'~4 min', teaches:'Generosity & Selflessness', cover:"assets/images/rabbit.jpg",
    coverGrad:'linear-gradient(135deg,#1a1a3d,#5a4a9a)',
    wonder:['What would you give away if someone was very hungry?','Look at the moon tonight — can you see the rabbit?'],
    content:[
      {
        title:'Four Friends in the Forest',
        text:`In an ancient forest, in a time when animals still spoke with the voices of their hearts, there lived four friends: a monkey, an otter, a jackal, and a rabbit. They were the best of friends, different as four creatures can be, yet bound together by the same wish — to be good.

Each night, before sleeping, they would remind one another: "Let us be generous. Let us share what we have. Let us give to whoever is in need."

Now, Sakra — the great king of heaven — had heard of these four friends and their daily promise. "Words are easy," he thought, with the gentle scepticism of one who has seen many promises fade in the morning light. "Let me see if their deeds match their hearts."

He disguised himself as a hungry old man and came to the forest on the last day of the half-month, when the animals had fasted all day in observance of a holy day. His robe was thin. His belly was hollow. His eyes were kind but tired.

He came first to the otter, who had saved seven fish from the river that morning "for a time of need." The otter gave them all, gladly, without a second thought.

He came to the jackal, who had found a pot of sour milk and a lizard. The jackal gave both, humbly, bowing his head.

He came to the monkey, who shook the mango tree until ripe fruit fell in abundance and offered them all with both hands.

Then he came to the rabbit.`
      },
      {
        title:'The Greatest Gift',
        text:`The rabbit sat very still when the old man came. She looked at him with her clear, quiet eyes and her heart ached, for she was a rabbit — she ate only grass. She had no fish, no milk, no mangoes. She had only herself.

"Old man," said the rabbit, "I have nothing to give you but grass, and that is not fit for a person to eat. So I will give you the only thing I have that is worth giving."

She looked at the old man steadily. "Please gather wood and build a fire."

The old man — Sakra in disguise — felt something catch in his throat, but he said nothing. He gathered wood. He lit a fire. The flames rose orange and gold against the night sky.

The rabbit looked at the fire for a long moment. Then she looked at the old man. "When the flames are bright," she said quietly, "I will jump into them. Cook me, and be satisfied."

She had no hesitation. She felt no fear. She felt only the deep, clean satisfaction of a heart that had found the truest way to be good.

But before she could leap, Sakra revealed himself in his true form — blazing, glorious, his tears falling like silver rain. "Never shall this gift be forgotten," he said. And he took the gentle spirit of the rabbit and painted it on the face of the moon, where it has been since that night and shall remain as long as there are moons to shine.

And so tonight, when you look up at the moon — that pale, round, tender moon — you can see the rabbit still. Ears folded. Heart open. Ready, always, to give everything.`
      }
    ]
  },
  {
    id:'dhruva', emoji:'⭐', age:'5-8', cat:'epic', mood:'touching', moodClass:'m-t',
    title:'Dhruva and the North Star', desc:'A small child\'s devotion so pure it moved the gods themselves.',
    source:'Vishnu Purana', durationLabel:'~4 min', teaches:'Perseverance & Faith', cover:"assets/images/dhruva.jpg",
    coverGrad:'linear-gradient(135deg,#0a0a2e,#1a3a8a)',
    wonder:['Have you ever wanted something so much that you worked very hard for it?','Find the North Star tonight — it never moves. That is Dhruva.'],
    content:[
      {
        title:'The Child Who Was Sent Away',
        text:`Long ago, in a kingdom draped in silk and scented with sandalwood, lived a king named Uttanapada. He had two wives — Suniti, whose heart was as wide as the sky, and Suruchi, whose heart was rather smaller. He had two sons — Dhruva, Suniti's child, and Uttama, Suruchi's boy.

One afternoon, five-year-old Dhruva came running into the throne room, arms outstretched, wanting to climb into his father's lap. But Suruchi, his stepmother, caught him by the arm.

"This lap," she said coldly, "is not for you. If you wish to sit beside the king, you must be born from me in your next life. For now — go."

The king sat still. He said nothing.

Dhruva felt the words like stones in his chest. He went to his mother Suniti, his face tight with the particular hurt of a child who has been made to feel small.

Suniti held him close and dried his eyes with the end of her sari. "My love," she said gently, "I cannot give you what the heart of a king gives. But there is one whose lap is open to all. Go to Lord Vishnu. He turns no child away."

Five-year-old Dhruva looked up at her. His eyes had stopped crying. Something had settled in them — something calm and clear and very determined.

"Then I will go," he said.`
      },
      {
        title:'The Star That Never Moves',
        text:`And he did. He walked into the forest alone, five years old and barefoot. The sages found him and tried to turn him back. "Child," they said, "this path is for those who have lived many lives of practice. You are too young."

But Dhruva only asked them, simply and without pride: "Then please tell me how to begin."

Moved by something in his eyes, they taught him. He meditated. He sat still when other children would have run. He ate leaves and drank only water. He breathed slowly and thought only of that one name, that one form, that one light.

The earth felt his devotion and trembled.
The seas felt it and stilled.
The gods felt it and were astonished.

And Vishnu came.

He appeared before the small boy in the forest, golden-dark and kind, with eyes that held all the worlds in them.

"Ask," said Vishnu.

Dhruva had practised this moment for a long time. He had thought of what he would say. He would ask for his father's love, for his proper place in the kingdom, for every thing he had wanted.

But when he stood before that presence — that enormous, gentle, all-knowing presence — all those wishes dissolved like morning mist.

"I have found what I was looking for," Dhruva said quietly. "I needed nothing else."

Vishnu smiled — a smile so vast it held in it every parent's face, every morning light. "Even so," he said, "your devotion shall not be forgotten." He raised one hand, and placed Dhruva like a jewel at the crown of the sky — the star that does not move, around which all the other stars revolve.

And there Dhruva sits to this night — the North Star, the still point, the child who wanted only to be loved and discovered that love had been inside him all along.`
      }
    ]
    },
  {
    id:'ganeshafruit', emoji:'🐘', age:'2-5', cat:'epic', mood:'calming', moodClass:'m-c',
    title:'Ganesha and the Fruit of Wisdom', desc:'A quiet race teaches that love and wisdom matter more than speed.',
    source:'Puranic Tradition', durationLabel:'~4–5 min', teaches:'Wisdom & Love', cover:"assets/images/ganeshafruit.jpg",
    coverGrad:'linear-gradient(135deg,#7a3b02,#d48b2f)',
    wonder:['Why did Ganesha choose a different path from Kartikeya?','Can love sometimes be wiser than speed?'],
    content:[
      {
        title:'Ganesha and the Fruit of Wisdom',
        text:`One bright morning on Mount Kailasa, the home of Shiva and Parvati was filled with a soft golden glow. The sky was clear, the air smelled of wild flowers, and a gentle peace rested over everything. On that day, Parvati held in her hands a most unusual fruit. It shone like polished gold, and its fragrance was so sweet that even the breeze seemed to slow down around it.

Ganesha and his brother Kartikeya saw it at once.

Kartikeya, tall and radiant, stepped closer with curiosity. Ganesha, with his round belly, kind eyes, and calm smile, looked at it quietly and thoughtfully.

Parvati said, "This is no ordinary fruit. It is the fruit of wisdom. It cannot be shared. It must be given to the one who proves himself most worthy."

At once, both brothers stood straighter.

Shiva smiled, and with the playful seriousness that only he possessed, he said, "Then let there be a challenge. Whoever circles the whole world and returns first shall receive the fruit."

Kartikeya did not wait another moment. He bowed quickly, leapt onto his magnificent peacock, and flew into the sky. The peacock's feathers flashed blue and green in the sunlight as he soared over mountains, rivers, forests, and kingdoms.

Everyone turned to look at Ganesha.

But Ganesha did not rush.

He did not run for a mount, nor did he look worried that his brother had already vanished into the horizon. Instead, he stood quietly, his trunk curling gently, his eyes resting on Shiva and Parvati.

The attendants nearby whispered among themselves. Surely Kartikeya would win. He was fast, brave, and already halfway into the world.

Still Ganesha remained calm.

Then, very slowly, he folded his hands before his parents. He bowed his head with deep respect. And to the surprise of everyone watching, he began to walk in a careful circle around Shiva and Parvati.

Once.

Twice.

Three times.

When he finished, he stood before them with a peaceful smile.

Shiva asked, "Ganesha, why have you not gone around the world?"

Ganesha replied in a gentle voice, "For some, the world is mountains and oceans and distant lands. But for me, my mother and father are the whole world. In you are love, strength, knowledge, patience, and all that is worth knowing. To walk around you with devotion is to circle everything that truly matters."

For a moment, nothing moved.

Even the wind seemed to pause.

Parvati's eyes softened with pride, and Shiva's face broke into a quiet smile. They saw not only Ganesha's cleverness, but also his heart. He had not chosen the fastest answer. He had chosen the deepest one.

Just then Kartikeya returned, his peacock breathing hard from the long flight around the earth. He had crossed snowy peaks, wide deserts, deep forests, and shining seas. He arrived ready to claim his prize.

But when he heard what Ganesha had said, the fire of competition in him slowly turned into admiration. He looked at his brother, and then at his parents, and he understood. There are journeys of the feet, and there are journeys of the heart. Both are great. But sometimes the heart reaches truth first.

So the fruit of wisdom was placed into Ganesha's hands.

And from that day on, all who remembered the story learned the same gentle lesson: wisdom is not always found in speed, noise, or rushing ahead. Sometimes it is found in stillness. Sometimes it is found in love. And sometimes the one who seems to move the slowest sees the deepest truth of all.`
      }
    ]
  },
  {
    id:'lionrabbit', emoji:'🦁', age:'2-5', cat:'folk', mood:'funny', moodClass:'m-f',
    title:'The Lion and the Clever Rabbit', desc:'A tiny rabbit saves the forest by using his mind instead of strength.',
    source:'Panchatantra', durationLabel:'~4–5 min', teaches:'Intelligence over Strength', cover:"assets/images/lionrabbit.jpg",
    coverGrad:'linear-gradient(135deg,#5a3300,#c08a2e)',
    wonder:['How can someone small defeat someone strong?','Have you ever solved a problem just by thinking carefully?'],
    content:[
      {
        title:'The Lion and the Clever Rabbit',
        text:`In a great green forest, where parrots flashed through the trees and little streams sang over smooth stones, there lived a lion so powerful that every creature feared him. His roar shook the leaves. His paws struck the ground like thunder. And when he was hungry, he hunted without mercy.

The deer were frightened. The boars hid among the reeds. Even the monkeys, who were usually noisy and bold, fell silent when they heard him coming.

At last, the animals gathered together beneath a giant banyan tree. They were tired of living in fear.

A wise old deer said, "If this goes on, none of us will survive. We must find a way to stop the lion from hunting all day."

So they went to the lion and bowed before him.

One trembling animal said, "Mighty king of the forest, why should you trouble yourself by hunting every day? We will send one animal to you each day. You may eat without effort, and the rest of us may live without panic."

The lion thought this was an excellent idea. It pleased his pride as much as his hunger. He flicked his tail and said, "Very well. But if my meal is ever late, I will hunt as I please and punish the whole forest."

From that day on, one animal was sent every morning.

And then, one morning, it was the turn of a rabbit.

The other animals looked at the little rabbit with sorrow. He was so small, so soft, and so gentle that it seemed terribly unfair. But the rabbit did not cry. He lowered his ears, thought for a while, and then began hopping toward the lion's cave very, very slowly.

He stopped in patches of sunlight. He paused beside flowers. He even sat quietly near a stone for a little while, as though he had nowhere urgent to be.

By the time he finally arrived, the sun was already climbing high.

The lion was furious.

He sprang to his feet and roared, "Why are you late? And why have they sent only one tiny rabbit to satisfy me?"

The rabbit bowed low and said in a trembling voice, "Forgive me, my lord. I was not alone. Four other rabbits were coming with me so that your meal would be worthy of you. But on the way, another lion attacked us."

The lion's eyes blazed. "Another lion? In my forest?"

"Yes, my lord," said the rabbit. "He said this forest belongs to him. He seized the other rabbits and declared that you were weak and unfit to rule."

Now the lion was so angry that his mane seemed to burn around his face. "Take me to him at once!" he thundered.

The rabbit bowed again and began to lead the lion through the forest. He took him over roots, around thick bushes, and down a narrow path until they reached an old stone well, deep and still.

The rabbit stopped and whispered, "He lives down there, my lord. He hid when he heard you coming."

The lion stomped to the edge of the well and peered down.

In the water below he saw a lion staring back.

Its mane was wild. Its face was fierce. Its eyes were full of challenge.

The lion roared in rage.

From the bottom of the well, the reflected lion roared back.

That was enough.

With a furious leap, the lion sprang into the well to attack his rival.

There was a huge splash.

And then silence.

The rabbit stepped back, shook a few drops of water from his whiskers, and looked down with a calm little smile. The cruel lion was gone.

He hopped back through the forest, and when the animals saw him returning alone, they gathered around in amazement. The rabbit told them what had happened, and for the first time in a very long while, the forest rang not with fear, but with joy.

The birds sang louder. The monkeys danced in the branches. The deer ran freely through the meadows. And everyone remembered that day with gratitude.

For the rabbit had shown them something wonderful: strength may be loud, but wisdom can be stronger still. And even the smallest voice, if guided by courage and clever thought, can change the fate of an entire forest.`
      }
    ]
  },
  {
    id:'ganeshawrites', emoji:'🪶', age:'5-8', cat:'epic', mood:'calming', moodClass:'m-c',
    title:'Ganesha Writes the Mahabharata', desc:'A great story is preserved when wisdom, patience, and devotion work together.',
    source:'Mahabharata Tradition', durationLabel:'~4–5 min', teaches:'Focus & Perseverance', cover:"assets/images/ganeshawrites.jpg",
    coverGrad:'linear-gradient(135deg,#40210f,#b27a3d)',
    wonder:['Why did both Vyasa and Ganesha need patience for this work?','Can something great be created without focus?'],
    content:[
      {
        title:'Ganesha Writes the Mahabharata',
        text:`Long ago, the sage Vyasa held within his mind a story so vast that it seemed to contain the whole of life itself. It held kings and queens, brothers and rivals, vows and battles, forests and palaces, grief and courage, loss and wisdom. It was the Mahabharata — a story not meant for one age alone, but for generations yet to come.

Vyasa knew that such a story could not simply be spoken and forgotten like a passing conversation carried away by the wind. It had to be written down, carefully and faithfully, so that its truth would remain alive in the world.

But that was not a small task.

Who could possibly listen to such a mighty story without losing focus? Who could understand every verse, every meaning, every hidden layer? Who had both intelligence and endurance?

There was only one being Vyasa trusted for such sacred work.

So he went to Ganesha.

He found Ganesha seated in quiet peace, serene as a still lake, his eyes full of deep understanding. Vyasa bowed and said, "Lord Ganesha, I carry within me a great story, one that must be preserved for the good of the world. I ask you to write it as I speak."

Ganesha listened silently. Then he smiled and said, "I will do it, but only on one condition: once you begin, you must not stop. If I am to write, your words must flow without pause."

Vyasa, who was wise in his own right, understood at once that this was not only a condition, but also a test of discipline. Still, he was not troubled. He replied, "I agree. But you too must accept one condition: you must never write a verse unless you fully understand it."

Ganesha's eyes brightened. He knew a worthy challenge when he heard one.

So the work began.

Vyasa sat in meditation, and from the stillness of his heart came verse after verse, rich and flowing, like a river too ancient to run dry. Ganesha listened and wrote. His hand moved with remarkable steadiness. Not a word was wasted. Not a syllable was misplaced.

Hours passed.

Then days.

The story grew and grew — the birth of princes, the lessons of sages, the silence of forests, the blowing of conches, the trembling before war, and the search for dharma in a world filled with difficult choices.

Then suddenly, in the midst of that sacred labour, Ganesha's writing instrument broke.

For the briefest instant, the possibility of interruption stood before them.

But Ganesha did not allow the great work to stop.

Without hesitation, and with complete devotion to the task, he broke off one of his own tusks and used it as a pen.

And so the writing continued.

Vyasa saw this and understood the depth of Ganesha's commitment. This was no ordinary act. Ganesha was showing that true dedication sometimes asks us to give part of ourselves for something greater.

From time to time, when Vyasa needed a moment to gather the next great wave of verses in his mind, he spoke a line of such depth and layered meaning that even Ganesha paused to reflect before writing it down. In this way, the two worked together perfectly — one speaking from immeasurable wisdom, the other writing with immeasurable focus.

At last, the Mahabharata was complete.

The air itself seemed fuller, as though the world now held a treasure it had not possessed before.

And that is why, whenever people remember the Mahabharata, they also remember Ganesha. Not only as the remover of obstacles, but as the patient listener, the tireless scribe, and the one who valued sacred knowledge so deeply that he would not let it be lost.

His broken tusk became a sign not of loss, but of purpose.

And the story he helped preserve continues to guide hearts even today — reminding us that great things are born when wisdom, devotion, patience, and perseverance sit together in the same quiet room.`
      }
    ]
  },
  {
    id:'monkeycrocodile', emoji:'🐒', age:'5-8', cat:'folk', mood:'exciting', moodClass:'m-e',
    title:'The Monkey and the Crocodile', desc:'A cheerful monkey escapes danger with calm thinking and a clever tongue.',
    source:'Panchatantra / Jataka Tradition', durationLabel:'~4–5 min', teaches:'Presence of Mind & Cleverness', cover:"assets/images/monkeycrocodile.jpg",
    coverGrad:'linear-gradient(135deg,#214d2d,#4aa36a)',
    wonder:['What would you do if someone tricked you in the middle of a journey?','Why is a calm mind so useful in danger?'],
    content:[
      {
        title:'The Monkey and the Crocodile',
        text:`Beside a wide and gently moving river stood a tall jamun tree, thick with leaves and heavy with sweet purple fruit. High among its branches lived a monkey who was cheerful, lively, and fond of singing little songs to himself in the afternoon sun.

He loved his tree. It gave him shade, fruit, and a view of the shining river below. He would sit on its branches, swinging his tail, eating jamuns one by one and tossing the seeds into the water with great satisfaction.

One day a crocodile came to the riverbank and rested beneath the tree. He looked tired from the long current and the heat of the day.

The monkey peered down and said kindly, "You look weary, friend. Would you like some fruit?"

Without waiting for an answer, he plucked several ripe jamuns and dropped them down.

The crocodile ate them and was delighted. They were sweet, cool, and far better than anything he had tasted in days.

The next day he returned.

And the day after that.

Soon the two became friends. Every afternoon they talked beside the river. The monkey spoke of clouds, birds, and fruit. The crocodile spoke of currents, reeds, and the deep green silence beneath the water. Their friendship was unusual, but it was real.

Sometimes the monkey sent extra fruit for the crocodile’s wife.

At first she was pleased. But after tasting the jamuns again and again, a greedy thought entered her mind. She said to her husband, "If the fruit this monkey eats is so sweet, then surely his heart must be sweeter still. Bring me his heart."

The crocodile was horrified. "He is my friend," he said.

But his wife would not let the matter rest. She complained. She argued. She pretended to be ill from longing. Day after day she repeated her demand until the crocodile's mind became clouded with sadness and confusion.

At last, with a heavy heart, he agreed to lure the monkey to his home.

The next morning he came to the tree and said in as cheerful a voice as he could manage, "Friend, my wife is upset with me. She says you give us fruit every day, yet you have never visited our home. Please come with me today. She wishes to welcome you properly."

The monkey had never crossed the river before. But he was innocent and trusting. "How shall I come?" he asked.

"Sit on my back," said the crocodile. "I will carry you."

So the monkey climbed down, settled onto the crocodile's broad back, and together they moved into the river. The water rose around them, cool and glimmering. The monkey looked with wonder at the sky reflected in the water and the fish darting below.

But when they had reached the deepest part of the river, the crocodile slowed down.

His heart was too burdened with guilt to remain silent any longer.

In a low voice he said, "Friend, forgive me. My wife wants to eat your heart."

For a moment the monkey felt cold all over. The river seemed wider, deeper, and far more dangerous than before.

But only for a moment.

Then his mind became clear.

He did not shout. He did not weep. He did not accuse.

Instead he said in a calm, almost puzzled tone, "Why did you not tell me this earlier? I left my heart hanging on the jamun tree."

The crocodile blinked. "You left it in the tree?"

"Of course," said the monkey. "We monkeys do not carry our hearts around while leaping from branch to branch. It would be far too inconvenient. Take me back, and I will bring it for your wife."

The crocodile, foolish and eager, believed him at once.

He turned around and swam back toward the bank.

The moment they reached the tree, the monkey sprang upward with all his strength, climbed to a high branch, and looked down from a place of safety.

Only then did he speak sharply.

"My friend," he said, "no creature leaves his heart in a tree. You tried to betray me, but in doing so you forgot to use your own."

The crocodile hung his head in shame. He had nearly lost a true friend for the sake of a foolish demand.

The monkey, still trembling a little from what had happened, sat among the leaves and looked out over the river. He felt grateful — not only for the tree that had sheltered him, but for the quick, calm thought that had saved his life.

And so the story was remembered for many years after: when danger rises suddenly, a frightened mind may fail, but a steady mind can open the door to escape. Cleverness, when joined with calm, can carry us safely across even the deepest waters.`
      }
    ]
  },
  {
    id:'sudama', emoji:'🤝', age:'5-8', cat:'epic', mood:'touching', moodClass:'m-t',
    title:'Sudama and Krishna', desc:'A poor friend arrives with a tiny gift and discovers the greatness of true love.',
    source:'Bhagavata Tradition', durationLabel:'~4–5 min', teaches:'Friendship & Humility', cover:"assets/images/sudama.jpg",
    coverGrad:'linear-gradient(135deg,#244a6a,#7fb2d9)',
    wonder:['Why did Krishna value Sudama’s small gift so deeply?','Can a tiny gift hold great love?'],
    content:[
      {
        title:'Sudama and Krishna',
        text:`Sudama was a gentle man with a quiet face and a humble life. His clothes were old, his hut was simple, and often there was very little food in the house. Yet though he possessed little in the world, he carried within him one beautiful treasure: the memory of his childhood friendship with Krishna.

Long ago, when they were boys, they had studied together, laughed together, and shared their days in innocence. Time had passed, and their lives had become very different. Krishna was now a great king, loved by all, living in splendour. Sudama remained poor, unknown, and unnoticed by the world.

One day, when hunger sat heavily in their home, Sudama’s wife said softly, "Why do you not go and visit Krishna? He is your friend. Not a king first — your friend first."

Sudama lowered his eyes. He did not wish to seek help. His heart was too modest for that. "How can I go before him empty-handed?" he asked.

They searched the house and found only a tiny amount of beaten rice — plain, simple, and hardly worthy of a royal palace. Still, Sudama’s wife wrapped it carefully in a small cloth bundle and placed it in his hands.

"Take this with love," she said.

So Sudama began his journey.

He walked many miles beneath the open sky. Dust clung to his feet. The road was long. Sometimes he thought of turning back. What if Krishna no longer remembered him? What if palace guards laughed at him? What if friendship could not survive such a great distance in fortune and place?

But memory kept carrying him forward.

At last, Sudama reached the shining city where Krishna lived. The palaces gleamed. The halls were wide and beautiful. Everywhere there was richness, order, and splendour. Sudama stood at the entrance feeling smaller than ever. His clothes were worn. His hands were empty except for the little cloth bundle hidden close to his chest.

Then something wonderful happened.

Krishna saw him.

And the moment Krishna recognised his old friend, all the grandeur of the palace seemed to disappear before the joy on his face. He rose at once and hurried forward. Not with the measured dignity of a king, but with the gladness of a friend who has suddenly found someone precious.

He embraced Sudama tightly.

He seated him with honour. He washed his feet. He spoke to him tenderly, as though no time had passed at all.

Everyone in the palace watched in amazement. Who was this poor man, that Krishna himself should welcome him with such love?

Sudama could hardly speak. He had come carrying embarrassment in his heart, and now that embarrassment was melting away. Krishna was not looking at his torn clothes or thin face. He was looking only at him.

Then Krishna noticed the little bundle Sudama was trying to hide.

"What have you brought for me?" Krishna asked with delight.

Sudama felt shy. "It is nothing," he murmured.

But Krishna gently took the bundle and opened it. Inside was the beaten rice — dry, simple, and modest.

Krishna’s eyes shone.

"A gift from my friend," he said.

And he ate it with such happiness that it seemed to Sudama as though the heavens themselves had accepted the offering.

Sudama forgot all the reasons he had come. He forgot to ask for help. He forgot his hunger, his poverty, and all his worries. In Krishna’s presence, he felt rich in a way he had never felt before.

The next morning he took leave of Krishna and began walking home. He had received no bag of gold, no loud promise, no grand display. Yet his heart was strangely light.

When he reached his village, he stopped in amazement.

Where his poor little hut had once stood, there was now beauty, abundance, and peace. His family was safe. Their needs had been met. Blessings surrounded them like sunlight after rain.

Then Sudama understood.

Krishna had seen everything without being asked.

He had received a tiny gift as though it were priceless, because it had been given with sincerity and love.

And so this story has been told for generations, not simply as a tale of poverty and wealth, but as a tale of friendship that never forgets, humility that never demands, and love that understands without words.

For in the eyes of true affection, no gift is small, no friend is forgotten, and no loving heart ever comes empty-handed.`
      }
        ]
  }
];
const STORY_I18N = {
  hi: {
    hanuman: {
      title: 'हनुमान और सूरज',
      desc: 'वह नन्हा भक्त जिसने सूरज को एक फल समझ लिया।',
      source: 'रामायण',
      durationLabel: '~4 मिनट',
      teaches: 'भक्ति और साहस',
      wonder: [
        'हनुमान शरारती होने के बावजूद इतने विशेष क्यों हैं?',
        'भक्ति हमें शक्ति कैसे देती है?'
      ],
      content: [
        {
          title: 'जिज्ञासु सुबह',
          text: `बहुत समय पहले वानरों के वन-राज्य में हनुमान नाम का एक नन्हा बालक रहता था। उसकी माँ अंजना उसे अपना छोटा-सा तूफ़ान कहती थीं, क्योंकि वह कभी एक जगह टिककर नहीं बैठता था। पेड़ों की चोटियों से लेकर नदी के किनारों तक, पहाड़ों की ऊँचाइयों से लेकर घाटियों की गहराइयों तक, हनुमान कूदते-फाँदते ऐसे फिरता था मानो उसके भीतर आनंद की कोई अंतहीन धारा बह रही हो।

एक सुनहरी सुबह, नन्हा हनुमान सूरज निकलने से भी पहले जाग गया। उसने अपनी छोटी बाँहें फैलाईं, एक लंबी जम्हाई ली और क्षितिज की ओर देखा। वहाँ, दुनिया के किनारे से ऊपर उठता हुआ, गहरे नारंगी और लाल रंग का एक चमकता हुआ गोल सूरज दिखाई दे रहा था।

"अरे, यह तो एक पका हुआ फल है!" हनुमान ने आश्चर्य से आँखें फैलाते हुए सोचा। "इतना सुंदर फल मैंने कभी नहीं देखा!"

फिर क्या था — हनुमान तो वही करता था जो उसका मन कहता था। उसने अपने छोटे पैरों में बल भरा और एक लंबी छलाँग लगा दी। वह ऊपर, और ऊपर, और ऊपर आसमान में उड़ता चला गया। हवा उसके चारों ओर गूँज रही थी और बादल आश्चर्य से उसके लिए रास्ता छोड़ते जा रहे थे।

सूर्यदेव ने उस नन्हे वानर बालक को अपनी ओर आते देखा। उनके हृदय में एक ऐसी गर्माहट उठी जो उनके अपने तेज से भी अलग थी। उन्होंने सोचा, "क्या ही निडर बालक है!" और वे उसे धीरे से रोकने के लिए अपने सुनहरे हाथ फैलाने लगे।

पर साहसी हनुमान इतनी आसानी से रुकने वाले कहाँ थे।`
        },
        {
          title: 'वायु का वरदान',
          text: `देवताओं के राजा इंद्र ने अपने स्वर्गीय महल से यह हलचल देखी। एक नन्हा वानर बालक सूरज की ओर बढ़ रहा था! उन्होंने अपना वज्र आकाश में फेंका। वह हनुमान की ठोड़ी पर लगा और हनुमान नीचे, बहुत नीचे, धरती की ओर गिरने लगे।

वायु देव — जो हनुमान के दिव्य पिता थे — तुरंत अपने पुत्र को गिरने से पहले सँभाल लिया। लेकिन उनका हृदय शोक और क्रोध से भर उठा। उन्होंने कहा, "यदि मेरे पुत्र को चोट पहुँचाई गई है, तो मैं अपनी वायु संसार से वापस ले लेता हूँ। फिर सब कुछ ठहर जाए।"

और सचमुच सब कुछ ठहर गया। पेड़ हिलना बंद हो गए। नदियाँ जैसे बहते-बहते थम गईं। सभी जीव साँस के लिए तड़पने लगे।

तब ब्रह्मा जी वायु देव को शांत करने आए। इंद्र ने भी उस वीर बालक की ओर देखा और उनके मन में प्रशंसा भर गई। उन्होंने कहा, "यह बालक अजेय होगा। मेरे वज्र ने इसकी ठोड़ी को छुआ है, इसलिए इसकी ठोड़ी सदा लोहे जैसी मज़बूत रहेगी।"

सूर्यदेव भी वहाँ आए और बोले, "मैं इसे अपने तेज का एक अंश देता हूँ, और एक दिन यह मेरा शिष्य बनकर मुझसे सीखेगा।"

तब वायु फिर से बहने लगी और दुनिया ने राहत की साँस ली। नन्हा हनुमान जागा, अपनी ठोड़ी को छूकर मुस्कुराया — वही उसकी बड़ी, उजली, अद्भुत मुस्कान। उसने सूरज तक पहुँचने की कोशिश की थी, और सूरज ने उसे आशीर्वाद दिया था।`
        }
      ]
    },

    krishna: {
      title: 'कृष्ण और माखन चोर',
      desc: 'नटखट कृष्ण की चाँदनी रात वाली माखन-लीला।',
      source: 'भागवत',
      durationLabel: '~3 मिनट',
      teaches: 'आनंद और निष्कपटता',
      wonder: [
        'कृष्ण पकड़े जाने पर भी मुस्कुराते क्यों थे?',
        'तुम्हें कौन-सी चीज़ चुपके से खाना पसंद है?'
      ],
      content: [
        {
          title: 'चाँदनी वाली रसोई',
          text: `वृंदावन गाँव में, जहाँ यमुना नदी धीरे-धीरे मुड़ती हुई बहती थी, हर रात चाँदनी ऐसे उतरती थी मानो किसी ने चाँदी की रेशमी चादर बिछा दी हो। गायें शांति से सोती थीं, चमेली की खुशबू हवा में तैरती थी, और गाँव के सारे ग्वाले-गोपियाँ अपने-अपने घरों में नींद में डूबे रहते थे।

सब सोते थे — सिवाय एक छोटे-से नीले बालक के, जिसका नाम था कृष्ण।

कृष्ण अपनी पालने में लेटे हुए थे और अगले कमरे से आती माँ यशोदा की हल्की-सी खर्राटों जैसी साँसों की ध्वनि सुन रहे थे। उनकी आँखें, जो संध्या के आकाश जैसी गहरी थीं, शरारत से चमक रही थीं। उनके होंठों पर ऐसी मुस्कान थी जो सबसे कठोर हृदय को भी पिघला दे।

उन्होंने धीरे से खुद से कहा, "माखन।"

वही माखन — सबसे सुनहरा, सबसे मलाईदार, सबसे स्वादिष्ट माखन — जिसे माँ यशोदा मिट्टी के बर्तनों में भरकर छत से लटका देती थीं ताकि कृष्ण उस तक न पहुँच सकें।

लेकिन कृष्ण को छतों से कभी डर नहीं लगा।

वे बिना आवाज़ किए अपने पालने से उतर गए। अपने छोटे-छोटे नीले पैरों की नोक पर चलते हुए वे रसोई तक पहुँचे। उन्होंने सिर उठाकर ऊपर लटके बर्तनों को देखा और कुछ पल सोचते रहे। फिर उन्होंने धीरे से अपने मित्रों को पुकारा — वे जंगल के बंदर, जो कृष्ण की पुकार सुनते ही चले आते थे।`
        },
        {
          title: 'ममता की पकड़',
          text: `बंदर चुपचाप आ गए। उनकी आँखें चमक रही थीं। वे सब मिलकर एक मीनार की तरह खड़े हो गए — एक बंदर दूसरे के कंधों पर चढ़ा, और कृष्ण, जो पानी पर पड़ती चाँदनी की तरह हल्के और फुर्तीले थे, सबसे ऊपर जा पहुँचे। उन्होंने हाथ बढ़ाकर मिट्टी के बर्तन को एक हल्की-सी चोट मारी।

बर्तन टूट गया और माखन सुनहरी धाराओं की तरह नीचे गिरने लगा। कृष्ण धीमे से हँस पड़े। वे अपने हाथों से माखन पकड़-पकड़कर थोड़ा खुद खाने लगे, थोड़ा बंदरों को खिलाने लगे, और थोड़ा उन बछड़ों को देने लगे जो रसोई के दरवाज़े तक चुपचाप आ पहुँचे थे।

तभी एक दीपक जल उठा।

दरवाज़े पर माँ यशोदा खड़ी थीं। उनके चेहरे पर सख़्ती लाने की कोशिश तो थी, पर वह टिक नहीं पा रही थी। कृष्ण के बालों में माखन लगा था, गालों पर माखन था, उनकी ठुड्डी पर भी सफ़ेद-सफ़ेद माखन चमक रहा था। बंदर फुर्ती से अँधेरे में भाग गए। बछड़ों ने ऐसा दिखाया मानो वे तो हमेशा से सो रहे हों।

"कृष्ण..." यशोदा ने कहा। पर वे आगे कुछ बोल ही नहीं पाईं, क्योंकि उसी क्षण कृष्ण ने मुड़कर अपनी वही गहरी, अथाह आँखों से उन्हें देखा — उन आँखों में जैसे सारे तारे बसे हों — और मुस्कुरा दिए।

वह माफ़ी वाली मुस्कान नहीं थी। वह पूरी, निर्मल, खिली हुई खुशी की मुस्कान थी। ऐसी मुस्कान, जिसमें लगता था कि संसार में होना ही सबसे बड़ा आनंद है।

यशोदा की बनावटी नाराज़गी गर्मियों में पिघलते माखन की तरह पिघल गई। वे रसोई में आईं, अपने छोटे-से नीले बालक को बाँहों में उठा लिया और सीने से लगा लिया। उसमें दूध की खुशबू थी, चाँदनी की महक थी, और कुछ ऐसा भी था जिसे वे नाम नहीं दे सकती थीं — कुछ बहुत विशाल, बहुत प्राचीन, और बहुत कोमल।

उन्होंने फुसफुसाकर कहा, "चलो, मेरे नन्हे चोर, अब सोने चलें।"

और कृष्ण अब भी मुस्कुराते हुए उनके साथ चल पड़े, जबकि पूरा गाँव उनके चारों ओर शांति से सपनों में डूबा रहा।`
        }
      ]
    },

    birbal: {
      title: 'बीरबल की खिचड़ी',
      desc: 'एक चतुर मंत्री अपने बादशाह को बहुत ही सरल और अद्भुत ढंग से समझाता है।',
      source: 'अकबर-बीरबल',
      durationLabel: '~4 मिनट',
      teaches: 'चतुराई और अलग ढंग से सोचना',
      wonder: [
        'अगर तुम बीरबल होते, तो और क्या जवाब देते?',
        'क्या तुमने कभी किसी समस्या का हल अलग तरीके से निकाला है?'
      ],
      content: [
        {
          title: 'बादशाह की शर्त',
          text: `सम्राट अकबर अपने विशाल साम्राज्य में दो बातों के लिए बहुत प्रसिद्ध थे — न्याय से प्रेम और लोगों की परीक्षा लेने की आदत। उन्हें सबसे ज़्यादा आनंद अपने प्रिय और अत्यंत बुद्धिमान मंत्री बीरबल की परीक्षा लेने में आता था।

एक बहुत ठंडी सर्द सुबह, अकबर अपने महल की खिड़की से यमुना नदी को देख रहे थे। इतनी ठंड थी कि नदी के किनारों पर बर्फ जैसे कण चमक रहे थे, और पहरेदार अपने हाथों में फूँक मारकर खुद को गरम रखने की कोशिश कर रहे थे।

अकबर ने आँखों में चमक के साथ कहा, "बीरबल, क्या कोई आदमी पूरी रात इस नदी में गर्दन तक पानी में खड़े होकर रह सकता है?"

बीरबल ने विनम्रता से कहा, "जहाँपनाह, यदि इनाम बहुत बड़ा हो, तो कोई गरीब आदमी यह कठिन काम कर सकता है।"

अकबर मुस्कुराए। उन्होंने ऐलान करवाया कि जो भी व्यक्ति सूर्यास्त से सूर्योदय तक यमुना में गर्दन तक पानी में खड़ा रहेगा, उसे एक हज़ार सोने के सिक्के और उसके परिवार के लिए ज़मीन दी जाएगी।

शहर के एक बहुत गरीब आदमी ने यह घोषणा सुनी। उसका नाम रामू था। उसके छह बच्चे थे, छत टपकती थी, और एक हज़ार सोने के सिक्के उसे पूरी दुनिया के ख़ज़ाने जैसे लगे।

उस रात रामू काँपते हुए ठंडे पानी में खड़ा रहा। उसके दाँत ऐसे बज रहे थे जैसे छोटी-छोटी घंटियाँ बज रही हों। रात की लंबी अँधेरी घड़ियों में उसने दूर किनारे पर जलते एक दीपक को देखा और उसी को देखते हुए साहस बनाए रखा।`
        },
        {
          title: 'खिचड़ी का बर्तन',
          text: `सुबह तक रामू ने सचमुच पूरी रात काट ली। वह ठंड से काँपता हुआ दरबार में पहुँचा।

लेकिन बादशाह के कुछ मंत्रियों ने कह दिया, "जहाँपनाह, इसने छल किया है। रात भर दूर किनारे पर एक दीपक जल रहा था। यह उसी की गरमी से बच गया।"

अकबर ने भौंहें सिकोड़ लीं। "क्या यह सच है?" रामू ने सिर झुका कर कहा, "दीपक तो था, मालिक, पर वह बहुत दूर था। उससे मुझे कोई गरमी नहीं मिली। मैं बस उसे देखकर हिम्मत बाँधे रहा।"

फिर भी अकबर ने ज़िद में आकर रामू को इनाम देने से मना कर दिया। बेचारा आदमी उदास होकर घर लौट गया।

बीरबल ने उस समय कुछ नहीं कहा। अगले दिन जब अकबर ने उन्हें बुलाया, तो संदेश मिला, "बीरबल खिचड़ी पका रहे हैं।"

अकबर उत्सुक होकर उनके पास पहुँचे। आँगन में एक छोटी-सी आग जल रही थी, और उससे बहुत ऊपर, एक डाल से रस्सी बाँधकर खिचड़ी का बर्तन लटकाया गया था।

अकबर ने हैरानी से कहा, "बीरबल, इतनी दूर ऊपर रखा बर्तन कैसे पकेगा? यह खिचड़ी तो कभी नहीं बनेगी।"

बीरबल मुस्कुराए और बोले, "जहाँपनाह, यदि नदी के उस पार का दीपक एक आदमी को गरम रख सकता है, तो आग से इतनी ही दूरी पर रखा यह बर्तन भी खिचड़ी पका ही देगा।"

कुछ देर के लिए बिल्कुल सन्नाटा छा गया।

फिर अकबर ज़ोर से हँस पड़े। उन्हें अपनी भूल समझ में आ गई। उसी दोपहर उन्होंने रामू को बुलाकर एक हज़ार सोने के सिक्के दिए, और साथ में एक गरम शाल भी भेंट की।

और बीरबल ने अपनी खिचड़ी बड़े संतोष से खाई — चाहे वह थोड़ी देर बाद ही सही, किसी न किसी तरह पक ही गई थी।`
        }
      ]
    },

    tenali: {
      title: 'तेनाली राम और चोर',
      desc: 'एक तेज़-तर्रार कवि ने चालाक चोरों के झुंड को कैसे मात दी।',
      source: 'तेनाली राम',
      durationLabel: '~3 मिनट',
      teaches: 'तुरंत सोचने की क्षमता और साहस',
      wonder: [
        'अगर तुम तेनाली राम होते, तो क्या करते?',
        'हँसी-मज़ाक भी बहादुरी का रूप कैसे हो सकता है?'
      ],
      content: [
        {
          title: 'अँधेरी और बरसाती रात',
          text: `तेनाली राम, महान विजयनगर सम्राट कृष्णदेवराय के दरबारी विदूषक और कवि, ऐसे व्यक्ति थे जिनका दिमाग़ बहुतों के पैरों से भी तेज़ दौड़ता था। उन्होंने दरबारियों को मात दी थी, ज्योतिषियों को उलझा दिया था, और एक बार तो एक बहस जीतने के लिए राजमहल के हाथियों तक को यह विश्वास दिला दिया था कि वे चूहों से डरते हैं।

लेकिन उस रात उनके सामने एक नई चुनौती थी — चोर।

सात चोरों का एक दल कई दिनों से उनके घर पर नज़र रखे हुए था। उन्हें पता था कि तेनाली राम को अभी-अभी सम्राट से बड़ा इनाम मिला है। वे एक ऐसी रात का इंतज़ार कर रहे थे जो अँधेरी हो, बरसाती हो, और जिसमें आवाज़ें भी दब जाएँ।

उसी रात वे धीरे-धीरे उनके घर के पास पहुँचे।

तेनाली राम की पत्नी ने आहट सुन ली। उन्होंने घबराकर अपने पति को जगाया और फुसफुसाईं, "तेनाली! चोर आ गए हैं!"

लेकिन तेनाली राम ने कोई हथियार नहीं उठाया। वे उठकर बैठ गए और मुस्कुराने लगे — वैसी मुस्कान, जो किसी ऐसे व्यक्ति के चेहरे पर आती है जिसे अचानक कोई बढ़िया उपाय सूझ गया हो।

फिर उन्होंने जान-बूझकर ज़ोर से कहा, "सुनो, मैं हमारे धन-दौलत को लेकर चिंतित हूँ। आज रात हम अपने सारे गहने और सोना उस बड़े संदूक में रखकर आँगन के कुएँ में डाल देंगे। वहाँ वह सबसे सुरक्षित रहेगा।"`
        },
        {
          title: 'कुएँ का आश्चर्य',
          text: `बाहर खड़े चोर यह सुनकर बहुत खुश हो गए। उन्होंने सोचा, "वाह! अब तो बस घरवालों के दोबारा सोने का इंतज़ार करो, फिर आराम से संदूक निकाल लेंगे।"

कुछ देर बाद घर के भीतर धप्प-धप्प की आवाज़ें आईं और फिर कुएँ में कुछ भारी चीज़ गिरने की एक बड़ी-सी छपाक सुनाई दी।

चोर इंतज़ार करते रहे। एक घंटा बीता। फिर दूसरा। जब सब शांत हो गया, तो वे दबे पाँव कुएँ के पास पहुँचे। नीचे झाँककर देखा — सचमुच कोई बड़ी चीज़ नीचे पड़ी थी।

सरदार बोला, "इसे निकालने के लिए पहले कुआँ खाली करना होगा।"

और फिर क्या था — सातों चोर पूरी रात बारिश में भीगते हुए, बाल्टी-बाल्टी पानी निकालते रहे। वे थक गए, भीग गए, काँप गए, पर मेहनत करते रहे।

सुबह होते-होते कुआँ लगभग खाली हो गया। अब उन्हें साफ़ दिखाई दिया कि नीचे कोई संदूक नहीं था, बल्कि एक बड़ा-सा पत्थर था, जिसे पुराने कंबल में लपेटा गया था।

लेकिन तब तक बहुत देर हो चुकी थी।

कुएँ का सारा पानी बगीचे में फैल चुका था। तेनाली राम के पौधे ताज़गी से चमक रहे थे। तभी चोरों ने ऊपर देखा — तेनाली राम बरामदे में बैठे थे, हाथ में गरम चाय का प्याला था, और वे बड़े आनंद से उन्हें देख रहे थे।

उन्होंने हँसकर कहा, "धन्यवाद, मित्रों! मैं कई दिनों से सोच रहा था कि बरसात के मौसम के लिए इस कुएँ का पानी निकाल दूँ। तुम लोगों ने मेरा बहुत काम आसान कर दिया। मेरा बगीचा भी तुम्हारा आभारी है।"

चोर एक-दूसरे का मुँह देखने लगे। फिर उनमें से कुछ हँस पड़े। कभी-कभी किसी की बुद्धि इतनी प्यारी और इतनी पूरी होती है कि उसके शिकार भी उसकी तारीफ़ किए बिना नहीं रह पाते।

वे वहाँ से लौट गए — पहले से थोड़ा अधिक समझदार, बहुत ज़्यादा भीगे हुए, और दोबारा कभी नहीं लौटे।`
        }
      ]
    },

    rabbit: {
      title: 'चाँद में खरगोश',
      desc: 'हर रात चाँद के चेहरे पर खरगोश की छाया क्यों दिखाई देती है।',
      source: 'जातक कथाएँ / पंचतंत्र',
      durationLabel: '~4 मिनट',
      teaches: 'उदारता और निःस्वार्थता',
      wonder: [
        'अगर कोई बहुत भूखा हो, तो तुम क्या बाँटोगे?',
        'आज रात चाँद को देखना — क्या तुम्हें उसमें खरगोश दिखता है?'
      ],
      content: [
        {
          title: 'जंगल के चार मित्र',
          text: `बहुत पुराने समय की बात है, जब जानवर अपने मन की आवाज़ में बात करते थे। एक वन में चार मित्र रहते थे — एक बंदर, एक ऊदबिलाव, एक गीदड़ और एक खरगोश। वे चारों अलग-अलग थे, पर एक बात उन्हें जोड़ती थी — अच्छा बनना।

हर रात सोने से पहले वे एक-दूसरे से कहते, "हमें उदार बनना है। जो हमारे पास है, उसे ज़रूरतमंद के साथ बाँटना है।"

स्वर्ग के राजा शक्र ने इन चारों मित्रों के बारे में सुना। उन्होंने सोचा, "कहना आसान है। देखूँ, क्या ये सचमुच अपने वचन पर चलते भी हैं।"

उन्होंने अपने आपको एक भूखे बूढ़े मनुष्य का रूप दिया और वन में आए। उस दिन उपवास का दिन था, और चारों जानवर पूरे दिन व्रत करके बैठे थे। बूढ़े के कपड़े पतले थे, पेट खाली था और आँखें थकी हुई थीं।

वह सबसे पहले ऊदबिलाव के पास गए। उसके पास सुबह से बचाकर रखी सात मछलियाँ थीं। उसने बिना किसी हिचकिचाहट के सब दे दीं।

फिर वे गीदड़ के पास गए। उसे कहीं से खट्टा दूध और एक छिपकली मिली थी। उसने भी विनम्रता से दोनों चीज़ें दे दीं।

फिर वे बंदर के पास गए। बंदर ने पेड़ हिलाकर पके आम गिराए और सब आम प्रेम से अर्पित कर दिए।

अंत में वे खरगोश के पास पहुँचे।`
        },
        {
          title: 'सबसे बड़ा उपहार',
          text: `खरगोश बूढ़े को देखकर चुपचाप बैठा रहा। उसने दयाभरी आँखों से उन्हें देखा और सोचा — "मैं तो केवल घास खाता हूँ। मेरे पास न मछली है, न दूध, न फल।"

फिर उसने धीरे से कहा, "बाबा, मेरे पास देने के लिए केवल घास है, और वह आपके खाने योग्य नहीं है। इसलिए मैं आपको वही दूँगा जो मेरे पास सचमुच सबसे मूल्यवान है।"

उसने बूढ़े की ओर देखकर कहा, "कृपया लकड़ियाँ इकट्ठी कीजिए और एक अग्नि जलाइए।"

बूढ़े रूप में खड़े शक्र का हृदय भर आया, पर वे कुछ बोले नहीं। उन्होंने लकड़ियाँ जमा कीं और आग जला दी। रात के अँधेरे में लपटें नारंगी और सुनहरी होकर चमकने लगीं।

खरगोश ने अग्नि को कुछ देर देखा। फिर शांत स्वर में बोला, "जब आग अच्छी तरह जल उठे, तो मैं उसमें कूद जाऊँगा। तब आप मुझे पकाकर खा लेना और तृप्त हो जाना।"

उसके मन में भय नहीं था। उसे केवल यह संतोष था कि वह सच में किसी के काम आ सकता है।

पर जैसे ही वह कूदने को तैयार हुआ, शक्र ने अपना असली दिव्य रूप प्रकट कर दिया। वे तेज़ से दमक रहे थे और उनकी आँखों से करुणा के आँसू झर रहे थे।

उन्होंने कहा, "तुम्हारा यह उपहार कभी नहीं भुलाया जाएगा।"

फिर उन्होंने खरगोश की छवि चाँद के मुख पर अंकित कर दी, ताकि वह हमेशा के लिए याद रहे।

इसलिए जब तुम रात को चाँद को देखते हो — वह गोल, शांत, उजला चाँद — तो उसमें खरगोश की छाया दिखाई देती है। उसके कान झुके हुए हैं, पर उसका हृदय खुला है, और वह सदा देने को तैयार है।`
        }
      ]
    },

    dhruva: {
      title: 'ध्रुव और ध्रुवतारा',
      desc: 'एक छोटे बालक की इतनी निर्मल भक्ति कि देवता भी द्रवित हो उठे।',
      source: 'विष्णु पुराण',
      durationLabel: '~4 मिनट',
      teaches: 'दृढ़ता और श्रद्धा',
      wonder: [
        'क्या तुमने कभी किसी बात के लिए बहुत मेहनत की है?',
        'आज रात उत्तर तारा ढूँढना — वही ध्रुव हैं।'
      ],
      content: [
        {
          title: 'जिस बालक को दूर कर दिया गया',
          text: `बहुत समय पहले एक सुगंधित और सुंदर राज्य में उत्तानपाद नाम के एक राजा रहते थे। उनकी दो रानियाँ थीं — सुनीति, जिनका हृदय आकाश जितना विशाल था, और सुरुचि, जिनका मन थोड़ा कम विशाल था। उनके दो पुत्र थे — ध्रुव, जो सुनीति के पुत्र थे, और उत्तम, जो सुरुचि के बेटे थे।

एक दिन पाँच वर्ष का ध्रुव दौड़ता हुआ राजसभा में आया। वह अपने पिता की गोद में बैठना चाहता था। पर तभी उसकी सौतेली माँ सुरुचि ने उसका हाथ पकड़ लिया।

उसने कठोर स्वर में कहा, "यह गोद तुम्हारे लिए नहीं है। यदि तुम्हें राजा की गोद में बैठना है, तो अगले जन्म में मेरे पुत्र बनकर आना। अभी यहाँ से चले जाओ।"

राजा चुप रहे। उन्होंने कुछ नहीं कहा।

ध्रुव के छोटे से मन को यह बात बाण की तरह लगी। वह अपनी माँ सुनीति के पास गया, और उसकी आँखों में वह पीड़ा थी जो किसी छोटे बच्चे को तब होती है जब उसे बहुत छोटा महसूस कराया जाए।

सुनीति ने उसे गले लगाया, उसके आँसू पोंछे और बोलीं, "मेरे लाल, मैं तुम्हें वह नहीं दे सकती जो एक पिता का हृदय देता है। पर एक हैं, जिनकी गोद सबके लिए खुली है। भगवान विष्णु के पास जाओ। वे किसी बच्चे को ठुकराते नहीं।"

ध्रुव ने ऊपर देखा। उसकी आँखों से आँसू रुक चुके थे। उनमें अब एक अजीब-सी शांति और दृढ़ता आ गई थी।

उसने धीरे से कहा, "तो मैं जाऊँगा।"`
        },
        {
          title: 'जो तारा कभी नहीं डोलता',
          text: `और वह सचमुच चला गया। पाँच वर्ष का बालक, नंगे पाँव, अकेला वन की ओर।

मार्ग में कुछ ऋषियों ने उसे देखा और समझाया, "बेटा, यह साधना का मार्ग है। तुम अभी बहुत छोटे हो।"

लेकिन ध्रुव ने विनम्रता से पूछा, "तो कृपया मुझे यह बताइए कि शुरुआत कैसे करूँ।"

उसकी आँखों की सच्चाई देखकर ऋषि पिघल गए। उन्होंने उसे ध्यान का मार्ग बताया।

ध्रुव वन में बैठ गया। जब दूसरे बच्चे खेलते, वह स्थिर बैठता। उसने कम खाना शुरू किया, फिर केवल पत्तों पर रहा, फिर केवल जल पर। उसका मन केवल एक ही नाम, एक ही रूप, एक ही दिव्य प्रकाश में डूबा रहा।

उसकी भक्ति इतनी गहरी थी कि धरती तक काँप उठी।
समुद्र शांत हो गए।
देवता विस्मित हो गए।

और तब भगवान विष्णु प्रकट हुए।

वे कोमल, शांत और दिव्य थे। उनकी आँखों में सारे लोक समाए हुए थे।

उन्होंने कहा, "वत्स, माँगो।"

ध्रुव ने इस क्षण के बारे में बहुत सोचा था। वह अपने पिता का प्रेम माँग सकता था, अपना स्थान माँग सकता था, या वे सब बातें माँग सकता था जिनकी उसे कमी लगी थी।

लेकिन जब वह उस अनंत करुणा के सामने खड़ा हुआ, तो उसकी सारी छोटी इच्छाएँ सुबह की धुंध की तरह मिट गईं।

उसने शांत स्वर में कहा, "मैं जो खोज रहा था, वह मुझे मिल गया। अब मुझे और कुछ नहीं चाहिए।"

भगवान विष्णु मुस्कुराए। उन्होंने कहा, "फिर भी तुम्हारी भक्ति सदा स्मरणीय रहेगी।"

उन्होंने ध्रुव को आकाश में एक ऐसे तारे के रूप में स्थापित कर दिया जो अचल है, जिसके चारों ओर बाकी तारे घूमते हैं।

और तभी से ध्रुव आकाश में ध्रुवतारा बनकर चमकते हैं — वह स्थिर बिंदु, वह बालक, जिसने प्रेम की खोज की और अंत में पाया कि सच्चा प्रेम उसके भीतर ही था।`
        }
      ]
    }
    ,
    ganeshafruit: {
      title: 'गणेश और ज्ञान का फल',
      desc: 'एक शांत प्रतियोगिता सिखाती है कि प्रेम और बुद्धि गति से अधिक महान हैं।',
      source: 'पुराणिक परंपरा',
      durationLabel: '~4–5 मिनट',
      teaches: 'बुद्धि और प्रेम',
      wonder: [
        'गणेश ने कार्तिकेय से अलग रास्ता क्यों चुना?',
        'क्या प्रेम कभी-कभी गति से अधिक बुद्धिमान हो सकता है?'
      ],
      content: [
        {
          title: 'गणेश और ज्ञान का फल',
          text: `एक उजली सुबह कैलास पर्वत पर, जहाँ शिव और पार्वती का दिव्य निवास था, वातावरण में एक अनोखी शांति फैली हुई थी। आकाश निर्मल था, हवा में जंगली फूलों की हल्की सुगंध घुली थी, और हर ओर सुनहरी रोशनी का एक कोमल फैलाव था। उसी दिन पार्वती के हाथों में एक अद्भुत फल था। वह साधारण फल नहीं था। वह ऐसा चमक रहा था मानो उसके भीतर छोटा-सा सूरज छिपा हो। उसकी सुगंध इतनी मधुर थी कि हवा भी उसके आसपास थम-सी जाती थी।

गणेश और उनके भाई कार्तिकेय दोनों ने उसे तुरंत देख लिया।

कार्तिकेय, तेजस्वी और तेज़, उत्सुकता से आगे बढ़े। गणेश, अपनी गोल-मटोल देह, शांत नेत्रों और कोमल मुस्कान के साथ, उसे बहुत ध्यान से देखते रहे।

पार्वती ने कहा, "यह कोई साधारण फल नहीं है। यह ज्ञान का फल है। इसे बाँटा नहीं जा सकता। यह उसी को मिलेगा जो स्वयं को सबसे अधिक योग्य सिद्ध करेगा।"

दोनों भाइयों के चेहरे गंभीर हो गए।

शिव मुस्कुराए और बोले, "तो एक परीक्षा हो जाए। जो पूरे विश्व की परिक्रमा करके सबसे पहले लौटेगा, वही यह फल पाएगा।"

कार्तिकेय ने एक क्षण भी प्रतीक्षा नहीं की। वे झट से अपने भव्य मयूर पर सवार हुए और आकाश में उड़ चले। उनके मयूर के पंख धूप में नीले और हरे प्रकाश से चमक उठे, और वे पर्वतों, नदियों, वनों और राज्यों के ऊपर से निकल गए।

सबकी निगाहें अब गणेश पर टिक गईं।

पर गणेश ने कोई जल्दी नहीं दिखाई।

उन्होंने न तो किसी वाहन की तलाश की, न ही यह चिंता की कि उनका भाई तो पहले ही क्षितिज के पार जा चुका है। वे बस शांत खड़े रहे। उनकी सूँड हल्के से मुड़ी हुई थी, और उनकी दृष्टि शिव और पार्वती पर टिकी थी।

पास खड़े गण और सेवक आपस में फुसफुसाने लगे। उन्हें लगा कि कार्तिकेय तो निश्चित ही जीतेंगे। वे तीव्र थे, साहसी थे, और इस समय तक आधी दुनिया पार कर चुके होंगे।

लेकिन गणेश के चेहरे पर वही शांत गंभीरता बनी रही।

फिर बहुत धीरे से उन्होंने अपने माता-पिता के सामने हाथ जोड़े। सिर झुकाया। और सबको आश्चर्य में डालते हुए वे शिव और पार्वती की परिक्रमा करने लगे।

एक बार।

दो बार।

तीन बार।

परिक्रमा पूरी करके वे फिर उनके सामने खड़े हो गए और मुस्कुरा दिए।

शिव ने पूछा, "गणेश, तुम विश्व की परिक्रमा करने क्यों नहीं गए?"

गणेश ने बहुत कोमल स्वर में उत्तर दिया, "कुछ लोगों के लिए संसार पर्वतों, समुद्रों और दूर-दराज़ देशों में फैला होता है। पर मेरे लिए मेरी माता और पिता ही पूरा विश्व हैं। आप दोनों में प्रेम है, शक्ति है, ज्ञान है, धैर्य है, और वह सब कुछ है जो जीवन को अर्थ देता है। आपकी भक्ति से परिक्रमा करना ही मेरे लिए समस्त संसार की परिक्रमा करना है।"

एक क्षण के लिए सब कुछ शांत हो गया।

मानो हवा भी ठहर गई हो।

पार्वती की आँखों में गर्व झलक उठा। शिव के चेहरे पर गहरी प्रसन्नता की मुस्कान फैल गई। उन्होंने केवल गणेश की चतुराई नहीं, बल्कि उनके हृदय की गहराई देखी। गणेश ने सबसे तेज़ उत्तर नहीं चुना था। उन्होंने सबसे सच्चा उत्तर चुना था।

उसी समय कार्तिकेय लौटे। उनका मयूर लंबी यात्रा से थका हुआ था। वे हिमाच्छादित पर्वतों, विस्तृत मरुभूमियों, घने वनों और चमकते समुद्रों के ऊपर से उड़कर लौटे थे। वे पुरस्कार पाने के लिए तैयार थे।

लेकिन जब उन्होंने गणेश का उत्तर सुना, तो उनके भीतर की प्रतियोगिता धीरे-धीरे प्रशंसा में बदल गई। उन्होंने अपने भाई की ओर देखा, फिर अपने माता-पिता की ओर, और समझ गए। पैरों की यात्राएँ भी महान होती हैं, और हृदय की यात्राएँ भी। पर कभी-कभी हृदय सत्य तक पहले पहुँच जाता है।

तब ज्ञान का फल गणेश को दिया गया।

और तभी से यह कथा सबको एक कोमल शिक्षा देती आई है — बुद्धि हमेशा दौड़ने, शोर मचाने और आगे निकल जाने में नहीं होती। कभी-कभी वह शांति में मिलती है। कभी प्रेम में। और कभी वह उसी के पास होती है जो सबसे धीमा दिखता है, पर सबसे गहरी बात देख लेता है।`
        }
      ]
    },

    lionrabbit: {
      title: 'शेर और चतुर खरगोश',
      desc: 'एक नन्हा खरगोश अपनी बुद्धि से पूरे जंगल को बचा लेता है।',
      source: 'पंचतंत्र',
      durationLabel: '~4–5 मिनट',
      teaches: 'बुद्धि बल से बड़ी है',
      wonder: [
        'कोई छोटा जीव किसी बड़े और शक्तिशाली को कैसे हरा सकता है?',
        'क्या तुमने कभी सिर्फ सोच-विचार से कोई कठिन समस्या हल की है?'
      ],
      content: [
        {
          title: 'शेर और चतुर खरगोश',
          text: `एक विशाल हरे-भरे जंगल में, जहाँ तोते पेड़ों के बीच चमकते हुए उड़ते थे और छोटी नदियाँ चिकने पत्थरों पर गुनगुनाती थीं, एक ऐसा शेर रहता था जिससे हर जीव डरता था। उसकी दहाड़ से पत्ते काँप उठते थे। उसके पंजों की चोट धरती पर गरज जैसी लगती थी। और जब उसे भूख लगती, तो वह बिना दया के शिकार करता था।

हिरण भय से काँपते रहते। जंगली सूअर सरकंडों में छिप जाते। बंदर, जो सामान्यतः बहुत शरारती और शोर करने वाले थे, उसकी आहट भर से चुप हो जाते।

अंत में, जंगल के सारे पशु एक विशाल बरगद के पेड़ के नीचे इकट्ठे हुए। वे लगातार डर में जीते-जीते थक चुके थे।

एक बूढ़े और बुद्धिमान हिरण ने कहा, "यदि यह चलता रहा, तो हममें से कोई भी नहीं बचेगा। हमें ऐसा उपाय खोजना होगा जिससे शेर दिन-भर शिकार न करे।"

सब पशु मिलकर शेर के पास गए और उसके सामने सिर झुका दिया।

एक काँपती हुई आवाज़ में किसी ने कहा, "हे वनराज, आपको रोज़ शिकार करने का कष्ट क्यों उठाना पड़े? हम स्वयं हर दिन एक पशु आपके पास भेज दिया करेंगे। आपका भोजन भी होता रहेगा और हममें से बाकी सब भय के बिना जी सकेंगे।"

शेर को यह प्रस्ताव बहुत अच्छा लगा। इससे उसका अभिमान भी संतुष्ट हुआ और पेट भी। उसने अपनी पूँछ हिलाई और कहा, "ठीक है। पर ध्यान रहे — यदि मेरा भोजन कभी देर से आया, तो मैं फिर अपने मन से शिकार करूँगा और पूरे जंगल को दंड दूँगा।"

उस दिन से हर सुबह एक पशु भेजा जाने लगा।

फिर एक दिन बारी आई एक छोटे-से खरगोश की।

बाकी जानवरों ने उसे दुख से देखा। वह इतना छोटा, इतना कोमल और इतना भोला लग रहा था कि सबको यह बहुत अन्यायपूर्ण लगा। पर खरगोश रोया नहीं। उसने अपने कान नीचे किए, कुछ देर सोचा, और फिर बहुत धीरे-धीरे शेर की गुफा की ओर चल पड़ा।

वह धूप के टुकड़ों में रुकता, फूलों के पास ठहरता, कभी किसी पत्थर के पास बैठ जाता, मानो उसे कहीं पहुँचने की कोई जल्दी ही न हो।

जब तक वह गुफा तक पहुँचा, तब तक सूरज काफ़ी ऊपर चढ़ चुका था।

शेर क्रोध से आग-बबूला हो उठा।

वह उछलकर खड़ा हो गया और गरजा, "तू इतनी देर से क्यों आया? और मुझे तृप्त करने के लिए केवल इतना-सा खरगोश ही क्यों भेजा गया?"

खरगोश ने झुककर काँपती आवाज़ में कहा, "क्षमा करें, महाराज। मैं अकेला नहीं था। चार और खरगोश मेरे साथ आ रहे थे, ताकि आपका भोजन आपके योग्य हो। लेकिन रास्ते में एक दूसरे शेर ने हमें रोक लिया।"

शेर की आँखें अंगारों की तरह चमक उठीं। "दूसरा शेर? मेरे जंगल में?"

"हाँ, महाराज," खरगोश बोला। "उसने कहा कि यह जंगल उसी का है। उसने बाकी खरगोशों को पकड़ लिया और कहा कि आप दुर्बल हैं और राज्य करने योग्य नहीं।"

अब शेर का क्रोध इतना बढ़ चुका था कि उसकी अयाल मानो जल रही हो। वह दहाड़ा, "मुझे अभी तुरंत उसके पास ले चल!"

खरगोश फिर झुका और शेर को जंगल के भीतर से ले जाने लगा। वह उसे जड़ों, झाड़ियों और सँकरे रास्तों से घुमाता हुआ एक पुराने पत्थर के कुएँ तक ले आया। कुआँ बहुत गहरा था और उसका पानी बिल्कुल स्थिर था।

खरगोश रुक गया और धीरे से बोला, "महाराज, वह यहीं नीचे रहता है। आपके आने की आहट पाकर छिप गया है।"

शेर कुएँ के किनारे पहुँचा और नीचे झाँका।

नीचे पानी में उसे एक शेर दिखाई दिया।

उसकी अयाल बिखरी हुई थी। चेहरा क्रोध से भरा था। आँखों में चुनौती थी।

शेर ने प्रचंड गर्जना की।

नीचे से वही गर्जना वापस सुनाई दी।

बस, अब उसके लिए इतना ही काफ़ी था।

वह उग्र क्रोध में कुएँ के भीतर कूद पड़ा, अपने प्रतिद्वंद्वी पर आक्रमण करने के लिए।

एक ज़ोरदार छपाक हुई।

और फिर गहरी शांति छा गई।

खरगोश पीछे हट गया, अपनी मूँछों से पानी की कुछ बूँदें झाड़ीं, और कुएँ में झाँककर हल्की मुस्कान के साथ देखा। क्रूर शेर अब समाप्त हो चुका था।

वह फुदकता हुआ जंगल में लौटा। जब पशुओं ने उसे अकेले वापस आते देखा, तो वे हैरान रह गए। खरगोश ने पूरी बात सुनाई, और बहुत दिनों बाद पहली बार जंगल में भय नहीं, आनंद की ध्वनि गूँज उठी।

पक्षी ज़ोर से गाने लगे। बंदर डालियों पर झूमने लगे। हिरण खुले मैदानों में निडर होकर दौड़ने लगे। और सबने उस दिन को कृतज्ञता से याद रखा।

क्योंकि उस छोटे-से खरगोश ने उन्हें यह अद्भुत बात सिखा दी थी — शक्ति ऊँची आवाज़ में दिखती है, पर बुद्धि उससे भी अधिक सामर्थ्यवान होती है। और कभी-कभी सबसे छोटा जीव, यदि उसके पास साहस और सूझबूझ हो, तो पूरे जंगल का भाग्य बदल सकता है।`
        }
      ]
    },

    ganeshawrites: {
      title: 'गणेश ने महाभारत लिखी',
      desc: 'एक महान कथा तभी सुरक्षित हुई जब बुद्धि, धैर्य और समर्पण साथ आए।',
      source: 'महाभारत परंपरा',
      durationLabel: '~4–5 मिनट',
      teaches: 'एकाग्रता और धैर्य',
      wonder: [
        'इस कार्य के लिए व्यास और गणेश दोनों को धैर्य की आवश्यकता क्यों थी?',
        'क्या बिना एकाग्रता के कोई महान काम पूरा हो सकता है?'
      ],
      content: [
        {
          title: 'गणेश ने महाभारत लिखी',
          text: `बहुत समय पहले, महर्षि व्यास के मन में एक ऐसी कथा विद्यमान थी जो मानो पूरे जीवन का स्वरूप अपने भीतर समेटे हुए थी। उसमें राजा-रानियाँ थीं, भाई और प्रतिद्वंद्वी थे, प्रतिज्ञाएँ थीं, युद्ध थे, वन थे, महल थे, दुख था, साहस था, हानि थी और गहरा ज्ञान था। वही कथा महाभारत थी — ऐसी कथा जो केवल एक युग के लिए नहीं, आने वाली अनगिनत पीढ़ियों के लिए थी।

व्यास जानते थे कि ऐसी विशाल कथा केवल बोलकर हवा में नहीं छोड़ दी जा सकती। यदि वह केवल सुनाई जाती और लिखी न जाती, तो समय के साथ उसके अनेक अर्थ खो सकते थे। उसे सावधानी से लिखना आवश्यक था, ताकि उसका सत्य संसार में जीवित बना रहे।

पर यह कोई छोटा काम नहीं था।

ऐसी महान कथा को कौन सुन सकता था बिना थके? कौन उसके प्रत्येक श्लोक, प्रत्येक अर्थ और प्रत्येक गहराई को समझते हुए लिख सकता था? किसमें बुद्धि भी हो, धैर्य भी और स्थिरता भी?

व्यास को केवल एक ही नाम उचित लगा।

वे गणेश के पास गए।

उन्होंने गणेश को शांत मुद्रा में बैठे पाया। वे ऐसे स्थिर थे जैसे किसी झील का जल, जिस पर हवा की लहर तक न पड़ी हो। उनकी आँखों में गहन समझ की चमक थी। व्यास ने प्रणाम करके कहा, "हे गणेश, मेरे हृदय और मन में एक महान कथा है, जिसे लोकहित के लिए सुरक्षित रखना आवश्यक है। मैं चाहता हूँ कि आप उसे मेरे मुख से सुनकर लिखें।"

गणेश ने शांतिपूर्वक सुना। फिर वे मुस्कुराए और बोले, "मैं इसे लिखूँगा, पर एक शर्त पर। एक बार जब आप आरंभ करेंगे, तब आप बोलना बंद नहीं करेंगे। यदि मैं लिखने बैठूँ, तो आपकी वाणी बिना रुकावट बहनी चाहिए।"

व्यास, जो स्वयं भी महान बुद्धिमान थे, तुरंत समझ गए कि यह केवल शर्त नहीं, अनुशासन की परीक्षा भी है। फिर भी वे विचलित नहीं हुए। उन्होंने उत्तर दिया, "मैं सहमत हूँ। पर मेरी भी एक शर्त है। आप कोई श्लोक तब तक नहीं लिखेंगे जब तक उसे पूरी तरह समझ न लें।"

गणेश की आँखों में हल्की चमक आई। वे एक योग्य चुनौती को पहचानते थे।

और इस प्रकार वह कार्य शुरू हुआ।

व्यास ध्यानमग्न हुए, और उनके अंतर्मन की शांति से श्लोकों की धारा बहने लगी। वे इतने समृद्ध, इतने अर्थपूर्ण और इतने प्रवाहमान थे कि मानो कोई प्राचीन नदी अपने आप बह रही हो। गणेश सुनते गए और लिखते गए। उनका हाथ अद्भुत स्थिरता से चलता रहा। न कोई शब्द व्यर्थ गया, न कोई ध्वनि छूटी।

घंटे बीते।

फिर दिन बीते।

कथा बढ़ती गई — राजकुमारों का जन्म, ऋषियों की शिक्षाएँ, वनों की निस्तब्धता, शंखनाद की ध्वनि, युद्ध से पहले का कंपता हुआ क्षण, और धर्म की खोज, जो कठिन परिस्थितियों के बीच भी चलती रहती है।

फिर अचानक, उस पवित्र श्रम के बीच, गणेश का लेखन-उपकरण टूट गया।

एक क्षण के लिए ऐसा लगा मानो अब रुकावट आ जाएगी।

पर गणेश ने महाकथा को रुकने नहीं दिया।

बिना एक पल गंवाए, और पूर्ण समर्पण के साथ, उन्होंने अपना एक दाँत तोड़ लिया और उसी को लेखनी बना लिया।

और लेखन फिर जारी रहा।

व्यास ने यह देखा और गणेश के समर्पण की गहराई को समझ लिया। यह कोई सामान्य कार्य नहीं था। गणेश यह दिखा रहे थे कि सच्चा समर्पण कभी-कभी अपने ही अंश को किसी महान उद्देश्य के लिए अर्पित कर देता है।

कभी-कभी ऐसा भी होता कि व्यास को आगामी श्लोकों की अगली तरंग को अपने भीतर सँजोने के लिए एक क्षण चाहिए होता। तब वे ऐसा श्लोक बोलते, जिसका अर्थ अत्यंत गहरा और कई परतों वाला होता। गणेश उसे समझने के लिए थोड़ी देर ठहरते, और उसी ठहराव में व्यास अपनी धारा को आगे बढ़ाने की तैयारी कर लेते। इस प्रकार दोनों का कार्य अद्भुत सामंजस्य से चलता रहा — एक ओर अपरिमित ज्ञान से बोलने वाले व्यास, दूसरी ओर अपरिमित एकाग्रता से लिखने वाले गणेश।

अंततः महाभारत पूर्ण हुई।

वातावरण भी जैसे बदल गया। ऐसा लगा मानो संसार को एक ऐसा खजाना मिल गया हो, जो पहले उसके पास नहीं था।

इसीलिए जब भी लोग महाभारत को याद करते हैं, वे गणेश को भी याद करते हैं। केवल विघ्नहर्ता के रूप में नहीं, बल्कि धैर्यवान श्रोता, अथक लेखक और उस दिव्य चेतना के रूप में, जिसने यह सुनिश्चित किया कि पवित्र ज्ञान कभी न खोए।

उनका टूटा हुआ दाँत किसी कमी का नहीं, बल्कि उद्देश्य का प्रतीक बन गया।

और जिस कथा को उन्होंने सुरक्षित किया, वह आज भी लोगों के हृदयों का मार्गदर्शन करती है — यह सिखाते हुए कि महान कार्य तब जन्म लेते हैं जब बुद्धि, समर्पण, धैर्य और एकाग्रता एक ही शांत स्थान पर साथ बैठते हैं।`
        }
      ]
    },

    monkeycrocodile: {
      title: 'बंदर और मगरमच्छ',
      desc: 'एक प्रसन्न बंदर संकट से अपनी सूझबूझ और शांत बुद्धि से बच निकलता है।',
      source: 'पंचतंत्र / जातक परंपरा',
      durationLabel: '~4–5 मिनट',
      teaches: 'संकट में सूझबूझ और चतुराई',
      wonder: [
        'अगर यात्रा के बीच कोई तुम्हें धोखा दे, तो तुम क्या करोगे?',
        'संकट के समय शांत मन इतना उपयोगी क्यों होता है?'
      ],
      content: [
        {
          title: 'बंदर और मगरमच्छ',
          text: `एक चौड़ी और शांत नदी के किनारे एक विशाल जामुन का पेड़ खड़ा था। उसकी शाखाएँ घनी थीं, पत्ते चमकीले थे और उसमें मीठे बैंगनी जामुन इतने लगे रहते थे कि डालियाँ झुक-सी जाती थीं। उसी पेड़ की ऊँची शाखाओं पर एक बंदर रहता था। वह हँसमुख, फुर्तीला और थोड़ा-सा गुनगुनाने वाला जीव था, जिसे दोपहर की धूप में बैठकर फल खाना बहुत प्रिय था।

उसे अपना पेड़ बहुत पसंद था। वही उसका घर था, वही उसका भोजन था और वहीं से उसे नीचे बहती चमकती नदी का सुंदर दृश्य दिखाई देता था। वह डाल पर बैठकर एक-एक जामुन खाता, उसकी गुठली खेल-खेल में नदी में फेंक देता और अपनी पूँछ हिलाते हुए प्रसन्न रहता।

एक दिन एक मगरमच्छ नदी के किनारे आकर पेड़ के नीचे ठहर गया। वह लंबी तैराकी से थका हुआ लग रहा था।

बंदर ने नीचे झाँककर पूछा, "मित्र, तुम बहुत थके हुए लगते हो। क्या तुम कुछ फल खाना चाहोगे?"

उत्तर की प्रतीक्षा किए बिना उसने कई पके हुए जामुन तोड़कर नीचे गिरा दिए।

मगरमच्छ ने उन्हें खाया और बहुत प्रसन्न हुआ। वे मीठे, ठंडे और अत्यंत स्वादिष्ट थे।

अगले दिन वह फिर आया।

फिर उसके अगले दिन भी।

धीरे-धीरे दोनों में मित्रता हो गई। वे हर दोपहर नदी के किनारे बातें करते। बंदर बादलों, पक्षियों और पेड़ों की चर्चा करता। मगरमच्छ नदी की धाराओं, सरकंडों और जल की गहराइयों की बातें करता। उनकी मित्रता अनोखी थी, पर सच्ची थी।

कभी-कभी बंदर अतिरिक्त फल मगरमच्छ की पत्नी के लिए भी भेज देता।

शुरू में मगरमच्छ की पत्नी को यह अच्छा लगा। पर जब उसने वे मीठे जामुन बार-बार खाए, तो उसके मन में एक लालची विचार आया। उसने अपने पति से कहा, "यदि यह बंदर रोज़ इतने मीठे फल खाता है, तो इसका हृदय कितना मीठा होगा। तुम इसका हृदय मेरे लिए ले आओ।"

मगरमच्छ भयभीत और दुखी हो गया। उसने कहा, "वह मेरा मित्र है।"

पर उसकी पत्नी यह बात छोड़ने को तैयार नहीं हुई। वह शिकायत करती, बहस करती, कभी बीमार होने का नाटक करती, कभी अपनी इच्छा जताकर उसे बेचैन करती। दिन-ब-दिन मगरमच्छ का मन उलझता गया। वह अपने मित्र से प्रेम भी करता था और पत्नी के आग्रह से दुखी भी था।

आख़िरकार भारी मन से उसने बंदर को अपने घर बुलाने का निर्णय लिया।

अगली सुबह वह पेड़ के पास पहुँचा और जितना हो सके उतने प्रसन्न स्वर में बोला, "मित्र, मेरी पत्नी मुझसे नाराज़ है। वह कहती है कि तुम हमें रोज़ फल भेजते हो, पर कभी हमारे घर नहीं आते। आज मेरे साथ चलो। वह तुम्हारा स्वागत करना चाहती है।"

बंदर ने कभी नदी पार नहीं की थी। वह भोला और विश्वास करने वाला था। उसने पूछा, "पर मैं आऊँ कैसे?"

मगरमच्छ बोला, "मेरी पीठ पर बैठ जाओ। मैं तुम्हें ले चलूँगा।"

बंदर नीचे उतरा, मगरमच्छ की चौड़ी पीठ पर बैठ गया, और दोनों नदी में उतर गए। पानी उनके चारों ओर ठंडा और चमकीला था। बंदर नीचे तैरती मछलियों और ऊपर झुकते आकाश के प्रतिबिंब को देखकर आनंदित हो रहा था।

लेकिन जब वे नदी के बीच सबसे गहरे हिस्से में पहुँचे, तो मगरमच्छ की चाल धीमी हो गई।

उसका अपराध-बोध इतना बढ़ चुका था कि वह चुप नहीं रह सका।

उसने धीमे स्वर में कहा, "मित्र, मुझे क्षमा करना। मेरी पत्नी तुम्हारा हृदय खाना चाहती है।"

एक क्षण के लिए बंदर के भीतर ठंड फैल गई। उसे लगा कि नदी अचानक बहुत चौड़ी, बहुत गहरी और बहुत खतरनाक हो गई है।

पर यह केवल एक क्षण था।

फिर उसका मन साफ़ हो गया।

न उसने चिल्लाया, न रोया, न आरोप लगाया।

उसने शांत और लगभग आश्चर्य भरे स्वर में कहा, "तुमने यह बात पहले क्यों नहीं बताई? मैं तो अपना हृदय जामुन के पेड़ पर ही छोड़ आया हूँ।"

मगरमच्छ चौंक गया। "पेड़ पर छोड़ आए?"

"हाँ, बिल्कुल," बंदर बोला। "हम बंदर डालियों पर कूदते-फाँदते रहते हैं। हृदय साथ लेकर घूमना बहुत असुविधाजनक होता। तुम मुझे वापस ले चलो, मैं अपना हृदय ले आता हूँ।"

मगरमच्छ, जो उस समय उतना ही मूर्ख था जितना बेचैन, उसकी बात पर विश्वास कर बैठा।

वह तुरंत मुड़ गया और पेड़ की ओर वापस तैरने लगा।

जैसे ही वे किनारे पहुँचे, बंदर पूरी ताकत से उछला, ऊँची शाखा पर चढ़ गया और सुरक्षित स्थान से नीचे देखने लगा।

तभी उसने कहा, "मित्र, कोई भी अपना हृदय पेड़ पर नहीं छोड़ता। तुमने मुझे धोखा देना चाहा, पर इस कोशिश में तुमने अपने ही विवेक का उपयोग नहीं किया।"

मगरमच्छ शर्म से सिर झुकाकर खड़ा रह गया। वह एक सच्चा मित्र खोते-खोते बचा था — और वह भी केवल एक मूर्खतापूर्ण इच्छा के कारण।

बंदर, जो भीतर ही भीतर अभी भी थोड़ा काँप रहा था, पत्तों के बीच बैठ गया और दूर बहती नदी को देखने लगा। उसने अपने पेड़ के लिए भी धन्यवाद महसूस किया और अपने शांत, चतुर मन के लिए भी, जिसने उसे बचा लिया।

तभी से यह कथा सुनाई जाती रही है — जब संकट अचानक सामने आ जाए, तो घबराया हुआ मन चूक सकता है, पर शांत मन रास्ता खोज लेता है। और जब चतुराई धैर्य के साथ हो, तो वह हमें सबसे गहरे जल से भी सुरक्षित बाहर ले आ सकती है।`
        }
      ]
    },

    sudama: {
      title: 'सुदामा और कृष्ण',
      desc: 'एक निर्धन मित्र छोटा-सा उपहार लेकर आता है और सच्चे प्रेम की महानता पाता है।',
      source: 'भागवत परंपरा',
      durationLabel: '~4–5 मिनट',
      teaches: 'मित्रता और विनम्रता',
      wonder: [
        'कृष्ण ने सुदामा के छोटे-से उपहार को इतना मूल्यवान क्यों माना?',
        'क्या एक छोटा उपहार भी बहुत बड़ा प्रेम समेट सकता है?'
      ],
      content: [
        {
          title: 'सुदामा और कृष्ण',
          text: `सुदामा एक सरल, शांत और विनम्र मनुष्य थे। उनके वस्त्र पुराने थे, उनका घर बहुत साधारण था, और कई दिनों तक घर में भोजन भी बहुत कम होता था। पर संसार की कमी के बीच भी उनके पास एक अमूल्य धरोहर थी — अपने बालसखा कृष्ण की स्मृति।

बहुत पहले, जब वे दोनों बालक थे, तब साथ पढ़ते थे, साथ हँसते थे और निष्कपट मित्रता में दिन बिताते थे। समय बीत गया, और उनके जीवन अलग-अलग दिशाओं में चले गए। कृष्ण अब महान राजा थे, वैभव से घिरे, सबके प्रिय। सुदामा अब भी साधारण, निर्धन और लगभग अनजान जीवन जी रहे थे।

एक दिन, जब घर में अभाव बहुत गहरा था, सुदामा की पत्नी ने धीमे स्वर में कहा, "आप कृष्ण से मिलने क्यों नहीं जाते? वे आपके मित्र हैं। पहले मित्र, फिर राजा।"

सुदामा ने दृष्टि झुका ली। वे सहायता माँगना नहीं चाहते थे। उनका हृदय बहुत संकोची और विनम्र था। उन्होंने कहा, "मैं उनके सामने खाली हाथ कैसे जा सकता हूँ?"

घर में खोजने पर भी कुछ विशेष नहीं मिला। अंततः थोड़ा-सा चिवड़ा मिला — सूखा, साधारण, और राजमहल के योग्य तो बिल्कुल भी नहीं। फिर भी उनकी पत्नी ने उसे बड़े स्नेह से एक छोटे कपड़े में बाँधा और उनके हाथ में रख दिया।

उन्होंने कहा, "इसे प्रेम से ले जाइए।"

और सुदामा चल पड़े।

वे लंबा रास्ता पैदल चलते रहे। धूल उनके पैरों से चिपक गई। मार्ग लंबा था। कई बार उनके मन में आया कि लौट जाएँ। क्या कृष्ण उन्हें अब भी पहचानेंगे? क्या महल के द्वारपाल उनका उपहास करेंगे? क्या मित्रता इतनी दूरी और इतने अंतर के बाद भी वैसी ही रह सकती है?

लेकिन स्मृति उन्हें आगे बढ़ाती रही।

अंततः वे उस नगर पहुँचे जहाँ कृष्ण रहते थे। वहाँ के महल चमक रहे थे। सभागृह विशाल और सुंदर थे। हर ओर व्यवस्था, समृद्धि और ऐश्वर्य था। सुदामा अपने साधारण वस्त्रों और छोटी-सी गठरी के साथ द्वार पर खड़े हुए तो उन्हें स्वयं बहुत छोटा महसूस हुआ।

और तभी कुछ अद्भुत हुआ।

कृष्ण ने उन्हें देख लिया।

जैसे ही कृष्ण ने अपने पुराने मित्र को पहचाना, महल का सारा वैभव मानो उस आनंद के सामने छोटा पड़ गया जो उनके चेहरे पर चमक उठा था। वे तुरंत उठे और आगे बढ़े। किसी राजा की मापी हुई गंभीरता से नहीं, बल्कि ऐसे मित्र की प्रसन्नता से, जिसे अचानक अपना प्रिय मिल गया हो।

उन्होंने सुदामा को हृदय से लगा लिया।

उन्हें आदर से आसन पर बैठाया। उनके चरण धोए। उनसे ऐसे बात की मानो वर्षों का अंतर एक क्षण में मिट गया हो।

महल में उपस्थित सब लोग विस्मय से यह दृश्य देख रहे थे। यह निर्धन पुरुष कौन है, जिसके लिए स्वयं कृष्ण इतना स्नेह प्रकट कर रहे हैं?

सुदामा तो जैसे शब्दहीन हो गए। वे संकोच लेकर आए थे, पर कृष्ण के स्नेह ने उनके मन का वह भार पिघला दिया। कृष्ण उनके फटे वस्त्रों या दुर्बल शरीर को नहीं देख रहे थे। वे केवल अपने मित्र को देख रहे थे।

फिर कृष्ण की दृष्टि उस छोटी गठरी पर पड़ी, जिसे सुदामा छिपाने की कोशिश कर रहे थे।

कृष्ण ने हँसते हुए पूछा, "मेरे लिए क्या लाए हो?"

सुदामा संकुचित हो गए। उन्होंने धीमे से कहा, "कुछ भी नहीं... बस एक छोटी-सी भेंट।"

पर कृष्ण ने स्नेहपूर्वक वह गठरी अपने हाथ में ले ली और खोलकर देखा। भीतर वही साधारण चिवड़ा था।

कृष्ण की आँखें चमक उठीं।

उन्होंने कहा, "मेरे मित्र की भेंट!"

और फिर उन्होंने उस चिवड़े को ऐसे खाया मानो उससे बढ़कर कोई राजभोज हो ही नहीं सकता।

सुदामा यह देखकर भीतर से भर उठे। वे अपने आने का कारण भूल गए। वे कुछ माँगना भी भूल गए। उनका अभाव, उनकी चिंता, उनकी भूख — सब कृष्ण के प्रेम के सामने हल्के पड़ गए। उस स्नेह में उन्हें ऐसी समृद्धि का अनुभव हुआ, जो किसी धन से नहीं मिल सकती।

अगली सुबह वे कृष्ण से विदा लेकर घर की ओर लौट चले। न उनके हाथ में सोने की थैली थी, न किसी भव्य घोषणा का भार। फिर भी उनका हृदय आश्चर्यजनक रूप से हल्का था।

जब वे अपने गाँव पहुँचे, तो विस्मय से ठिठक गए।

जहाँ उनकी छोटी-सी झोंपड़ी थी, वहाँ अब सौंदर्य, समृद्धि और शांति थी। उनका परिवार सुरक्षित था। उनकी आवश्यकताएँ पूरी हो चुकी थीं। चारों ओर आशीर्वाद था।

तब सुदामा समझ गए।

कृष्ण ने बिना माँगे सब जान लिया था।

उन्होंने छोटे-से उपहार को अमूल्य मान लिया था, क्योंकि वह सच्चे प्रेम और सरलता से दिया गया था।

इसीलिए यह कथा केवल गरीबी और समृद्धि की कथा नहीं है। यह ऐसी मित्रता की कथा है जो कभी भूलती नहीं, ऐसी विनम्रता की कथा है जो माँगती नहीं, और ऐसे प्रेम की कथा है जो बिना कहे सब समझ लेता है।

क्योंकि सच्चे स्नेह की दृष्टि में कोई भेंट छोटी नहीं होती, कोई मित्र भुलाया नहीं जाता, और प्रेम से भरा हृदय कभी खाली हाथ नहीं आता।`
        }
      ]
    }
  }
};
function getStoryLangPack(story){
  return STORY_I18N[currentLang]?.[story.id] || {};
}

function storyTitle(story){
  return getStoryLangPack(story).title || story.title;
}

function storyDesc(story){
  return getStoryLangPack(story).desc || story.desc;
}

function storySource(story){
  return getStoryLangPack(story).source || story.source;
}

function storyDurationLabel(story){
  return getStoryLangPack(story).durationLabel || story.durationLabel;
}

function storyTeaches(story){
  return getStoryLangPack(story).teaches || story.teaches;
}

function storyWonder(story){
  return getStoryLangPack(story).wonder || story.wonder || [];
}

function storyContent(story){
  return getStoryLangPack(story).content || story.content || [];
}
const UI_TEXT = {
  en: {
    continueListening: 'Continue Listening',
    continueBtn: '▶ Continue',
    openStoryBtn: 'Open Story',
    savedAt: 'Saved at',
    savedFavourite: 'Saved favourite',
    recentlyPlayed: 'Recently played',
    resumeFrom: 'Resume from',
    noResults: 'No stories matched your search. Try a different word or clear the filters.',
    singleStory: 'Single story',
    teaches: 'Teaches',
    ages: 'Ages',
    continuing: 'Continuing',
    moodCalming: '🌙 Calming',
    moodExciting: '⚡ Exciting',
    moodFunny: '😄 Funny',
    moodTouching: '💙 Touching'
  },
  hi: {
    continueListening: 'यहीं से सुनें',
    continueBtn: '▶ जारी रखें',
    openStoryBtn: 'कहानी खोलें',
    savedAt: 'यहाँ तक सुना',
    savedFavourite: 'पसंदीदा',
    recentlyPlayed: 'हाल ही में सुनी',
    resumeFrom: 'यहीं से फिर सुनें',
    noResults: 'आपकी खोज से कोई कहानी नहीं मिली। कोई और शब्द आज़माएँ या फ़िल्टर हटाएँ।',
    singleStory: 'एकल कहानी',
    teaches: 'सीख',
    ages: 'उम्र',
    continuing: 'जारी है',
    moodCalming: '🌙 शांत',
    moodExciting: '⚡ रोचक',
    moodFunny: '😄 मज़ेदार',
    moodTouching: '💙 भावपूर्ण'
  }
};

function t(key){
  return UI_TEXT[currentLang]?.[key] || UI_TEXT.en[key] || key;
}
const AFFIRMATIONS = [
  "Every night you rest, your mind grows a little wiser.",
  "You are loved more than all the stars in this story.",
  "Dreams are stories your heart tells while you sleep.",
  "Good things are coming. Rest now, brave one.",
  "You listened well tonight. That is a gift."
];

// ═══════════════════════════════════════════
// APP STATE
// ═══════════════════════════════════════════
let currentStoryId = null;
let playerPlaying = false;
const PLAYER_PROGRESS_KEY = 'cm_audio_progress_v1';
const PLAYER_FAV_KEY = 'cm_favourites_v1';
const PLAYER_RECENT_KEY = 'cm_recent_v1';
const LANG_KEY = 'cm_lang_v1';
let currentLang = getSavedLanguage();

function getSavedLanguage(){
  try{
    return localStorage.getItem(LANG_KEY) || 'en';
  }catch(e){
    return 'en';
  }
}

function setLanguage(lang){
  currentLang = lang === 'hi' ? 'hi' : 'en';
  try{
    localStorage.setItem(LANG_KEY, currentLang);
  }catch(e){}
  location.reload();
}

function syncLanguageButtons(){
  document.documentElement.lang = currentLang;
  document.body.classList.toggle('lang-hi', currentLang === 'hi');

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}

const playerAudio = new Audio();
playerAudio.preload = 'metadata';
playerAudio.volume = 0.8;

function getStoryAudioUrl(story){
  return `audio/${currentLang}/${story.id}.m4a`;
}

function getAudioProgressStore(){
  try{
    return JSON.parse(localStorage.getItem(PLAYER_PROGRESS_KEY) || '{}');
  }catch(e){
    return {};
  }
}
function getLangStoryKey(storyId){
  return `${currentLang}:${storyId}`;
}

function getSavedAudioTime(storyId){
  const store = getAudioProgressStore();
  return store[getLangStoryKey(storyId)]?.time || 0;
}

function saveAudioProgressForCurrent(){
  const s = STORIES[playerTrack];
  if(!s || !Number.isFinite(playerAudio.currentTime)) return;

  try{
    const store = getAudioProgressStore();
    store[getLangStoryKey(s.id)] = { time: Math.floor(playerAudio.currentTime) };
    localStorage.setItem(PLAYER_PROGRESS_KEY, JSON.stringify(store));
  }catch(e){}

  renderHomeSections();
}

function saveFavouriteStore(){
  try{
    localStorage.setItem(PLAYER_FAV_KEY, JSON.stringify([...heartedSet]));
  }catch(e){}
}
function getRecentStore(){
  try{
    return JSON.parse(localStorage.getItem(PLAYER_RECENT_KEY) || '[]');
  }catch(e){
    return [];
  }
}

function saveRecentStore(){
  try{
    localStorage.setItem(PLAYER_RECENT_KEY, JSON.stringify(recentList));
  }catch(e){}
}

function markRecentStory(storyId){
  recentList = recentList.filter(id => id !== storyId);
  recentList.unshift(storyId);
  recentList = recentList.slice(0, 8);
  saveRecentStore();
}

function getStoryById(id){
  return STORIES.find(s => s.id === id);
}

function openStoryFromHome(id){
  const s = getStoryById(id);
  if(!s) return;
  currentStoryId = id;
  openModePicker(id);
}

function continueStory(id){
  const s = getStoryById(id);
  if(!s) return;

  const idx = STORIES.findIndex(x => x.id === id);
  if(idx === -1) return;

  loadPlayerTrack(idx, true, true);
  toast(`${t('continuing')} ${storyTitle(s)}`);
}

function renderStoryPill(s, metaText=''){
  return `
    <div class="story-pill" onclick="openStoryFromHome('${s.id}')">
      <div class="story-pill-top">
        <div class="story-pill-emoji">${s.emoji}</div>
        <div>
          <div class="story-pill-title">${storyTitle(s)}</div>
          <div class="story-pill-sub">${storySource(s)}</div>
        </div>
      </div>
      <div class="story-pill-meta">${metaText || storyTeaches(s)}</div>
    </div>
  `;
}

function renderHomeSections(){
  renderContinueCard();
  renderFavouritesRow();
  renderRecentRow();
}

function renderContinueCard(){
  const card = document.getElementById('continue-card');
  const progressStore = getAudioProgressStore();

  let bestStory = null;
  let bestTime = 0;

  for(const id of recentList){
    const s = getStoryById(id);
    if(!s) continue;

    const saved = progressStore[getLangStoryKey(s.id)]?.time || 0;
    if(saved > 0){
      bestStory = s;
      bestTime = saved;
      break;
    }
  }

  if(!bestStory || bestTime <= 0){
    card.classList.add('hidden');
    card.innerHTML = '';
    return;
  }

  card.classList.remove('hidden');
  card.innerHTML = `
    <div class="home-kicker">${t('continueListening')}</div>
    <div class="cont-title">${bestStory.emoji} ${storyTitle(bestStory)}</div>
    <div class="cont-sub">${storyDesc(bestStory)}</div>
    <div class="cont-meta">
      <span>${storySource(bestStory)}</span>
      <span>${t('savedAt')} ${fmtTime(bestTime)}</span>
      <span>${storyDurationLabel(bestStory)}</span>
    </div>
    <div class="cont-actions">
      <button class="home-btn pri" onclick="continueStory('${bestStory.id}')">${t('continueBtn')}</button>
      <button class="home-btn" onclick="openStoryFromHome('${bestStory.id}')">${t('openStoryBtn')}</button>
    </div>
  `;
}

function renderFavouritesRow(){
  const row = document.getElementById('favourites-row');
  const list = document.getElementById('favourites-list');

  const favStories = STORIES.filter(s => heartedSet.has(s.id));

  if(!favStories.length){
    row.classList.add('hidden');
    list.innerHTML = '';
    return;
  }

  row.classList.remove('hidden');
  list.innerHTML = favStories.map(s => renderStoryPill(s, t('savedFavourite'))).join('');
}

function renderRecentRow(){
  const row = document.getElementById('recent-row');
  const list = document.getElementById('recent-list');

  const recentStories = recentList
    .map(id => getStoryById(id))
    .filter(Boolean);

  if(!recentStories.length){
    row.classList.add('hidden');
    list.innerHTML = '';
    return;
  }

  row.classList.remove('hidden');
  list.innerHTML = recentStories.map(s => {
    const saved = getSavedAudioTime(s.id);
    return renderStoryPill(
      s,
      saved > 0 ? `${t('resumeFrom')} ${fmtTime(saved)}` : t('recentlyPlayed')
    );
  }).join('');
}
let playerTrack = 0;
let playerProgress = 0;
let playerTimer = null;
let heartedSet = new Set();
let recentList = [];
let rmParagraphs = [];
let rmIndex = 0;
let rmFontSz = 1.45;
let narrator = null;
let voiceDetector = null;
let breathCycle = 0;
let breathPhase = null;
let breathTimer = null;
let ageFilter = 'all';
let catFilter = 'all';
let moodFilter = 'all';
let searchQuery = '';
let sleepTimerMinutes = null;
let sleepTimeout = null;
let sleepFadeInterval = null;
let playerVolumeBeforeSleepFade = null;
// ═══════════════════════════════════════════
// STARFIELD
// ═══════════════════════════════════════════
(function initStars(){
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let W, H, stars=[];
  function resize(){ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; }
  resize();
  window.addEventListener('resize',resize);
  function mkStar(){
    return { x:Math.random()*W, y:Math.random()*H, r:Math.random()*1.5+.3,
             speed:Math.random()*.3+.05, phase:Math.random()*Math.PI*2 };
  }
  for(let i=0;i<200;i++) stars.push(mkStar());
  let t=0;
  function draw(){
    ctx.clearRect(0,0,W,H);
    t+=.012;
    stars.forEach(s=>{
      const a=.2+.8*((.5+.5*Math.sin(s.phase+t*s.speed*4)));
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(247,234,197,${a})`; ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

// ═══════════════════════════════════════════
// CONSENT
// ═══════════════════════════════════════════
function grantConsent(){
  try{
    localStorage.setItem('cm_consent_v1', JSON.stringify({
      ts: Date.now(),
      acknowledged: true
    }));
  }catch(e){}

  const err = document.getElementById('cg-err');
  if(err) err.classList.remove('show');

  showApp();
}
function declineConsent(){
  document.getElementById('consent-gate').style.opacity='0';
  document.getElementById('consent-gate').style.transition='opacity .4s';
  setTimeout(()=>{ document.getElementById('consent-gate').style.display='none'; },400);
}
function toggleCgPP(){
  document.getElementById('cg-pp-expand').classList.toggle('open');
}
function clearConsent(){
  try{ localStorage.removeItem('cm_consent_v1'); }catch(e){}
  location.reload();
}
function checkConsent(){
  try{
    const c = JSON.parse(localStorage.getItem('cm_consent_v1')||'null');
    if(c&&c.ts) return true;
  }catch(e){}
  return false;
}
function showApp(){
  document.getElementById('consent-gate').style.display='none';
  document.getElementById('app').style.display='block';
  document.getElementById('player-bar').style.display='flex';
  renderHomeSections();
  renderStories();
  loadPlayerTrack(0);
}

// ═══════════════════════════════════════════
// PRIVACY POLICY
// ═══════════════════════════════════════════
function openPP(){ document.getElementById('pp-ov').classList.remove('hidden'); }
function closePP(){ document.getElementById('pp-ov').classList.add('hidden'); }
document.getElementById('pp-ov').addEventListener('click',function(e){
  if(e.target===this) closePP();
});

// ═══════════════════════════════════════════
// STORY GRID
// ═══════════════════════════════════════════
function renderStories(){
  const grid = document.getElementById('story-grid');
  grid.innerHTML = '';

  const filteredStories = STORIES.filter(s => {
  const ageOk = ageFilter === 'all' || s.age === ageFilter;
  const catOk = catFilter === 'all' || s.cat === catFilter;
  const moodOk = moodFilter === 'all' || s.mood === moodFilter;
  const searchOk = storyMatchesSearch(s);
  return ageOk && catOk && moodOk && searchOk;
});

  if(!filteredStories.length){
    grid.innerHTML = `<div class="no-results">${t('noResults')}</div>`;
    return;
  }

  filteredStories.forEach(s => {
    const el = document.createElement('div');
    el.className = 'scard';
    el.setAttribute('data-id', s.id);

    el.innerHTML = `
      <div class="scard-cover">
        ${
          s.cover
            ? `<img class="scard-cover-img" src="${s.cover}" alt="${storyTitle(s)} cover">
               <div class="scard-cover-overlay"></div>`
            : `<div class="scard-cover-bg" style="background:${s.coverGrad}"></div>
               <span class="scard-emoji">${s.emoji}</span>`
        }
        <div class="scard-arch"></div>
      </div>

      <div class="scard-body">
        <div class="scard-tags">
          <span class="scard-tag">${storySource(s)}</span>
          <span class="scard-tag">${t('ages')} ${s.age}</span>
          <span class="scard-mood ${s.moodClass}">${moodLabel(s.mood)}</span>
        </div>

        <div class="scard-title">${storyTitle(s)}</div>
        <div class="scard-desc">${storyDesc(s)}</div>

        <div class="scard-meta">
          <span>${t('singleStory')}</span>
          <span>${storyDurationLabel(s)}</span>
        </div>

        <div class="scard-teaches">${t('teaches')}: ${storyTeaches(s)}</div>
      </div>
    `;

    el.onclick = () => openModePicker(s.id);
    grid.appendChild(el);
  });
}
function moodLabel(m){
  const map = {
    calming: t('moodCalming'),
    exciting: t('moodExciting'),
    funny: t('moodFunny'),
    touching: t('moodTouching')
  };
  return map[m] || m;
}
function filterAge(v,btn){
  ageFilter = v;
  document.querySelectorAll('.fb[data-group="age"]').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderStories();
}
function filterCat(v,btn){
  catFilter = v;
  document.querySelectorAll('.fb[data-group="cat"]').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderStories();
}

function filterMood(v,btn){
  moodFilter = v;
  document.querySelectorAll('.fb[data-group="mood"]').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderStories();
}

function setSearchQuery(value){
  searchQuery = (value || '').trim().toLowerCase();
  renderStories();
}

function clearSearch(){
  searchQuery = '';
  const input = document.getElementById('story-search');
  if(input) input.value = '';
  renderStories();
}

function storyMatchesSearch(s){
  if(!searchQuery) return true;

  const haystack = [
    storyTitle(s),
    storySource(s),
    storyDesc(s),
    storyTeaches(s),
    s.title,
    s.source,
    s.desc,
    s.teaches,
    s.mood,
    s.age,
    s.cat,
    ...(storyWonder(s) || []),
    ...(s.wonder || [])
  ].join(' ').toLowerCase();

  return haystack.includes(searchQuery);
}

// ═══════════════════════════════════════════
// MODE PICKER
// ═══════════════════════════════════════════
function openModePicker(id){
  currentStoryId = id;
  const s = STORIES.find(x => x.id === id);
  if(!s) return;

  document.getElementById('mode-story-name').textContent = s.emoji + ' ' + storyTitle(s);
  document.getElementById('mode-picker').classList.remove('hidden');
}
function closeModePicker(){
  document.getElementById('mode-picker').classList.add('hidden');
}
document.getElementById('mode-picker').addEventListener('click',function(e){
  if(e.target===this) closeModePicker();
});
function startMode(mode){
  closeModePicker();
  const s=STORIES.find(x=>x.id===currentStoryId);
  if(!s) return;
  if(mode==='read')  openReadingMode(s);
  if(mode==='listen') openListeningMode(s);
  if(mode==='text') openReader(s.id);
}

// ═══════════════════════════════════════════
// READING MODE
// ═══════════════════════════════════════════
function openReadingMode(s){
  rmParagraphs = [];

  const content = storyContent(s);
  const wonder = storyWonder(s);

  content.forEach(ch => {
    const paras = ch.text.split(/\n\n+/).map(p => p.trim()).filter(Boolean);
    paras.forEach(p => rmParagraphs.push(p));

    if(wonder && wonder.length){
      rmParagraphs.push('💫 ' + wonder[Math.floor(Math.random() * wonder.length)]);
    }
  });

  rmIndex = 0;
  document.getElementById('reading-mode').classList.remove('hidden');
  buildRmDots();
  showRmPara(true);
  updatePlayerForStory(s);
}
function buildRmDots(){
  const c=document.getElementById('rm-dots');
  c.innerHTML='';
  rmParagraphs.forEach((_,i)=>{
    const d=document.createElement('div');
    d.className='rm-dot'+(i===0?' act':'');
    c.appendChild(d);
  });
}
function updateRmDots(){
  const dots=document.querySelectorAll('.rm-dot');
  dots.forEach((d,i)=>{
    d.className='rm-dot'+(i<rmIndex?' done':i===rmIndex?' act':'');
  });
}
function showRmPara(instant){
  const el = document.getElementById('rm-para');
  if(!instant){
    el.classList.remove('in');
    el.classList.add('out');
  }

  setTimeout(() => {
    el.textContent = rmParagraphs[rmIndex] || '';
    el.style.fontSize = rmFontSz + 'rem';
    el.classList.remove('out');
    el.classList.add('in');

    updateRmDots();

    const page = document.getElementById('rm-page');
if(page){
  page.textContent = `${rmIndex + 1} / ${rmParagraphs.length}`;
}

    const hint = document.getElementById('rm-hint');
    if(rmIndex === 0){
  hint.textContent = 'Tap right side or use arrows to begin';
  hint.style.opacity = '1';
} else if(rmIndex === rmParagraphs.length - 1){
  hint.textContent = 'Last page';
  hint.style.opacity = '.75';
} else {
  hint.textContent = 'Tap or use arrows to move through the story';
  hint.style.opacity = '.7';
}

    const prevBtn = document.getElementById('rm-prev-btn');
    const nextBtn = document.getElementById('rm-next-btn');

    if(prevBtn){
      prevBtn.classList.toggle('disabled', rmIndex === 0);
    }
    if(nextBtn){
      nextBtn.classList.toggle('disabled', rmIndex === rmParagraphs.length - 1);
    }
  }, instant ? 0 : 320);
}
function rmTap(e){
  const half=window.innerWidth/2;
  if(e.clientX>half){ if(rmIndex<rmParagraphs.length-1){ rmIndex++; showRmPara(false); } else { toast('🌙 Story complete! Sweet dreams.'); }}
  else { if(rmIndex>0){ rmIndex--; showRmPara(false); }}
}
function rmPrev(event){
  event.stopPropagation();
  if(rmIndex > 0){
    rmIndex--;
    showRmPara(false);
  }
}

function rmNext(event){
  event.stopPropagation();
  if(rmIndex < rmParagraphs.length - 1){
    rmIndex++;
    showRmPara(false);
  } else {
    toast('🌙 Story complete! Sweet dreams.');
  }
}
function rmFontSize(d){
  rmFontSz=Math.max(1,Math.min(2.2,rmFontSz+d*0.15));
  document.getElementById('rm-para').style.fontSize=rmFontSz+'rem';
  try{ localStorage.setItem('cm_prefs',JSON.stringify({rmFont:rmFontSz})); }catch(e){}
}
function closeReadingMode(){
  document.getElementById('reading-mode').classList.add('hidden');
  stopNarration();
}

// ═══════════════════════════════════════════
// LISTENING MODE — EMOTION CHECK-IN
// ═══════════════════════════════════════════
function openListeningMode(s){
  currentStoryId = s.id;

  document.getElementById('listening-mode').classList.remove('hidden');
  document.getElementById('breath-modal').classList.add('hidden');
  document.getElementById('gn-overlay').classList.add('hidden');

  document.getElementById('lm-title').textContent = s.emoji + ' ' + storyTitle(s);
  updatePlayerForStory(s);

  startBreathing();
}

function pickEmotion(e){
  // Mood step removed for MVP.
  // Keeping this function as a harmless fallback so nothing breaks
  // if any old onclick reference survives somewhere.
  startBreathing();
}

function closeListeningMode(){
  stopNarration();
  stopVoiceDetector();

  document.getElementById('listening-mode').classList.add('hidden');
  document.getElementById('breath-modal').classList.add('hidden');
  document.getElementById('gn-overlay').classList.add('hidden');

  if (breathTimer) clearTimeout(breathTimer);
}

function hideListeningOverlayKeepPlayback(){
  stopVoiceDetector();

  document.getElementById('listening-mode').classList.add('hidden');
  document.getElementById('breath-modal').classList.add('hidden');
  document.getElementById('gn-overlay').classList.add('hidden');

  if (breathTimer) clearTimeout(breathTimer);
}

// ═══════════════════════════════════════════
// BREATHING EXERCISE (CBT 3-4-5)
// ═══════════════════════════════════════════
function startBreathing(){
  document.getElementById('breath-modal').classList.remove('hidden');
  breathCycle=0;
  runBreathPhase('in');
}
function runBreathPhase(phase){
  breathPhase=phase;
  const circ=document.getElementById('bm-circ');
  const instr=document.getElementById('bm-instr');
  const txt=document.getElementById('bm-txt');
  circ.className='bm-circ';
  const durations={in:3000,hold:4000,out:5000};
  const labels={in:'Breathe in… 🌬',hold:'Hold… ✨',out:'Breathe out… 😌'};
  const txtLabels={in:'In…',hold:'Hold…',out:'Out…'};
  requestAnimationFrame(()=>{
    circ.classList.add(phase==='in'?'in':phase==='hold'?'hold':'out');
  });
  instr.textContent=labels[phase];
  txt.textContent=txtLabels[phase];
  document.getElementById('bm-cycle').textContent='Cycle '+(breathCycle+1)+' of 3';
  breathTimer=setTimeout(()=>{
    if(phase==='in') runBreathPhase('hold');
    else if(phase==='hold') runBreathPhase('out');
    else{
      breathCycle++;
      if(breathCycle<3) runBreathPhase('in');
      else skipBreathing();
    }
  },durations[phase]);
}
function skipBreathing(){
  if(breathTimer) clearTimeout(breathTimer);
  document.getElementById('breath-modal').classList.add('hidden');
  startNarration();
}

// ═══════════════════════════════════════════
// NARRATOR (STORY AUDIO FILES)
// ═══════════════════════════════════════════
let narrating=false;
let narratorPaused=false;
const listenAudio = new Audio();
listenAudio.preload = 'metadata';
listenAudio.volume = 0.95;

function bindListenAudioEvents(){
  if(window.__cmListenAudioBound) return;
  window.__cmListenAudioBound = true;

  listenAudio.addEventListener('loadedmetadata', () => {
    if(Number.isFinite(listenAudio.duration)){
      document.getElementById('lm-sub').textContent =
        `${fmtTime(Math.floor(listenAudio.currentTime || 0))} / ${fmtTime(Math.floor(listenAudio.duration))}`;
    }
  });

  listenAudio.addEventListener('timeupdate', () => {
    if(Number.isFinite(listenAudio.duration)){
      document.getElementById('lm-sub').textContent =
        `${fmtTime(Math.floor(listenAudio.currentTime))} / ${fmtTime(Math.floor(listenAudio.duration))}`;
    }
  });

  listenAudio.addEventListener('ended', () => {
    narrating = false;
    narratorPaused = false;
    showGoodnight();
  });

  listenAudio.addEventListener('error', () => {
    narrating = false;
    narratorPaused = false;
    document.getElementById('lm-text').textContent = 'Story audio not found.';
    document.getElementById('lm-sub').textContent = 'Check the filename in the audio folder.';
  });
}

function startNarration(){
  const s = STORIES.find(x => x.id === currentStoryId);
  if(!s) return;

  const idx = STORIES.findIndex(x => x.id === currentStoryId);
  if(idx === -1) return;

  narrating = true;
  narratorPaused = false;

  loadPlayerTrack(idx, true, false);

  hideListeningOverlayKeepPlayback();

  toast(`🎧 Now playing: ${storyTitle(s)}`);
}

function toggleNarration(){
  togglePlay();
}

function stopNarration(){
  narrating = false;
  narratorPaused = false;
  stopVoiceDetector();
}
let voiceStream=null;
let audioCtx=null;
let analyser=null;
let voiceRaf=null;
let voiceActive=false;
let voiceSilenceTimer=null;

function startVoiceDetector(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia) return;
  navigator.mediaDevices.getUserMedia({audio:true,video:false}).then(stream=>{
    voiceStream=stream;
    audioCtx=new (window.AudioContext||window.webkitAudioContext)();
    const src=audioCtx.createMediaStreamSource(stream);
    analyser=audioCtx.createAnalyser();
    analyser.fftSize=512;
    src.connect(analyser);
    detectVoice();
    const vstatus=document.getElementById('lm-vstatus');
    vstatus.innerHTML='<div class="lm-vdot on"></div> Listening for your voice';
  }).catch(()=>{
    // Mic denied — continue without detection
  });
}

function detectVoice(){
  if(!analyser){ voiceRaf=null; return; }
  const buf=new Uint8Array(analyser.frequencyBinCount);
  function tick(){
    voiceRaf=requestAnimationFrame(tick);
    analyser.getByteFrequencyData(buf);
    let sum=0; for(let i=0;i<buf.length;i++) sum+=buf[i];
    const avg=sum/buf.length;
    if(avg>14){
      if(!voiceActive){
        voiceActive=true;
        if(narrating&&!narratorPaused){
          narratorPaused=true;
          playerAudio.pause();
          document.getElementById('lm-pause-btn').textContent='▶ Resume';
          document.getElementById('lm-vstatus').innerHTML='<div class="lm-vdot on"></div> I heard you! Continuing in 3…';
        }
      }
      if(voiceSilenceTimer){ clearTimeout(voiceSilenceTimer); voiceSilenceTimer=null; }
      voiceSilenceTimer=setTimeout(()=>{
        voiceActive=false;
        if(narratorPaused&&narrating){
          narratorPaused=false;
          document.getElementById('lm-pause-btn').textContent='⏸ Pause';
          document.getElementById('lm-vstatus').innerHTML='<div class="lm-vdot on"></div> Listening for your voice';
          playerAudio.play().catch(() => {});
        }
      },3000);
    }
  }
  tick();
}

function stopVoiceDetector(){
  if(voiceRaf){ cancelAnimationFrame(voiceRaf); voiceRaf=null; }
  if(voiceStream){ voiceStream.getTracks().forEach(t=>t.stop()); voiceStream=null; }
  if(audioCtx){ audioCtx.close(); audioCtx=null; }
  if(voiceSilenceTimer){ clearTimeout(voiceSilenceTimer); voiceSilenceTimer=null; }
  analyser=null; voiceActive=false;
}

// ═══════════════════════════════════════════
// GOODNIGHT SCREEN
// ═══════════════════════════════════════════
function showGoodnight(){
  stopVoiceDetector();
  const ov=document.getElementById('gn-overlay');
  ov.classList.remove('hidden');
  document.getElementById('gn-aff').textContent=AFFIRMATIONS[Math.floor(Math.random()*AFFIRMATIONS.length)];
  // Spawn falling stars
  const stars=document.getElementById('gn-stars');
  stars.innerHTML='';
  for(let i=0;i<25;i++){
    const star=document.createElement('div');
    star.className='gn-star';
    star.textContent=['⭐','✨','🌟','💫'][Math.floor(Math.random()*4)];
    star.style.left=Math.random()*100+'%';
    star.style.top='-30px';
    star.style.fontSize=(.6+Math.random()*.8)+'rem';
    star.style.animationDuration=(3+Math.random()*4)+'s';
    star.style.animationDelay=(Math.random()*2)+'s';
    stars.appendChild(star);
  }
}

// ═══════════════════════════════════════════
// BASIC READER
// ═══════════════════════════════════════════
function openReader(id){
  const s = STORIES.find(x => x.id === id);
  if(!s) return;

  currentStoryId = id;
  document.getElementById('reader-ov').classList.remove('hidden');
  document.getElementById('reader-title').textContent = s.emoji + ' ' + storyTitle(s);

  const chs = document.getElementById('reader-chs');
  chs.innerHTML = '';
  chs.style.display = 'none';

  renderFullStory(s);
  updatePlayerForStory(s);

  try{
    const p = JSON.parse(localStorage.getItem('cm_progress') || '{}');
    p[id] = 'full';
    localStorage.setItem('cm_progress', JSON.stringify(p));
  }catch(e){}
}
function renderFullStory(s){
  const body = document.getElementById('reader-body');
  const content = storyContent(s);
  const wonder = storyWonder(s);

  const fullHtml = content.map((ch, idx) => {
    const wonderText = wonder ? wonder[idx % wonder.length] : '';
    return `
      <h3>${ch.title}</h3>
      ${ch.text.split(/\n\n+/).map(p => `<p>${p.trim()}</p>`).join('')}
      ${wonderText ? `<div class="reader-wonder">💫 ${wonderText}</div>` : ''}
    `;
  }).join('');

  body.innerHTML = fullHtml;
  body.scrollTop = 0;
}
function closeReader(){
  document.getElementById('reader-ov').classList.add('hidden');
}

// ═══════════════════════════════════════════
// PLAYER
// ═══════════════════════════════════════════
function updatePlayerUiFromStory(s){
  document.getElementById('pb-emoji').textContent = s.emoji;
  document.getElementById('pb-title').textContent = storyTitle(s);
  document.getElementById('pb-sub').textContent = storySource(s);
  document.getElementById('pb-heart').textContent = heartedSet.has(s.id) ? '♥' : '♡';
}

function updatePlayerPlayState(){
  const btn = document.getElementById('pb-play');
  const thumb = document.getElementById('pb-thumb');
  const eq = document.getElementById('pb-eq');

  btn.textContent = playerPlaying ? '⏸' : '▶';
  thumb.className = 'pb-thumb' + (playerPlaying ? ' playing' : '');
  eq.className = 'pb-eq' + (playerPlaying ? '' : ' paused');
}

function updatePlayerProgressUi(){
  const cur = Number.isFinite(playerAudio.currentTime) ? playerAudio.currentTime : 0;
  const dur = Number.isFinite(playerAudio.duration) ? playerAudio.duration : 0;

  playerProgress = Math.floor(cur);
  document.getElementById('pb-cur').textContent = fmtTime(Math.floor(cur));
  document.getElementById('pb-dur').textContent = dur > 0 ? fmtTime(Math.floor(dur)) : '—';

  const pct = dur > 0 ? (cur / dur) * 100 : 0;
  document.getElementById('pb-fill').style.width = pct + '%';
}

function bindPlayerAudioEvents(){
  if(window.__cmPlayerBound) return;
  window.__cmPlayerBound = true;

  playerAudio.addEventListener('play', () => {
    playerPlaying = true;
    updatePlayerPlayState();
  });

  playerAudio.addEventListener('pause', () => {
    playerPlaying = false;
    updatePlayerPlayState();
    saveAudioProgressForCurrent();
  });

  playerAudio.addEventListener('timeupdate', () => {
    updatePlayerProgressUi();
  });

  playerAudio.addEventListener('loadedmetadata', () => {
    updatePlayerProgressUi();
  });

  playerAudio.addEventListener('ended', () => {
    nextTrack(true);
  });

  playerAudio.addEventListener('error', () => {
    playerPlaying = false;
    updatePlayerPlayState();
    toast('Audio file not found for this story yet.');
  });
}

function updatePlayerForStory(s){
  const idx = STORIES.indexOf(s);
  if(idx !== -1){
    loadPlayerTrack(idx, false);
  }
}

function loadPlayerTrack(idx, autoplay = false, resumeFromSaved = true){
  playerTrack = ((idx % STORIES.length) + STORIES.length) % STORIES.length;
  const s = STORIES[playerTrack];
  markRecentStory(s.id);

  const savedTime = resumeFromSaved ? getSavedAudioTime(s.id) : 0;

  updatePlayerUiFromStory(s);
  renderHomeSections();

  document.getElementById('pb-cur').textContent = savedTime ? fmtTime(savedTime) : '0:00';
  document.getElementById('pb-dur').textContent = '—';
  document.getElementById('pb-fill').style.width = '0%';

  const audioUrl = getStoryAudioUrl(s);
  playerAudio.src = audioUrl;
  playerAudio.load();

  const onMeta = () => {
    playerAudio.removeEventListener('loadedmetadata', onMeta);

    if(savedTime > 0 && savedTime < playerAudio.duration){
      playerAudio.currentTime = savedTime;
    } else {
      playerAudio.currentTime = 0;
    }

    updatePlayerProgressUi();

    if(autoplay){
      playerAudio.play().catch(() => {
        toast('Tap play to start audio.');
      });
    }
  };

  playerAudio.addEventListener('loadedmetadata', onMeta);

  if(!autoplay){
    playerAudio.pause();
    playerPlaying = false;
    updatePlayerPlayState();
  }
}

function togglePlay(){
  if(!playerAudio.src){
    loadPlayerTrack(playerTrack, true);
    return;
  }

  if(playerAudio.paused){
    playerAudio.play().catch(() => {
      toast('Add the M4A file in the audio folder for this story.');
    });
  } else {
    playerAudio.pause();
  }
}

function fmtTime(s){
  return Math.floor(s / 60) + ':' + (s % 60).toString().padStart(2, '0');
}

function prevTrack(forcePlay = playerPlaying){
  loadPlayerTrack(playerTrack - 1, forcePlay);
}
function restartTrack(){
  if(!playerAudio.src){
    loadPlayerTrack(playerTrack, true);
    return;
  }

  playerAudio.currentTime = 0;
  updatePlayerProgressUi();
  saveAudioProgressForCurrent();

  if(playerAudio.paused){
    playerAudio.play().catch(() => {
      toast('Tap play to start audio.');
    });
  }

  toast('↺ Restarted story');
}

function nextTrack(forcePlay = playerPlaying){
  loadPlayerTrack(playerTrack + 1, forcePlay);
}

function seekTo(e){
  if(!Number.isFinite(playerAudio.duration) || playerAudio.duration <= 0) return;

  const rect = e.currentTarget.getBoundingClientRect();
  const pct = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);

  playerAudio.currentTime = pct * playerAudio.duration;
  updatePlayerProgressUi();
  saveAudioProgressForCurrent();
}

function setVolume(v){
  const volume = Math.max(0, Math.min(1, Number(v) / 100));
  playerAudio.volume = volume;
}

function toggleHeart(){
  const s = STORIES[playerTrack];
  if(heartedSet.has(s.id)){
    heartedSet.delete(s.id);
    document.getElementById('pb-heart').textContent = '♡';
  } else {
    heartedSet.add(s.id);
    document.getElementById('pb-heart').textContent = '♥';
    toast('💖 Saved to favourites');
  }
  saveFavouriteStore();
  renderHomeSections();
}

function toggleSleepMenu(){
  const menu = document.getElementById('sleep-menu');
  if(menu){
    menu.classList.toggle('hidden');
  }
}

function closeSleepMenu(){
  const menu = document.getElementById('sleep-menu');
  if(menu){
    menu.classList.add('hidden');
  }
}
function clearSleepFade(){
  if(sleepFadeInterval){
    clearInterval(sleepFadeInterval);
    sleepFadeInterval = null;
  }
}

function updateSleepUi(){
  const btn = document.getElementById('pb-sleep-btn');
  const items = document.querySelectorAll('#sleep-menu [data-sleep]');

  if(btn){
    btn.textContent = sleepTimerMinutes ? `😴 ${sleepTimerMinutes}m` : '😴 Sleep';
  }

  items.forEach(item => {
    const mins = Number(item.dataset.sleep);
    item.classList.toggle('active', mins === sleepTimerMinutes);
  });
}

function fadeOutPlayerAndPause(durationMs = 8000){
  clearSleepFade();

  const volSlider = document.getElementById('pb-vol');
  const startVolume = playerAudio.volume;

  playerVolumeBeforeSleepFade = startVolume;

  if(playerAudio.paused || startVolume <= 0.02){
    playerAudio.pause();
    playerAudio.volume = playerVolumeBeforeSleepFade ?? 0.8;
    if(volSlider){
      volSlider.value = Math.round(playerAudio.volume * 100);
    }
    playerVolumeBeforeSleepFade = null;
    return;
  }

  const steps = 20;
  const stepMs = Math.max(120, Math.floor(durationMs / steps));
  let step = 0;

  sleepFadeInterval = setInterval(() => {
    step += 1;

    const pctLeft = Math.max(0, 1 - step / steps);
    const nextVolume = startVolume * pctLeft;

    playerAudio.volume = nextVolume;

    if(volSlider){
      volSlider.value = Math.round(nextVolume * 100);
    }

    if(step >= steps){
      clearSleepFade();
      playerAudio.pause();
      playerAudio.volume = playerVolumeBeforeSleepFade ?? 0.8;

      if(volSlider){
        volSlider.value = Math.round(playerAudio.volume * 100);
      }

      playerVolumeBeforeSleepFade = null;
    }
  }, stepMs);
}

function setSleepTimer(minutes){
  closeSleepMenu();

  if(sleepTimeout){
    clearTimeout(sleepTimeout);
    sleepTimeout = null;
  }

  clearSleepFade();
  playerVolumeBeforeSleepFade = null;

  if(minutes === 0){
    sleepTimerMinutes = null;
    updateSleepUi();
    toast('😴 Sleep timer off');
    return;
  }

  sleepTimerMinutes = minutes;
  updateSleepUi();

  sleepTimeout = setTimeout(() => {
    sleepTimerMinutes = null;
    sleepTimeout = null;
    updateSleepUi();
    fadeOutPlayerAndPause(8000);
    toast('🌙 Sleep timer ended');
  }, minutes * 60 * 1000);

  toast(`😴 Sleep timer set for ${minutes} min`);
}
// ═══════════════════════════════════════════
// TOAST
// ═══════════════════════════════════════════
function toast(msg,dur=2800){
  const el=document.createElement('div');
  el.className='toast'; el.textContent=msg;
  const ct=document.getElementById('toast-ct');
  ct.appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transition='opacity .4s'; setTimeout(()=>el.remove(),400); },dur);
}
// ═══════════════════════════════════════════
// TIME-BASED + USER-SELECTED THEME
// ═══════════════════════════════════════════
const THEME_PREF_KEY = 'cm_theme_pref';

function getTimeTheme(){
  const hour = new Date().getHours();
  if(hour >= 6 && hour < 16) return 'day';
  if(hour >= 16 && hour < 19) return 'evening';
  return 'night';
}

function applyTheme(theme){
  document.body.classList.remove('theme-day','theme-evening','theme-night');
  document.body.classList.add(`theme-${theme}`);
  updateThemeVisuals(theme);
}
function updateThemeVisuals(theme){
  const daySky = document.getElementById('day-sky');
  const eveningGlow = document.getElementById('evening-glow');

  if(daySky){
    daySky.style.display = theme === 'day' ? 'block' : 'none';
  }

  if(eveningGlow){
    eveningGlow.style.display = theme === 'evening' ? 'block' : 'none';
  }
}

function getSavedThemePref(){
  try{
    return localStorage.getItem(THEME_PREF_KEY) || 'auto';
  }catch(e){
    return 'auto';
  }
}

function saveThemePref(value){
  try{
    localStorage.setItem(THEME_PREF_KEY, value);
  }catch(e){}
}

function applyThemePreference(){
  const pref = getSavedThemePref();
  const finalTheme = pref === 'auto' ? getTimeTheme() : pref;
  applyTheme(finalTheme);
}

function setUserTheme(theme){
  saveThemePref(theme);
  applyThemePreference();
  closeThemeMenu();
  toast(`Theme: ${theme === 'auto' ? 'Auto' : theme}`);
}

function toggleThemeMenu(){
  document.getElementById('theme-menu').classList.toggle('hidden');
}

function closeThemeMenu(){
  document.getElementById('theme-menu').classList.add('hidden');
}
document.addEventListener('click', function(e){
  const themeMenu = document.getElementById('theme-menu');
  const sleepMenu = document.getElementById('sleep-menu');

  const clickedThemeMenu = themeMenu && themeMenu.contains(e.target);
  const clickedThemeButton = e.target.closest && e.target.closest('[onclick="toggleThemeMenu()"]');

  if(themeMenu && !clickedThemeMenu && !clickedThemeButton){
    closeThemeMenu();
  }

  const clickedSleepMenu = sleepMenu && sleepMenu.contains(e.target);
  const clickedSleepButton = e.target.closest && e.target.closest('[onclick="toggleSleepMenu()"]');

  if(sleepMenu && !clickedSleepMenu && !clickedSleepButton){
    closeSleepMenu();
  }
});
// ═══════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════
applyThemePreference();
setInterval(() => {
  if(getSavedThemePref() === 'auto'){
    applyThemePreference();
  }
}, 300000);
// Load prefs
try{
  const p=JSON.parse(localStorage.getItem('cm_prefs')||'{}');
  if(p.rmFont) rmFontSz=p.rmFont;
}catch(e){}

// Voices may load async
if('speechSynthesis' in window){
  speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices();
}
bindPlayerAudioEvents();

try{
  const fav = JSON.parse(localStorage.getItem(PLAYER_FAV_KEY) || '[]');
  heartedSet = new Set(fav);
}catch(e){}
try{
  recentList = getRecentStore();
}catch(e){
  recentList = [];
}
setVolume(document.getElementById('pb-vol').value);
updateSleepUi();
syncLanguageButtons();

if(checkConsent()){
  showApp();
} else {
  // consent gate already visible
}