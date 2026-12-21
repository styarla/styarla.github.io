import Painting from '../hobbies/painting.svg';
import Pottery from '../hobbies/pottery.svg';
import Journaling from '../hobbies/journaling.svg';
import Florals from '../hobbies/florals.svg';
import Reading from '../hobbies/reading.svg';
import CrochetFlower from '../hobbies/crochetFlower.svg';
import CrochetCritters from '../hobbies/crochetCritters.svg';

interface Hobby {
  id: string;
  label: string;
  accessibleLabel: string;
  Icon: typeof Painting;
  position: string;
  tilt: string;
  tag: string;
  title: string;
  accent: string;
  dot?: string;
  text: string;
  fact: string;
}

export const hobbies: Hobby[] = [
  {
    id: 'painting', label: 'Painting', accessibleLabel: 'Learn about my painting hobby',
    Icon: Painting, position: '--left:10.5%; --bottom:4%; --w:19%;', tilt: '--rot:-6deg; --delay:0s;',
    tag: 'studio practice',
    title: 'Weekend Painting',
    accent: 'var(--dusty-pink)',
    text: 'Most Sundays start with a half-dry watercolor palette and a quick check of the fruit bowl. Whatever’s still good gets to sit for a portrait.',
    fact: 'I’m still mixing the perfect museum-wall gray-green.',
  },
  {
    id: 'pottery', label: 'Ceramics', accessibleLabel: 'Learn about my ceramics hobby',
    Icon: Pottery, position: '--left:24%; --bottom:2%; --w:14%;', tilt: '--rot:-2deg; --delay:.25s;',
    tag: 'hand-built ceramics',
    title: 'Clay & Ceramics',
    accent: 'var(--sage-green)',
    text: 'I build tiny pots and figures by hand. The slightly lopsided ones are my favorites. I haven’t tried the wheel yet.',
    fact: "I've named exactly one clay figurine. His name is Gerald.",
  },
  {
    id: 'journaling', label: 'Journaling', accessibleLabel: 'Learn about my journaling hobby',
    Icon: Journaling, position: '--left:38%; --bottom:3%; --w:15%;', tilt: '--rot:-3deg; --delay:.5s;',
    dot: 'var(--muted-red)',
    tag: 'daily pages',
    title: 'Journaling',
    accent: 'var(--dusty-pink)',
    text: 'Give me ten quiet minutes, a mug of coffee, and a blank page. By the bottom of it I usually have half a to-do list and half a diary entry.',
    fact: "I have eleven finished notebooks and can't bring myself to throw a single one away.",
  },
  {
    id: 'florals', label: 'Florals', accessibleLabel: 'Learn about my flower arranging hobby',
    Icon: Florals, position: '--left:54%; --bottom:9%; --w:16%;', tilt: '--rot:0deg; --delay:.75s;',
    tag: 'dried & foraged',
    title: 'Flower Arranging',
    accent: 'var(--soft-blue)',
    text: 'On Sunday afternoons I take home whatever’s left at the farmers market. A few dried stems have managed to stay in the pitcher through several changes of company.',
    fact: 'The copper pitcher was a thrift-store find I have refused to polish.',
  },
  {
    id: 'reading', label: 'Reading', accessibleLabel: 'Learn about my reading hobby',
    Icon: Reading, position: '--left:69%; --bottom:6%; --w:15%;', tilt: '--rot:2deg; --delay:1s;',
    tag: 'coffee-table books',
    title: 'Design Books & Coffee',
    accent: 'var(--sunshine-yellow)',
    text: 'The architecture books are here for the houses. The house tours are here for the rooms. Somewhere in that stack there’s a novel I’m trying to get back to.',
    fact: 'The mug has survived three moves and one dishwasher incident.',
  },
  {
    id: 'crochetFlower', label: 'Crochet', accessibleLabel: 'Learn about my crochet hobby',
    Icon: CrochetFlower, position: '--left:82%; --bottom:10%; --w:11%;', tilt: '--rot:5deg; --delay:1.25s;',
    tag: 'amigurumi',
    title: 'Crochet',
    accent: 'var(--dusty-pink)',
    text: 'One long winter, a string of YouTube tutorials taught me how to turn a loop of yarn into a flower. Now every TV episode comes with a few more stitches.',
    fact: 'This flower took four attempts before the petals stopped looking like teeth.',
  },
  {
    id: 'crochetCritters', label: 'Critters', accessibleLabel: 'Learn about my crochet critters hobby',
    Icon: CrochetCritters, position: '--left:93%; --bottom:5%; --w:13%;', tilt: '--rot:-3deg; --delay:1.5s;',
    tag: 'amigurumi friends',
    title: 'Crochet Critters',
    accent: 'var(--soft-blue)',
    text: 'I keep making tiny creatures for friends. The tricky part is giving them away before I get attached. Meet the chick and the octopus.',
    fact: 'The octopus has a name too. It is also Gerald. There is a pattern here.',
  },
];
