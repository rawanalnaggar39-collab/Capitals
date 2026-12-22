let citycelect = document.querySelector("#city");
let searchbtn = document.querySelector("#search");
let cityimg = document.querySelector("#display");
let cityname = document.querySelector("#cityname");
let countryspan = document.querySelector("#country");
let populationspan = document.querySelector("#population");
let language = document.querySelector("#language");
let climate = document.querySelector("#climate");
let famous = document.querySelector("#famous-landmarks");
let description = document.querySelector("#description");
let contentBox = document.querySelector(".content");

const citiesdata = {
    EGYPT: {
        name: "Cairo",
        country: "Egypt",
        population: "22.5 million",
        language: "Arabic",
        climate: "Hot Desert (Hot summers, mild winters, with very little rainfall throughout the year)",
        famous: "Khan el-Khalili: A historic, vibrant bazaar in the Islamic Cairo district.",
        description: "The historic capital of Egypt and the largest city in the Arab world. Situated along the Nile River, Cairo is world-famous for its ancient landmarks like the Pyramids of Giza, its bustling traditional markets, and its deep cultural heritage.",
        image: "imgg/cairo.jpg",
        bg: "#386a9c",
        color: "#ffffff"
    },
    USA: {
        name: "Washington",
        country: "USA",
        population: "5.4 million",
        language: "English",
        climate: "Humid Subtropical (Hot, humid summers and cool to cold winters with occasional snowfall)",
        famous: "The White House: Official residence and workplace of the US President.",
        description: "The political heart of the United States. It serves as the nation's capital and hosts iconic political hubs like the White House and the U.S. Capitol, along with famous monuments and free world-class Smithsonian museums.",
        image: "imgg/washington.jpg",
        bg: "#7E1902",
        color: "#e6d7b9"
    },
    ENGLAND: {
        name: "London",
        country: "England",
        population: "9.0 million",
        language: "English",
        climate: "Temperate Maritime (Mild temperatures year-round, cool winters, warm summers, and frequent light rain/cloud cover)",
        famous: "Big Ben & The Houses of Parliament: The iconic clock tower and seat of the UK government.",
        description: "The historic capital of the United Kingdom and a global powerhouse for finance, arts, and fashion. London blends centuries of history—represented by landmarks like Big Ben and the Tower of London—with a highly diverse, modern culture.",
        image: "imgg/london.jpg",
        bg: "#3B0A12",
        color: "#ebe3d2"
    },
    JAPAN: {
        name: "Tokyo",
        country: "Japan",
        population: "14.0 million",
        language: "Japanese",
        climate: "Humid Subtropical (Warm, wet summers with occasional typhoons and chilly, sunny winters)",
        famous: "Shibuya Crossing: The famous, heavily trafficked pedestrian scramble.",
        description: "The bustling capital of Japan and the world's most populous metropolitan region. Tokyo offers a unique contrast between cutting-edge technology, futuristic skyscrapers, high-speed transit networks, and centuries-old Shinto shrines and Buddhist temples.",
        image: "imgg/tokyo.jpg",
        bg: "#808b96",
        color: "#000000"
    },
    FRANCE: {
        name: "Paris",
        country: "France",
        population: "11.2 million",
        language: "French",
        climate: "Ocean/Temperate Maritime (Mild summers, cool winters, with moderate rainfall evenly distributed throughout the year)",
        famous: "Eiffel Tower: The world-famous iron lattice tower and symbol of France.",
        description: "The romantic capital of France and a global center for art, fashion, gastronomy, and culture. Situated along the Seine River, Paris is renowned for its elegant architecture, iconic landmarks like the Eiffel Tower and the Louvre Museum, and rich historical heritage.",
        image: "imgg/paris.jpg",
        bg: "#86311e80",
        color: "#2b416c"
    },
    KSA: {
        name: "Riyadh",
        country: "Saudi Arabia",
        population: "7.6 million",
        language: "Arabic",
        climate: "Hot Desert (Extremely hot, dry summers and mild, brief winters with very minimal precipitation)",
        famous: "Kingdom Centre Tower: Modern landmark featuring a sky bridge overlooking the city.",
        description: "The fast-growing capital of Saudi Arabia and its main financial and cultural hub. Situated on the Najd plateau, Riyadh seamlessly combines traditional Arabian heritage with modern mega-projects, sleek skyscrapers, and vibrant commercial centers.",
        image: "imgg/ryad.jpg",
        bg: "#030821cb",
        color: "#f1e8d4"
    },
    RUSSIA: {
        name: "Moscow",
        country: "Russia",
        population: "17 million",
        language: "Russian",
        climate: "Humid Continental (Warm, humid summers and long, cold, snowy winters)",
        famous: "Saint Basil's Cathedral: Famous cathedral known for its colorful, onion-shaped domes.",
        description: "The historic capital of Russia and the largest city entirely on the European continent. Located on the Moskva River, Moscow is famous for its striking architecture, featuring historic landmarks such as the Kremlin, Red Square, and the colorful Saint Basil's Cathedral.",
        image: "imgg/moscco.jpg",
        bg: "#acc5cb",
        color: "#362604"
    },
    GERMAN: {
        name: "Berlin",
        country: "Germany",
        population: "6.1 million",
        language: "German",
        climate: "Oceanic / Temperate Continental (Warm, pleasant summers and cool to cold winters with occasional snowfall)",
        famous: "Reichstag Building: Historic parliament building featuring a modern glass dome.",
        description: "The capital of Germany, celebrated for its rich history, vibrant arts scene, and dynamic nightlife. Berlin is famous for its iconic landmarks like the Brandenburg Gate, the historic Berlin Wall, and its world-class museums.",
        image: "imgg/berlin.jpg",
        bg: "#bc7777d4",
        color: "#104c81"
    },
    CHINA: {
        name: "Beijing",
        country: "China",
        population: "21.8 million",
        language: "Mandarin Chinese",
        climate: "Humid Continental / Monsoon-influenced (Hot, humid summers and cold, dry, windy winters)",
        famous: "The Forbidden City: Massive imperial palace complex from the Ming and Qing dynasties.",
        description: "The massive capital of China, serving as the country's political, cultural, and educational center. Beijing seamlessly fuses modern architecture and bustling infrastructure with ancient imperial history, hosting landmarks such as the Forbidden City, the Summer Palace, and access to the Great Wall.",
        image: "imgg/beijing.jpg",
        bg: "#7a1b00",
        color: "#f6e1b5"
    },
    ARGENTINA: {
        name: "Buenos Aires",
        country: "Argentina",
        population: "15.3 million",
        language: "Spanish",
        climate: "Humid Subtropical (Warm, humid summers and mild, cool winters with moderate rainfall throughout the year)",
        famous: "The Obelisco: Iconic national historic monument in the heart of the city.",
        description: "The bustling capital of Argentina, often referred to as the (Paris of South America) due to its European-style architecture and rich cultural heritage. It is world-renowned for tango music and dance, vibrant colorful neighborhoods like La Boca, and incredible food.",
        image: "imgg/buenos aires.jpg",
        bg: "#b7e4ef",
        color: "#090332"
    },
    ITALY: {
        name: "Rome",
        country: "Italy",
        population: "4.3 million",
        language: "Italian",
        climate: "Mediterranean (Hot, dry summers and mild, rainy winters)",
        famous: "The Pantheon: Former Roman temple turned church, featuring a massive unreinforced concrete dome.",
        description: "The historic capital of Italy, often called the Eternal City. Rich in nearly three millennia of globally influential art, architecture, and culture, Rome is world-famous for ancient monuments like the Colosseum and Roman Forum, as well as being home to Vatican City.",
        image: "imgg/rome.jpg",
        bg: "#432901",
        color: "#dbcaa5"
    },
    SPAIN: {
        name: "Madrid",
        country: "Spain",
        population: "6.7 million",
        language: "Spanish",
        climate: "Mediterranean / Semi-Arid (Hot, dry summers and cool, crisp winters)",
        famous: "Plaza Mayor: Central public space in Madrid known for its historic architecture.",
        description: "The energetic capital of Spain, located right in the center of the Iberian Peninsula. Known for its elegant boulevards, expansive parks like El Retiro, prestigious art institutions such as the Prado Museum, and lively culinary culture.",
        image: "imgg/madrid.jpg",
        bg: "#030b38",
        color: "#f6dda2"
    },
    CANADA: {
        name: "Ottawa",
        country: "Canada",
        population: "1.4 million",
        language: "English and French (Bilingual)",
        climate: "Humid Continental (Warm, humid summers and long, cold, snowy winters)",
        famous: "Rideau Canal: UNESCO World Heritage waterway that turns into a massive ice-skating rink in winter.",
        description: "The picturesque capital of Canada, located in the province of Ontario along the Ottawa River. Known for its high quality of life, green spaces, and grand Victorian architecture—highlighted by Parliament Hill and the famous Rideau Canal.",
        image: "imgg/ottawa.jpg",
        bg: "#054504",
        color: "#ffe7b2"
    }
};

searchbtn.addEventListener("click", () => {
    const selectedcity = citycelect.value;
    const city = citiesdata[selectedcity];
    if (!city) return;

    
    cityname.classList.add("fade-out");
    contentBox.classList.add("fade-out");

    
    setTimeout(() => {
        cityname.textContent = city.name;
        countryspan.textContent = `Country: ${city.country}`;
        populationspan.textContent = `Population: ${city.population}`;
        language.textContent = `Language: ${city.language}`;
        climate.textContent = `Climate: ${city.climate}`;
        famous.textContent = `Famous Landmark: ${city.famous}`;
        description.textContent = `Description: ${city.description}`;

        document.body.style.backgroundColor = city.bg;
        document.body.style.color = city.color;

        
        cityimg.onload = () => {
            cityname.classList.remove("fade-out");
            contentBox.classList.remove("fade-out");
        };
        cityimg.onerror = () => {
            cityname.classList.remove("fade-out");
            contentBox.classList.remove("fade-out");
        };

        cityimg.src = city.image;
        cityimg.alt = city.name;
    }, 300);
});