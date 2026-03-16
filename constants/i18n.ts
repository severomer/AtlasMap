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
                "goBack": "Go Back",
                "countries": "Countries"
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
            },
            "countries": {
                "usa": {
                    "name": "United States",
                    "capital": "Washington, D.C.",
                    "population": "331 Million",
                    "area": "9.8 Million km²",
                    "description": "A federal republic consisting of 50 states, known for its global economic and cultural influence."
                },
                "canada": {
                    "name": "Canada",
                    "capital": "Ottawa",
                    "population": "38 Million",
                    "area": "9.9 Million km²",
                    "description": "The second-largest country in the world by total area, famous for its vast wilderness and natural beauty."
                },
                "brazil": {
                    "name": "Brazil",
                    "capital": "Brasília",
                    "population": "214 Million",
                    "area": "8.5 Million km²",
                    "description": "The largest country in South America, home to the majority of the Amazon Rainforest."
                },
                "argentina": {
                    "name": "Argentina",
                    "capital": "Buenos Aires",
                    "population": "45 Million",
                    "area": "2.7 Million km²",
                    "description": "Known for the Tango, its incredible beef, and the majestic Andes mountain range."
                },
                "germany": {
                    "name": "Germany",
                    "capital": "Berlin",
                    "population": "83 Million",
                    "area": "357,022 km²",
                    "description": "A major European power with a rich history, known for its engineering and economic strength."
                },
                "france": {
                    "name": "France",
                    "capital": "Paris",
                    "population": "67 Million",
                    "area": "551,695 km²",
                    "description": "World-renowned for its art, fashion, gastronomy, and the iconic Eiffel Tower."
                },
                "nigeria": {
                    "name": "Nigeria",
                    "capital": "Abuja",
                    "population": "206 Million",
                    "area": "923,768 km²",
                    "description": "The most populous country in Africa, known as the 'Giant of Africa' for its large economy."
                },
                "egypt": {
                    "name": "Egypt",
                    "capital": "Cairo",
                    "population": "102 Million",
                    "area": "1 Million km²",
                    "description": "A country linking northeast Africa with the Middle East, home to ancient pyramids and the Nile."
                },
                "china": {
                    "name": "China",
                    "capital": "Beijing",
                    "population": "1.4 Billion",
                    "area": "9.5 Million km²",
                    "description": "One of the world's oldest civilizations and the most populous country on Earth."
                },
                "india": {
                    "name": "India",
                    "capital": "New Delhi",
                    "population": "1.3 Billion",
                    "area": "3.2 Million km²",
                    "description": "The world's largest democracy, famous for its diverse culture and the Taj Mahal."
                },
                "australia": {
                    "name": "Australia",
                    "capital": "Canberra",
                    "population": "25 Million",
                    "area": "7.6 Million km²",
                    "description": "A country and continent surrounded by the Indian and Pacific oceans, known for its unique wildlife."
                },
                "newzealand": {
                    "name": "New Zealand",
                    "capital": "Wellington",
                    "population": "5 Million",
                    "area": "268,021 km²",
                    "description": "An island country in the southwestern Pacific Ocean, noted for its stunning natural landscapes."
                }
            },
            "countryLabels": {
                "capital": "Capital",
                "population": "Population",
                "area": "Area",
                "about": "About"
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
                "goBack": "Geri Dön",
                "countries": "Ülkeler"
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
            },
            "countries": {
                "usa": {
                    "name": "Amerika Birleşik Devletleri",
                    "capital": "Washington, D.C.",
                    "population": "331 Milyon",
                    "area": "9.8 Milyon km²",
                    "description": "50 eyaletten oluşan, küresel ekonomik ve kültürel etkisiyle tanınan bir federal cumhuriyet."
                },
                "canada": {
                    "name": "Kanada",
                    "capital": "Ottawa",
                    "population": "38 Milyon",
                    "area": "9.9 Milyon km²",
                    "description": "Toplam yüzölçümüne göre dünyanın ikinci büyük ülkesi, geniş vahşi doğası ve doğal güzellikleriyle ünlü."
                },
                "brazil": {
                    "name": "Brezilya",
                    "capital": "Brasília",
                    "population": "214 Milyon",
                    "area": "8.5 Milyon km²",
                    "description": "Güney Amerika'nın en büyük ülkesi, Amazon Yağmur Ormanları'nın büyük kısmına ev sahipliği yapar."
                },
                "argentina": {
                    "name": "Arjantin",
                    "capital": "Buenos Aires",
                    "population": "45 Milyon",
                    "area": "2.7 Milyon km²",
                    "description": "Tangosu, muhteşem sığır eti ve görkemli And Dağları ile tanınır."
                },
                "germany": {
                    "name": "Almanya",
                    "capital": "Berlin",
                    "population": "83 Milyon",
                    "area": "357.022 km²",
                    "description": "Mühendisliği ve ekonomik gücüyle tanınan, zengin bir tarihe sahip önemli bir Avrupa gücü."
                },
                "france": {
                    "name": "Fransa",
                    "capital": "Paris",
                    "population": "67 Milyon",
                    "area": "551.695 km²",
                    "description": "Sanatı, modası, gastronomisi ve ikonik Eyfel Kulesi ile dünya çapında ünlüdür."
                },
                "nigeria": {
                    "name": "Nijerya",
                    "capital": "Abuja",
                    "population": "206 Milyon",
                    "area": "923.768 km²",
                    "description": "Afrika'nın en kalabalık ülkesi, büyük ekonomisi nedeniyle 'Afrika'nın Devi' olarak bilinir."
                },
                "egypt": {
                    "name": "Mısır",
                    "capital": "Kahire",
                    "population": "102 Milyon",
                    "area": "1 Milyon km²",
                    "description": "Kuzeydoğu Afrika'yı Orta Doğu ile bağlayan, antik piramitlere ve Nil'e ev sahipliği yapan ülke."
                },
                "china": {
                    "name": "Çin",
                    "capital": "Pekin",
                    "population": "1.4 Milyar",
                    "area": "9.5 Milyon km²",
                    "description": "Dünyanın en eski medeniyetlerinden biri ve yeryüzündeki en kalabalık ülke."
                },
                "india": {
                    "name": "Hindistan",
                    "capital": "Yeni Delhi",
                    "population": "1.3 Milyar",
                    "area": "3.2 Milyon km²",
                    "description": "Dünyanın en büyük demokrasisi, çeşitli kültürü ve Taç Mahal ile ünlü."
                },
                "australia": {
                    "name": "Avustralya",
                    "capital": "Canberra",
                    "population": "25 Milyon",
                    "area": "7.6 Milyon km²",
                    "description": "Hint ve Pasifik okyanuslarıyla çevrili, eşsiz yaban hayatıyla tanınan bir ülke ve kıta."
                },
                "newzealand": {
                    "name": "Yeni Zelanda",
                    "capital": "Wellington",
                    "population": "5 Milyon",
                    "area": "268.021 km²",
                    "description": "Güneybatı Pasifik Okyanusu'nda, çarpıcı doğal manzaralarıyla bilinen bir ada ülkesi."
                }
            },
            "countryLabels": {
                "capital": "Başkent",
                "population": "Nüfus",
                "area": "Yüzölçümü",
                "about": "Hakkında"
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
