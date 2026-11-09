import React from 'react';
import { BOOKING_URL } from '@/config/booking';

type ReserveCtaProps = {
    title: string;
    description?: string;
    variant?: 'light' | 'red';
};

export default function ReserveCta({ title, description, variant = 'light' }: ReserveCtaProps) {
    const isRed = variant === 'red';

    return (
        <section className={`${isRed ? 'bg-[#b30000] py-14' : 'bg-[#f5f5f5] pb-8'} px-4`}>
            <div className="max-w-3xl mx-auto text-center">
                <h2
                    className={`text-3xl font-bold mb-3 ${isRed ? 'text-white' : 'text-black'}`}
                    style={{ fontFamily: "Georgia, Sans-serif" }}
                >
                    {title}
                </h2>
                {description && (
                    <p className={`text-sm mb-7 ${isRed ? 'text-white/90' : 'text-gray-700'}`}>
                        {description}
                    </p>
                )}
                <a
                    href={BOOKING_URL}
                    className={`inline-block font-bold text-sm py-3.5 px-10 rounded-xl transition-colors uppercase tracking-wide ${
                        isRed
                            ? 'bg-white text-[#b30000] hover:bg-gray-100'
                            : 'bg-[#b30000] text-white hover:bg-red-800'
                    } ${description ? '' : 'mt-4'}`}
                >
                    Reserve aqui
                </a>
            </div>
        </section>
    );
}
