import React, { useState } from 'react';

const jandiraAmenities = 'Ar-condicionado – Artigos de toalete gratuitos – Tv canais a cabo - Toalhas - Tomada perto da cama - Mesa - Ferro de passar - Secador de cabelo - Toalhas/lençóis (taxa extra) - Serviço de despertar - Guarda-roupa ou armário - Mesa de jantar - Pisos superiores acessíveis por elevador - Arara - Papel higiênico - Frigobar - Banheiro Privativo';

// Room data with their specific images and details
const rooms = [
    {
        id: 'individual-deluxe',
        title: 'Quarto Individual Deluxe',
        capacity: 'Individual - 1 Cama de solteiro',
        amenities: jandiraAmenities,
        images: [
            '/images/quartos/jandira/individual-deluxe-1.jpg',
            '/images/quartos/jandira/individual-deluxe-2.jpg'
        ],
        whatsappLink: 'https://api.whatsapp.com/send?phone=5511996297158'
    },
    {
        id: 'suite-standard',
        title: 'Suíte Standard',
        capacity: '1 Cama de casal - p/ 2 pessoas',
        amenities: jandiraAmenities,
        images: [
            '/images/quartos/jandira/suite-standard-1.jpg',
            '/images/quartos/jandira/suite-standard-2.jpg',
            '/images/quartos/jandira/suite-standard-3.jpg'
        ],
        whatsappLink: 'https://api.whatsapp.com/send?phone=5511996297158'
    },
    {
        id: 'twin-deluxe',
        title: 'Quarto Twin Deluxe',
        capacity: '2 Camas de solteiro - p/ 2 pessoa',
        amenities: jandiraAmenities,
        images: [
            '/images/quartos/jandira/twin-deluxe-1.jpg',
            '/images/quartos/jandira/twin-deluxe-2.jpg'
        ],
        whatsappLink: 'https://api.whatsapp.com/send?phone=5511996297158'
    },
    {
        id: 'triplo-deluxe',
        title: 'Quarto Triplo Deluxe',
        capacity: 'Para 3 pessoas',
        amenities: jandiraAmenities,
        images: [
            '/images/quartos/jandira/triplo-deluxe-1.jpg',
            '/images/quartos/jandira/triplo-deluxe-2.jpg',
            '/images/quartos/jandira/triplo-deluxe-3.jpg',
            '/images/quartos/jandira/triplo-deluxe-4.jpg',
            '/images/quartos/jandira/triplo-deluxe-5.jpg'
        ],
        whatsappLink: 'https://api.whatsapp.com/send?phone=5511996297158'
    }
];

// Reusable Carousel Component for each room
const RoomCarousel = ({ images, title }: { images: string[]; title: string }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
    };

    return (
        <div className="flex flex-col items-center w-full group">
            {/* Image Container */}
            <div className="relative w-full h-64 md:h-[300px] rounded-3xl overflow-hidden shadow-sm">
                <div
                    className="flex transition-transform duration-500 ease-out h-full"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {images.map((src, index) => (
                        <img
                            key={index}
                            src={src}
                            alt={`${title} - foto ${index + 1}`}
                            className="w-full h-full object-cover flex-shrink-0"
                        />
                    ))}
                </div>

                {/* Navigation Arrows */}
                {images.length > 1 && (
                    <>
                        <button
                            onClick={prevSlide}
                            className="absolute top-1/2 left-4 -translate-y-1/2 flex items-center justify-center text-white/40 hover:text-white transition-colors z-10"
                            aria-label="Previous image"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 md:w-10 md:h-10">
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute top-1/2 right-4 -translate-y-1/2 flex items-center justify-center text-white/40 hover:text-white transition-colors z-10"
                            aria-label="Next image"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 md:w-10 md:h-10">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </button>
                    </>
                )}
            </div>

            {/* Pagination Dots Below Image */}
            {images.length > 1 ? (
                <div className="flex justify-center gap-2 mt-4 mb-2">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-1.5 h-1.5 rounded-full transition-all ${
                                index === currentIndex ? 'bg-black' : 'bg-gray-300'
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            ) : (
                <div className="h-4 mt-4 mb-2 invisible"></div> // Placeholder for alignment
            )}
        </div>
    );
};

export default function Carrossel() {
    return (
        <section className="bg-[#f5f5f5] py-20 px-6 md:px-16 w-full">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-x-20 md:gap-y-16">
                {rooms.map((room) => (
                    <div key={room.id} className="flex flex-col items-center">
                        <RoomCarousel images={room.images} title={room.title} />
                        
                        <div className="mt-4 text-center flex flex-col items-center flex-grow">
                            <h3 
                                className="text-[24px] md:text-[28px] font-bold text-black mb-2"
                                style={{ fontFamily: "'Playfair Display', serif", letterSpacing: '-0.5px' }}
                            >
                                {room.title}
                            </h3>
                            
                            <p className="text-gray-700 text-[13px] md:text-[14px] mb-4">
                                {room.capacity}
                            </p>
                            
                            <p className="text-[#333333] text-[12px] md:text-[13px] leading-relaxed mb-8 max-w-[90%] md:max-w-[480px]">
                                {room.amenities}
                            </p>
                            
                            <div className="mt-auto">
                                <a
                                    href={room.whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block bg-[#53c345] hover:bg-[#45a337] shadow-[0_4px_14px_0_rgba(83,195,69,0.39)] text-white font-bold text-[13px] tracking-[0.1em] uppercase py-3.5 px-8 rounded-full transition-all duration-300 transform hover:scale-105"
                                >
                                    RESERVE VIA WHATSAPP
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Hotel Amenities Section */}
            <div className="max-w-5xl mx-auto mt-24">
                <div className="text-center mb-10">
                    <h2 
                        className="text-3xl font-bold text-[#b00606] mb-2"
                        style={{ fontFamily: "'Georgia', Sans-serif" }}
                    >
                        Comodidades do hotel
                    </h2>
                    <p className="text-gray-900 font-bold text-sm">
                        Confira as comodidades oferecidas pela nossa unidade em Jandira / SP
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-3 text-sm text-gray-500 justify-items-center md:justify-items-start">
                    {/* Column 1 */}
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Limpeza diária</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Fax/Fotocópia - Cobrança Adicional</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Extintores de incêndio</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> CFTV fora da propriedade</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> CFTV nas áreas comuns</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Alarme de fumaça</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Chave de acesso</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Segurança 24 horas</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> WiFi gratuito</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Serviço de quarto</div>
                    </div>

                    {/* Column 2 */}
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Depósito de bagagem</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">×</span> Estacionamento interno</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">⨀</span> Jantares temáticos</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Recepção 24 horas</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Serviço de concierge</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Armários na recepção</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Café da manhã no quarto (Taxa adicional)</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Bar 24 horas</div>
                    </div>

                    {/* Column 3 */}
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Entregas de supermercado</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">×</span> Proibido Fumar no Quarto</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">⨀</span> Fax/ Fotocópia</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Área de estar com Tv compartilhada</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Máquina automática de snacks</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Máquina automática de bebidas</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Ar-condicionado</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Restaurante</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Lanchonete</div>
                        <div className="flex items-center gap-2"><span className="text-gray-700">✓</span> Cafeteria</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
