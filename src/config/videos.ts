import type { TourVideo } from '@/components/VideoTour';

const v = (name: string, title: string, tag: string): TourVideo => ({
    src: `/videos/tour/${name}.mp4`,
    poster: `/videos/tour/capas/${name}.jpg`,
    title,
    tag,
});

// Barueri: porcelanato claro e móveis de madeira escura
export const videosBarueri: TourVideo[] = [
    v('barueri-suite-1', 'Suíte Standard', 'Barueri'),
    v('barueri-twin', 'Quarto Twin Deluxe', 'Barueri'),
    v('barueri-individual-1', 'Quarto Individual', 'Barueri'),
    v('barueri-suite-3', 'Suíte Standard', 'Barueri'),
    v('barueri-individual-2', 'Quarto Individual', 'Barueri'),
    v('barueri-suite-2', 'Suíte Standard', 'Barueri'),
    v('barueri-individual-3', 'Quarto Individual', 'Barueri'),
    v('barueri-cafe-1', 'Café da manhã', 'Barueri'),
    v('barueri-cafe-2', 'Buffet do café', 'Barueri'),
];

// Jandira: piso amadeirado, cabeceiras claras e móveis brancos
export const videosJandira: TourVideo[] = [
    v('jandira-suite', 'Suíte Standard', 'Jandira'),
    v('jandira-casal-solteiro', 'Quarto casal + solteiro', 'Jandira'),
    v('jandira-triplo', 'Quarto Triplo Deluxe', 'Jandira'),
    v('jandira-cafe', 'Buffet do café', 'Jandira'),
];

// Home: um pouco de cada unidade
export const videosHome: TourVideo[] = [
    v('barueri-suite-1', 'Suíte Standard', 'Barueri'),
    v('jandira-triplo', 'Quarto Triplo Deluxe', 'Jandira'),
    v('barueri-cafe-1', 'Café da manhã', 'Barueri'),
    v('jandira-cafe', 'Buffet do café', 'Jandira'),
];
