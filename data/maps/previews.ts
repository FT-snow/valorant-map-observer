import type { MapPreview } from "@/types/map";

export const mapPreviews: Record<string, MapPreview> = {
  split: {
    slug: "split",
    thesis: "Split is still the ranked map where vertical timing and mid access decide whether either site is playable for the attack.",
    observerFocus: [
      {
        title: "Mid ownership",
        body: "Every good Split round starts with some version of mid denial or mid theft.",
        bullets: [
          "Watch Vent and Mail before the site call.",
          "Ropes timing usually decides whether defenders can keep both sites honest.",
        ],
      },
      {
        title: "A retake geometry",
        body: "A is won by how well Rafters and Heaven are managed, not just by site contact.",
        bullets: [
          "Track whether Screens is isolated early.",
          "If Heaven is late, the plant becomes much harder to stabilize.",
        ],
      },
    ],
    strategyPreview: [
      {
        title: "Default pressure",
        body: "Spread the defense with mid threat first, then collapse one side with cleaner count advantage.",
        bullets: ["Mail control shifts both sites.", "Attack timings fail when mid pressure is decorative only."],
      },
      {
        title: "Defense shell",
        body: "Split defense is strongest when utility delays the lane while players reposition off information.",
        bullets: ["Do not overstack without mid confirmation.", "Save retake utility for Heaven and Rafters re-entry."],
      },
    ],
    agentPreview: [
      { role: "Controller", agents: ["Omen", "Astra"], note: "Vertical smokes and flexible re-smokes matter most." },
      { role: "Initiator", agents: ["Breach", "Skye"], note: "Tight corridors reward fast stun and flash timing." },
      { role: "Sentinel", agents: ["Cypher", "Killjoy"], note: "Mid integrity is the first defensive tax on Split." },
    ],
    observerMarkers: [
      { id: "split-main-a", name: "A Main", point: { x: 89.8, y: 49.6 }, note: "Main pressure is still the clearest signal that Ramps and Screens need respect." },
      { id: "split-ramps", name: "A Ramps", point: { x: 71.2, y: 46.7 }, note: "Ramps timing decides whether A becomes split or front-loaded." },
      { id: "split-mail", name: "Mail", point: { x: 40.8, y: 46.1 }, note: "Mail is the mid hinge that bends both sites." },
      { id: "split-vent", name: "Vent", point: { x: 59.9, y: 40.2 }, note: "Vent holds the fast transition from mid to either site." },
      { id: "split-b-garage", name: "B Garage", point: { x: 8.8, y: 56.7 }, note: "Garage anchors B side denial and late lurk pressure." },
      { id: "split-b-tower", name: "B Tower", point: { x: 31.3, y: 40.7 }, note: "Tower control changes the entire post-plant on B." },
    ],
  },
  lotus: {
    slug: "lotus",
    thesis: "Lotus is about pressure at scale: three sites, moving doors, and a constant threat that the hit changes direction one second before the commit.",
    observerFocus: [
      {
        title: "Door manipulation",
        body: "Doors are not gimmicks, they are timing tools that change the next lane defenders can cover.",
        bullets: ["Watch revolving door pressure before site floods.", "Audio and utility both distort rotations here."],
      },
      {
        title: "B site fights",
        body: "B remains the map’s fastest pressure release valve and often the cleanest punish site.",
        bullets: ["Tree pressure heavily shapes B answers.", "Fakes work when C and A both stay alive long enough."],
      },
    ],
    strategyPreview: [
      {
        title: "Attack rhythm",
        body: "Lotus attacks succeed by forcing defenders to guard multiple door states and site pivots at once.",
        bullets: ["Keep at least two lanes active in the first cycle.", "Do not burn the pivot until the defender count is exposed."],
      },
      {
        title: "Defense rhythm",
        body: "Hold space with utility, then retake through grouped lane reclaims instead of isolated peeks.",
        bullets: ["Tree and Rubble define A and B stability.", "C defense collapses fast when mound pressure is free."],
      },
    ],
    agentPreview: [
      { role: "Controller", agents: ["Omen", "Viper"], note: "Longer pivots and door states reward flexible cover." },
      { role: "Initiator", agents: ["Fade", "Skye"], note: "Lotus needs clean info across multiple site shapes." },
      { role: "Duelist", agents: ["Raze", "Jett"], note: "Space-taking has to threaten more than one site path." },
    ],
    observerMarkers: [
      { id: "lotus-a-main", name: "A Main", point: { x: 46.9, y: 83.0 }, note: "A Main noise often exists to hide later door or B pressure." },
      { id: "lotus-a-door", name: "A Door", point: { x: 50.8, y: 92.2 }, note: "Door control shifts the next defender count more than most first-contact duels." },
      { id: "lotus-b-main", name: "B Main", point: { x: 41.9, y: 46.0 }, note: "B remains the fastest punish site when side pressure pulls defenders outward." },
      { id: "lotus-c-mound", name: "C Mound", point: { x: 29.7, y: 32.6 }, note: "Mound decides whether C pressure stays honest or collapses too early." },
      { id: "lotus-c-main", name: "C Main", point: { x: 47.2, y: 18.8 }, note: "Main contact here can be a fake unless the door timings match it." },
      { id: "lotus-a-tree", name: "A Tree", point: { x: 57.3, y: 95.3 }, note: "Tree is the stabilizing lane once A starts to truly open." },
    ],
  },
  pearl: {
    slug: "pearl",
    thesis: "Pearl is a cleaner geometry map: wide long lanes, a punishable mid, and rounds that often hinge on whether B splits arrive on time.",
    observerFocus: [
      {
        title: "Mid control",
        body: "Pearl mid is smaller than it looks. Once one side owns Connector and Art pressure, the map shrinks fast.",
        bullets: ["Watch whether Art actually converts into B split timings.", "Defenders lose Pearl when mid is conceded for free."],
      },
      {
        title: "B pressure",
        body: "B is the most common pressure sink, but only works when the split or post-plant shell is clean.",
        bullets: ["Main-only hits are easier to read.", "Long lanes reward patient post-plant spacing."],
      },
    ],
    strategyPreview: [
      {
        title: "Attack structure",
        body: "Pearl asks for layered defaults that preserve both mid and long-lane value before the site call.",
        bullets: ["A pressure can exist mostly to improve B timings.", "Long-range utility matters more than pure flood speed."],
      },
      {
        title: "Defense structure",
        body: "Defenders need to contest one neutral space every round or the map becomes too broad to hold reactively.",
        bullets: ["Mid and B Main are the highest-tax lanes.", "Retake plans need long-angle safety first."],
      },
    ],
    agentPreview: [
      { role: "Controller", agents: ["Astra", "Omen"], note: "Pearl rewards flexible lane shaping over brute force site-only smokes." },
      { role: "Initiator", agents: ["Sova", "Fade"], note: "Long sightlines make recon value much more durable." },
      { role: "Sentinel", agents: ["Cypher", "Killjoy"], note: "Pearl demands clean map integrity during spread defaults." },
    ],
    observerMarkers: [
      { id: "pearl-a-main", name: "A Main", point: { x: 59.4, y: 81.3 }, note: "Main pressure on Pearl usually matters because it stretches B before the site call arrives." },
      { id: "pearl-art", name: "Art", point: { x: 43.9, y: 77.5 }, note: "Art control turns mid work into real B split value." },
      { id: "pearl-mid-doors", name: "Mid Doors", point: { x: 45.1, y: 51.6 }, note: "Doors are the cleanest read for whether mid is becoming a real problem." },
      { id: "pearl-b-main", name: "B Main", point: { x: 39.5, y: 5.8 }, note: "B Main pressure often tells you how much post-plant range the attackers want." },
      { id: "pearl-b-link", name: "B Link", point: { x: 43.4, y: 40.6 }, note: "Link timing determines how threatening the split really is." },
      { id: "pearl-b-screen", name: "B Screen", point: { x: 58.5, y: 0.0 }, note: "The deepest defensive pressure line into B retakes and holds." },
    ],
  },
  fracture: {
    slug: "fracture",
    thesis: "Fracture compresses the defense with forked attacks and punishes slow information processing more than raw mechanical weakness.",
    observerFocus: [
      {
        title: "Pinch timing",
        body: "The round usually turns on whether the two attacking fronts meet at the same second or arrive separately.",
        bullets: ["Watch Arcade and Dish before guessing the site.", "Tower timing is often the real B-site story."],
      },
      {
        title: "Retake pressure",
        body: "Fracture retakes need grouped lane entry because the map punishes isolated hero peeks immediately.",
        bullets: ["A Main and Rope shapes matter after the plant.", "B retakes often fail if Tower remains uncleared."],
      },
    ],
    strategyPreview: [
      {
        title: "Attack structure",
        body: "Attackers win Fracture by making every defender feel one player short in a different lane at the same time.",
        bullets: ["Fronts need sync more than volume.", "Early utility should make the pinch believable before it lands."],
      },
      {
        title: "Defense structure",
        body: "Defense is about preplanned reaction chains, not static site anchoring.",
        bullets: ["Use utility to buy regroup time.", "Players must know the second lane before committing to the first fight."],
      },
    ],
    agentPreview: [
      { role: "Controller", agents: ["Brimstone", "Omen"], note: "Fast exec cover is critical on Fracture." },
      { role: "Initiator", agents: ["Breach", "Fade"], note: "The map still heavily rewards crowd-control and lane-breaking info." },
      { role: "Duelist", agents: ["Raze", "Neon"], note: "You need speed and flood support more than slow defaults." },
    ],
    observerMarkers: [
      { id: "fracture-a-main", name: "A Main", point: { x: 17.3, y: 100.0 }, note: "Main pressure is only scary when the second front is prepared at the same time." },
      { id: "fracture-dish", name: "Dish", point: { x: 78.5, y: 78.1 }, note: "Dish is the other half of many A-site compressions." },
      { id: "fracture-a-rope", name: "A Rope", point: { x: 25.9, y: 74.5 }, note: "Rope timing often decides whether defenders can stabilize the split." },
      { id: "fracture-arcade", name: "Arcade", point: { x: 65.9, y: 18.8 }, note: "Arcade pressure starts many B forks before the site flood happens." },
      { id: "fracture-b-tower", name: "B Tower", point: { x: 54.3, y: 3.6 }, note: "Tower control changes both B hits and B retakes immediately." },
      { id: "fracture-b-main", name: "B Main", point: { x: 18.3, y: 6.4 }, note: "Main can be the fake, the finish, or just the timing anchor for the pinch." },
    ],
  },
  breeze: {
    slug: "breeze",
    thesis: "Breeze stretches every mistake. Long lanes, thin cover, and big rotates make the map much more about denial than surprise.",
    observerFocus: [
      {
        title: "Long-angle control",
        body: "Breeze is still the map where angle denial decides whether defaults are even playable.",
        bullets: ["Watch Mid Doors and A Hall before the commit.", "Operator control changes how both sites are approached."],
      },
      {
        title: "Retake distance",
        body: "Retakes are hard because the distance tax is real and post-plant spacing is cleaner than on smaller maps.",
        bullets: ["Late utility matters more than early stall.", "Saving becomes rational faster on Breeze than on most maps."],
      },
    ],
    strategyPreview: [
      {
        title: "Attack structure",
        body: "Breeze attacks should widen the map, not compress into a fake rush shell unless the utility gap is obvious.",
        bullets: ["A Hall pressure reshapes the defender count.", "Mid can be a means to either site rather than the end state."],
      },
      {
        title: "Defense structure",
        body: "The defense relies on long-angle value and carefully chosen contest points, not frequent swing fights.",
        bullets: ["Anchor utility needs to survive into the real hit.", "Cross-map rotates are expensive, so the first read matters."],
      },
    ],
    agentPreview: [
      { role: "Controller", agents: ["Viper", "Harbor"], note: "The map still rewards long-duration cover and wide lane shaping." },
      { role: "Initiator", agents: ["Sova", "KAY/O"], note: "Lineups and lane-breaking info stretch much farther on Breeze." },
      { role: "Duelist", agents: ["Jett", "Yoru"], note: "Entry needs to cross large distances under real angle pressure." },
    ],
    observerMarkers: [
      { id: "breeze-a-lobby", name: "A Lobby", point: { x: 0.0, y: 75.6 }, note: "A Lobby pressure is one of the best ways to stretch a Breeze defense too wide." },
      { id: "breeze-a-pyramids", name: "A Pyramids", point: { x: 60.6, y: 92.7 }, note: "Pyramids still shape the cleanest A-site fights and post-plants." },
      { id: "breeze-mid-doors", name: "Wood Doors", point: { x: 57.0, y: 68.5 }, note: "Mid Doors is the read that often tells you whether the round is widening or compressing." },
      { id: "breeze-mid-nest", name: "Nest", point: { x: 93.0, y: 49.6 }, note: "Nest control changes how B site and mid can even be approached." },
      { id: "breeze-b-main", name: "B Main", point: { x: 45.1, y: 10.2 }, note: "Main control here mostly matters because of the angle tax on every defender swing." },
      { id: "breeze-b-tunnel", name: "B Tunnel", point: { x: 72.3, y: 35.2 }, note: "Tunnel and Window are the real levers behind B conversions." },
    ],
  },
};
