/* ============================================================
   MYKEL — the archive data
   All copy is editable in Studio Mode and stored locally.
   ============================================================ */

export const site = {
  name: 'MYKEL',
  title: 'Cinema / Literature / Archive',
  epigraph: 'Beauty is the surface. Obsession is the room beneath it.',
  epigraphCite: 'A working note, 2026',
  stamp: 'EST. 2026 // ARCHIVE'
};

export const works = [
  {
    slug: 'the-house-that-remembers-you',
    title: 'The House That Remembers You',
    displayTitle: 'The House That <em>Remembers</em> You',
    subtitle: 'A novel of rooms, recordings, and the people who refuse to leave them.',
    medium: 'Novel',
    mediumLabel: 'Novel — 78,000 words',
    year: '2026',
    yearSpan: '1991 — 2026',
    status: 'Published',
    motif: 'The house as a second listener',
    cover: 'cover-house',
    coverCode: 'ARCH-001',
    logline: 'A sound engineer disappears from a county listening study. Twenty-five years later, a package arrives in Portland addressed to a name that no longer exists.',
    description: [
      'In 1995, Daniel Wren vanishes from Unit 14, an anechoic research room built inside a fruit-packing warehouse. The county closes the study. The house at 214 Orison Street is sold for back taxes. The tape keeps running.',
      'In 2026, a woman in Portland receives a package with no return address: a brass key, a photograph of a staircase, and four lines in handwriting she remembers. The fourth line is different from the one she was given as a child.',
      'The novel moves between Bellwether, Los Angeles, and Paris, tracing a single recorded tone as it passes through a town, a family, and a reader who has been listening for it without knowing.'
    ],
    badges: ['Novel', 'Analog horror', 'Published', '78,000 words'],
    meta: [
      ['FORMAT', '6 × 9 paperback / EPUB'],
      ['CHAPTERS', '15 + epilogue'],
      ['SETTING', 'Bellwether, OR'],
      ['STATUS', 'Published']
    ],
    excerpt: [
      'There are certain things a person remembers incorrectly.',
      'The color of a room. The sound of a voice. The exact shape of someone’s face when they realize they are never going to see you again.',
      'And then there are things a person remembers so clearly that they become impossible to question.',
      'I remember the house.'
    ],
    acts: [
      {
        title: 'I — The Invitation',
        body: 'A package arrives. A key opens a door that is already open. The reader returns to Bellwether and finds the town has agreed on a version of events that does not include her.'
      },
      {
        title: 'II — The Listening Study',
        body: 'Unit 14, 1991. Dr. Helen Sayer builds an anechoic box inside a fruit-packing warehouse. The first experiment is a room tone with no source. The second is a child who has agreed to sit still.'
      },
      {
        title: 'III — The Landing',
        body: '14 October 1995. Two hands on a rail. One death, one disappearance, one version filed by the county. The tape keeps a second version.'
      },
      {
        title: 'IV — The Return',
        body: 'The arterial line runs twelve miles east of town. At 11:42 on certain nights it carries a tone. The tone has no source. The reader follows it anyway.'
      }
    ],
    characters: [
      {
        name: 'Elias Vale',
        role: 'The reader / the return',
        core: 'A woman who has spent her life mistrusting memory, returning to the one room that remembers her correctly.',
        quote: 'I did not come back to find the house. I came back to find out which version of me it kept.',
        contradiction: 'She needs the record to be true and cannot bear to be the one who made it.',
        motif: 'A coat left on a chair. A key with no lock.'
      },
      {
        name: 'Anna Bell',
        role: 'The witness / age twelve',
        core: 'A child who counted eleven steps and heard a seventh one speak.',
        quote: 'There is one more.',
        contradiction: 'She is the most reliable witness in the archive and the one everyone agrees not to believe.',
        motif: 'A hand on the rail. A blue coat. The number 214.'
      },
      {
        name: 'Mr. Sunday',
        role: 'The archivist / the absence',
        core: 'A man who files what other people refuse to remember, and charges no fee.',
        quote: 'The record is not a memory. It is a room that has learned to repeat one.',
        contradiction: 'He insists the archive is neutral while curating it with unbearable tenderness.',
        motif: 'A grey suit. A fountain pen. A door left ajar.'
      },
      {
        name: 'Dr. Helen Sayer',
        role: 'The director / Unit 14',
        core: 'A scientist who wanted to isolate the sound of a room and discovered the room was listening back.',
        quote: 'At nineteen hertz the room stops absorbing sound and begins to store it.',
        contradiction: 'She calls the experiment clinical and keeps the tapes in her house.',
        motif: 'Wedges of foam. A reel-to-reel. The color of a hospital corridor.'
      },
      {
        name: 'Daniel Wren',
        role: 'The engineer / the missing',
        core: 'A man paid in cash to keep no records, who left one anyway.',
        quote: 'If you are reading this, the fourth line has already changed.',
        contradiction: 'He was the only person in the study who did not believe in it, and the only one who never left.',
        motif: 'A dry spillway. A car with the driver’s door open.'
      },
      {
        name: 'Orison House',
        role: 'The address / the instrument',
        core: 'A structure that remembers occupants by the sounds they made in it.',
        quote: 'The house is not a metaphor. It is a building with an excellent memory and no manners.',
        contradiction: 'It is the most generous character in the book and the most dangerous.',
        motif: 'A seventh tread. A window that is not on the plan.'
      }
    ],
    inspirations: [
      { title: 'Mulholland Drive', creator: 'David Lynch / 2001', note: 'The dream that keeps correcting itself. A city that is also a corridor.' },
      { title: 'Twin Peaks', creator: 'David Lynch & Mark Frost / 1990', note: 'The town as a shared recording. Kindness and dread in the same kitchen.' },
      { title: 'Videodrome', creator: 'David Cronenberg / 1983', note: 'The body as a receiver. The tape as a wound that opens on schedule.' },
      { title: 'Possession', creator: 'Andrzej Żuławski / 1981', note: 'Love as a structural collapse. The performance that keeps going after the wall.' },
      { title: 'Eyes Wide Shut', creator: 'Stanley Kubrick / 1999', note: 'The ritual behind the ordinary door. A city lit like a velvet room.' },
      { title: 'The Virgin Suicides', creator: 'Sofia Coppola / 1999', note: 'Memory viewed through a window screen. Beauty that is already a eulogy.' }
    ],
    soundtrack: [
      { no: '01', title: 'Room Tone (19 Hz)', note: 'The sound of the box before anyone enters.', time: '04:38' },
      { no: '02', title: 'Three Notes, No Fourth', note: 'A piano loop recorded in a locked room.', time: '03:12' },
      { no: '03', title: 'The Seventh Tread', note: 'A single wooden knock, pitched down until it becomes a door.', time: '01:47' },
      { no: '04', title: 'Arterial Return', note: 'Low strings following a line under Orison Street.', time: '06:20' },
      { no: '05', title: 'What the Tape Kept', note: 'The guard band, slowed to the speed of a held breath.', time: '02:58' },
      { no: '06', title: 'Sunday Morning', note: 'The epilogue. A room with the window open.', time: '05:05' }
    ],
    gallery: ['Cover study / fog', 'Unit 14 / foam', 'The landing', 'Orison Street', 'The package', 'Tape 025', 'Paris / the return', 'Sunday light'],
    log: [
      { date: '2026.10.14', title: 'The novel is published', body: 'The book exists in the world. The house has not commented.' },
      { date: '2026.09.02', title: 'Final pass', body: 'Cut four pages from the epilogue. The room felt crowded.' },
      { date: '2026.06.18', title: 'Cover study', body: 'The door should be open just enough to be an invitation, not an exit.' },
      { date: '2025.11.03', title: 'First draft complete', body: '78,000 words. The seventh tread still makes a sound.' }
    ],
    related: ['black-swan-architecture-of-fracture', 'carrie-prom-color-of-rage']
  },
  {
    slug: 'lolas-dream',
    title: 'Lola’s Dream',
    displayTitle: 'Lola’s <em>Dream</em>',
    subtitle: 'A micro-budget film about the hour after a crash, when the suburbs become a waiting room.',
    medium: 'Film',
    mediumLabel: 'Short film — 45 minutes',
    year: '2025',
    yearSpan: 'One night / 04:12 — 05:00',
    status: 'In production',
    motif: 'Suburban purgatory after impact',
    cover: 'cover-lola',
    coverCode: 'ARCH-002',
    logline: 'After a late-night crash, Lola walks home through a neighborhood that has been rebuilt incorrectly. Every lawn is the same lawn. Every house is expecting someone else.',
    description: [
      'Lola wakes in a car that is no longer on the road. The airbag is a soft white flower. The street is familiar in the way a photograph is familiar when you have only seen it described.',
      'She walks. Julian is waiting on a lawn that belongs to neither of them. The houses are lit from inside by televisions that are not on. A dog barks from a garden that has no dog.',
      'The film is 45 minutes long and takes place in the eleven minutes after the crash, stretched until they become a neighborhood.'
    ],
    badges: ['Short film', '45 minutes', 'In production', 'B5 pamphlet'],
    meta: [
      ['FORMAT', 'Digital / 16mm transfer'],
      ['RUNTIME', '45 minutes'],
      ['SETTING', 'A suburb, after midnight'],
      ['STATUS', 'In production']
    ],
    excerpt: [
      'The street was the one she had grown up on, except that every house had been moved six feet to the left.',
      'Julian was standing on the lawn with his hands in his pockets. He looked like a man waiting for a bus that had already gone.',
      '“You’re late,” he said.',
      '“I’m not the one who’s late,” Lola said. “I’m the one who’s still here.”'
    ],
    acts: [
      { title: 'Movement I — The Crash', body: 'Sodium light through a windshield. A radio playing a song from the wrong decade. The impact happens off-screen, in the sound design.' },
      { title: 'Movement II — The Lawn', body: 'Lola walks. The neighborhood repeats. Julian appears on a lawn that is also a stage. The dialogue is polite, which is the most frightening thing about it.' },
      { title: 'Movement III — The House', body: 'A house with every light on. Inside, a birthday party for someone Lola does not remember. The camera stays outside.' },
      { title: 'Movement IV — The Dream', body: 'The suburb folds into a single room. Lola understands that she is not dead. She is being remembered incorrectly.' }
    ],
    characters: [
      { name: 'Lola', role: 'The driver / the dreamer', core: 'A woman who survives the crash and spends the rest of the film trying to leave the hour after it.', quote: 'I don’t want to go home. I want the house to be there when I get there.', contradiction: 'She is desperate to be found and terrified of being recognized.', motif: 'A split lip. A borrowed coat. Sodium light.' },
      { name: 'Julian', role: 'The passenger / the waiting', core: 'A man who may be a memory, a stranger, or the version of Lola who stayed.', quote: 'You’re late. You’re always late when you drive.', contradiction: 'He is gentle and completely immovable.', motif: 'Hands in pockets. A lawn. A shirt that is too clean.' },
      { name: 'The Lawn', role: 'The location / the loop', core: 'A suburban yard that recurs with slight differences, like a sentence being revised.', quote: 'The grass was the same grass. That was the problem.', contradiction: 'It is an outside space that behaves like an interior.', motif: 'Sprinkler. White fence. A single garden gnome.' },
      { name: 'The Crash', role: 'The event / the cut', core: 'The thing that has already happened and keeps happening in the sound mix.', quote: 'The radio kept playing. That was how she knew it was bad.', contradiction: 'It is the inciting incident and the only thing no one can remember.', motif: 'Glass. A song. The smell of rain on hot asphalt.' }
    ],
    inspirations: [
      { title: 'Mulholland Drive', creator: 'David Lynch / 2001', note: 'The audition scene as a trapdoor. A dream that knows it is being watched.' },
      { title: 'After Hours', creator: 'Martin Scorsese / 1985', note: 'A city at night as a series of rooms you cannot leave politely.' },
      { title: 'Twin Peaks', creator: 'David Lynch & Mark Frost / 1990', note: 'The suburban uncanny. Red curtains where a wall should be.' },
      { title: 'Carrie', creator: 'Brian De Palma / 1976', note: 'Prom light as a promise that turns. The softest color before the worst thing.' },
      { title: 'In the Mood for Love', creator: 'Wong Kar-wai / 2000', note: 'Desire as a corridor. The frame that keeps missing the embrace.' },
      { title: 'The Virgin Suicides', creator: 'Sofia Coppola / 1999', note: 'A neighborhood remembered by everyone except the people who lived there.' }
    ],
    soundtrack: [
      { no: 'I', title: 'Sodium Bloom', note: 'Hazy shoegaze, heard through a car window.', time: '08:12' },
      { no: 'II', title: 'The Lawn (Reprise)', note: 'A music box version of the opening theme, detuned.', time: '06:40' },
      { no: 'III', title: 'Birthday Party', note: 'Blackgaze buried under a room full of polite conversation.', time: '12:05' },
      { no: 'IV', title: 'Lola’s Dream', note: 'The theme finally resolves. It does not feel like relief.', time: '09:03' }
    ],
    gallery: ['Sodium moon', 'The lawn', 'Crash test', 'B5 cover', 'Julian', 'The house', 'Pamphlet spread', 'Dawn'],
    log: [
      { date: '2026.11.20', title: 'Location scout', body: 'Found a street where every house has the same porch light. We are not going to change it.' },
      { date: '2026.10.02', title: 'Pamphlet layout', body: '24 pages. Four essays, six stills, one page that is only a color.' },
      { date: '2026.08.19', title: 'Sound tests', body: 'The crash will be entirely off-screen. The audience will supply it.' }
    ],
    related: ['black-swan-architecture-of-fracture', 'pamphlet-archive-door-left-open']
  },
  {
    slug: 'concubine',
    title: 'Concubine',
    displayTitle: '<em>Concubine</em>',
    subtitle: 'A Victorian gothic novel and prestige series about a woman who mistakes ambition for love, and love for a career.',
    medium: 'Novel / Series',
    mediumLabel: 'Novel & series — in development',
    year: '2026',
    yearSpan: '1889 — 1901',
    status: 'In development',
    motif: 'Paganini’s Caprice No. 24 as a social weapon',
    cover: 'cover-concubine',
    coverCode: 'ARCH-003',
    logline: 'In a Cadogan Square house, a young woman is hired to play violin for a dying aristocrat. She discovers that the family has been holding auditions for a much older role.',
    description: [
      'Clara arrives at Cadogan Square with a violin case and a list of things she will not do. Within a month she has done most of them, beautifully.',
      'The household is governed by Arthur, a man who collects instruments and people with the same careful hand. Eleanor, his sister, keeps the accounts and the secrets in the same locked drawer.',
      'Across twenty-four chapters, each built on a variation of Paganini’s Caprice No. 24, Clara learns that the house does not want a musician. It wants a replacement.'
    ],
    badges: ['Novel', 'Series', 'Victorian gothic', 'In development'],
    meta: [
      ['FORMAT', 'Novel / limited series'],
      ['STRUCTURE', '24 variations'],
      ['SETTING', 'Cadogan Square, London'],
      ['STATUS', 'In development']
    ],
    excerpt: [
      'The house was not silent. It was waiting.',
      'Clara heard it before she saw it: a low resonance under the floor, the sound a cello makes when it is put down too hard in another room.',
      'Arthur opened the door himself. He was younger than the house, and dressed like a man who had been photographed once and never again.',
      '“You’re the violinist,” he said.',
      '“I’m the one who answered the advertisement,” Clara said.',
      '“Yes,” he said. “That is what I meant.”'
    ],
    acts: [
      { title: 'Variation 1 — The Audition', body: 'Clara plays for a room of people who do not applaud. She is hired before she finishes. The fee is too high.' },
      { title: 'Variation 7 — The Household', body: 'The house has rules: no music after midnight, no questions about the west wing, no mention of the previous violinist.' },
      { title: 'Variation 14 — The Caprice', body: 'Clara learns the theme. Each variation maps to a room, a member of the household, and a thing she is asked to forget.' },
      { title: 'Variation 24 — The Replacement', body: 'The final variation is not a performance. It is a contract. Clara signs it with a bow she does not own.' }
    ],
    characters: [
      { name: 'Clara', role: 'The violinist / the ambition', core: 'A woman whose inferiority and superiority have learned to hold hands in public.', quote: 'I did not want to be admired. I wanted to be necessary.', contradiction: 'She is calculating and profoundly naive about the one thing she actually wants.', motif: 'Rosin dust. A borrowed dress. The smell of varnish.' },
      { name: 'Arthur', role: 'The patron / the collector', core: 'A man who believes acquisition is a form of care.', quote: 'Everything in this house has been chosen. That is what makes it a home.', contradiction: 'He is genuinely tender and completely incapable of seeing other people as people.', motif: 'A locked cabinet. White gloves. A tuning fork.' },
      { name: 'Eleanor', role: 'The sister / the ledger', core: 'The woman who keeps the household running and the truth filed where it cannot be found.', quote: 'I do not manage the house. I manage what the house is allowed to remember.', contradiction: 'She is the most honest person in the story and the most committed liar.', motif: 'Ink. A green safe. A key worn around the neck.' },
      { name: 'The Violin', role: 'The object / the inheritance', core: 'An instrument that has outlived every person who claimed to own it.', quote: 'It was not a Stradivarius. It was something that had learned to sound like one.', contradiction: 'It is the only character that never lies.', motif: 'A repaired scroll. A dark patch on the varnish. The smell of resin.' }
    ],
    inspirations: [
      { title: 'Black Swan', creator: 'Darren Aronofsky / 2010', note: 'Technique as a cage. The performance that consumes the performer.' },
      { title: 'Chainsaw Man', creator: 'Tatsuki Fujimoto', note: 'Asa Mitaka’s interiority: need, shame, and a voice that is not hers.' },
      { title: 'Possession', creator: 'Andrzej Żuławski / 1981', note: 'The aristocratic room as a body. Love as a breach.' },
      { title: 'Crimson Peak', creator: 'Guillermo del Toro / 2015', note: 'The house as a character with a pulse and a locked wing.' },
      { title: 'Paganini: Caprice No. 24', creator: 'Niccolò Paganini / 1817', note: 'A theme that is also a set of auditions. Every variation asks who can play it.' },
      { title: 'The Red Shoes', creator: 'Michael Powell & Emeric Pressburger / 1948', note: 'The artist as a body rented by the work.' }
    ],
    soundtrack: [
      { no: 'Theme', title: 'Caprice No. 24 (A minor)', note: 'Solo violin, close mic, no reverb. The room is doing the reverb.', time: '04:12' },
      { no: 'Var. 1', title: 'The Audition', note: 'A performance heard from the hallway.', time: '02:38' },
      { no: 'Var. 7', title: 'No Music After Midnight', note: 'Strings muted with a cloth. The pulse remains.', time: '03:44' },
      { no: 'Var. 14', title: 'The West Wing', note: 'A low drone built from a single bow stroke.', time: '05:16' },
      { no: 'Var. 24', title: 'The Contract', note: 'The theme played backward, then signed.', time: '06:02' }
    ],
    gallery: ['Cadogan Square', 'Rosin', 'The green safe', 'Violin study', 'Eleanor', 'The west wing', 'Caprice', 'Curtain'],
    log: [
      { date: '2026.11.02', title: 'Structure locked', body: 'Twenty-four chapters, twenty-four variations. The theme is the house.' },
      { date: '2026.09.28', title: 'Clara speaks', body: 'Found her voice: polite, precise, and always deciding whether to be cruel.' },
      { date: '2026.07.11', title: 'Series treatment', body: 'Six episodes. Each episode is a movement, not a chapter.' }
    ],
    related: ['black-swan-architecture-of-fracture', 'asa-mitaka-performance-of-being-seen']
  },
  {
    slug: 'the-red-curtain-sequence',
    title: 'The Red Curtain Sequence',
    displayTitle: 'The <em>Red Curtain</em> Sequence',
    subtitle: 'A film concept about a theatre that performs the audience.',
    medium: 'Film',
    mediumLabel: 'Film concept — in development',
    year: '2027',
    yearSpan: 'One performance',
    status: 'In development',
    motif: 'The auditorium as a confessional',
    cover: 'cover-red',
    coverCode: 'ARCH-004',
    logline: 'A sold-out theatre. A performance that has not been announced. Every member of the audience is playing themselves, badly.',
    description: [
      'A single-stage film. The camera never leaves the auditorium. The play begins before the audience arrives and ends after they have gone home.',
      'A woman in row F realizes the actor on stage is wearing her coat. A man in the balcony recognizes the voice of his father. The curtain comes down. It does not stay down.'
    ],
    badges: ['Film concept', 'In development', 'Single location'],
    meta: [
      ['FORMAT', 'Feature / single location'],
      ['RUNTIME', 'Target 96 minutes'],
      ['SETTING', 'The Orpheum, row F'],
      ['STATUS', 'In development']
    ],
    excerpt: [
      'The lights went down before anyone had finished finding their seats.',
      'On stage, a woman was standing in the exact posture of the woman in row F.',
      'The audience laughed. Then the woman in row F stood up, and the audience stopped.'
    ],
    acts: [
      { title: 'Act I — House Lights', body: 'The audience arrives. The theatre is warm. The programme has no title page.' },
      { title: 'Act II — The Performance', body: 'The actors begin to play people who are visibly in the room. The audience is invited to correct them.' },
      { title: 'Act III — The Curtain', body: 'The curtain falls. The exits are locked. The play restarts with the audience in the roles.' }
    ],
    characters: [
      { name: 'The Woman in Row F', role: 'The spectator', core: 'A person who came to watch and is asked to perform the thing she has been avoiding.', quote: 'I didn’t buy a ticket to be seen.', contradiction: 'She is furious at being watched and desperate to be understood.', motif: 'A coat. A programme. A seat number.' },
      { name: 'The Usher', role: 'The guide', core: 'An employee who has worked every performance and remembers none of them.', quote: 'The play is different every night. The audience is always the same.', contradiction: 'He is helpful and entirely unreliable.', motif: 'A torch. A red curtain. An empty aisle.' },
      { name: 'The Orpheum', role: 'The theatre', core: 'A building designed to make people feel both anonymous and completely exposed.', quote: 'The acoustics were perfect. That was the problem.', contradiction: 'It is a public space that behaves like a confessional.', motif: 'Gilt. Velvet. The smell of dust and perfume.' }
    ],
    inspirations: [
      { title: 'Mulholland Drive', creator: 'David Lynch / 2001', note: 'The theatre as a dream machine. The performance that changes the audience.' },
      { title: 'The Red Shoes', creator: 'Powell & Pressburger / 1948', note: 'The stage as a place where desire becomes visible.' },
      { title: 'Carrie', creator: 'Brian De Palma / 1976', note: 'The prom as a stage. The audience as a threat.' },
      { title: 'Videodrome', creator: 'David Cronenberg / 1983', note: 'The screen as a membrane. The audience as a body.' }
    ],
    soundtrack: [
      { no: '01', title: 'House Lights', note: 'Tuning instruments, recorded from the lobby.', time: '02:10' },
      { no: '02', title: 'Row F', note: 'A single held note under the dialogue.', time: '07:40' },
      { no: '03', title: 'The Curtain', note: 'Velvet moving through a microphone.', time: '03:30' }
    ],
    gallery: ['House lights', 'Row F', 'The curtain', 'Programme', 'Balcony', 'Exit sign'],
    log: [
      { date: '2026.11.14', title: 'Concept note', body: 'A film that takes place entirely in the audience. The stage is off-screen for most of it.' }
    ],
    related: ['black-swan-architecture-of-fracture']
  },
  {
    slug: 'pamphlet-no-07',
    title: 'Pamphlet No. 07',
    displayTitle: 'Pamphlet <em>No. 07</em>',
    subtitle: 'A digital B5 programme for a film that has not been released.',
    medium: 'Pamphlet',
    mediumLabel: 'Pamphlet — 28 pages',
    year: '2026',
    yearSpan: 'The archival object',
    status: 'Published',
    motif: 'The programme as a parallel film',
    cover: 'cover-pamphlet',
    coverCode: 'ARCH-005',
    logline: 'A 28-page Japanese-style theatrical programme for Lola’s Dream: stills, essays, a colour page, and one interview that may be with the director or may be with the house.',
    description: [
      'The pamphlet is designed as a B5 theatrical programme: vertical Japanese marginalia, a center spread of stills, four short essays, and a production interview.',
      'It exists as a digital reader and a printed object. The digital edition includes the page that was removed from the print run.'
    ],
    badges: ['Pamphlet', 'B5', 'Published', '28 pages'],
    meta: [
      ['FORMAT', 'B5 / 28 pages'],
      ['LANGUAGE', 'English / Japanese'],
      ['EDITION', '025 / 250'],
      ['STATUS', 'Published']
    ],
    excerpt: [
      'The programme begins with a colour page and no title.',
      'The colour is the exact sodium orange of the streetlamp in the film. On paper it looks like a warning. On screen it looked like home.'
    ],
    acts: [
      { title: 'Pages 01—06 — The Street', body: 'Stills, location notes, and a short essay on the color of the light.' },
      { title: 'Pages 07—14 — The Lawn', body: 'The center spread. Four stills, one page of dialogue, one page that is only a texture.' },
      { title: 'Pages 15—22 — The Interview', body: 'A conversation with the director, the editor, and a person identified only as “the house.”' },
      { title: 'Pages 23—28 — The Dream', body: 'Production credits, a reader’s map, and the page removed from the print edition.' }
    ],
    characters: [
      { name: 'The Programme', role: 'The object', core: 'A document that behaves like a second film.', quote: 'You are holding the version that was not shown.', contradiction: 'It is ephemera designed to outlast the thing it advertises.', motif: 'B5 paper. Staple. Sodium orange.' }
    ],
    inspirations: [
      { title: 'Japanese theatrical pamphlets', creator: 'Various / 1970s—2000s', note: 'The programme as an art object: dense, vertical, slightly overwrought, completely sincere.' },
      { title: 'Kinema Junpo', creator: '1919—', note: 'Criticism as a permanent record. The review that outlives the release.' },
      { title: 'Lola’s Dream', creator: 'MYKEL / 2025', note: 'The film the pamphlet is about, or the film the pamphlet becomes.' }
    ],
    soundtrack: [
      { no: 'A', title: 'Page 01', note: 'Paper turning, close mic.', time: '00:12' },
      { no: 'B', title: 'Page 14', note: 'The center spread. A low tone under the stills.', time: '01:20' }
    ],
    gallery: ['Cover', 'Center spread', 'Colour page', 'Interview', 'Credits', 'The removed page'],
    log: [
      { date: '2026.10.30', title: 'Print proof', body: 'The orange is correct. The staple is in the wrong place. We are keeping it.' }
    ],
    related: ['pamphlet-archive-door-left-open', 'black-swan-architecture-of-fracture']
  }
];

export const articles = [
  {
    slug: 'black-swan-architecture-of-fracture',
    issue: 'ESSAY NO. 01',
    category: 'Film study',
    series: 'The Architecture of Fracture',
    title: 'Black Swan and the Architecture of Fracture',
    displayTitle: 'Black Swan and the <em>Architecture</em> of Fracture',
    subtitle: 'The Red Shoes, Carrie, and The Fly walk into a dressing room. Only one of them comes out.',
    deck: 'A study of the body as a building, the performance as a room, and the moment technique becomes possession.',
    date: 'October 2026',
    read: '18 min read',
    cover: 'cover-house',
    featured: true,
    body: [
      { type: 'p', html: 'There is a shot early in <em>Black Swan</em> where Nina walks through the corridor of the ballet company and the camera follows her from behind. The corridor is narrow. The walls are the color of a healed bruise. She passes a mirror and does not look into it. We do.' },
      { type: 'p', html: 'This is the first architectural fact of the film: the body is a building with a corridor in it. The second is that the building is always being renovated by someone else.' },
      { type: 'h2', html: 'The room is the role' },
      { type: 'p', html: 'Darren Aronofsky shoots the company like a hotel: rooms within rooms, each one with its own key, each key held by someone who has been there longer. The rehearsal studio is a room. The dressing room is a smaller room. The bathroom is a smaller room still. By the final act, the only room left is the body, and it is no longer private.' },
      { type: 'quote', html: '“I was perfect.”', cite: 'Nina Sayers, <em>Black Swan</em>' },
      { type: 'p', html: 'The Japanese theatrical pamphlet for <em>Black Swan</em>—a B5 object dense with vertical text and production stills—makes a curious claim in its director’s note: the film was conceived as a double feature with <em>The Red Shoes</em>. Not a remake, not a tribute. A double feature. The pamphlet understands something the reviews mostly missed: these films are not about ballet. They are about the room a performance builds around a person, and what happens when the person tries to leave it.' },
      { type: 'stills', caption: 'Fig. 1—2 / The corridor and the mirror. The camera follows; the reflection waits.', frames: ['Black Swan / corridor', 'The Red Shoes / stage'] },
      { type: 'h2', html: 'Carrie at the threshold' },
      { type: 'p', html: 'If <em>Black Swan</em> is a building, <em>Carrie</em> is a threshold. The prom is the first room Carrie has ever been invited into, and the film shoots it like a cathedral: amber light, slow motion, a crowd arranged in pews. The bucket is not a prank. It is an architectural correction. The room was never going to let her stay.' },
      { type: 'p', html: 'De Palma understands that the horror is not the blood. The horror is the moment the room changes its mind about who belongs in it. The camera splits. The frame doubles. Carrie sees herself from outside, and the outside is on fire.' },
      { type: 'quote', html: '“They’re all going to laugh at you.”', cite: 'Margaret White, <em>Carrie</em>' },
      { type: 'h2', html: 'The Fly in the wall' },
      { type: 'p', html: 'Cronenberg’s <em>The Fly</em> gives the trilogy its third architecture: the body as a room that can be entered from the outside. Seth Brundle’s apartment becomes a laboratory, the laboratory becomes a pod, the pod becomes a chrysalis. The film is a series of doors that only open inward.' },
      { type: 'p', html: 'What connects these three films is not body horror, or ambition, or even performance. It is the moment the room stops being a container and becomes a character. The corridor wants something. The prom wants something. The pod wants something. The protagonist mistakes this wanting for love, or for success, or for art.' },
      { type: 'pamphlet', title: 'Pamphlet plate / Black Swan', caption: 'B5 programme, 28 pages. The director’s note is printed sideways, as if it were an afterthought. It is not.' },
      { type: 'h2', html: 'The fourth wall is a mirror' },
      { type: 'p', html: 'The final movement of <em>Black Swan</em> is staged like a birth and a demolition at the same time. Nina dances the Black Swan. The room dissolves into black. The audience disappears. The camera becomes the mirror. There is no longer a distinction between the performance and the place it is performed.' },
      { type: 'p', html: 'This is the architecture of fracture: not a building that falls down, but a building that reveals it was always a body, and a body that reveals it was always a room, and a room that reveals it was always waiting for someone to leave.' },
      { type: 'p', html: 'I keep returning to the pamphlet because it treats the film as an object you can hold. A programme is a room you can fold. You open it, and the performance begins again, smaller and quieter, on paper.' }
    ],
    relatedWorks: ['concubine', 'the-house-that-remembers-you', 'lolas-dream']
  },
  {
    slug: 'pamphlet-archive-door-left-open',
    issue: 'ESSAY NO. 02',
    category: 'Pamphlet archive',
    series: 'Japanese Pamphlet Dissections',
    title: 'The Pamphlet Archive: A Door Left Open',
    displayTitle: 'The Pamphlet Archive: <em>A Door Left Open</em>',
    subtitle: 'Why a 28-page programme can outlive the film it was made to advertise.',
    deck: 'Notes on B5 theatrical programmes, vertical marginalia, and the peculiar intimacy of an object designed to be discarded.',
    date: 'September 2026',
    read: '12 min read',
    cover: 'cover-pamphlet',
    featured: false,
    body: [
      { type: 'p', html: 'The first Japanese theatrical pamphlet I bought was for a film I had not seen. I was in a used bookstore in Portland, in the rain, and the pamphlet was in a plastic sleeve with a price sticker on the back. It was B5, twenty-eight pages, printed on paper that had gone the color of weak tea.' },
      { type: 'p', html: 'I bought it because of the colour page. It was a single spread of sodium orange—not a still, not a title card, just a colour. The caption said the colour was the exact shade of the streetlamp outside the director’s childhood home. I had never seen the film. I knew the street.' },
      { type: 'h2', html: 'The programme as a parallel film' },
      { type: 'p', html: 'A pamphlet is not a making-of. It is a second film, screened at reading speed. The stills are not illustrations; they are frames that have been removed from the reel and pressed flat. The essays are not commentary; they are voiceover for a version of the film that exists only in the reader’s hands.' },
      { type: 'p', html: 'The vertical marginalia—the small columns of Japanese running down the outer edge—are the closest thing print has to a director’s whisper. They are easy to ignore. They are also where the best material lives.' },
      { type: 'quote', html: '“The programme is not about the film. It is the room the film was shown in.”', cite: 'A note in the margin of Pamphlet No. 07' },
      { type: 'stills', caption: 'Fig. 1—2 / Two programme spreads. The colour page and the interview.', frames: ['Pamphlet / colour page', 'Pamphlet / interview'] },
      { type: 'h2', html: 'What the object remembers' },
      { type: 'p', html: 'A film is a duration. A pamphlet is a surface. When you hold a programme, you are holding the film’s attempt to become an object—to have a spine, a staple, a smell. The film can be streamed. The pamphlet has to be found.' },
      { type: 'p', html: 'This is why the pamphlet archive on this site is not a gallery of covers. It is a collection of doors. Each programme is an invitation to enter a film through a side entrance, carrying a piece of paper that the film never knew it needed.' },
      { type: 'pamphlet', title: 'Pamphlet plate / Lola’s Dream', caption: 'B5 programme, 28 pages. The removed page is included in the digital edition only.' }
    ],
    relatedWorks: ['pamphlet-no-07', 'lolas-dream']
  },
  {
    slug: 'asa-mitaka-performance-of-being-seen',
    issue: 'ESSAY NO. 03',
    category: 'Character autopsy',
    series: 'Modern Manga Psychology',
    title: 'Asa Mitaka and the Performance of Being Seen',
    displayTitle: 'Asa Mitaka and the <em>Performance</em> of Being Seen',
    subtitle: 'Need, shame, and the voice that is not hers.',
    deck: 'On Chainsaw Man’s most uncomfortable protagonist, and why her interiority is the most cinematic thing in the manga.',
    date: 'August 2026',
    read: '14 min read',
    cover: 'cover-concubine',
    featured: false,
    body: [
      { type: 'p', html: 'Asa Mitaka is not cool. This is the first thing to understand about her, and the thing the story refuses to let her forget. She is awkward, self-important, and desperate to be perceived as someone who does not care about being perceived. She is a teenager.' },
      { type: 'p', html: 'What makes her cinematic is not her arc. It is the gap between the voice in her head and the voice that comes out of her mouth. Tatsuki Fujimoto draws this gap as a kind of split-screen: the panel shows Asa saying one thing, and the caption shows what she actually means.' },
      { type: 'h2', html: 'The room of the self' },
      { type: 'p', html: 'Asa’s interiority is a room with a broken door. She keeps trying to close it, and the story keeps opening it. Every attempt to be dignified becomes a humiliation. Every attempt to be vulnerable becomes a weapon.' },
      { type: 'quote', html: '“I’m not doing this because I like you. I’m doing it because I have to.”', cite: 'Asa Mitaka, <em>Chainsaw Man</em>' },
      { type: 'p', html: 'This is why she belongs in the same lineage as Carrie White and Nina Sayers. All three are characters whose interiority is treated as a special effect. The audience sees the room they are trapped in. The other characters do not.' },
      { type: 'h2', html: 'The performance of not performing' },
      { type: 'p', html: 'The most painful scenes in <em>Chainsaw Man</em> are the ones where Asa tries to be normal. She practices conversations. She rehearses expressions. She treats social interaction as a technique to be mastered, and the manga treats this as both funny and devastating.' },
      { type: 'p', html: 'That is the performance of being seen: you build a version of yourself that you think will be acceptable, and then you are horrified when someone sees through it. The horror is not that they see you. The horror is that they see the effort.' }
    ],
    relatedWorks: ['concubine']
  },
  {
    slug: 'carrie-prom-color-of-rage',
    issue: 'ESSAY NO. 04',
    category: 'Film study',
    series: 'The Architecture of Fracture',
    title: 'Carrie at the Prom: The Color of Rage',
    displayTitle: 'Carrie at the Prom: <em>The Color of Rage</em>',
    subtitle: 'Amber light, split diopters, and the exact moment a room changes its mind.',
    deck: 'A close reading of the prom sequence, and why its softest colors are the most violent.',
    date: 'July 2026',
    read: '11 min read',
    cover: 'cover-red',
    featured: false,
    body: [
      { type: 'p', html: 'The prom sequence in <em>Carrie</em> is the most beautiful thing Brian De Palma ever shot, which is why it is also the most cruel. The light is amber. The camera is soft. The music is a slow, romantic string arrangement that sounds like it was written for a different film.' },
      { type: 'p', html: 'Carrie is wearing a dress her mother did not want her to wear. She is standing in a room full of people who have been told to be kind to her. For a moment, the room works. For a moment, she is a girl at a dance.' },
      { type: 'h2', html: 'The split diopter' },
      { type: 'p', html: 'De Palma uses a split diopter to keep two planes in focus at once: Carrie’s face and the bucket above her. The technique is usually described as a gimmick. Here it is a moral instrument. The audience sees both the girl and the thing that is about to happen to her. We are complicit in the framing.' },
      { type: 'quote', html: '“I can see your dirty pillows.”', cite: 'Chris Hargensen, <em>Carrie</em>' },
      { type: 'p', html: 'The color of rage in this film is not red. It is amber. It is the color of the light just before it goes out. The blood comes later, and it is almost secondary. The real violence is the moment the room decides that Carrie was never invited.' },
      { type: 'p', html: 'This is why <em>Carrie</em> belongs in the same conversation as <em>Black Swan</em>. Both films are about a room that promises to include you and then reveals that inclusion was a performance. Both films end with a body covered in something red. Both films understand that the most frightening thing in the world is a room full of people who are trying to be nice.' }
    ],
    relatedWorks: ['the-house-that-remembers-you', 'concubine']
  }
];

export const ideas = [
  { id: 'IDEA-001', type: 'Film concept', title: 'Suburban Static (Untitled)', spark: 'A woman returns to her childhood home and finds the television playing a live feed of the room she is standing in, five seconds behind.', maturity: 3, visibility: 'public', tags: ['uncanny', 'single location', 'video'], media: true },
  { id: 'IDEA-002', type: 'Novel seed', title: 'The Red Curtain Sequence', spark: 'A theatre that performs its audience. Every night the same people, the same seats, the same play—except the ending keeps changing.', maturity: 2, visibility: 'public', tags: ['theatre', 'ritual', 'identity'], media: false },
  { id: 'IDEA-003', type: 'Scene fragment', title: 'The Fourth Line', spark: 'A letter arrives with four lines. The first three are instructions. The fourth is a memory the recipient has not made yet.', maturity: 4, visibility: 'teaser', tags: ['epistolary', 'memory', 'house'], media: true },
  { id: 'IDEA-004', type: 'Character', title: 'The Usher', spark: 'A man who has worked every performance at the Orpheum since 1974. He remembers every audience member. He does not remember himself.', maturity: 3, visibility: 'public', tags: ['theatre', 'witness', 'uncanny'], media: false },
  { id: 'IDEA-005', type: 'Visual motif', title: 'Sodium Orange', spark: 'The exact color of a streetlamp outside a house you have never lived in. Use it whenever a character is about to be recognized incorrectly.', maturity: 4, visibility: 'public', tags: ['color', 'suburb', 'light'], media: true },
  { id: 'IDEA-006', type: 'Dream log', title: 'The Lawn at 4 A.M.', spark: 'A neighborhood where every lawn is the same lawn. A man is mowing his grass in the dark. He waves. He has been waving for an hour.', maturity: 1, visibility: 'public', tags: ['dream', 'suburb', 'loop'], media: false },
  { id: 'IDEA-007', type: 'Dialogue', title: '“Do not open it before dark.”', spark: 'Two people argue about whether the instruction is a warning or an invitation. The package has been on the table for three days. It is getting warm.', maturity: 2, visibility: 'public', tags: ['package', 'instruction', 'dread'], media: false },
  { id: 'IDEA-008', type: 'Film concept', title: 'The Quiet Room', spark: 'A sound engineer is hired to record the silence of an anechoic chamber. The silence records her back.', maturity: 3, visibility: 'teaser', tags: ['sound', 'chamber', 'horror'], media: true },
  { id: 'IDEA-009', type: 'Novel seed', title: 'Concubine: The West Wing', spark: 'A locked wing of a Cadogan Square house contains twenty-four rooms, one for each variation of a theme no one is allowed to play after midnight.', maturity: 3, visibility: 'private', tags: ['victorian', 'music', 'house'], media: false },
  { id: 'IDEA-010', type: 'Visual motif', title: 'The Folded Programme', spark: 'A B5 pamphlet left open on a seat. The page it is open to is always the same page, even when no one has touched it.', maturity: 2, visibility: 'private', tags: ['print', 'archive', 'object'], media: false }
];

export const profile = {
  name: 'MYKEL',
  role: 'Writer / filmmaker / archivist',
  location: 'Portland, Oregon',
  status: 'Listening',
  manifesto: 'I make work about rooms that remember, records that argue, and the small mechanical sounds a life makes when it is being filed. I am interested in the moment beauty becomes unbearable, and the moment a performance stops being a performance.',
  note: [
    'I started writing <em>The House That Remembers You</em> after a friend sent me a tape recorded in an empty room. The tape was eleven minutes long. Nine of those minutes were room tone. The other two contained a conversation between two people who were not in the room. I could not identify the voices. I could identify the room.',
    'The novel is about what a record does to a person who believes it. It is also about a town that has agreed to a version of events because the alternative would require everyone to admit they were standing on the landing.',
    'I work across fiction, film, and archival criticism because I do not experience them as separate rooms. A novel is a building. A film is a duration. A pamphlet is a door left open. The archive is the hallway that connects them.',
    'If you have received a package, the instruction is simple: do not open it before dark. If you have already opened it, read the letter again. The fourth line is the part that changes.'
  ],
  influences: {
    cinema: [
      { name: 'David Lynch', note: 'The dream that keeps correcting itself. A city that is also a corridor.', works: 'Mulholland Drive / Twin Peaks' },
      { name: 'Stanley Kubrick', note: 'The ritual behind the ordinary door. Control as a form of dread.', works: 'Eyes Wide Shut' },
      { name: 'Andrzej Żuławski', note: 'Love as a structural collapse. Performance after the wall.', works: 'Possession' },
      { name: 'Brian De Palma', note: 'The frame as a moral instrument. Soft light, sharp cruelty.', works: 'Carrie' },
      { name: 'Darren Aronofsky', note: 'Technique as a cage. The body as a building.', works: 'Black Swan' },
      { name: 'Sofia Coppola', note: 'Memory viewed through a window screen. Beauty as eulogy.', works: 'The Virgin Suicides' },
      { name: 'Gaspar Noé', note: 'The room as a nervous system. Light as a substance.', works: 'Climax / Enter the Void' }
    ],
    manga: [
      { name: 'Naoki Urasawa', note: 'The long game. A mystery that is really a study of institutional evil.', works: 'Monster' },
      { name: 'Tatsuki Fujimoto', note: 'Interiority as a special effect. Shame rendered cinematically.', works: 'Chainsaw Man' },
      { name: 'Victorian Gothic', note: 'The house as a character. Repression as architecture.', works: 'The genre itself' },
      { name: 'Junji Ito', note: 'The panel that refuses to look away. Body horror as landscape.', works: 'Uzumaki' }
    ],
    sound: [
      { name: 'Shoegaze', note: 'Beauty buried under texture. The vocal as another instrument.', works: 'My Bloody Valentine / Slowdive' },
      { name: 'Blackgaze', note: 'The moment the wall of sound becomes a room.', works: 'Deafheaven / Alcest' },
      { name: 'Gojira', note: 'Weight as a narrative device. The riff that behaves like a building.', works: 'From Mars to Sirius' },
      { name: 'Akira Yamaoka', note: 'Silence as a score. The sound of a room remembering.', works: 'Silent Hill 2' },
      { name: 'Niccolò Paganini', note: 'A theme that is also a set of auditions.', works: 'Caprice No. 24' }
    ],
    objects: [
      { name: 'Japanese pamphlets', note: 'B5 programmes as parallel films. The object that outlives the release.', works: '映画パンフレット' },
      { name: 'Pioneer LaserDisc', note: 'The weight of a format. A film you have to handle.', works: 'CLD-99' },
      { name: 'Reel-to-reel tape', note: 'The room tone before the room.', works: '1/4 inch / 15 ips' },
      { name: '35mm stills', note: 'A frame removed from time and made physical.', works: 'Contact sheets' }
    ]
  },
  desk: [
    { label: 'Currently studying', title: 'The World of Kanako pamphlet', note: 'B5, 32 pages. The interview is better than the film.' },
    { label: 'Currently spinning', title: 'From Mars to Sirius', note: 'Gojira. The weight of a room with no windows.' },
    { label: 'Currently drafting', title: 'Concubine, Act II', note: 'Variation 14. Clara learns what the west wing is for.' },
    { label: 'Currently watching', title: 'The Red Shoes', note: 'Again. The ballet sequence is a haunted house.' }
  ]
};

export const navItems = [
  { label: 'Works', href: '#/works', key: 'works' },
  { label: 'Articles', href: '#/articles', key: 'articles' },
  { label: 'Ideas', href: '#/ideas', key: 'ideas' },
  { label: 'About', href: '#/about', key: 'about' }
];

export const getWork = slug => works.find(w => w.slug === slug);
export const getArticle = slug => articles.find(a => a.slug === slug);

export function searchIndex() {
  const out = [];
  for (const w of works) {
    out.push({ title: w.title, meta: `${w.medium} / ${w.year}`, href: `#/works/${w.slug}`, kind: 'work' });
    for (const c of w.characters || []) out.push({ title: c.name, meta: `Character / ${w.title}`, href: `#/works/${w.slug}`, kind: 'character' });
  }
  for (const a of articles) out.push({ title: a.title, meta: `${a.category} / ${a.read}`, href: `#/articles/${a.slug}`, kind: 'article' });
  for (const i of ideas) if (i.visibility !== 'private') out.push({ title: i.title, meta: `${i.type} / ${i.id}`, href: '#/ideas', kind: 'idea' });
  out.push({ title: 'About MYKEL', meta: 'Portrait / manifesto', href: '#/about', kind: 'page' });
  out.push({ title: 'The Studio', meta: 'Private editing', href: '#/studio', kind: 'page' });
  return out;
}
