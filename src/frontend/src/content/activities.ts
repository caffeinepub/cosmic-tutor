export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Flashcard {
  term: string;
  definition: string;
}

export const quizzes = {
  'solar-system': [
    {
      question: 'What percentage of the solar system\'s total mass does the Sun contain?',
      options: ['75.5%', '85.2%', '99.8%', '100%'],
      correctIndex: 2,
      explanation: 'The Sun contains 99.8% of the solar system\'s total mass, making it the dominant gravitational force.'
    },
    {
      question: 'Which planet is known as the "Red Planet"?',
      options: ['Venus', 'Mars', 'Jupiter', 'Mercury'],
      correctIndex: 1,
      explanation: 'Mars is known as the "Red Planet" due to iron oxide dust on its surface.'
    },
    {
      question: 'Which planet has the strongest winds in the solar system?',
      options: ['Jupiter', 'Saturn', 'Uranus', 'Neptune'],
      correctIndex: 3,
      explanation: 'Neptune has the strongest winds in the solar system, reaching supersonic speeds.'
    },
    {
      question: 'What is the largest volcano in the solar system?',
      options: ['Mount Everest', 'Olympus Mons', 'Mauna Kea', 'Vesuvius'],
      correctIndex: 1,
      explanation: 'Olympus Mons on Mars is the largest volcano in the solar system.'
    },
    {
      question: 'Which region is home to Pluto?',
      options: ['Asteroid Belt', 'Oort Cloud', 'Kuiper Belt', 'Orion Spur'],
      correctIndex: 2,
      explanation: 'Pluto is located in the Kuiper Belt, a region beyond Neptune filled with icy objects.'
    },
    {
      question: 'How long does it take the solar system to orbit the galactic center?',
      options: ['23 million years', '230 million years', '2.3 billion years', '23 billion years'],
      correctIndex: 1,
      explanation: 'The solar system takes about 230 million years to complete one orbit around the galactic center.'
    }
  ],
  'black-holes': [
    {
      question: 'What is the "point of no return" boundary of a black hole called?',
      options: ['Singularity', 'Event Horizon', 'Accretion Disk', 'Photon Sphere'],
      correctIndex: 1,
      explanation: 'The Event Horizon is the boundary beyond which nothing, not even light, can escape.'
    },
    {
      question: 'Which black hole was the first to be directly imaged?',
      options: ['Sagittarius A*', 'M87*', 'Gaia BH1', 'Cygnus X-1'],
      correctIndex: 1,
      explanation: 'M87* was the first black hole ever imaged, captured in 2019 and located 55 million light-years away.'
    },
    {
      question: 'What is the process called where gravity stretches objects into long, thin shapes?',
      options: ['Time Dilation', 'Hawking Radiation', 'Spaghettification', 'Gravitational Lensing'],
      correctIndex: 2,
      explanation: 'Spaghettification is the process where intense gravity stretches objects into long, thin shapes like noodles.'
    },
    {
      question: 'How many times the Sun\'s mass is Sagittarius A*?',
      options: ['400,000', '4 million', '40 million', '400 million'],
      correctIndex: 1,
      explanation: 'Sagittarius A*, the supermassive black hole at the center of our Milky Way, is roughly 4 million times the Sun\'s mass.'
    },
    {
      question: 'What type of black hole is formed from the collapse of massive stars?',
      options: ['Supermassive', 'Stellar-Mass', 'Intermediate-Mass', 'Primordial'],
      correctIndex: 1,
      explanation: 'Stellar-Mass black holes are formed from the collapse of massive stars about 10–20 times the Sun\'s mass.'
    },
    {
      question: 'According to Stephen Hawking, how can black holes eventually disappear?',
      options: ['Collision', 'Hawking Radiation', 'Evaporation by heat', 'Gravitational waves'],
      correctIndex: 1,
      explanation: 'Hawking Radiation is a theory suggesting black holes slowly "leak" energy and can eventually evaporate.'
    }
  ],
  'stars': [
    {
      question: 'What is the longest stage of a star\'s life called?',
      options: ['Nebula', 'Protostar', 'Main Sequence', 'Red Giant'],
      correctIndex: 2,
      explanation: 'The Main Sequence is the longest stage of a star\'s life, where it stably fuses hydrogen into helium.'
    },
    {
      question: 'What spectral type is our Sun?',
      options: ['O2V', 'A5V', 'G2V', 'M1V'],
      correctIndex: 2,
      explanation: 'Our Sun is a G2V type star, a yellow main sequence star.'
    },
    {
      question: 'Which is the closest star to Earth (besides the Sun)?',
      options: ['Sirius', 'Alpha Centauri', 'Proxima Centauri', 'Betelgeuse'],
      correctIndex: 2,
      explanation: 'Proxima Centauri is the closest star to Earth at 4.2 light-years away.'
    },
    {
      question: 'What do massive stars become after a supernova explosion?',
      options: ['White Dwarf', 'Red Giant', 'Neutron Star or Black Hole', 'Protostar'],
      correctIndex: 2,
      explanation: 'Massive stars explode as supernovae and leave behind either a Neutron Star or a Black Hole.'
    },
    {
      question: 'Which spectral class represents the hottest stars?',
      options: ['M (Red)', 'G (Yellow)', 'A (White)', 'O & B (Blue)'],
      correctIndex: 3,
      explanation: 'O & B (Blue) stars are the hottest, rarest, and most massive stars.'
    },
    {
      question: 'What is the brightest star in the night sky?',
      options: ['Polaris', 'Vega', 'Sirius', 'Betelgeuse'],
      correctIndex: 2,
      explanation: 'Sirius (Alpha Canis Majoris) is the brightest star in the night sky.'
    }
  ]
};

export const flashcards = {
  'solar-system': [
    { term: 'Terrestrial Planets', definition: 'The four inner rocky planets: Mercury, Venus, Earth, and Mars.' },
    { term: 'Giant Planets', definition: 'The four outer large planets: Jupiter, Saturn, Uranus, and Neptune.' },
    { term: 'Dwarf Planet', definition: 'Small, round objects like Pluto that orbit the Sun but haven\'t cleared their orbital neighborhood.' },
    { term: 'Asteroid Belt', definition: 'A region between Mars and Jupiter filled with millions of rocky remnants.' },
    { term: 'Kuiper Belt', definition: 'A region beyond Neptune containing icy objects, including Pluto.' },
    { term: 'Oort Cloud', definition: 'A distant giant shell of icy objects where many comets originate.' },
    { term: 'Great Red Spot', definition: 'A centuries-old storm on Jupiter, the largest planet in our solar system.' },
    { term: 'Olympus Mons', definition: 'The largest volcano in the solar system, located on Mars.' }
  ],
  'black-holes': [
    { term: 'Singularity', definition: 'The infinitely small and dense center where all the black hole\'s mass is concentrated.' },
    { term: 'Event Horizon', definition: 'The "point of no return" boundary where escape becomes impossible.' },
    { term: 'Accretion Disk', definition: 'A swirling, superheated disk of gas and dust orbiting the black hole.' },
    { term: 'Spaghettification', definition: 'The process where intense gravity stretches objects into long, thin shapes.' },
    { term: 'Time Dilation', definition: 'Time appears to slow down near a black hole compared to far away.' },
    { term: 'Hawking Radiation', definition: 'A theory suggesting black holes slowly leak energy and can evaporate.' },
    { term: 'Sagittarius A*', definition: 'The supermassive black hole at the center of our Milky Way galaxy.' },
    { term: 'M87*', definition: 'The first black hole ever imaged, located 55 million light-years away.' }
  ],
  'stars': [
    { term: 'Nebula', definition: 'Massive clouds of gas and dust where stars are born (Stellar Nurseries).' },
    { term: 'Protostar', definition: 'A hot, spinning clump of gas that will eventually become a star.' },
    { term: 'Main Sequence', definition: 'The longest stage of a star\'s life, where it fuses hydrogen into helium.' },
    { term: 'Red Giant', definition: 'An old star that has expanded after running out of hydrogen fuel.' },
    { term: 'White Dwarf', definition: 'The remnant of a low-mass star after it has shed its outer layers.' },
    { term: 'Supernova', definition: 'A massive explosion that occurs when a large star dies.' },
    { term: 'Neutron Star', definition: 'An extremely dense remnant left after a supernova explosion.' },
    { term: 'Spectral Type', definition: 'Classification system (O-B-A-F-G-K-M) ranking stars by temperature.' }
  ]
};
