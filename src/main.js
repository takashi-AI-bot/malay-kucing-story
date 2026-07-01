import "./styles.css";
import "page-flip/src/Style/stPageFlip.css";
import { PageFlip } from "page-flip";

const NARRATION_STORAGE_KEY = "malay-kucing:narration-enabled";
const narrationByPage = {
  1: "/audio/page-01.m4a",
  4: "/audio/page-04.m4a",
  7: "/audio/page-07.m4a",
  11: "/audio/page-11.m4a",
  15: "/audio/page-15.m4a",
};
const interactionByPage = {
  3: {
    kicker: "Bill Cue",
    prompt: "Lift the bill and make its terms explicit before the room turns on him.",
    buttonLabel: "Lift the bill",
    revealedTitle: "The Bar's Terms",
    revealedLines: ["Solve, leave unchanged.", "Fail, become what you hide."],
    revealedNote: "Falco clears the page in one stroke. He does not.",
  },
  8: {
    kicker: "Pressure Cue",
    prompt: "Force Ann G's fog into a plain answer and hold the line there.",
    buttonLabel: "Force the answer",
    revealedTitle: "What Breaks The Fog",
    revealedLines: ["Yes.", "No.", "Anything else is stalling."],
    revealedNote: "The win is refusing the spiral, not out-talking it.",
  },
  13: {
    kicker: "Choice Cue",
    prompt: "Take the final answer and lock the story on the version of himself he keeps.",
    buttonLabel: "Take the answer",
    revealedTitle: "The Ending He Chooses",
    revealedLines: ["I stay."],
    revealedNote: "He keeps the sharper self instead of the safer one.",
  },
};

const coverScene = {
  kind: "cover",
  slug: "cover",
  label: "Interactive Storybook",
  title: "Malay Kucing",
  summary:
    "A disciplined family man fails a strange bar riddle, becomes something half-cat and half-legend, and learns that staying changed may cost less than turning back.",
  detail:
    "Read the full story page by page. The cover is index 0, the story begins at index 1.",
};

const storyPages = [
  {
    page: 1,
    slug: "before-the-myth",
    title: "The Man Before The Myth",
    blocks: [
      {
        type: "paragraph",
        text: "By day, he was disciplined, athletic, and difficult to intimidate.",
      },
      {
        type: "paragraph",
        text: "He loved the clean snap of a badminton rally, the lift of a good surf break, and the quiet ritual of a cigar at the end of a long week. His life, however, was not built from habits alone. It was built from people.",
      },
      {
        type: "paragraph",
        text: "There was Aynat, his Ukrainian girlfriend, direct enough to cut through any excuse.",
      },
      {
        type: "paragraph",
        text: "There were his three daughters from earlier marriages: the first had finished her studies and was doing well in life, the second had also finished her studies and found her own steady path, and the youngest had failed exams more than once, yet still did well because she understood people, pressure, and the streets better than most.",
      },
      {
        type: "paragraph",
        text: "To Falco, his best companion, he was predictable. To Ann G, Steve, and Tom, he was someone worth testing.",
      },
      {
        type: "paragraph",
        text: "No one yet knew he was becoming Malay Kucing.",
      },
    ],
  },
  {
    page: 2,
    slug: "one-drink",
    title: "One Drink",
    blocks: [
      {
        type: "paragraph",
        text: "One evening, after too many weeks lost to work and routine, Falco called.",
      },
      {
        type: "paragraph",
        text: "\"One drink,\" he said. \"No excuses.\"",
      },
      {
        type: "paragraph",
        text: "\"That is how bad decisions begin,\" he replied.",
      },
      {
        type: "paragraph",
        text: "\"Only the memorable ones.\"",
      },
      {
        type: "paragraph",
        text: "They met in a part of town neither of them usually visited. The streets were too quiet. The lamps felt older than the buildings. At the end of a narrow lane stood a bar with no sign, only a bronze cat above the door.",
      },
      {
        type: "paragraph",
        text: "When they entered, the bell rang on its own.",
      },
    ],
  },
  {
    page: 3,
    slug: "the-bill",
    title: "The Bill",
    blocks: [
      {
        type: "paragraph",
        text: "They drank. They laughed. They remembered old wins and old mistakes.",
      },
      {
        type: "paragraph",
        text: "Then the bill arrived.",
      },
      {
        type: "paragraph",
        text: "There was no price on it. Only a line in black ink:",
      },
      {
        type: "quote",
        text: "Not every debt is paid with money. Solve, and leave unchanged. Fail, and become what you hide.",
      },
      {
        type: "paragraph",
        text: "Beneath it sat a mathematical equation so elegant it looked less like a puzzle than a verdict.",
      },
      {
        type: "paragraph",
        text: "Falco glanced at it once. \"That is all?\" He wrote the answer in a single stroke.",
      },
      {
        type: "paragraph",
        text: "Then the paper turned. Now it faced the Malaysian friend.",
      },
      {
        type: "paragraph",
        text: "He stared. He calculated. He guessed. He failed.",
      },
      {
        type: "paragraph",
        text: "The owner of the bar took back the paper and said, quietly, \"Then let the truth take shape.\"",
      },
    ],
  },
  {
    page: 4,
    slug: "the-turning",
    title: "The Turning",
    blocks: [
      {
        type: "paragraph",
        text: "The lights shivered.",
      },
      {
        type: "paragraph",
        text: "His fingers sharpened first, not into something monstrous, but into something precise. His hearing widened. His balance deepened. His eyes caught every movement before it finished happening. Strength tightened inside him like a drawn line.",
      },
      {
        type: "paragraph",
        text: "He was no longer only a man.",
      },
      {
        type: "paragraph",
        text: "He was Malay Kucing.",
      },
      {
        type: "paragraph",
        text: "Falco did not run. He stared, swallowed once, and said, \"This will be difficult to explain to Aynat.\"",
      },
      {
        type: "paragraph",
        text: "That was the first real problem.",
      },
    ],
  },
  {
    page: 5,
    slug: "aynat",
    title: "Aynat",
    blocks: [
      {
        type: "paragraph",
        text: "At the door, he hesitated.",
      },
      {
        type: "paragraph",
        text: "Aynat opened it before he could knock twice. She looked at his altered face, the tail behind him, the light in his eyes, and said nothing for a long moment.",
      },
      {
        type: "paragraph",
        text: "Then she asked, \"Did you do something stupid with Falco?\"",
      },
      {
        type: "paragraph",
        text: "He nodded.",
      },
      {
        type: "paragraph",
        text: "\"Alcohol?\"",
      },
      {
        type: "paragraph",
        text: "\"Yes.\"",
      },
      {
        type: "paragraph",
        text: "\"Math?\"",
      },
      {
        type: "paragraph",
        text: "\"Unfortunately, yes.\"",
      },
      {
        type: "paragraph",
        text: "She closed her eyes, took one breath, and opened them again. \"Good,\" she said.",
      },
      {
        type: "paragraph",
        text: "\"Good?\"",
      },
      {
        type: "paragraph",
        text: "\"If the answer had been another woman, I would be angrier.\"",
      },
      {
        type: "paragraph",
        text: "Then she stepped aside. \"Come in. But you are explaining this properly.\"",
      },
    ],
  },
  {
    page: 6,
    slug: "the-daughters",
    title: "The Daughters",
    blocks: [
      {
        type: "paragraph",
        text: "The daughters reacted in three different ways.",
      },
      {
        type: "paragraph",
        text: "The eldest, already successful and composed, folded her arms and examined him carefully. \"You still look worried before you speak,\" she said. \"So I assume you are still Dad.\"",
      },
      {
        type: "paragraph",
        text: "The second, practical and steady in her own life, circled him once and frowned. \"If this is some kind of phase,\" she said, \"it is a very expensive one.\"",
      },
      {
        type: "paragraph",
        text: "The youngest walked closest. She had failed exams, survived embarrassment, and learned early that confidence and survival were cousins. She looked at him longer than the others and said, \"I do not care what you look like. Just do not lie to us.\"",
      },
      {
        type: "paragraph",
        text: "That landed harder than the transformation.",
      },
      {
        type: "paragraph",
        text: "Then the eldest asked the question none of them could avoid: \"Are you still you?\"",
      },
      {
        type: "paragraph",
        text: "He wanted to answer at once. Instead he said, \"I think so. But I may need to prove it.\"",
      },
    ],
  },
  {
    page: 7,
    slug: "the-terms",
    title: "The Terms",
    blocks: [
      {
        type: "paragraph",
        text: "That night, the bronze cat from the bar appeared in his dream and spoke with the owner's voice.",
      },
      {
        type: "paragraph",
        text: "\"You were not cursed for failing a riddle,\" it said. \"You were revealed by it.\"",
      },
      {
        type: "paragraph",
        text: "To return to ordinary human form, Malay Kucing would have to defeat the three people who fed on his weakness:",
      },
      {
        type: "list",
        items: [
          "Ann G, who could turn a simple conversation into fog.",
          "Steve, who treated every exchange rate like a battlefield.",
          "Tom, who changed processes, blamed others, and talked well enough to make confusion sound intelligent.",
        ],
      },
      {
        type: "paragraph",
        text: "\"They are not your enemies because they oppose you,\" said the voice. \"They are your enemies because you have let them shape you.\"",
      },
      {
        type: "paragraph",
        text: "\"And if I defeat them?\"",
      },
      {
        type: "paragraph",
        text: "\"The door back to your old life will open.\"",
      },
    ],
  },
  {
    page: 8,
    slug: "ann-g",
    title: "Ann G",
    blocks: [
      {
        type: "paragraph",
        text: "Ann G never attacked directly. She exhausted people.",
      },
      {
        type: "paragraph",
        text: "Malay Kucing met her in a room where one answer should have settled everything.",
      },
      {
        type: "paragraph",
        text: "\"So we agree?\" he asked.",
      },
      {
        type: "paragraph",
        text: "Ann G smiled faintly. \"Agree in what sense? Because if we are being precise, the context of agreement depends on whether the original framing was valid, and I am not convinced it was.\"",
      },
      {
        type: "paragraph",
        text: "Before, he would have spent an hour trying to untangle her meaning.",
      },
      {
        type: "paragraph",
        text: "This time he said, \"Yes or no.\"",
      },
      {
        type: "paragraph",
        text: "She blinked. \"That is too simplistic.\"",
      },
      {
        type: "paragraph",
        text: "\"Yes,\" he repeated, \"or no.\"",
      },
      {
        type: "paragraph",
        text: "When she tried to disappear into complexity again, he did not follow. He held the line until the fog had nowhere left to spread.",
      },
      {
        type: "paragraph",
        text: "At last, forced into plain speech, she lost her power. Ann G fell first.",
      },
    ],
  },
  {
    page: 9,
    slug: "steve",
    title: "Steve",
    blocks: [
      {
        type: "paragraph",
        text: "Steve respected only leverage.",
      },
      {
        type: "paragraph",
        text: "He met Malay Kucing the way he met everyone else: smiling, calculating, already preparing to win more than the exchange required.",
      },
      {
        type: "paragraph",
        text: "\"That rate does not work for me,\" Steve said.",
      },
      {
        type: "paragraph",
        text: "\"It is fair,\" said Malay Kucing.",
      },
      {
        type: "paragraph",
        text: "\"Fair is a weak opening position.\"",
      },
      {
        type: "paragraph",
        text: "\"So is greed.\"",
      },
      {
        type: "paragraph",
        text: "Steve leaned in, testing. \"You can move more.\"",
      },
      {
        type: "paragraph",
        text: "\"I can walk away more easily than you think.\"",
      },
      {
        type: "paragraph",
        text: "That changed the room.",
      },
      {
        type: "paragraph",
        text: "From badminton he had timing. From surfing he had balance. From fatherhood he had patience.",
      },
      {
        type: "paragraph",
        text: "He did not rush the bargain. He let Steve press too far, reveal too much, and discover too late that not every man could be worn down by repetition.",
      },
      {
        type: "paragraph",
        text: "Steve fell second.",
      },
    ],
  },
  {
    page: 10,
    slug: "tom",
    title: "Tom",
    blocks: [
      {
        type: "paragraph",
        text: "Tom was the most dangerous because he sounded reasonable.",
      },
      {
        type: "paragraph",
        text: "He could explain a process so smoothly that people would follow him without resistance, only for him to erase it later, replace it, and blame the resulting chaos on the people who had trusted him.",
      },
      {
        type: "paragraph",
        text: "When Malay Kucing faced him, Tom was already talking.",
      },
      {
        type: "paragraph",
        text: "\"The issue,\" Tom said, \"is not that the process changed. The issue is that the team failed to adapt quickly enough to the revised operational reality.\"",
      },
      {
        type: "paragraph",
        text: "\"You changed it on Tuesday,\" said Malay Kucing.",
      },
      {
        type: "paragraph",
        text: "Tom smiled. \"That is one interpretation.\"",
      },
      {
        type: "paragraph",
        text: "\"You rejected your own version on Wednesday.\"",
      },
      {
        type: "paragraph",
        text: "\"Because new facts emerged.\"",
      },
      {
        type: "paragraph",
        text: "\"You blamed the team on Thursday.\"",
      },
      {
        type: "paragraph",
        text: "Tom said nothing.",
      },
      {
        type: "paragraph",
        text: "Malay Kucing stepped closer. \"You are not a victim of confusion,\" he said. \"You manufacture it, then hide behind your own voice.\"",
      },
      {
        type: "paragraph",
        text: "For the first time, Tom had no speech ready. Pinned to sequence, memory, and daylight, he had nowhere left to go.",
      },
      {
        type: "paragraph",
        text: "Tom fell last.",
      },
    ],
  },
  {
    page: 11,
    slug: "the-return",
    title: "The Return",
    blocks: [
      {
        type: "paragraph",
        text: "That night, Malay Kucing and Falco returned to the hidden bar.",
      },
      {
        type: "paragraph",
        text: "The owner was waiting, polishing a glass that never seemed to become cleaner or dirtier.",
      },
      {
        type: "paragraph",
        text: "\"You have done what was required,\" the owner said. \"You may return to the life you had before.\"",
      },
      {
        type: "paragraph",
        text: "Falco stepped forward first. \"Make him human again.\"",
      },
      {
        type: "paragraph",
        text: "The owner nodded. \"Yes. On one condition.\"",
      },
      {
        type: "paragraph",
        text: "Falco's face tightened. \"Of course.\"",
      },
      {
        type: "paragraph",
        text: "The owner looked at Malay Kucing. \"He must spend the rest of his life serving the version of himself that solved nothing, changed nothing, and remained safe.\"",
      },
      {
        type: "paragraph",
        text: "The room went still.",
      },
      {
        type: "paragraph",
        text: "That was the real price.",
      },
    ],
  },
  {
    page: 12,
    slug: "falco",
    title: "Falco",
    blocks: [
      {
        type: "paragraph",
        text: "For the first time since the transformation, Falco had no easy answer.",
      },
      {
        type: "paragraph",
        text: "\"Maybe normal is enough,\" he said quietly. \"Maybe that is not surrender. Maybe that is peace.\"",
      },
      {
        type: "paragraph",
        text: "Malay Kucing looked at him.",
      },
      {
        type: "paragraph",
        text: "\"Is that what you chose?\"",
      },
      {
        type: "paragraph",
        text: "Falco gave a tired smile. \"No. I chose the correct equation.\"",
      },
      {
        type: "paragraph",
        text: "\"That is not the same thing.\"",
      },
      {
        type: "paragraph",
        text: "Falco laughed once, but there was no humor in it. \"No,\" he said. \"It is not.\"",
      },
    ],
  },
  {
    page: 13,
    slug: "the-choice",
    title: "The Choice",
    blocks: [
      {
        type: "paragraph",
        text: "Malay Kucing thought of home.",
      },
      {
        type: "paragraph",
        text: "Of Aynat, who had seen something impossible and demanded honesty instead of comfort. Of the eldest daughter, who trusted calm more than appearances. Of the second, who knew stability had to be earned. Of the youngest, who could forgive failure but not pretense.",
      },
      {
        type: "paragraph",
        text: "Before, he had lived carefully. Now he understood something better: there are versions of safety that cost more than danger.",
      },
      {
        type: "paragraph",
        text: "He turned to the owner. \"If becoming human again means shrinking back into the man who tolerated all this, then no.\"",
      },
      {
        type: "paragraph",
        text: "He looked once at Falco. \"You helped me enter,\" he said. \"I will choose how I leave.\"",
      },
      {
        type: "paragraph",
        text: "Then he gave the only answer that mattered.",
      },
      {
        type: "paragraph",
        text: "\"I stay.\"",
      },
    ],
  },
  {
    page: 14,
    slug: "the-new-shape",
    title: "The New Shape",
    blocks: [
      {
        type: "paragraph",
        text: "So he did not return to normal.",
      },
      {
        type: "paragraph",
        text: "He returned to alignment.",
      },
      {
        type: "paragraph",
        text: "By day, he was still with his family. Still played badminton. Still chased surf when the sea allowed it. Still lit a cigar when the week had earned one.",
      },
      {
        type: "paragraph",
        text: "But now he moved through the city differently.",
      },
      {
        type: "paragraph",
        text: "He no longer lost hours to nonsense. He no longer bargained away value just to end discomfort. He no longer confused polished talk with truth.",
      },
      {
        type: "paragraph",
        text: "Ann G's fog no longer ruled him. Steve's pressure no longer moved him. Tom's performance no longer reduced him.",
      },
    ],
  },
  {
    page: 15,
    slug: "malay-kucing",
    title: "Malay Kucing",
    blocks: [
      {
        type: "paragraph",
        text: "And when people whispered the name Malay Kucing, they no longer meant punishment.",
      },
      {
        type: "paragraph",
        text: "They meant precision. They meant patience. They meant a protector with cat-silent steps and an old human heart.",
      },
      {
        type: "paragraph",
        text: "At home, Aynat still looked at him as if she expected a proper explanation one day. The eldest still tested every answer for substance. The second still measured whether things worked in real life. The youngest still spotted lies before they were fully spoken.",
      },
      {
        type: "paragraph",
        text: "He loved them for it.",
      },
      {
        type: "paragraph",
        text: "Falco still called sometimes with the same dangerous idea: \"One drink. No excuses.\"",
      },
      {
        type: "paragraph",
        text: "This time, Malay Kucing smiled before answering. \"Only if we check the bill first.\"",
      },
    ],
  },
];

const pageArtDirection = {
  1: {
    variant: "portrait",
    layout: "split",
    palette: "bronze",
    motifs: ["Badminton", "Surf break", "Family first"],
  },
  2: {
    variant: "alley",
    layout: "reverse",
    palette: "tide",
    motifs: ["Quiet lane", "No sign", "Bronze cat"],
  },
  3: {
    variant: "ledger",
    layout: "stack",
    palette: "parchment",
    motifs: ["No price", "Black ink", "Elegant verdict"],
  },
  4: {
    variant: "reveal",
    layout: "reverse",
    palette: "ember",
    motifs: ["Lights shivered", "Balance deepened", "Truth took shape"],
  },
  5: {
    variant: "hearth",
    layout: "split",
    palette: "rose",
    motifs: ["Door opens", "One breath", "Explain this properly"],
  },
  6: {
    variant: "portrait",
    layout: "center",
    palette: "steel",
    motifs: ["Three daughters", "Three reactions", "Prove it"],
  },
  7: {
    variant: "ledger",
    layout: "stack",
    palette: "bronze",
    motifs: ["Dream terms", "Three enemies", "Old life or change"],
  },
  8: {
    variant: "duel",
    layout: "reverse",
    palette: "mist",
    motifs: ["Yes or no", "No fog", "Hold the line"],
  },
  9: {
    variant: "duel",
    layout: "split",
    palette: "jade",
    motifs: ["Fair rate", "Walk away", "Leverage breaks"],
  },
  10: {
    variant: "ledger",
    layout: "reverse",
    palette: "ember",
    motifs: ["Tuesday", "Wednnesday", "Thursday"],
  },
  11: {
    variant: "threshold",
    layout: "center",
    palette: "amber",
    motifs: ["Back to the bar", "One condition", "Real price"],
  },
  12: {
    variant: "hearth",
    layout: "reverse",
    palette: "parchment",
    motifs: ["Maybe normal", "Correct equation", "Not the same thing"],
  },
  13: {
    variant: "threshold",
    layout: "center",
    palette: "olive",
    motifs: ["Home", "Safety has a price", "I stay"],
  },
  14: {
    variant: "reveal",
    layout: "split",
    palette: "jade",
    motifs: ["No return to normal", "Return to alignment", "Fog no longer rules"],
  },
  15: {
    variant: "portrait",
    layout: "stack",
    palette: "amber",
    motifs: ["Precision", "Patience", "Check the bill first"],
  },
};

const scenePalettes = {
  bronze: {
    accent: "#d0a562",
    soft: "rgba(208, 165, 98, 0.24)",
    bright: "#f6dfb6",
    glowA: "rgba(208, 165, 98, 0.26)",
    glowB: "rgba(92, 130, 141, 0.18)",
  },
  tide: {
    accent: "#6ab2be",
    soft: "rgba(106, 178, 190, 0.22)",
    bright: "#c8edf2",
    glowA: "rgba(106, 178, 190, 0.24)",
    glowB: "rgba(37, 73, 100, 0.2)",
  },
  parchment: {
    accent: "#d8c3a0",
    soft: "rgba(216, 195, 160, 0.2)",
    bright: "#f4eadb",
    glowA: "rgba(216, 195, 160, 0.2)",
    glowB: "rgba(114, 101, 82, 0.18)",
  },
  ember: {
    accent: "#d07a51",
    soft: "rgba(208, 122, 81, 0.22)",
    bright: "#f0ccb7",
    glowA: "rgba(208, 122, 81, 0.24)",
    glowB: "rgba(99, 43, 25, 0.2)",
  },
  rose: {
    accent: "#d48a8e",
    soft: "rgba(212, 138, 142, 0.22)",
    bright: "#f2d4d6",
    glowA: "rgba(212, 138, 142, 0.24)",
    glowB: "rgba(102, 62, 71, 0.18)",
  },
  steel: {
    accent: "#9caeb9",
    soft: "rgba(156, 174, 185, 0.22)",
    bright: "#dde7ec",
    glowA: "rgba(156, 174, 185, 0.22)",
    glowB: "rgba(67, 89, 104, 0.2)",
  },
  mist: {
    accent: "#8cb7b1",
    soft: "rgba(140, 183, 177, 0.22)",
    bright: "#d6ebe7",
    glowA: "rgba(140, 183, 177, 0.24)",
    glowB: "rgba(61, 95, 93, 0.18)",
  },
  jade: {
    accent: "#60b692",
    soft: "rgba(96, 182, 146, 0.22)",
    bright: "#cff0df",
    glowA: "rgba(96, 182, 146, 0.24)",
    glowB: "rgba(31, 89, 68, 0.2)",
  },
  amber: {
    accent: "#c99a44",
    soft: "rgba(201, 154, 68, 0.22)",
    bright: "#f0ddb5",
    glowA: "rgba(201, 154, 68, 0.24)",
    glowB: "rgba(92, 63, 24, 0.18)",
  },
  olive: {
    accent: "#9cb263",
    soft: "rgba(156, 178, 99, 0.22)",
    bright: "#dde9b8",
    glowA: "rgba(156, 178, 99, 0.24)",
    glowB: "rgba(74, 93, 34, 0.18)",
  },
};

const mascotPoseByVariant = {
  portrait: "wave",
  alley: "curious",
  ledger: "curious",
  reveal: "alert",
  hearth: "calm",
  duel: "alert",
  threshold: "calm",
};

const mascotPoses = {
  wave: `
    <svg class="scene__mascot" viewBox="0 0 64 64" role="img" aria-hidden="true">
      <ellipse cx="32" cy="36" rx="21" ry="19" fill="var(--scene-accent)" />
      <polygon points="13,20 24,5 27,24" fill="var(--scene-accent)" />
      <polygon points="51,20 40,5 37,24" fill="var(--scene-accent)" />
      <circle cx="24" cy="35" r="3.2" fill="var(--mark)" />
      <circle cx="40" cy="35" r="3.2" fill="var(--mark)" />
      <path d="M28 45 Q32 49 36 45" stroke="var(--mark)" stroke-width="2.4" fill="none" stroke-linecap="round" />
      <path d="M12 39 L1 35 M12 43 L1 47" stroke="var(--scene-accent)" stroke-width="1.6" stroke-linecap="round" />
      <path d="M52 39 L63 35 M52 43 L63 47" stroke="var(--scene-accent)" stroke-width="1.6" stroke-linecap="round" />
      <ellipse cx="50" cy="14" rx="5" ry="7" fill="var(--scene-accent)" transform="rotate(24 50 14)" />
    </svg>
  `,
  curious: `
    <svg class="scene__mascot" viewBox="0 0 64 64" role="img" aria-hidden="true">
      <g transform="rotate(-9 32 34)">
        <ellipse cx="32" cy="36" rx="21" ry="19" fill="var(--scene-accent)" />
        <polygon points="13,22 22,7 27,25" fill="var(--scene-accent)" />
        <polygon points="51,18 41,10 38,23" fill="var(--scene-accent)" />
        <circle cx="24" cy="35" r="3.6" fill="var(--mark)" />
        <circle cx="40" cy="35" r="3.6" fill="var(--mark)" />
        <path d="M28 45 Q32 47 36 45" stroke="var(--mark)" stroke-width="2.2" fill="none" stroke-linecap="round" />
        <path d="M12 39 L1 36 M12 43 L2 47" stroke="var(--scene-accent)" stroke-width="1.6" stroke-linecap="round" />
        <path d="M52 39 L63 37 M52 43 L62 47" stroke="var(--scene-accent)" stroke-width="1.6" stroke-linecap="round" />
      </g>
    </svg>
  `,
  alert: `
    <svg class="scene__mascot" viewBox="0 0 64 64" role="img" aria-hidden="true">
      <ellipse cx="32" cy="37" rx="21" ry="18" fill="var(--scene-accent)" />
      <polygon points="12,18 24,2 28,23" fill="var(--scene-accent)" />
      <polygon points="52,18 40,2 36,23" fill="var(--scene-accent)" />
      <circle cx="24" cy="35" r="4.2" fill="var(--mark)" />
      <circle cx="40" cy="35" r="4.2" fill="var(--mark)" />
      <path d="M27 46 Q32 43 37 46" stroke="var(--mark)" stroke-width="2.4" fill="none" stroke-linecap="round" />
      <path d="M11 38 L0 33 M11 42 L0 45" stroke="var(--scene-accent)" stroke-width="1.6" stroke-linecap="round" />
      <path d="M53 38 L64 33 M53 42 L64 45" stroke="var(--scene-accent)" stroke-width="1.6" stroke-linecap="round" />
    </svg>
  `,
  calm: `
    <svg class="scene__mascot" viewBox="0 0 64 64" role="img" aria-hidden="true">
      <ellipse cx="32" cy="37" rx="21" ry="18" fill="var(--scene-accent)" />
      <polygon points="14,22 24,9 27,25" fill="var(--scene-accent)" />
      <polygon points="50,22 40,9 37,25" fill="var(--scene-accent)" />
      <path d="M21 35 Q24 33 27 35" stroke="var(--mark)" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <path d="M37 35 Q40 33 43 35" stroke="var(--mark)" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <path d="M28 45 Q32 47 36 45" stroke="var(--mark)" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <path d="M12 39 L2 37 M12 43 L3 47" stroke="var(--scene-accent)" stroke-width="1.6" stroke-linecap="round" />
      <path d="M52 39 L62 37 M52 43 L61 47" stroke="var(--scene-accent)" stroke-width="1.6" stroke-linecap="round" />
    </svg>
  `,
};

function renderMascot(scene) {
  const pose = scene.kind === "cover" ? "wave" : mascotPoseByVariant[scene.variant] ?? "calm";

  return `<span class="scene__mascot-wrap">${mascotPoses[pose] ?? mascotPoses.calm}</span>`;
}

const pageScenes = storyPages.map((page) => ({
  kind: "page",
  ...page,
  ...pageArtDirection[page.page],
  audioSrc: narrationByPage[page.page] ?? null,
  interaction: interactionByPage[page.page] ?? null,
}));
const scenes = [coverScene, ...pageScenes];
const bookSpreads = [
  { id: coverScene.slug, scene: coverScene, isCover: true },
  ...pageScenes.map((scene) => ({ id: scene.slug, scene, isCover: false })),
];

const app = document.querySelector("#app");
const state = {
  spreadIndex: 0,
  narrationEnabled: readNarrationPreference(),
  narrationStatus: "off",
  activeAudio: null,
  revealedScenes: new Set(),
};

let pageFlip = null;

runStoryChecks();
renderApp();
initBook();
app.addEventListener("click", handleAppClick);
window.addEventListener("keydown", handleKeydown);
void syncNarration();

function runStoryChecks() {
  const pagesAreSequential = storyPages.every((scene, index) => scene.page === index + 1);
  const allPagesHaveBlocks = storyPages.every(
    (scene) => Array.isArray(scene.blocks) && scene.blocks.length > 0,
  );
  const allPagesHaveArtDirection = pageScenes.every(
    (scene) =>
      typeof scene.variant === "string" &&
      typeof scene.layout === "string" &&
      typeof scene.palette === "string" &&
      Array.isArray(scene.motifs) &&
      scene.motifs.length >= 3 &&
      scene.motifs.every((motif) => typeof motif === "string" && motif.length > 0) &&
      scenePalettes[scene.palette],
  );
  const distinctVariantCount = new Set(pageScenes.map((scene) => scene.variant)).size;
  const adjacentPagesStayDistinct = pageScenes.every((scene, index) => {
    if (index === 0) {
      return true;
    }

    const previousScene = pageScenes[index - 1];

    return (
      scene.variant !== previousScene.variant ||
      scene.layout !== previousScene.layout ||
      scene.palette !== previousScene.palette
    );
  });
  const audioFieldsAreValid = pageScenes.every(
    (scene) => scene.audioSrc === null || typeof scene.audioSrc === "string",
  );
  const interactiveSceneCount = pageScenes.filter((scene) => scene.interaction).length;
  const interactiveScenesAreValid = pageScenes.every((scene) => {
    if (!scene.interaction) {
      return true;
    }

    return (
      typeof scene.interaction.kicker === "string" &&
      typeof scene.interaction.prompt === "string" &&
      typeof scene.interaction.buttonLabel === "string" &&
      typeof scene.interaction.revealedTitle === "string" &&
      Array.isArray(scene.interaction.revealedLines) &&
      scene.interaction.revealedLines.length > 0 &&
      scene.interaction.revealedLines.every((line) => typeof line === "string" && line.length > 0) &&
      typeof scene.interaction.revealedNote === "string"
    );
  });
  const narrationCoverageIsIntentional =
    pageScenes.some((scene) => hasSceneAudio(scene)) &&
    pageScenes.some((scene) => !hasSceneAudio(scene));

  if (
    !pagesAreSequential ||
    !allPagesHaveBlocks ||
    !allPagesHaveArtDirection ||
    !audioFieldsAreValid ||
    !interactiveScenesAreValid
  ) {
    throw new Error("Story scene data is incomplete.");
  }

  if (distinctVariantCount < 5 || !adjacentPagesStayDistinct) {
    throw new Error("Visual scene direction is underspecified.");
  }

  if (interactiveSceneCount < 3) {
    throw new Error("Interaction cues should cover at least three scenes.");
  }

  if (!narrationCoverageIsIntentional) {
    throw new Error("Narration coverage should include audio and text-only pages.");
  }

  if (bookSpreads.length !== scenes.length) {
    throw new Error("Book spreads must map one-to-one with cover plus story pages.");
  }
}

function renderApp() {
  app.innerHTML = `
    <main class="app-shell">
      <div class="book-frame">
        <div id="book" class="book"></div>
      </div>
      <footer class="app-controls">
        <div class="app-controls__meta">
          <p class="app-controls__status" data-role="status"></p>
          <div class="app-controls__narration">
            <button
              type="button"
              class="narration-button"
              data-toggle-narration
              aria-pressed="false"
            ></button>
            <p class="app-controls__narration-note" data-role="narration-note"></p>
          </div>
        </div>
        <nav class="app-controls__nav" aria-label="Story navigation">
          <button type="button" class="nav-button nav-button--ghost" data-step="-1">Previous</button>
          <button type="button" class="nav-button" data-step="1">Next</button>
        </nav>
      </footer>
    </main>
  `;
}

function initBook() {
  const bookEl = document.getElementById("book");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  pageFlip = new PageFlip(bookEl, {
    width: 380,
    height: 560,
    size: "stretch",
    minWidth: 260,
    maxWidth: 620,
    minHeight: 380,
    maxHeight: 860,
    usePortrait: true,
    useMouseEvents: false,
    disableFlipByClick: true,
    showCover: false,
    // page-flip throws on flippingTime <= 0, so reduced motion uses the
    // smallest legal value instead of a literal 0 to keep the flip instant.
    flippingTime: prefersReducedMotion ? 1 : 620,
  });

  pageFlip.on("flip", (event) => {
    handleFlip(Number(event.data));
  });

  pageFlip.loadFromHTML(buildPageElements());
  attachArtFallbackHandling();
  updateChrome();
}

function buildPageElements() {
  const elements = [];

  bookSpreads.forEach((spread, spreadIndex) => {
    const left = document.createElement("div");
    left.className = "book-page book-page--left";
    left.dataset.spread = String(spreadIndex);
    left.innerHTML = renderLeftPageContent(spread);
    elements.push(left);

    const right = document.createElement("div");
    right.className = "book-page book-page--right";
    right.dataset.spread = String(spreadIndex);
    right.innerHTML = renderRightPageContent(spread);
    elements.push(right);
  });

  return elements;
}

function handleFlip(pageIndex) {
  const spreadIndex = Math.floor(pageIndex / 2);

  if (spreadIndex === state.spreadIndex) {
    updateChrome();
    return;
  }

  stopActiveAudio();
  state.spreadIndex = spreadIndex;
  updateChrome();
  void syncNarration();
}

function stepSpread(delta) {
  if (!pageFlip) {
    return;
  }

  if (delta > 0) {
    pageFlip.flipNext();
  } else {
    pageFlip.flipPrev();
  }
}

function jumpToSpread(spreadIndex) {
  if (!pageFlip) {
    return;
  }

  const clamped = Math.min(Math.max(spreadIndex, 0), bookSpreads.length - 1);
  pageFlip.flip(clamped * 2);
}

function handleAppClick(event) {
  const narrationButton = event.target.closest("[data-toggle-narration]");

  if (narrationButton) {
    toggleNarration();
    return;
  }

  const interactionButton = event.target.closest("[data-toggle-scene-reveal]");

  if (interactionButton) {
    toggleSceneReveal(Number(interactionButton.dataset.toggleSceneReveal));
    return;
  }

  const jumpButton = event.target.closest("[data-jump-spread]");

  if (jumpButton) {
    jumpToSpread(Number(jumpButton.dataset.jumpSpread));
    return;
  }

  const stepButton = event.target.closest("[data-step]");

  if (stepButton) {
    stepSpread(Number(stepButton.dataset.step));
  }
}

function handleKeydown(event) {
  if (event.key === "ArrowLeft") {
    stepSpread(-1);
  }

  if (event.key === "ArrowRight") {
    stepSpread(1);
  }
}

function updateChrome() {
  const spread = bookSpreads[state.spreadIndex];
  const scene = spread.scene;
  const statusLabel = spread.isCover
    ? `Cover · ${storyPages.length} story pages`
    : `Page ${scene.page} of ${storyPages.length}`;
  const narrationCopy = getNarrationCopy(scene);
  const pageIndex = pageFlip ? pageFlip.getCurrentPageIndex() : 0;
  const totalPages = pageFlip ? pageFlip.getPageCount() : bookSpreads.length * 2;

  const statusEl = app.querySelector('[data-role="status"]');
  if (statusEl) {
    statusEl.textContent = statusLabel;
  }

  const narrationButton = app.querySelector("[data-toggle-narration]");
  if (narrationButton) {
    narrationButton.textContent = narrationCopy.buttonLabel;
    narrationButton.classList.toggle("narration-button--on", state.narrationEnabled);
    narrationButton.setAttribute("aria-pressed", String(state.narrationEnabled));
  }

  const narrationNote = app.querySelector('[data-role="narration-note"]');
  if (narrationNote) {
    narrationNote.textContent = narrationCopy.note;
  }

  const prevButton = app.querySelector('[data-step="-1"]');
  if (prevButton) {
    prevButton.disabled = pageIndex <= 0;
    prevButton.textContent = pageIndex <= 0 ? "At Cover" : "Previous";
  }

  const nextButton = app.querySelector('[data-step="1"]');
  if (nextButton) {
    const isLast = pageIndex >= totalPages - 1;
    nextButton.disabled = isLast;
    nextButton.textContent = isLast ? "At Ending" : "Next";
  }
}

function renderLeftPageContent(spread) {
  const scene = spread.scene;
  const tabLabel = spread.isCover ? "Cover" : String(scene.page).padStart(2, "0");

  return `
    <div
      class="book-page__inner book-page__inner--art ${scene.variant ? `scene--variant-${scene.variant}` : ""}"
      data-scene="${escapeHtml(scene.slug)}"
      ${renderSceneStyle(scene)}
    >
      <p class="book-page__tab">${escapeHtml(tabLabel)}</p>
      ${renderArtSlot(scene)}
    </div>
  `;
}

function renderRightPageContent(spread) {
  const scene = spread.scene;

  if (spread.isCover) {
    return `
      <div class="book-page__inner book-page__inner--text">
        <header class="scene__header scene__header--cover">
          <p class="scene__label">${escapeHtml(scene.label)}</p>
          <h1 class="scene__title">${escapeHtml(scene.title)}</h1>
          <p class="scene__lede">${escapeHtml(scene.summary)}</p>
          <p class="scene__detail">${escapeHtml(scene.detail)}</p>
        </header>
        <div class="scene__actions">
          <button type="button" class="nav-button" data-jump-spread="1">Begin Page 1</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="book-page__inner book-page__inner--text" ${renderSceneStyle(scene)}>
      <header class="scene__header">
        <p class="scene__label">Story Page ${scene.page}</p>
        <h2 class="scene__title">${escapeHtml(scene.title)}</h2>
      </header>
      <div class="scene__body">
        ${scene.blocks.map(renderBlock).join("")}
      </div>
      ${renderSceneInteraction(scene)}
    </div>
  `;
}

function renderArtSlot(scene) {
  const motifs = Array.isArray(scene.motifs)
    ? `<ul class="scene__motifs">${scene.motifs.map((motif) => `<li>${escapeHtml(motif)}</li>`).join("")}</ul>`
    : "";

  return `
    <div class="scene-art">
      <img
        class="scene-art__image"
        src="/story-art/${encodeURIComponent(scene.slug)}.png"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <div class="scene-art__fallback">
        ${renderMascot(scene)}
        ${motifs}
      </div>
    </div>
  `;
}

function attachArtFallbackHandling() {
  document.querySelectorAll(".scene-art__image").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        img.closest(".scene-art")?.classList.add("scene-art--fallback");
      },
      { once: true },
    );
  });
}

function renderSceneInteraction(scene) {
  if (!scene.interaction) {
    return "";
  }

  const isRevealed = state.revealedScenes.has(scene.page);
  const panelId = `scene-reveal-${scene.page}`;

  return `
    <section
      class="scene__interaction ${isRevealed ? "scene__interaction--revealed" : ""}"
      data-interaction-page="${scene.page}"
    >
      <div class="scene__interaction-copy">
        <p class="scene__interaction-kicker">${escapeHtml(scene.interaction.kicker)}</p>
        <p class="scene__interaction-prompt">${escapeHtml(scene.interaction.prompt)}</p>
      </div>
      <button
        type="button"
        class="scene__interaction-button"
        data-toggle-scene-reveal="${scene.page}"
        aria-controls="${panelId}"
        aria-expanded="${String(isRevealed)}"
      >
        ${escapeHtml(isRevealed ? "Hide cue" : scene.interaction.buttonLabel)}
      </button>
      <div class="scene__interaction-panel" id="${panelId}" ${isRevealed ? "" : "hidden"}>
        <p class="scene__interaction-title">${escapeHtml(scene.interaction.revealedTitle)}</p>
        <div class="scene__interaction-lines">
          ${scene.interaction.revealedLines
            .map((line) => `<p>${escapeHtml(line)}</p>`)
            .join("")}
        </div>
        <p class="scene__interaction-note">${escapeHtml(scene.interaction.revealedNote)}</p>
      </div>
    </section>
  `;
}

function renderSceneStyle(scene) {
  if (!scene.palette) {
    return "";
  }

  const palette = scenePalettes[scene.palette];

  return `style="
    --scene-accent: ${palette.accent};
    --scene-accent-soft: ${palette.soft};
    --scene-accent-bright: ${palette.bright};
    --panel-glow-a: ${palette.glowA};
    --panel-glow-b: ${palette.glowB};
  "`;
}

function renderBlock(block) {
  if (block.type === "quote") {
    return `<blockquote class="scene__quote">${escapeHtml(block.text)}</blockquote>`;
  }

  if (block.type === "list") {
    return `
      <ul class="scene__list">
        ${block.items
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join("")}
      </ul>
    `;
  }

  return `<p class="scene__paragraph">${escapeHtml(block.text)}</p>`;
}

function hasSceneAudio(scene) {
  return typeof scene.audioSrc === "string" && scene.audioSrc.length > 0;
}

function toggleNarration() {
  state.narrationEnabled = !state.narrationEnabled;
  writeNarrationPreference(state.narrationEnabled);
  updateChrome();
  void syncNarration();
}

function toggleSceneReveal(page) {
  if (state.revealedScenes.has(page)) {
    state.revealedScenes.delete(page);
  } else {
    state.revealedScenes.add(page);
  }

  updateInteractionPanel(page);
}

function updateInteractionPanel(page) {
  const section = document.querySelector(`[data-interaction-page="${page}"]`);

  if (!section) {
    return;
  }

  const isRevealed = state.revealedScenes.has(page);
  const interaction = interactionByPage[page];
  const button = section.querySelector("[data-toggle-scene-reveal]");
  const panel = section.querySelector(".scene__interaction-panel");

  section.classList.toggle("scene__interaction--revealed", isRevealed);

  if (button) {
    button.textContent = isRevealed ? "Hide cue" : interaction.buttonLabel;
    button.setAttribute("aria-expanded", String(isRevealed));
  }

  if (panel) {
    panel.toggleAttribute("hidden", !isRevealed);
  }
}

async function syncNarration() {
  const scene = bookSpreads[state.spreadIndex].scene;

  stopActiveAudio();

  if (!state.narrationEnabled) {
    updateNarrationStatus("off");
    return;
  }

  if (!hasSceneAudio(scene)) {
    updateNarrationStatus("missing");
    return;
  }

  const audio = new Audio(scene.audioSrc);
  audio.preload = "auto";
  state.activeAudio = audio;
  updateNarrationStatus("loading");

  audio.addEventListener(
    "ended",
    () => {
      if (state.activeAudio !== audio) {
        return;
      }

      state.activeAudio = null;
      updateNarrationStatus("ended");
    },
    { once: true },
  );
  audio.addEventListener(
    "error",
    () => {
      if (state.activeAudio !== audio) {
        return;
      }

      state.activeAudio = null;
      updateNarrationStatus("missing");
    },
    { once: true },
  );

  try {
    await audio.play();

    if (state.activeAudio !== audio) {
      audio.pause();
      return;
    }

    updateNarrationStatus("playing");
  } catch {
    if (state.activeAudio === audio) {
      state.activeAudio = null;
      updateNarrationStatus("blocked");
    }
  }
}

function stopActiveAudio() {
  if (!state.activeAudio) {
    return;
  }

  state.activeAudio.pause();
  state.activeAudio.currentTime = 0;
  state.activeAudio = null;
}

function updateNarrationStatus(status) {
  state.narrationStatus = status;
  updateChrome();
}

function getNarrationCopy(scene) {
  if (!hasSceneAudio(scene)) {
    return {
      buttonLabel: state.narrationEnabled ? "Narration On" : "Narration Off",
      note: state.narrationEnabled
        ? "Narration stays enabled, but this page is text-only."
        : "This page has no audio. The story stays complete without it.",
    };
  }

  if (!state.narrationEnabled) {
    return {
      buttonLabel: "Narration Off",
      note: "Current page audio is muted.",
    };
  }

  if (state.narrationStatus === "playing") {
    return {
      buttonLabel: "Narration On",
      note: "Current page audio is playing.",
    };
  }

  if (state.narrationStatus === "loading") {
    return {
      buttonLabel: "Narration On",
      note: "Current page audio is loading.",
    };
  }

  if (state.narrationStatus === "ended") {
    return {
      buttonLabel: "Narration On",
      note: "Current page audio finished. Step pages or toggle to replay.",
    };
  }

  if (state.narrationStatus === "blocked") {
    return {
      buttonLabel: "Narration On",
      note: "Audio is ready, but your browser blocked autoplay on this page.",
    };
  }

  return {
    buttonLabel: "Narration On",
    note: "Current page audio is ready.",
  };
}

function readNarrationPreference() {
  try {
    return window.sessionStorage.getItem(NARRATION_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function writeNarrationPreference(value) {
  try {
    window.sessionStorage.setItem(NARRATION_STORAGE_KEY, String(value));
  } catch {
    // ponytail: session storage can fail in private contexts; keep narration ephemeral instead.
  }
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
