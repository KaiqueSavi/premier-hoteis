import React, { useEffect, useState } from 'react';
import { buildBookingUrl } from '@/config/booking';

// Data local no formato AAAA-MM-DD (toISOString usaria UTC e poderia virar o dia)
function toISODate(date: Date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function addDays(iso: string, days: number) {
    const [y, m, d] = iso.split('-').map(Number);
    return toISODate(new Date(y, m - 1, d + days));
}

const guestOptions = [1, 2, 3, 4, 5, 6];

export default function BookingBar() {
    const [today, setToday] = useState('');
    const [checkin, setCheckin] = useState('');
    const [checkout, setCheckout] = useState('');
    const [adults, setAdults] = useState(2);

    // Datas definidas no navegador para não ficarem presas à data do build
    useEffect(() => {
        const now = toISODate(new Date());
        setToday(now);
        setCheckin(now);
        setCheckout(addDays(now, 1));
    }, []);

    const handleCheckin = (value: string) => {
        setCheckin(value);
        if (value && (!checkout || checkout <= value)) {
            setCheckout(addDays(value, 1));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!checkin || !checkout) return;
        window.location.href = buildBookingUrl(checkin, checkout, adults);
    };

    const fieldClass =
        'w-full h-12 border border-gray-300 rounded-xl px-4 text-sm text-black bg-white focus:outline-none focus:border-[#b30000] transition-colors';
    const labelClass = 'block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5';

    return (
        <section className="relative z-20 bg-[#f5f5f5] px-4 flow-root" aria-label="Consulte a disponibilidade">
            <form
                onSubmit={handleSubmit}
                className="max-w-[1240px] mx-auto -mt-16 md:-mt-20 bg-white rounded-[24px] shadow-2xl shadow-black/30 px-6 py-6 md:px-10 md:py-8 grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-6 lg:gap-10 items-center"
            >
                {/* Ícone */}
                <div className="hidden lg:flex justify-center text-primary">
                    <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M32 6v6" />
                        <path d="M20 9l2.5 5M44 9l-2.5 5M12 17l4.5 3.5M52 17l-4.5 3.5" />
                        <circle cx="32" cy="19" r="2.5" />
                        <path d="M10 46c0-12.2 9.8-22 22-22s22 9.8 22 22" />
                        <path d="M18 40c1.6-4.5 5-8 9.5-9.5" />
                        <path d="M6 46h52v5H6z" />
                        <path d="M10 56h44" />
                    </svg>
                </div>

                {/* Título */}
                <div className="text-center lg:text-left">
                    <h2
                        className="text-2xl md:text-[28px] font-bold text-black uppercase leading-tight"
                        style={{ fontFamily: "Georgia, Sans-serif" }}
                    >
                        Melhor tarifa garantida
                    </h2>
                    <p className="text-black font-bold text-[13px] md:text-sm mt-1">
                        Reserve direto pelo nosso sistema on-line.
                    </p>
                </div>

                {/* Campos */}
                <div className="grid grid-cols-2 md:grid-cols-[150px_150px_135px_auto] gap-3 md:gap-4 items-end">
                    <div>
                        <label htmlFor="booking-checkin" className={labelClass}>Check-in</label>
                        <input
                            id="booking-checkin"
                            type="date"
                            required
                            min={today}
                            value={checkin}
                            onChange={(e) => handleCheckin(e.target.value)}
                            className={fieldClass}
                        />
                    </div>
                    <div>
                        <label htmlFor="booking-checkout" className={labelClass}>Check-out</label>
                        <input
                            id="booking-checkout"
                            type="date"
                            required
                            min={checkin ? addDays(checkin, 1) : today}
                            value={checkout}
                            onChange={(e) => setCheckout(e.target.value)}
                            className={fieldClass}
                        />
                    </div>
                    <div className="col-span-2 md:col-span-1">
                        <label htmlFor="booking-adults" className={labelClass}>Hóspedes</label>
                        <select
                            id="booking-adults"
                            value={adults}
                            onChange={(e) => setAdults(Number(e.target.value))}
                            className={fieldClass}
                        >
                            {guestOptions.map((n) => (
                                <option key={n} value={n}>
                                    {n} {n === 1 ? 'adulto' : 'adultos'}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button
                        type="submit"
                        className="col-span-2 md:col-span-1 h-12 bg-[#b30000] text-white font-bold text-[13px] px-10 rounded-xl hover:bg-red-800 transition-colors uppercase tracking-wide"
                    >
                        Buscar
                    </button>
                </div>
            </form>
        </section>
    );
}
