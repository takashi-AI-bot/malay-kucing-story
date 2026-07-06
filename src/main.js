import "./styles.css";
import "page-flip/src/Style/stPageFlip.css";
import { PageFlip } from "page-flip";

const NARRATION_STORAGE_KEY = "malay-kucing:narration-enabled";
const narrationByPage = Object.fromEntries(
  Array.from({ length: 15 }, (_, i) => i + 1).map((page) => [
    page,
    `/audio/page-${String(page).padStart(2, "0")}.m4a`,
  ]),
);
const sceneEffectByPage = {
  3: {
    key: "bill",
    replayLabel: "Replay the bill",
    helper: "Replays the cursed bill flare.",
    durationMs: 1800,
    sound: "bill",
  },
  4: {
    key: "turning",
    replayLabel: "Replay the turning",
    helper: "Replays the transformation pulse.",
    durationMs: 1800,
    sound: "turning",
  },
  8: {
    key: "fog",
    replayLabel: "Replay the fog break",
    helper: "Replays the line that cuts through Ann G's fog.",
    durationMs: 1700,
    sound: "fog",
  },
  11: {
    key: "threshold",
    replayLabel: "Replay the condition",
    helper: "Replays the doorway opening and the stillness behind it.",
    durationMs: 1900,
    sound: "threshold",
  },
  13: {
    key: "choice",
    replayLabel: "Replay the choice",
    helper: "Replays the final pulse on \"I stay.\"",
    durationMs: 1700,
    sound: "choice",
  },
  15: {
    key: "legend",
    replayLabel: "Replay the ending",
    helper: "Replays the warm closing resolve.",
    durationMs: 2200,
    sound: "legend",
  },
};

const coverScene = {
  kind: "cover",
  slug: "cover",
  label: "Interactive Storybook",
  title: "The Legend of Malay Kucing",
  openingLine: "A man failed a riddle. The truth grew claws.",
  summary:
    "A disciplined family man fails a strange bar riddle, becomes something half-cat and half-legend, and learns that staying changed may cost less than turning back.",
  detail:
    "Read the full story page by page. The cover is index 0, the story begins at index 1.",
  artPosition: "center center",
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
    artPosition: "44% center",
    motifs: ["Badminton", "Surf break", "Family first"],
  },
  2: {
    variant: "alley",
    layout: "reverse",
    palette: "tide",
    artPosition: "46% center",
    motifs: ["Quiet lane", "No sign", "Bronze cat"],
  },
  3: {
    variant: "ledger",
    layout: "stack",
    palette: "parchment",
    artPosition: "50% 36%",
    motifs: ["No price", "Black ink", "Elegant verdict"],
  },
  4: {
    variant: "reveal",
    layout: "reverse",
    palette: "ember",
    artPosition: "46% 38%",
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
    artPosition: "58% center",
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
    artPosition: "50% center",
    motifs: ["Tuesday", "Wednesday", "Thursday"],
  },
  11: {
    variant: "threshold",
    layout: "center",
    palette: "amber",
    artPosition: "52% center",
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
    artPosition: "52% center",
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

const pageScenes = storyPages.map((page) => ({
  kind: "page",
  ...page,
  ...pageArtDirection[page.page],
  audioSrc: narrationByPage[page.page] ?? null,
  effect: sceneEffectByPage[page.page] ?? null,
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
  activeSceneEffects: new Set(),
  playedSceneEffects: new Set(),
  hasUnlockedSound: false,
};

let pageFlip = null;
let sceneEffectTimers = new Map();
let effectAudioContext = null;

// page-flip switches to single-page "portrait" mode internally when the
// container is narrower than 2 * minWidth (calculateBoundsRect() in
// page-flip's source). Shared so computeBookSize() below can mirror that
// same decision, and passed as the PageFlip config's minWidth in buildBook().
const BOOK_PORTRAIT_MIN_WIDTH = 240;

runStoryChecks();
renderApp();
initBook();
app.addEventListener("click", handleAppClick);
window.addEventListener("keydown", handleKeydown);
void syncNarration();
queueCurrentSceneEffect();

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
  const effectSceneCount = pageScenes.filter((scene) => scene.effect).length;
  const effectScenesAreValid = pageScenes.every((scene) => {
    if (!scene.effect) {
      return true;
    }

    return (
      typeof scene.effect.key === "string" &&
      typeof scene.effect.replayLabel === "string" &&
      typeof scene.effect.helper === "string" &&
      typeof scene.effect.durationMs === "number" &&
      scene.effect.durationMs >= 900
    );
  });
  const narrationCoverageIsIntentional = pageScenes.every((scene) => hasSceneAudio(scene));

  if (
    !pagesAreSequential ||
    !allPagesHaveBlocks ||
    !allPagesHaveArtDirection ||
    !audioFieldsAreValid ||
    !effectScenesAreValid
  ) {
    throw new Error("Story scene data is incomplete.");
  }

  if (distinctVariantCount < 5 || !adjacentPagesStayDistinct) {
    throw new Error("Visual scene direction is underspecified.");
  }

  if (effectSceneCount < 6) {
    throw new Error("Scene effects should cover the authored magic beats.");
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
          <button
            type="button"
            class="narration-button"
            data-toggle-narration
            aria-pressed="false"
          ></button>
        </div>
        <div class="app-controls__progress" data-progress></div>
        <nav class="app-controls__nav" aria-label="Story navigation">
          <button type="button" class="nav-button nav-button--ghost" data-step="-1">Previous</button>
          <button type="button" class="nav-button" data-step="1">Next</button>
        </nav>
      </footer>
    </main>
  `;
}

let bookResizeTimer = null;

// page-flip's "stretch" sizing bakes a fixed width/height ratio in at
// construction time (see calculateBoundsRect() in page-flip's source) and
// exposes no public method to change it afterward. In landscape (two-page)
// mode the ratio must equal containerWidth / (2 * containerHeight) to fill
// the viewport edge-to-edge in both dimensions. In portrait (single-page)
// mode it must instead equal the FULL containerWidth / containerHeight —
// passing the halved landscape width here while the library ends up in
// portrait mode makes it re-derive a too-narrow page height from that
// half-width ratio and clamp the single visible page back down to roughly
// half the viewport width, squeezed and tall. The book is rebuilt from
// scratch whenever this ratio changes on resize.
function isPortraitBook() {
  const frame = document.querySelector(".book-frame");
  return frame.getBoundingClientRect().width < 2 * BOOK_PORTRAIT_MIN_WIDTH;
}

function computeBookSize() {
  const frame = document.querySelector(".book-frame");
  const rect = frame.getBoundingClientRect();
  return {
    width: Math.max(1, Math.round(isPortraitBook() ? rect.width : rect.width / 2)),
    height: Math.max(1, Math.round(rect.height)),
  };
}

// Each spread is built as two physical pages (see buildPageElements()): an
// even-indexed art page and an odd-indexed text page. In landscape both show
// together, so either index anchors the same visible spread. In portrait
// only one physical page is visible at a time — landing on the even/art
// index would show a picture with no story text, so target the odd/text
// index there instead.
function targetPhysicalPage(spreadIndex) {
  return spreadIndex * 2 + (isPortraitBook() ? 1 : 0);
}

function buildBook() {
  const frame = document.querySelector(".book-frame");
  frame.innerHTML = '<div id="book" class="book"></div>';
  const bookEl = document.getElementById("book");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { width, height } = computeBookSize();

  pageFlip = new PageFlip(bookEl, {
    width,
    height,
    size: "stretch",
    minWidth: BOOK_PORTRAIT_MIN_WIDTH,
    maxWidth: 4000,
    minHeight: 140,
    maxHeight: 3000,
    usePortrait: true,
    useMouseEvents: false,
    // Must stay false: flipNext()/flipPrev() build their synthetic flip
    // point from the book's on-screen rect, but disableFlipByClick's
    // corner check re-derives book-local coordinates from that same point
    // via convertToBook(), which subtracts the book's viewport offset a
    // second time. Once the book isn't pinned at viewport y=0 (true here,
    // since header chrome sits above it), the point lands outside the
    // corner hit-region and the programmatic flip silently no-ops. This is
    // the actual root cause of the reported Next-button bug.
    // useMouseEvents:false already blocks all real pointer input from
    // reaching the flip engine, so disabling the click-only guard is safe.
    disableFlipByClick: false,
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

  pageFlip.turnToPage(targetPhysicalPage(state.spreadIndex));

  updateChrome();
}

function handleBookResize() {
  window.clearTimeout(bookResizeTimer);
  bookResizeTimer = window.setTimeout(buildBook, 200);
}

function initBook() {
  buildBook();
  window.addEventListener("resize", handleBookResize);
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
  queueCurrentSceneEffect();
  void syncNarration();
}

function stepSpread(delta) {
  if (!pageFlip) {
    return;
  }

  // flipNext()/flipPrev() turn one physical page at a time, which is a full
  // spread (art + text) in landscape's two-page layout but only half a
  // spread in portrait's single-page layout (art and text are still
  // separate physical pages internally, see buildPageElements()) — leaving
  // portrait users needing two taps per story page. Target the physical
  // page directly instead, so one Next tap always advances exactly one
  // full spread in both layouts.
  const target = Math.min(Math.max(state.spreadIndex + delta, 0), bookSpreads.length - 1);
  pageFlip.flip(targetPhysicalPage(target));
}

function advanceSpreadIfPossible() {
  if (state.spreadIndex >= bookSpreads.length - 1) {
    return;
  }

  stepSpread(1);
}

function jumpToSpread(spreadIndex) {
  if (!pageFlip) {
    return;
  }

  const clamped = Math.min(Math.max(spreadIndex, 0), bookSpreads.length - 1);
  pageFlip.flip(targetPhysicalPage(clamped));
}

function handleAppClick(event) {
  state.hasUnlockedSound = true;

  const narrationButton = event.target.closest("[data-toggle-narration]");

  if (narrationButton) {
    toggleNarration();
    return;
  }

  const replayButton = event.target.closest("[data-replay-scene-effect]");

  if (replayButton) {
    replaySceneEffect(Number(replayButton.dataset.replaySceneEffect));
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
  state.hasUnlockedSound = true;

  if (event.key === "ArrowLeft") {
    stepSpread(-1);
  }

  if (event.key === "ArrowRight") {
    stepSpread(1);
  }
}

function updateChrome() {
  // Driven by state.spreadIndex, not pageFlip.getCurrentPageIndex()/getPageCount():
  // those internal counters lag/drift from the real spread position in this
  // library, which was leaving Next perpetually enabled past the last page.
  const isFirst = state.spreadIndex <= 0;
  const isLast = state.spreadIndex >= bookSpreads.length - 1;

  const narrationButton = app.querySelector("[data-toggle-narration]");
  if (narrationButton) {
    narrationButton.textContent = state.narrationEnabled ? "Narrator On" : "Narrator Off";
    narrationButton.classList.toggle("narration-button--on", state.narrationEnabled);
    narrationButton.setAttribute("aria-pressed", String(state.narrationEnabled));
  }

  const prevButton = app.querySelector('[data-step="-1"]');
  if (prevButton) {
    prevButton.disabled = isFirst;
    prevButton.textContent = isFirst ? "At Cover" : "Previous";
  }

  const nextButton = app.querySelector('[data-step="1"]');
  if (nextButton) {
    nextButton.disabled = isLast;
    nextButton.textContent = isLast ? "At Ending" : "Next";
  }

  const progress = app.querySelector("[data-progress]");
  if (progress) {
    const totalPages = storyPages.length;
    const currentPage = Math.min(Math.max(state.spreadIndex, 0), totalPages);
    const progressLabel =
      currentPage === 0 ? "Open the cover" : `Page ${currentPage} of ${totalPages}`;

    progress.innerHTML = `
      <p class="app-controls__progress-label">${progressLabel}</p>
      <div class="app-controls__progress-track" aria-hidden="true">
        ${storyPages
          .map((scene) => {
            const status =
              scene.page < currentPage ? "is-complete" : scene.page === currentPage ? "is-current" : "";
            return `<span class="app-controls__progress-dot ${status}"></span>`;
          })
          .join("")}
      </div>
    `;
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
      <div class="book-page__inner book-page__inner--text book-page__inner--cover-title">
        <div class="book-page__scroll book-page__desktop-copy">
          <header class="scene__header scene__header--cover scene__header--cover-title-only">
            <h1 class="scene__title scene__title--cover-only">${escapeHtml(scene.title)}</h1>
          </header>
        </div>
        ${renderMobileCombinedContent(spread)}
      </div>
    `;
  }

  return `
    <div class="book-page__inner book-page__inner--text" ${renderSceneStyle(scene)}>
      <div class="book-page__scroll book-page__desktop-copy">
        <header class="scene__header">
          <p class="scene__label">Story Page ${scene.page}</p>
          <h2 class="scene__title">${escapeHtml(scene.title)}</h2>
        </header>
        <div class="scene__body">
          ${scene.blocks.map(renderBlock).join("")}
        </div>
        ${renderSceneInteraction(scene)}
      </div>
      ${renderMobileCombinedContent(spread)}
    </div>
  `;
}

function renderMobileCombinedContent(spread) {
  const scene = spread.scene;

  if (spread.isCover) {
    return `
      <section class="book-page__mobile-stack">
        <div class="book-page__mobile-art">
          ${renderArtSlot(scene)}
        </div>
        <div class="book-page__mobile-copy book-page__mobile-copy--cover">
          <header class="scene__header scene__header--mobile-cover">
            <h1 class="scene__title scene__title--cover-mobile">${escapeHtml(scene.title)}</h1>
          </header>
        </div>
      </section>
    `;
  }

  return `
    <section class="book-page__mobile-stack">
      <div class="book-page__mobile-art">
        ${renderArtSlot(scene)}
      </div>
      <div class="book-page__mobile-copy">
        <header class="scene__header">
          <p class="scene__label">Story Page ${scene.page}</p>
          <h2 class="scene__title">${escapeHtml(scene.title)}</h2>
        </header>
        <div class="scene__body">
          ${scene.blocks.map(renderBlock).join("")}
        </div>
        ${renderSceneInteraction(scene)}
      </div>
    </section>
  `;
}

function codexArtSrc(scene) {
  if (scene.kind === "cover") {
    return "/malay-kucing-codex/malay-kucing-cover-art-1.png";
  }
  return `/malay-kucing-codex/page-${String(scene.page).padStart(2, "0")}.jpg`;
}

function renderArtSlot(scene) {
  const motifs = Array.isArray(scene.motifs)
    ? `<ul class="scene__motifs">${scene.motifs.map((motif) => `<li>${escapeHtml(motif)}</li>`).join("")}</ul>`
    : "";
  const isCover = scene.kind === "cover";
  const isActive = scene.kind === "page" && state.activeSceneEffects.has(scene.page);
  const artClassName = [
    "scene-art",
    isCover ? "scene-art--cover" : "",
    scene.effect ? "scene-art--effectful" : "",
    isActive ? "scene-art--effect-active" : "",
  ]
    .filter(Boolean)
    .join(" ");
  const artScene = scene.kind === "cover" ? "cover" : String(scene.page);
  const loading = isCover ? "eager" : "lazy";
  const fetchPriority = isCover ? 'fetchpriority="high"' : "";
  const artPosition = escapeHtml(scene.artPosition ?? "center center");

  return `
    <div class="${artClassName}" data-art-scene="${artScene}" style="--art-position: ${artPosition};">
      <img
        class="scene-art__image"
        src="${codexArtSrc(scene)}"
        alt=""
        loading="${loading}"
        decoding="async"
        ${fetchPriority}
      />
      ${renderSceneEffect(scene)}
      <div class="scene-art__fallback">
        ${motifs}
      </div>
    </div>
  `;
}

function renderSceneEffect(scene) {
  if (!scene.effect) {
    return "";
  }

  if (scene.effect.key === "bill") {
    return `
      <div class="scene-art__effect scene-art__effect--bill" aria-hidden="true">
        <span class="scene-art__bill-sheet"></span>
        <span class="scene-art__bill-equation"></span>
        <span class="scene-art__bill-verdict"></span>
        <span class="scene-art__bill-sparks">
          <span></span><span></span><span></span><span></span><span></span>
        </span>
      </div>
    `;
  }

  if (scene.effect.key === "turning") {
    return `
      <div class="scene-art__effect scene-art__effect--turning" aria-hidden="true">
        <span class="scene-art__turning-aura"></span>
        <span class="scene-art__turning-eye"></span>
        <span class="scene-art__turning-claw scene-art__turning-claw--a"></span>
        <span class="scene-art__turning-claw scene-art__turning-claw--b"></span>
        <span class="scene-art__turning-claw scene-art__turning-claw--c"></span>
      </div>
    `;
  }

  if (scene.effect.key === "legend") {
    return `
      <div class="scene-art__effect scene-art__effect--legend" aria-hidden="true">
        <span class="scene-art__legend-moon"></span>
        <span class="scene-art__legend-trail scene-art__legend-trail--a"></span>
        <span class="scene-art__legend-trail scene-art__legend-trail--b"></span>
        <span class="scene-art__legend-stars">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </span>
      </div>
    `;
  }

  return `
    <div class="scene-art__effect scene-art__effect--${escapeHtml(scene.effect.key)}" aria-hidden="true">
      <span class="scene-art__effect-beam"></span>
      <span class="scene-art__effect-ring"></span>
      <span class="scene-art__effect-door"></span>
      <span class="scene-art__effect-glow"></span>
      <span class="scene-art__effect-fog scene-art__effect-fog--a"></span>
      <span class="scene-art__effect-fog scene-art__effect-fog--b"></span>
      <span class="scene-art__effect-embers">
        <span></span><span></span><span></span><span></span><span></span><span></span>
      </span>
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
  if (!scene.effect) {
    return "";
  }

  return `
    <section class="scene__interaction scene__interaction--effect-only">
      <div class="scene__interaction-copy">
        <p class="scene__interaction-kicker">Scene Beat</p>
        <p class="scene__interaction-prompt">${escapeHtml(scene.effect.helper)}</p>
      </div>
      <button
        type="button"
        class="scene__interaction-button"
        data-replay-scene-effect="${scene.page}"
      >
        ${escapeHtml(scene.effect.replayLabel)}
      </button>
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

function updateSceneEffectState(page, isActive) {
  const artNodes = document.querySelectorAll(`[data-art-scene="${page}"]`);

  if (artNodes.length === 0) {
    return;
  }

  artNodes.forEach((art) => {
    art.classList.toggle("scene-art--effect-active", isActive);
  });
}

function queueCurrentSceneEffect() {
  const scene = bookSpreads[state.spreadIndex]?.scene;

  if (!scene || scene.kind !== "page" || !scene.effect) {
    return;
  }

  window.setTimeout(() => {
    if (bookSpreads[state.spreadIndex]?.scene === scene) {
      playSceneEffect(scene.page);
    }
  }, 240);
}

function replaySceneEffect(page) {
  playSceneEffect(page, { force: true });
}

function playSceneEffect(page, options = {}) {
  const scene = pageScenes.find((candidate) => candidate.page === page);

  if (!scene?.effect) {
    return;
  }

  if (!options.force && state.playedSceneEffects.has(page)) {
    return;
  }

  const existingTimer = sceneEffectTimers.get(page);
  if (existingTimer) {
    window.clearTimeout(existingTimer);
  }

  state.playedSceneEffects.add(page);
  state.activeSceneEffects.add(page);
  updateSceneEffectState(page, true);
  playSceneSound(scene.effect.sound);

  const timer = window.setTimeout(() => {
    state.activeSceneEffects.delete(page);
    updateSceneEffectState(page, false);
    sceneEffectTimers.delete(page);
  }, scene.effect.durationMs);

  sceneEffectTimers.set(page, timer);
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
      advanceSpreadIfPossible();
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

function playSceneSound(soundKey) {
  if (!state.hasUnlockedSound || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    return;
  }

  if (!effectAudioContext) {
    effectAudioContext = new AudioContextClass();
  }

  if (effectAudioContext.state === "suspended") {
    void effectAudioContext.resume().catch(() => {});
  }

  const now = effectAudioContext.currentTime + 0.01;
  const master = effectAudioContext.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.connect(effectAudioContext.destination);

  const patterns = {
    bill: [
      { at: 0, type: "triangle", freq: 440, dur: 0.16, gain: 0.06 },
      { at: 0.08, type: "sine", freq: 660, dur: 0.28, gain: 0.04 },
    ],
    turning: [
      { at: 0, type: "sawtooth", freq: 160, dur: 0.45, gain: 0.04 },
      { at: 0.1, type: "triangle", freq: 320, dur: 0.36, gain: 0.05 },
    ],
    fog: [
      { at: 0, type: "sine", freq: 220, dur: 0.25, gain: 0.035 },
      { at: 0.12, type: "square", freq: 520, dur: 0.1, gain: 0.02 },
    ],
    threshold: [
      { at: 0, type: "triangle", freq: 180, dur: 0.5, gain: 0.045 },
      { at: 0.18, type: "sine", freq: 270, dur: 0.3, gain: 0.025 },
    ],
    choice: [
      { at: 0, type: "triangle", freq: 392, dur: 0.18, gain: 0.05 },
      { at: 0.12, type: "triangle", freq: 523.25, dur: 0.32, gain: 0.04 },
    ],
    legend: [
      { at: 0, type: "sine", freq: 261.63, dur: 0.3, gain: 0.035 },
      { at: 0.14, type: "triangle", freq: 392, dur: 0.45, gain: 0.045 },
    ],
  };

  for (const tone of patterns[soundKey] ?? []) {
    const oscillator = effectAudioContext.createOscillator();
    const gainNode = effectAudioContext.createGain();
    oscillator.type = tone.type;
    oscillator.frequency.setValueAtTime(tone.freq, now + tone.at);
    gainNode.gain.setValueAtTime(0.0001, now + tone.at);
    gainNode.gain.linearRampToValueAtTime(tone.gain, now + tone.at + 0.03);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + tone.at + tone.dur);
    oscillator.connect(gainNode);
    gainNode.connect(master);
    oscillator.start(now + tone.at);
    oscillator.stop(now + tone.at + tone.dur + 0.03);
  }
}

function updateNarrationStatus(status) {
  state.narrationStatus = status;
  updateChrome();
}

function readNarrationPreference() {
  try {
    const saved = window.sessionStorage.getItem(NARRATION_STORAGE_KEY);
    return saved === null ? true : saved === "true";
  } catch {
    return true;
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
