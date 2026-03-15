export interface Animal {
    id: string;
    name: string;
    emoji: string;
    mapX: number; // SVG Placement
    mapY: number; // SVG Placement
}

export interface Mountain {
    name: string;
    height: string;
    mapX: number; // For SVG placement
    mapY: number;
}

export interface City {
    name: string;
    population: string;
    mapX: number; // For SVG placement
    mapY: number;
}

export interface Landmark {
    id: string;
    name: string;
    emoji: string;
    mapX: number; // For SVG placement
    mapY: number;
}

export interface Continent {
    id: string;
    name: string;
    color: string;
    description: string;
    funFact: string;
    highestMountain: Mountain;
    biggestCity: City;
    animals: Animal[];
    landmarks: Landmark[];
}

export const continents: Record<string, Continent> = {
    na: {
        id: 'na',
        name: 'Kuzey Amerika',
        color: '#FFB3BA',
        description: 'Kuzey Amerika kıtası, büyük gölleri ve ormanları ile ünlüdür.',
        funFact: 'Dünyanın en büyük kanyonu olan Büyük Kanyon bu kıtadadır!',
        highestMountain: { name: 'Denali', height: '6.190 m', mapX: 18, mapY: 22 },
        biggestCity: { name: 'Mexico City', population: '22M+', mapX: 20, mapY: 42 },
        animals: [
            { id: '1', name: 'Boz Ayı', emoji: '🐻', mapX: 25, mapY: 30 },
            { id: '2', name: 'Kel Kartal', emoji: '🦅', mapX: 30, mapY: 40 },
        ],
        landmarks: [
            { id: 'l1', name: 'Özgürlük Anıtı', emoji: '🗽', mapX: 34, mapY: 35 }
        ],
    },
    sa: {
        id: 'sa',
        name: 'Güney Amerika',
        color: '#FFDFBA',
        description: 'Güney Amerika, devasa yağmur ormanlarına ve nehirlere ev sahipliği yapar.',
        funFact: 'Amazon Yağmur Ormanları dünyanın akciğerleri olarak bilinir!',
        highestMountain: { name: 'Aconcagua', height: '6.960 m', mapX: 30, mapY: 70 },
        biggestCity: { name: 'São Paulo', population: '22M+', mapX: 42, mapY: 75 },
        animals: [
            { id: '3', name: 'Papağan', emoji: '🦜', mapX: 38, mapY: 60 },
            { id: '4', name: 'Lama', emoji: '🦙', mapX: 35, mapY: 82 },
        ],
        landmarks: [
            { id: 'l2', name: 'Kurtarıcı İsa', emoji: '🗽', mapX: 45, mapY: 70 },
            { id: 'l3', name: 'Machu Picchu', emoji: '🏔️', mapX: 32, mapY: 65 }
        ]
    },
    eu: {
        id: 'eu',
        name: 'Avrupa',
        color: '#FFFFBA',
        description: 'Avrupa küçük bir kıta olsa da, pek çok farklı ülkeye ve kültüre sahiptir.',
        funFact: "Avrupa'da 40'tan fazla ülke bulunur!",
        highestMountain: { name: 'Elbruz', height: '5.642 m', mapX: 58, mapY: 26 },
        biggestCity: { name: 'İstanbul', population: '15M+', mapX: 55, mapY: 32 },
        animals: [
            { id: '5', name: 'Kurt', emoji: '🐺', mapX: 48, mapY: 21 },
            { id: '6', name: 'Tilki', emoji: '🦊', mapX: 55, mapY: 28 },
        ],
        landmarks: [
            { id: 'l4', name: 'Eyfel Kulesi', emoji: '🗼', mapX: 46, mapY: 26 },
            { id: 'l5', name: 'Kolezyum', emoji: '🏟️', mapX: 50, mapY: 30 },
            { id: 'l6', name: 'Big Ben', emoji: '🏰', mapX: 45, mapY: 22 }
        ]
    },
    af: {
        id: 'af',
        name: 'Afrika',
        color: '#BDB2FF',
        description: 'Afrika sıcak çölleri ve büyük savanları ile bilinir.',
        funFact: "Dünyanın en uzun nehri olan Nil Nehri Afrika'dadır.",
        highestMountain: { name: 'Kilimanjaro', height: '5.895 m', mapX: 58, mapY: 53 },
        biggestCity: { name: 'Lagos', population: '21M+', mapX: 48, mapY: 48 },
        animals: [
            { id: '7', name: 'Aslan', emoji: '🦁', mapX: 45, mapY: 42 },
            { id: '8', name: 'Zürafa', emoji: '🦒', mapX: 52, mapY: 58 },
            { id: '9', name: 'Fil', emoji: '🐘', mapX: 43, mapY: 62 },
        ],
        landmarks: [
            { id: 'l7', name: 'Giza Piramitleri', emoji: '🔺', mapX: 55, mapY: 40 }
        ]
    },
    as: {
        id: 'as',
        name: 'Asya',
        color: '#BAFFC9',
        description: 'Asya dünyanın en büyük ve en kalabalık kıtasıdır!',
        funFact: "Dünyanın en yüksek dağı olan Everest Tepesi Asya'dadır.",
        highestMountain: { name: 'Everest', height: '8.848 m', mapX: 72, mapY: 34 },
        biggestCity: { name: 'Tokyo', population: '37M+', mapX: 86, mapY: 28 },
        animals: [
            { id: '10', name: 'Panda', emoji: '🐼', mapX: 80, mapY: 30 },
            { id: '11', name: 'Kaplan', emoji: '🐅', mapX: 70, mapY: 42 },
        ],
        landmarks: [
            { id: 'l8', name: 'Çin Seddi', emoji: '🏯', mapX: 82, mapY: 25 },
            { id: 'l9', name: 'Taç Mahal', emoji: '🕌', mapX: 72, mapY: 38 }
        ]
    },
    oc: {
        id: 'oc',
        name: 'Avustralya / Okyanusya',
        color: '#BAE1FF',
        description: 'Avustralya hem bir ülke hem de bir kıtadır. Çevresinde birçok ada bulunur.',
        funFact: 'Sadece bu kıtada yaşayan eşsiz zıplayan hayvanlar vardır!',
        highestMountain: { name: 'Puncak Jaya', height: '4.884 m', mapX: 85, mapY: 60 },
        biggestCity: { name: 'Sidney', population: '5M+', mapX: 92, mapY: 78 },
        animals: [
            { id: '12', name: 'Kanguru', emoji: '🦘', mapX: 88, mapY: 70 },
            { id: '13', name: 'Koala', emoji: '🐨', mapX: 80, mapY: 75 },
        ],
        landmarks: [
            { id: 'l10', name: 'Sidney Opera Binası', emoji: '🏛️', mapX: 95, mapY: 78 }
        ]
    },
    an: {
        id: 'an',
        name: 'Antarktika',
        color: '#E0E0E0',
        description: 'Antarktika dünyanın en soğuk, en rüzgarlı ve en buzlu kıtasıdır.',
        funFact: 'Burada buzların kalınlığı yer yer 4 kilometreye ulaşabilir!',
        highestMountain: { name: 'Vinson Dağı', height: '4.892 m', mapX: 42, mapY: 98 },
        biggestCity: { name: 'McMurdo Üssü', population: '1K', mapX: 55, mapY: 105 },
        animals: [
            { id: '14', name: 'Penguen', emoji: '🐧', mapX: 30, mapY: 104 },
            { id: '15', name: 'Fok', emoji: '🦭', mapX: 65, mapY: 102 },
        ],
        landmarks: [
            { id: 'l11', name: 'Güney Kutbu', emoji: '📍', mapX: 50, mapY: 100 }
        ]
    },
};
