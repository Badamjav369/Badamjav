/** The hobby pages in the order of the tiles under "Outside of code": Science, Music, Games, Anime, Reading. */
export interface HobbyLike {
  page?: string;
}

/** "01 / 05": where a hobby page stands among the others. */
export function hobbyNumber(hobbies: HobbyLike[], path: string): string {
  const pages = hobbies.filter((h) => h.page);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(pages.findIndex((h) => h.page === path) + 1)} / ${pad(pages.length)}`;
}
