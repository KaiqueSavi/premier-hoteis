// Motor de reservas (Bukly). As duas unidades (Barueri e Jandira) ficam na mesma
// conta, então a busca cai na listagem do Bukly, que mostra as unidades disponíveis.
export const BOOKING_URL = 'https://premier-hoteis.bukly.com/booking';

// Sem um hotel escolhido, o /booking ignora os parâmetros e redireciona para a
// listagem; por isso a busca com datas vai direto para o /list.
const SEARCH_URL = 'https://premier-hoteis.bukly.com/list';

// Formato do Bukly: checkin/checkout em AAAA-MM-DD e rooms = nº de adultos do quarto.
export function buildBookingUrl(checkin: string, checkout: string, adults: number) {
    const params = new URLSearchParams({ checkin, checkout, rooms: String(adults) });
    return `${SEARCH_URL}?${params.toString()}`;
}
