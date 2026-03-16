import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: {
        translation: {
            "app": {
                "title": "World Atlas",
                "subtitle": "Tap a continent to explore!",
                "settings": "Settings",
                "selectLanguage": "Select Language",
                "reset": "Reset"
            },
            "controls": {
                "mountains": "Mountains",
                "hideMountains": "Hide Mountains",
                "animals": "Animals",
                "hideAnimals": "Hide Animals",
                "cities": "Cities",
                "hideCities": "Hide Cities",
                "landmarks": "Landmarks",
                "hideLandmarks": "Hide Landmarks"
            },
            "details": {
                "about": "About",
                "didYouKnow": "Did you know?",
                "animals": "Animals",
                "notFound": "Continent not found!",
                "goBack": "Go Back"
            },
            "continents": {
                "na": {
                    "name": "North America",
                    "description": "North America is known for its vast lakes, high mountains, and modern cities.",
                    "funFact": "The Great Lakes, the largest freshwater lake system in the world, are located here.",
                    "highestMountain": "Denali",
                    "biggestCity": "Mexico City",
                    "animals": {
                        "1": "Brown Bear",
                        "2": "Bald Eagle"
                    },
                    "landmarks": {
                        "l1": "Statue of Liberty"
                    }
                },
                "sa": {
                    "name": "South America",
                    "description": "South America is home to the Amazon Rainforest and the Andes Mountains.",
                    "funFact": "The Amazon River is the world's largest river by water volume.",
                    "highestMountain": "Aconcagua",
                    "biggestCity": "São Paulo",
                    "animals": {
                        "3": "Parrot",
                        "4": "Llama"
                    },
                    "landmarks": {
                        "l2": "Christ the Redeemer",
                        "l3": "Machu Picchu"
                    }
                },
                "eu": {
                    "name": "Europe",
                    "description": "Although Europe is a small continent, it has many different countries and cultures.",
                    "funFact": "There are more than 40 countries in Europe!",
                    "highestMountain": "Elbrus",
                    "biggestCity": "Istanbul",
                    "animals": {
                        "5": "Wolf",
                        "6": "Fox"
                    },
                    "landmarks": {
                        "l4": "Eiffel Tower",
                        "l5": "Colosseum",
                        "l6": "Big Ben"
                    }
                },
                "af": {
                    "name": "Africa",
                    "description": "Africa is famous for its vast savannas, wildlife, and the Sahara Desert.",
                    "funFact": "Human origins are thought to be in Africa.",
                    "highestMountain": "Kilimanjaro",
                    "biggestCity": "Lagos",
                    "animals": {
                        "7": "Lion",
                        "8": "Giraffe",
                        "9": "Elephant"
                    },
                    "landmarks": {
                        "l7": "Pyramids of Giza"
                    }
                },
                "as": {
                    "name": "Asia",
                    "description": "Asia is the world's largest and most populous continent.",
                    "funFact": "Mount Everest, the highest point in the world, is located here.",
                    "highestMountain": "Everest",
                    "biggestCity": "Tokyo",
                    "animals": {
                        "10": "Panda",
                        "11": "Tiger"
                    },
                    "landmarks": {
                        "l8": "Great Wall of China",
                        "l9": "Taj Mahal"
                    }
                },
                "oc": {
                    "name": "Oceania",
                    "description": "Australia is both a country and a continent. It is surrounded by many islands.",
                    "funFact": "There are unique jumping animals that live only on this continent!",
                    "highestMountain": "Puncak Jaya",
                    "biggestCity": "Sydney",
                    "animals": {
                        "12": "Kangaroo",
                        "13": "Koala"
                    },
                    "landmarks": {
                        "l10": "Sydney Opera House"
                    }
                },
                "an": {
                    "name": "Antarctica",
                    "description": "Antarctica is the coldest, windiest, and driest continent in the world.",
                    "funFact": "No indigenous people live here, only scientists visit!",
                    "highestMountain": "Mount Vinson",
                    "biggestCity": "McMurdo Station",
                    "animals": {
                        "14": "Penguin",
                        "15": "Seal"
                    },
                    "landmarks": {
                        "l11": "South Pole"
                    }
                }
            }
        }
    },
    tr: {
        translation: {
            "app": {
                "title": "Dünya Atlası",
                "subtitle": "Keşfetmek için bir kıtaya dokun!",
                "settings": "Ayarlar",
                "selectLanguage": "Dil Seçin",
                "reset": "Sıfırla"
            },
            "controls": {
                "mountains": "Dağlar",
                "hideMountains": "Dağları Gizle",
                "animals": "Hayvanlar",
                "hideAnimals": "Hayvanları Gizle",
                "cities": "Şehirler",
                "hideCities": "Şehirleri Gizle",
                "landmarks": "Simgeler",
                "hideLandmarks": "Simgeleri Gizle"
            },
            "details": {
                "about": "Hakkında",
                "didYouKnow": "Biliyor muydun?",
                "animals": "Hayvanlar",
                "notFound": "Kıta bulunamadı!",
                "goBack": "Geri Dön"
            },
            "continents": {
                "na": {
                    "name": "Kuzey Amerika",
                    "description": "Kuzey Amerika, devasa gölleri, yüksek dağları ve modern şehirleriyle bilinir.",
                    "funFact": "Dünyanın en büyük tatlı su gölü sistemi olan Büyük Göller buradadır.",
                    "highestMountain": "Denali",
                    "biggestCity": "Mexico City",
                    "animals": {
                        "1": "Boz Ayı",
                        "2": "Kel Kartal"
                    },
                    "landmarks": {
                        "l1": "Özgürlük Anıtı"
                    }
                },
                "sa": {
                    "name": "Güney Amerika",
                    "description": "Güney Amerika, Amazon Yağmur Ormanları ve And Dağları'na ev sahipliği yapar.",
                    "funFact": "Amazon Nehri, dünyanın en büyük su hacmine sahip nehridir.",
                    "highestMountain": "Aconcagua",
                    "biggestCity": "São Paulo",
                    "animals": {
                        "3": "Papağan",
                        "4": "Lama"
                    },
                    "landmarks": {
                        "l2": "Kurtarıcı İsa",
                        "l3": "Machu Picchu"
                    }
                },
                "eu": {
                    "name": "Avrupa",
                    "description": "Avrupa küçük bir kıta olsa da, pek çok farklı ülkeye ve kültüre sahiptir.",
                    "funFact": "Avrupa'da 40'tan fazla ülke bulunur!",
                    "highestMountain": "Elbruz",
                    "biggestCity": "İstanbul",
                    "animals": {
                        "5": "Kurt",
                        "6": "Tilki"
                    },
                    "landmarks": {
                        "l4": "Eyfel Kulesi",
                        "l5": "Kolezyum",
                        "l6": "Big Ben"
                    }
                },
                "af": {
                    "name": "Afrika",
                    "description": "Afrika geniş savanları, vahşi yaşamı ve Sahra Çölü ile ünlüdür.",
                    "funFact": "İnsanoğlunun kökeninin Afrika olduğu düşünülmektedir.",
                    "highestMountain": "Kilimanjaro",
                    "biggestCity": "Lagos",
                    "animals": {
                        "7": "Aslan",
                        "8": "Zürafa",
                        "9": "Fil"
                    },
                    "landmarks": {
                        "l7": "Giza Piramitleri"
                    }
                },
                "as": {
                    "name": "Asya",
                    "description": "Asya dünyanın en büyük ve en kalabalık kıtasıdır.",
                    "funFact": "Dünyanın en yüksek noktası olan Everest Dağı burada yer alır.",
                    "highestMountain": "Everest",
                    "biggestCity": "Tokyo",
                    "animals": {
                        "10": "Panda",
                        "11": "Kaplan"
                    },
                    "landmarks": {
                        "l8": "Çin Seddi",
                        "l9": "Taç Mahal"
                    }
                },
                "oc": {
                    "name": "Okyanusya",
                    "description": "Avustralya hem bir ülke hem de bir kıtadır. Çevresinde birçok ada bulunur.",
                    "funFact": "Sadece bu kıtada yaşayan eşsiz zıplayan hayvanlar vardır!",
                    "highestMountain": "Puncak Jaya",
                    "biggestCity": "Sidney",
                    "animals": {
                        "12": "Kanguru",
                        "13": "Koala"
                    },
                    "landmarks": {
                        "l10": "Sidney Opera Binası"
                    }
                },
                "an": {
                    "name": "Antarktika",
                    "description": "Antarktika dünyanın en soğuk, en rüzgarlı ve en kuru kıtasıdır.",
                    "funFact": "Burada hiç yerli insan yaşamaz, sadece bilim insanları ziyaret eder!",
                    "highestMountain": "Vinson Dağı",
                    "biggestCity": "McMurdo Üssü",
                    "animals": {
                        "14": "Penguen",
                        "15": "Fok"
                    },
                    "landmarks": {
                        "l11": "Güney Kutbu"
                    }
                }
            }
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'en', // Default language is English
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
