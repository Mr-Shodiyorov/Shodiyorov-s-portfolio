// center is the scroll fraction where a shot faces the viewer.
// lane and mobileLane are projected heights on the far side of the turn.
export type Shot = {
  id: number;
  depth: "front" | "middle" | "back";
  center: number;
  lane: number;
  mobileLane: number;
  video?: string;
  image?: string;
};
export const portfolioShots: Shot[] = [
  { id: 3, depth: "front", center: -0.14, lane: 64, mobileLane: 73 },
  { id: 1, depth: "front", center: -0.03, lane: 32, mobileLane: 29 },
  { id: 2, depth: "front", center: 0.105, lane: 51, mobileLane: 40 },
  { id: 6, depth: "back", center: 0.02, lane: 81, mobileLane: 86 },
  { id: 5, depth: "middle", center: 0.18, lane: 20, mobileLane: 17 },
  { id: 4, depth: "front", center: 0.29, lane: 59, mobileLane: 74 },
  {
    id: 1,
    depth: "front",
    center: 0.405,
    lane: 34,
    mobileLane: 29,
    video: "/previews/1.mp4",
  },
  {
    id: 2,
    depth: "middle",
    center: 0.54,
    lane: 78,
    mobileLane: 83,
    video: "/previews/2.mp4",
  },
  {
    id: 5,
    depth: "front",
    center: 0.645,
    lane: 50,
    mobileLane: 41,
    video: "/previews/5.mp4",
  },
  {
    id: 3,
    depth: "front",
    center: 0.785,
    lane: 23,
    mobileLane: 18,
    video: "/previews/3.mp4",
  },
  { id: 6, depth: "middle", center: 0.88, lane: 68, mobileLane: 76 },
  { id: 4, depth: "back", center: 0.705, lane: 88, mobileLane: 87 },
  { id: 3, depth: "back", center: 0.46, lane: 11, mobileLane: 12 },
];
// Optional placeholders for prototyping. The default showcase is entirely local.
const unsplash = [
  "1497366754035-f200968a6e72",
  "1445019980597-93fa8acb246c",
  "1441986300917-64674bd600d8",
  "1516321318423-f06f85e504b3",
  "1470770841072-f978cf4d019e",
  "1518133910546-b6c2fb7d79e3",
];
export const sampleShots = portfolioShots.map((shot) =>
  shot.video
    ? shot
    : {
        ...shot,
        image:
          "https://images.unsplash.com/photo-" +
          unsplash[shot.id - 1] +
          "?auto=format&fit=crop&w=800&h=500&q=80",
      },
);
