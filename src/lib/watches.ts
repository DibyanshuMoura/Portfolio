export type Watch = {
  title: string;
  year: string;
  rating: number;
};

export const watchedFilms: readonly Watch[] = [
  { title: "Inception", year: "2010", rating: 8.8 },
  { title: "Memento", year: "2000", rating: 8.4 },
  { title: "Interstellar", year: "2014", rating: 8.7 },
  { title: "Triangle", year: "2009", rating: 6.9 },
  { title: "Kishkindha Kaandam", year: "2024", rating: 8.0 },
  { title: "Iratta", year: "2023", rating: 7.7 },
  { title: "Thudarum", year: "2025", rating: 7.5 },
  { title: "Tenet", year: "2020", rating: 7.3 },
  { title: "KGF: Chapter 1", year: "2018", rating: 8.1 },
  { title: "KGF: Chapter 2", year: "2022", rating: 8.2 },
  { title: "Salaar", year: "2023", rating: 6.7 },
  { title: "Marco", year: "2024", rating: 6.5 },
  { title: "Coherence", year: "2013", rating: 7.1 },
  { title: "Predestination", year: "2014", rating: 7.4 },
  { title: "The Hangover", year: "2009", rating: 7.7 },
  { title: "The Hangover Part II", year: "2011", rating: 6.5 },
  { title: "The Hangover Part III", year: "2013", rating: 5.9 },
  { title: "Shutter Island", year: "2010", rating: 8.2 },
  { title: "Maharaja", year: "2024", rating: 8.3 },
];

export const watchedSeries: readonly Watch[] = [
  { title: "Dark", year: "2017–2020", rating: 8.7 },
  { title: "From", year: "2022–", rating: 7.7 },
  { title: "Stranger Things", year: "2016–2025", rating: 8.6 },
  { title: "The Mentalist", year: "2008–2015", rating: 8.2 },
];
