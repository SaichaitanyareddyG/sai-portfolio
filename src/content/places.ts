export type Place = {
  name: string;
  coords: [number, number];
  year: number;
  photo: string;
};

// Deferred — needs trip list and photos from the user. See portfolio-content-draft.md.
export const places: Place[] = [];
