export const VALID_TYPES = ['Film Layar Lebar', 'Series', 'Anime'] as const;
export const VALID_STATUS = ['plan_to_watch', 'watching', 'completed'] as const;

export interface MovieDraft {
  title: string;
  type: string;
  genre: string;
  status: string;
  rating: number;
}

export function normalizeMovieDraft(raw: any): MovieDraft {
  const title =
    typeof raw?.title === 'string' && raw.title.trim().length >= 2
      ? raw.title.trim().slice(0, 100)
      : 'Judul Belum Terdeteksi';

  const rawType = typeof raw?.type === 'string' ? raw.type.trim() : '';
  const type = (VALID_TYPES as readonly string[]).includes(rawType)
    ? rawType
    : 'Film Layar Lebar';

  const genre =
    typeof raw?.genre === 'string' && raw.genre.trim().length > 0
      ? raw.genre.trim().slice(0, 60)
      : 'Umum';

  const rawStatus =
    typeof raw?.status === 'string' ? raw.status.trim().toLowerCase() : '';
  const status = (VALID_STATUS as readonly string[]).includes(rawStatus)
    ? rawStatus
    : 'plan_to_watch';

  const parsedRating = Number(raw?.rating);
  const rating =
    !Number.isNaN(parsedRating) && parsedRating >= 0 && parsedRating <= 10
      ? Math.round(parsedRating * 10) / 10
      : 0;

  return { title, type, genre, status, rating };
}