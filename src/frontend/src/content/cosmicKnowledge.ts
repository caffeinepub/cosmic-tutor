export interface ContentSection {
  title: string;
  content: string;
  subsections?: {
    title: string;
    items: string[];
  }[];
  callout?: string;
}

export const cosmicKnowledge = {
  solarSystem: {
    title: 'The Solar System',
    intro: 'The solar system is a vast cosmic neighborhood bound together by the gravity of our star, the Sun, which contains 99.8% of the system\'s total mass. Formed approximately 4.6 billion years ago from a massive cloud of gas and dust, it now includes eight major planets, hundreds of moons, and millions of smaller celestial bodies like asteroids and comets.',
    sections: [
      {
        title: 'The Eight Major Planets',
        content: 'The planets are divided into two main categories based on their composition:',
        subsections: [
          {
            title: 'Terrestrial (Rocky) Planets',
            items: [
              'Mercury: Smallest planet and closest to the Sun; has no atmosphere.',
              'Venus: Hottest planet in the system due to a thick, toxic carbon dioxide atmosphere.',
              'Earth: Our home and the only known world to support life; roughly 70% of its surface is water.',
              'Mars: Known as the "Red Planet" due to iron oxide dust; home to the solar system\'s largest volcano, Olympus Mons.'
            ]
          },
          {
            title: 'Giant Planets',
            items: [
              'Jupiter: The largest planet—so massive it could fit all other planets combined twice over. It features the Great Red Spot, a centuries-old storm.',
              'Saturn: Famous for its spectacular and extensive ring system made of ice and rock.',
              'Uranus: An "ice giant" that rotates on its side, likely due to an ancient massive collision.',
              'Neptune: The farthest major planet; it has the strongest winds in the solar system, reaching supersonic speeds.'
            ]
          }
        ]
      },
      {
        title: 'Other Notable Components',
        subsections: [
          {
            title: 'Small Bodies',
            items: [
              'Dwarf Planets: Small, round objects like Pluto, Ceres, and Eris that orbit the Sun but haven\'t "cleared" their orbital neighborhood.',
              'Asteroid Belt: A region between Mars and Jupiter filled with millions of rocky remnants from the early solar system.',
              'Kuiper Belt & Oort Cloud: Beyond Neptune lies the Kuiper Belt (home to Pluto) and the distant Oort Cloud, a giant shell of icy objects where many comets originate.',
              'Moons: There are over 200 known moons orbiting the planets; Jupiter and Saturn lead the count with the most natural satellites.'
            ]
          }
        ],
        callout: 'The entire system is located in the Orion Spur, a small arm of the Milky Way galaxy, and takes about 230 million years to complete one orbit around the galactic center.'
      }
    ]
  },
  blackHoles: {
    title: 'Black Holes',
    intro: 'Black holes are regions of space where matter is squeezed so tightly that gravity prevents everything—including light—from escaping.',
    sections: [
      {
        title: 'Key Components',
        subsections: [
          {
            title: 'Structure',
            items: [
              'Singularity: The infinitely small and dense center where all the black hole\'s mass is concentrated.',
              'Event Horizon: The "point of no return" boundary. Once something crosses it, escape is impossible.',
              'Accretion Disk: A swirling, superheated disk of gas and dust orbiting the black hole that emits bright X-rays.'
            ]
          }
        ]
      },
      {
        title: 'Main Types of Black Holes',
        subsections: [
          {
            title: 'Classifications',
            items: [
              'Stellar-Mass: Formed from the collapse of massive stars (about 10–20 times the Sun\'s mass).',
              'Supermassive: Millions or billions of times the mass of our Sun, found at the center of most galaxies.',
              'Intermediate-Mass: A rare "missing link" between stellar and supermassive sizes.',
              'Primordial: Theoretical, tiny black holes possibly created just after the Big Bang.'
            ]
          }
        ]
      },
      {
        title: 'Notable Examples',
        subsections: [
          {
            title: 'Famous Black Holes',
            items: [
              'Sagittarius A*: The supermassive black hole at the center of our Milky Way, roughly 4 million times the Sun\'s mass.',
              'M87*: The first black hole ever imaged (in 2019), located 55 million light-years away.',
              'Gaia BH1: The closest known black hole to Earth, about 1,500 light-years away.'
            ]
          }
        ]
      },
      {
        title: 'Weird Physics',
        subsections: [
          {
            title: 'Extreme Phenomena',
            items: [
              'Spaghettification: The process where intense gravity stretches objects into long, thin shapes like noodles as they fall in.',
              'Time Dilation: Time appears to slow down for an observer near a black hole compared to someone far away.',
              'Hawking Radiation: A theory by Stephen Hawking suggesting black holes slowly "leak" energy and can eventually evaporate.'
            ]
          }
        ]
      }
    ]
  },
  stars: {
    title: 'Stars',
    intro: 'Stars are giant, glowing spheres of plasma held together by their own gravity. They are primarily made of hydrogen and helium and generate energy through nuclear fusion in their cores.',
    sections: [
      {
        title: 'Life Cycle of a Star',
        content: 'A star\'s life is a multi-stage journey that can last from a few million to trillions of years.',
        subsections: [
          {
            title: 'Stages',
            items: [
              'Nebula: Stars are born in massive clouds of gas and dust called Stellar Nurseries.',
              'Protostar: Gravity pulls the gas into a hot, spinning clump.',
              'Main Sequence: The longest stage of a star\'s life (like our Sun), where it stably fuses hydrogen into helium.',
              'Old Age: When hydrogen runs out, the star expands into a Red Giant or Supergiant.',
              'Stellar Remnant: The star\'s end depends on its mass—low-mass stars (like the Sun) become White Dwarfs; massive stars explode as a Supernova, leaving behind a Neutron Star or a Black Hole.'
            ]
          }
        ]
      },
      {
        title: 'Classification by Temperature (Spectral Type)',
        content: 'Astronomers use the O-B-A-F-G-K-M system to rank stars from hottest to coolest.',
        subsections: [
          {
            title: 'Spectral Classes',
            items: [
              'O & B (Blue): The hottest, rarest, and most massive.',
              'A (White): Very bright; examples include Sirius and Vega.',
              'G (Yellow): Our Sun is a G2V type star.',
              'M (Red): The coolest and most common stars, known as Red Dwarfs.'
            ]
          }
        ]
      },
      {
        title: 'Famous "Superstar" Records',
        subsections: [
          {
            title: 'Notable Stars',
            items: [
              'Closest Star: Proxima Centauri (4.2 light-years from Earth).',
              'Brightest Star (Night Sky): Sirius (Alpha Canis Majoris).',
              'Largest Known Star: Stephenson 2-18 (Milky Way) or WOH G64 (Large Magellanic Cloud), which are over 1,500 times wider than our Sun.',
              'Most Massive: R136a1, estimated at nearly 200 times the mass of the Sun.'
            ]
          }
        ]
      }
    ]
  }
};
