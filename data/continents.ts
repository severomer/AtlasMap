export interface Landmark {
    id: string;
    name: string;
    emoji: string;
    mapX: number;
    mapY: number;
}

export interface City {
    name: string;
    population: string;
    mapX: number;
    mapY: number;
}

export interface Animal {
    id: string;
    name: string;
    emoji: string;
    mapX: number;
    mapY: number;
}

export interface Country {
    id: string;
    flag: string;
}

export interface Continent {
    id: string;
    name: string;
    color: string;
    description: string;
    funFact: string;
    highestMountain?: {
        name: string;
        height: string;
        mapX: number;
        mapY: number;
    };
    biggestCity?: City;
    animals: Animal[];
    landmarks?: Landmark[];
    countries?: Country[];
}

export const continents: Record<string, Continent> = {
    na: {
        id: 'na',
        name: 'Kuzey Amerika',
        color: '#4CAF50',
        description: 'Kuzey Amerika, devasa gölleri, yüksek dağları ve modern şehirleriyle bilinir.',
        funFact: 'Dünyanın en büyük tatlı su gölü sistemi olan Büyük Göller buradadır.',
        highestMountain: { name: 'Denali', height: '6.190 m', mapX: 12, mapY: 18 },
        biggestCity: { name: 'Mexico City', population: '22M+', mapX: 22, mapY: 42 },
        animals: [
            { id: '1', name: 'Boz Ayı', emoji: '🐻', mapX: 28, mapY: 22 },
            { id: '2', name: 'Kel Kartal', emoji: '🦅', mapX: 18, mapY: 28 },
        ],
        landmarks: [
            { id: 'l1', name: 'Özgürlük Anıtı', emoji: '🗽', mapX: 35, mapY: 33 }
        ],
        countries: [
            { id: 'usa', flag: '🇺🇸' },
            { id: 'canada', flag: '🇨🇦' }
        ]
    },
    sa: {
        id: 'sa',
        name: 'Güney Amerika',
        color: '#FDD835',
        description: 'Güney Amerika, Amazon Yağmur Ormanları ve And Dağları\'na ev sahipliği yapar.',
        funFact: 'Amazon Nehri, dünyanın en büyük su hacmine sahip nehridir.',
        highestMountain: { name: 'Aconcagua', height: '6.960 m', mapX: 28, mapY: 65 },
        biggestCity: { name: 'São Paulo', population: '22M+', mapX: 38, mapY: 65 },
        animals: [
            { id: '3', name: 'Papağan', emoji: '🦜', mapX: 35, mapY: 55 },
            { id: '4', name: 'Lama', emoji: '🦙', mapX: 28, mapY: 60 },
        ],
        landmarks: [
            { id: 'l2', name: 'Kurtarıcı İsa', emoji: '🗽', mapX: 38, mapY: 60 },
            { id: 'l3', name: 'Machu Picchu', emoji: '🏔️', mapX: 28, mapY: 55 }
        ],
        countries: [
            { id: 'brazil', flag: '🇧🇷' },
            { id: 'argentina', flag: '🇦🇷' }
        ]
    },
    eu: {
        id: 'eu',
        name: 'Avrupa',
        color: '#2196F3',
        description: 'Avrupa küçük bir kıta olsa da, pek çok farklı ülkeye ve kültüre sahiptir.',
        funFact: "Avrupa'da 40'tan fazla ülke bulunur!",
        highestMountain: { name: 'Elbruz', height: '5.642 m', mapX: 62, mapY: 22 },
        biggestCity: { name: 'İstanbul', population: '15M+', mapX: 58, mapY: 36 },
        animals: [
            { id: '5', name: 'Kurt', emoji: '🐺', mapX: 52, mapY: 25 },
            { id: '6', name: 'Tilki', emoji: '🦊', mapX: 58, mapY: 28 },
        ],
        landmarks: [
            { id: 'l4', name: 'Eyfel Kulesi', emoji: '🗼', mapX: 51, mapY: 33 },
            { id: 'l5', name: 'Kolezyum', emoji: '🏟️', mapX: 55, mapY: 30 },
            { id: 'l6', name: 'Big Ben', emoji: '🏰', mapX: 50, mapY: 25 }
        ],
        countries: [
            { id: 'germany', flag: '🇩🇪' },
            { id: 'france', flag: '🇫🇷' }
        ]
    },
    af: {
        id: 'af',
        name: 'Afrika',
        color: '#FF9800',
        description: 'Afrika geniş savanları, vahşi yaşamı ve Sahra Çölü ile ünlüdür.',
        funFact: 'İnsanoğlunun kökeninin Afrika olduğu düşünülmektedir.',
        highestMountain: { name: 'Kilimanjaro', height: '5.895 m', mapX: 62, mapY: 55 },
        biggestCity: { name: 'Lagos', population: '21M+', mapX: 48, mapY: 52 },
        animals: [
            { id: '7', name: 'Aslan', emoji: '🦁', mapX: 55, mapY: 45 },
            { id: '8', name: 'Zürafa', emoji: '🦒', mapX: 60, mapY: 60 },
            { id: '9', name: 'Fil', emoji: '🐘', mapX: 50, mapY: 65 },
        ],
        landmarks: [
            { id: 'l7', name: 'Giza Piramitleri', emoji: '🔺', mapX: 60, mapY: 42 }
        ],
        countries: [
            { id: 'nigeria', flag: '🇳🇬' },
            { id: 'egypt', flag: '🇪🇬' }
        ]
    },
    as: {
        id: 'as',
        name: 'Asya',
        color: '#E91E63',
        description: 'Asya dünyanın en büyük ve en kalabalık kıtasıdır.',
        funFact: 'Dünyanın en yüksek noktası olan Everest Dağı burada yer alır.',
        highestMountain: { name: 'Everest', height: '8.848 m', mapX: 72, mapY: 35 },
        biggestCity: { name: 'Tokyo', population: '37M+', mapX: 90, mapY: 30 },
        animals: [
            { id: '10', name: 'Panda', emoji: '🐼', mapX: 82, mapY: 35 },
            { id: '11', name: 'Kaplan', emoji: '🐅', mapX: 75, mapY: 45 },
        ],
        landmarks: [
            { id: 'l8', name: 'Çin Seddi', emoji: '🧱', mapX: 85, mapY: 28 },
            { id: 'l9', name: 'Taç Mahal', emoji: '🕌', mapX: 72, mapY: 40 }
        ],
        countries: [
            { id: 'china', flag: '🇨🇳' },
            { id: 'india', flag: '🇮🇳' }
        ]
    },
    oc: {
        id: 'oc',
        name: 'Okyanusya',
        color: '#9C27B0',
        description: 'Avustralya hem bir ülke hem de bir kıtadır. Çevresinde birçok ada bulunur.',
        funFact: 'Sadece bu kıtada yaşayan eşsiz zıplayan hayvanlar vardır!',
        highestMountain: { name: 'Puncak Jaya', height: '4.884 m', mapX: 85, mapY: 52 },
        biggestCity: { name: 'Sidney', population: '5M+', mapX: 92, mapY: 56 },
        animals: [
            { id: '12', name: 'Kanguru', emoji: '🦘', mapX: 88, mapY: 58 },
            { id: '13', name: 'Koala', emoji: '🐨', mapX: 92, mapY: 53 },
        ],
        landmarks: [
            { id: 'l10', name: 'Sidney Opera Binası', emoji: '🏛️', mapX: 93, mapY: 56 }
        ],
        countries: [
            { id: 'australia', flag: '🇦🇺' },
            { id: 'newzealand', flag: '🇳🇿' }
        ]
    },
    an: {
        id: 'an',
        name: 'Antarktika',
        color: '#B0BEC5',
        description: 'Antarktika dünyanın en soğuk, en rüzgarlı ve en kuru kıtasıdır.',
        funFact: 'Burada hiç yerli insan yaşamaz, sadece bilim insanları ziyaret eder!',
        highestMountain: { name: 'Vinson Dağı', height: '4.892 m', mapX: 48, mapY: 94 },
        biggestCity: { name: 'McMurdo Üssü', population: '1K', mapX: 55, mapY: 96 },
        animals: [
            { id: '14', name: 'Penguen', emoji: '🐧', mapX: 43, mapY: 95 },
            { id: '15', name: 'Fok', emoji: '🦭', mapX: 58, mapY: 95 },
        ],
        landmarks: [
            { id: 'l11', name: 'Güney Kutbu', emoji: '📍', mapX: 50, mapY: 95 }
        ],
        countries: []
    }
};
