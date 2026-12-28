export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  projectId: string;
  kind: "dashboard" | "mobile" | "terminal" | "system" | "ledger" | "map";
};

export const gallery: GalleryItem[] = [
  {
    id: "g1",
    title: "World Atlas",
    caption: "An interactive atlas of the world.",
    projectId: "react-ui",
    kind: "dashboard",
  },
  {
    id: "g2",
    title: "Education Institute",
    caption: "Education management software.",
    projectId: "laravel-api",
    kind: "ledger",
  },
  {
    id: "g3",
    title: "RouteX",
    caption: "A digital projects and solutions initiative.",
    projectId: "wordpress-site",
    kind: "system",
  },
  {
    id: "g4",
    title: "Portfolio Website",
    caption: "This site, adapted from a friend’s design.",
    projectId: "php-mysql",
    kind: "terminal",
  },
  {
    id: "g5",
    title: "Security Lab",
    caption: "Coming soon.",
    projectId: "api-integration",
    kind: "map",
  },
  {
    id: "g6",
    title: "ML Project",
    caption: "Coming soon.",
    projectId: "python-start",
    kind: "mobile",
  },
];
