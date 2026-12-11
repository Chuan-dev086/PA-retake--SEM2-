const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5124;

// ============================================================
// DATA
// ============================================================

// The Halaman Books catalogue: 60 books in six genres and three languages.
// `pages` is the number of printed pages; `price` is in Malaysian ringgit (RM).
const books = [
  // ---- Fiction ----
  { id: 1,  title: "The Rain Collector",             author: "Aisha Rahman",       genre: "Fiction",   language: "English", pages: 312, price: 45.9 },
  { id: 2,  title: "Paper Lanterns on Jalan Pinang", author: "Grace Lim",          genre: "Fiction",   language: "English", pages: 276, price: 42.5 },
  { id: 3,  title: "The Last Ferry to Langkawi",     author: "Daniel Wong",        genre: "Fiction",   language: "English", pages: 340, price: 49.9 },
  { id: 4,  title: "Monsoon Letters",                author: "Priya Nair",         genre: "Fiction",   language: "English", pages: 198, price: 36.0 },
  { id: 5,  title: "The Tailor of Ipoh",             author: "Marcus Tan",         genre: "Fiction",   language: "English", pages: 264, price: 39.9 },
  { id: 6,  title: "A House Full of Clocks",         author: "Sarah Chong",        genre: "Fiction",   language: "English", pages: 302, price: 44.0 },
  { id: 7,  title: "Lorong Kenangan",                author: "Hafiz Ismail",       genre: "Fiction",   language: "Malay",   pages: 228, price: 32.0 },
  { id: 8,  title: "Rumah di Hujung Kampung",        author: "Nurul Huda Zainal",  genre: "Fiction",   language: "Malay",   pages: 254, price: 29.9 },
  { id: 9,  title: "Anak Tanah Merah",               author: "Azman Yusof",        genre: "Fiction",   language: "Malay",   pages: 286, price: 34.5 },
  { id: 10, title: "Hai Bian De Feng",               author: "Lim Wei Jie",        genre: "Fiction",   language: "Chinese", pages: 240, price: 38.0 },
  { id: 11, title: "Lao Jie Gu Shi",                 author: "Chen Mei Ling",      genre: "Fiction",   language: "Chinese", pages: 212, price: 35.0 },
  { id: 12, title: "Yu Ye Deng Huo",                 author: "Ong Siew Lan",       genre: "Fiction",   language: "Chinese", pages: 268, price: 39.9 },

  // ---- Mystery ----
  { id: 13, title: "The River Keeper",               author: "Kevin Lau",          genre: "Mystery",   language: "English", pages: 356, price: 46.9 },
  { id: 14, title: "Murder at the Night Market",     author: "Farah Aziz",         genre: "Mystery",   language: "English", pages: 298, price: 42.0 },
  { id: 15, title: "The Missing Batik",              author: "Jason Teoh",         genre: "Mystery",   language: "English", pages: 244, price: 36.9 },
  { id: 16, title: "Seven Keys to Kuching",          author: "Melissa Ting",       genre: "Mystery",   language: "English", pages: 320, price: 44.5 },
  { id: 17, title: "Misteri Bilik Tujuh",            author: "Rosli Hamzah",       genre: "Mystery",   language: "Malay",   pages: 210, price: 27.9 },
  { id: 18, title: "Bayang di Jendela",              author: "Siti Aminah Kassim", genre: "Mystery",   language: "Malay",   pages: 236, price: 29.9 },
  { id: 19, title: "Jejak Pembunuh Senyap",          author: "Faizal Rahim",       genre: "Mystery",   language: "Malay",   pages: 262, price: 31.5 },
  { id: 20, title: "Rahsia Hutan Larangan",          author: "Zainab Osman",       genre: "Mystery",   language: "Malay",   pages: 248, price: 30.0 },
  { id: 21, title: "Ye Ban Qiao Men",                author: "Tan Kok Wai",        genre: "Mystery",   language: "Chinese", pages: 230, price: 36.0 },
  { id: 22, title: "Shi Zong De Xin",                author: "Wong Li Na",         genre: "Mystery",   language: "Chinese", pages: 252, price: 37.5 },

  // ---- Fantasy ----
  { id: 23, title: "Across the River of Stars",      author: "Nadia Hassan",       genre: "Fantasy",   language: "English", pages: 412, price: 52.9 },
  { id: 24, title: "The Dragon of Gunung Ledang",    author: "Ryan Ho",            genre: "Fantasy",   language: "English", pages: 388, price: 49.9 },
  { id: 25, title: "Children of the Tide",           author: "Amelia Koh",         genre: "Fantasy",   language: "English", pages: 296, price: 41.0 },
  { id: 26, title: "The Glass Orchard",              author: "Irfan Malik",        genre: "Fantasy",   language: "English", pages: 334, price: 45.0 },
  { id: 27, title: "Kingdom Beneath the Kampung",    author: "Joanne Yap",         genre: "Fantasy",   language: "English", pages: 360, price: 47.9 },
  { id: 28, title: "Puteri Bunian",                  author: "Mazlan Idris",       genre: "Fantasy",   language: "Malay",   pages: 274, price: 33.0 },
  { id: 29, title: "Pedang Tujuh Purnama",           author: "Khairul Anuar",      genre: "Fantasy",   language: "Malay",   pages: 318, price: 35.9 },
  { id: 30, title: "Hikayat Pulau Bayangan",         author: "Norliza Ahmad",      genre: "Fantasy",   language: "Malay",   pages: 290, price: 34.0 },
  { id: 31, title: "Long Zhi Yu",                    author: "Lee Chun Hao",       genre: "Fantasy",   language: "Chinese", pages: 346, price: 42.0 },
  { id: 32, title: "Tian Kong Zhi Cheng",            author: "Goh Pei Shan",       genre: "Fantasy",   language: "Chinese", pages: 322, price: 40.5 },
  { id: 33, title: "Feng Yin Shi",                   author: "Teo Jun Kai",        genre: "Fantasy",   language: "Chinese", pages: 300, price: 39.0 },

  // ---- Science ----
  { id: 34, title: "Rivers of Borneo",               author: "Aiman Zulkifli",     genre: "Science",   language: "English", pages: 228, price: 58.0 },
  { id: 35, title: "The Coral Code",                 author: "Hannah Low",         genre: "Science",   language: "English", pages: 210, price: 54.9 },
  { id: 36, title: "Little Book of Big Stars",       author: "Arjun Pillai",       genre: "Science",   language: "English", pages: 144, price: 24.9 },
  { id: 37, title: "How Rainforests Breathe",        author: "Foo Mei Yee",        genre: "Science",   language: "English", pages: 264, price: 62.0 },
  { id: 38, title: "Inside the Durian",              author: "Shawn Lee",          genre: "Science",   language: "English", pages: 176, price: 27.9 },
  { id: 39, title: "Volcanoes, Plates and Us",       author: "Ravi Kumar",         genre: "Science",   language: "English", pages: 240, price: 56.5 },
  { id: 40, title: "Rahsia Sel Hidup",               author: "Rahimah Saad",       genre: "Science",   language: "Malay",   pages: 198, price: 26.0 },
  { id: 41, title: "Alam Semesta untuk Semua",       author: "Fadzil Mansor",      genre: "Science",   language: "Malay",   pages: 220, price: 28.5 },
  { id: 42, title: "Hutan Hujan Kita",               author: "Aminah Sulaiman",    genre: "Science",   language: "Malay",   pages: 186, price: 24.9 },

  // ---- History ----
  { id: 43, title: "A River Remembers",              author: "Thomas Chua",        genre: "History",   language: "English", pages: 302, price: 48.0 },
  { id: 44, title: "The Straits Traders",            author: "Elaine Gan",         genre: "History",   language: "English", pages: 368, price: 55.0 },
  { id: 45, title: "Tin, Rubber and Rails",          author: "Victor Loke",        genre: "History",   language: "English", pages: 284, price: 46.5 },
  { id: 46, title: "Echoes of Old Penang",           author: "Catherine Yeoh",     genre: "History",   language: "English", pages: 256, price: 44.0 },
  { id: 47, title: "Sejarah Kota Melaka",            author: "Ahmad Fauzi Tahir",  genre: "History",   language: "Malay",   pages: 336, price: 38.0 },
  { id: 48, title: "Pahlawan Tanah Melayu",          author: "Ismail Bakar",       genre: "History",   language: "Malay",   pages: 310, price: 36.5 },
  { id: 49, title: "Warisan Kesultanan",             author: "Rokiah Jusoh",       genre: "History",   language: "Malay",   pages: 292, price: 35.0 },
  { id: 50, title: "Ma Liu Jia Gu Shi",              author: "Yap Kim Hock",       genre: "History",   language: "Chinese", pages: 274, price: 41.0 },
  { id: 51, title: "Xi Ma Yu Ying",                  author: "Chew Bee Leng",      genre: "History",   language: "Chinese", pages: 288, price: 42.5 },

  // ---- Self Help ----
  { id: 52, title: "Riverside Mornings",             author: "Hana Tajuddin",      genre: "Self Help", language: "English", pages: 182, price: 34.9 },
  { id: 53, title: "Small Habits, Big Kampung",      author: "Kelvin Ng",          genre: "Self Help", language: "English", pages: 210, price: 39.9 },
  { id: 54, title: "The Calm Commuter",              author: "Siti Nora Ali",      genre: "Self Help", language: "English", pages: 168, price: 32.0 },
  { id: 55, title: "Money Sense for Beginners",      author: "Alan Chee",          genre: "Self Help", language: "English", pages: 224, price: 38.5 },
  { id: 56, title: "Speak Up, Stand Tall",           author: "Deepa Rajan",        genre: "Self Help", language: "English", pages: 196, price: 36.0 },
  { id: 57, title: "Hidup Tenang",                   author: "Nur Iman Hakim",     genre: "Self Help", language: "Malay",   pages: 160, price: 22.0 },
  { id: 58, title: "Bangun Awal, Berjaya",           author: "Zulkifli Omar",      genre: "Self Help", language: "Malay",   pages: 172, price: 19.9 },
  { id: 59, title: "Xin Ling Ji Tang",               author: "Liew Mei Fong",      genre: "Self Help", language: "Chinese", pages: 150, price: 19.9 },
  { id: 60, title: "Jian Dan Sheng Huo",             author: "Pang Wei Ming",      genre: "Self Help", language: "Chinese", pages: 166, price: 24.9 },
];

// Extra details for each book, keyed by book id. Only GET /books/:id returns
// these; the list endpoint (GET /books) returns the six list fields only.
// Publishers are invented, and so are the ISBNs (978-967 is Malaysia's prefix).
const details = {
  1: { publisher: "Halaman Press", year: 2019, isbn: "978-967-5120-01-5",
       synopsis: "A retired weather clerk in Taiping keeps a jar of rain from every storm, until a young neighbour asks what each one remembers." },
  2: { publisher: "Teluk Indah Books", year: 2021, isbn: "978-967-5231-01-8",
       synopsis: "Three generations of a Penang family run a lantern shop as the street around them changes beyond recognition." },
  3: { publisher: "Teluk Indah Books", year: 2018, isbn: "978-967-5231-02-5",
       synopsis: "Stranded on the jetty after the last ferry leaves, six strangers trade the stories that brought them to the island." },
  4: { publisher: "Halaman Press", year: 2020, isbn: "978-967-5120-02-2",
       synopsis: "Two cousins, one in Kuala Terengganu and one in London, write to each other through a decade of monsoon seasons." },
  5: { publisher: "Kinta Valley Press", year: 2017, isbn: "978-967-5564-01-7",
       synopsis: "An old tailor sews a wedding suit for the son of the man who once ruined him, and has to decide what to forgive." },
  6: { publisher: "Halaman Press", year: 2022, isbn: "978-967-5120-03-9",
       synopsis: "A clock repairer inherits her grandfather's house and the forty clocks in it, each one stopped at a different hour." },
  7: { publisher: "Penerbit Bayu Senja", year: 2016, isbn: "978-967-5342-01-1",
       synopsis: "Seorang wartawan kembali ke lorong tempat dia membesar dan menemui kisah jiran-jiran yang telah lama dilupakan." },
  8: { publisher: "Penerbit Bayu Senja", year: 2019, isbn: "978-967-5342-02-8",
       synopsis: "Sebuah keluarga di hujung kampung berdepan pilihan sukar apabila tanah pusaka mereka mahu dibeli pemaju." },
  9: { publisher: "Penerbit Bayu Senja", year: 2015, isbn: "978-967-5342-03-5",
       synopsis: "Kisah seorang anak petani di Kelantan yang mengejar cita-cita menjadi doktor tanpa melupakan asal-usulnya." },
  10: { publisher: "Jade Lantern Publishing", year: 2020, isbn: "978-967-5453-01-4",
       synopsis: "A fisherman's daughter on the east coast listens to the sea wind and decides whether to leave home for the city." },
  11: { publisher: "Jade Lantern Publishing", year: 2018, isbn: "978-967-5453-02-1",
       synopsis: "Linked stories from one old street in Kuala Lumpur, told by the shopkeepers who have worked there for fifty years." },
  12: { publisher: "Jade Lantern Publishing", year: 2021, isbn: "978-967-5453-03-8",
       synopsis: "On a rainy night, the lights of a small town go out one by one, and a schoolteacher sets out to find out why." },
  13: { publisher: "Teluk Indah Books", year: 2020, isbn: "978-967-5231-03-2",
       synopsis: "A river warden finds a body caught in his nets and is pulled into a case the police would rather close quickly." },
  14: { publisher: "Kinta Valley Press", year: 2022, isbn: "978-967-5564-02-4",
       synopsis: "A satay seller notices that the same customer has ordered from her stall on the night of every murder." },
  15: { publisher: "Halaman Press", year: 2017, isbn: "978-967-5120-04-6",
       synopsis: "When a priceless batik goes missing from a museum in Kelantan, a junior curator becomes the main suspect." },
  16: { publisher: "Teluk Indah Books", year: 2019, isbn: "978-967-5231-04-9",
       synopsis: "Seven keys, seven locked doors and one inheritance: a lawyer has three days to solve her aunt's puzzle." },
  17: { publisher: "Penerbit Bayu Senja", year: 2018, isbn: "978-967-5342-04-2",
       synopsis: "Penghuni bilik nombor tujuh di sebuah asrama hilang tanpa jejak, dan hanya seorang pelajar yang percaya dia masih hidup." },
  18: { publisher: "Penerbit Bayu Senja", year: 2020, isbn: "978-967-5342-05-9",
       synopsis: "Seorang balu ternampak bayang yang sama di jendela rumah jirannya setiap malam selepas jam dua belas." },
  19: { publisher: "Penerbit Bayu Senja", year: 2021, isbn: "978-967-5342-06-6",
       synopsis: "Inspektor Faizal memburu pembunuh yang tidak pernah meninggalkan bunyi, cap jari atau saksi." },
  20: { publisher: "Penerbit Bayu Senja", year: 2017, isbn: "978-967-5342-07-3",
       synopsis: "Empat sahabat memasuki hutan yang dilarang orang kampung dan hanya tiga yang keluar semula." },
  21: { publisher: "Jade Lantern Publishing", year: 2019, isbn: "978-967-5453-04-5",
       synopsis: "A knock at midnight leads a tuition teacher into a string of disappearances in her quiet housing estate." },
  22: { publisher: "Jade Lantern Publishing", year: 2022, isbn: "978-967-5453-05-2",
       synopsis: "A postman finds an undelivered letter from twenty years ago and follows it to a crime nobody solved." },
  23: { publisher: "Halaman Press", year: 2021, isbn: "978-967-5120-05-3",
       synopsis: "A girl who can read the stars sails a river that flows across the night sky to bring her brother home." },
  24: { publisher: "Kinta Valley Press", year: 2018, isbn: "978-967-5564-03-1",
       synopsis: "The dragon sleeping under Gunung Ledang wakes, and only a stubborn apprentice blacksmith can talk to it." },
  25: { publisher: "Teluk Indah Books", year: 2019, isbn: "978-967-5231-05-6",
       synopsis: "Children born on the night of the great tide can breathe underwater, and the sea is calling them back." },
  26: { publisher: "Halaman Press", year: 2020, isbn: "978-967-5120-06-0",
       synopsis: "In an orchard where the fruit grows as glass, a gardener discovers that each fruit holds a stolen memory." },
  27: { publisher: "Kinta Valley Press", year: 2022, isbn: "978-967-5564-04-8",
       synopsis: "A boy follows a lost goat into a hole behind his grandmother's house and finds a whole kingdom below it." },
  28: { publisher: "Penerbit Bayu Senja", year: 2016, isbn: "978-967-5342-08-0",
       synopsis: "Seorang puteri bunian jatuh cinta dengan manusia dan terpaksa memilih antara dua dunia." },
  29: { publisher: "Penerbit Bayu Senja", year: 2019, isbn: "978-967-5342-09-7",
       synopsis: "Tujuh pedang ditempa pada tujuh malam purnama, dan seorang pemuda mesti mengumpulnya sebelum gerhana." },
  30: { publisher: "Penerbit Bayu Senja", year: 2021, isbn: "978-967-5342-10-3",
       synopsis: "Sebuah pulau yang hanya muncul dalam bayang-bayang menyimpan hikayat yang boleh mengubah sejarah." },
  31: { publisher: "Jade Lantern Publishing", year: 2018, isbn: "978-967-5453-06-9",
       synopsis: "A young fisherman catches a talking fish that claims to be the child of the dragon king." },
  32: { publisher: "Jade Lantern Publishing", year: 2020, isbn: "978-967-5453-07-6",
       synopsis: "A city floats above the clouds, and its last mapmaker must find out why it is slowly sinking." },
  33: { publisher: "Jade Lantern Publishing", year: 2022, isbn: "978-967-5453-08-3",
       synopsis: "A seal maker can trap spirits in stone, until one of them asks him to set it free." },
  34: { publisher: "Kinta Valley Press", year: 2021, isbn: "978-967-5564-05-5",
       synopsis: "A tour of Borneo's great rivers and the forests, animals and people that depend on them, with field photographs." },
  35: { publisher: "Teluk Indah Books", year: 2020, isbn: "978-967-5231-06-3",
       synopsis: "How coral reefs grow, talk to each other and survive warming seas, explained by a marine biologist." },
  36: { publisher: "Halaman Press", year: 2018, isbn: "978-967-5120-07-7",
       synopsis: "A short, friendly guide to the night sky for young readers, from the Moon to the farthest galaxies." },
  37: { publisher: "Kinta Valley Press", year: 2022, isbn: "978-967-5564-06-2",
       synopsis: "The science of how rainforests make their own rain and help to cool the whole planet." },
  38: { publisher: "Teluk Indah Books", year: 2019, isbn: "978-967-5231-07-0",
       synopsis: "Why durians smell the way they do, and what the king of fruits tells us about plant chemistry." },
  39: { publisher: "Kinta Valley Press", year: 2017, isbn: "978-967-5564-07-9",
       synopsis: "Earthquakes, volcanoes and moving plates, and what they mean for the countries of Southeast Asia." },
  40: { publisher: "Penerbit Bayu Senja", year: 2018, isbn: "978-967-5342-11-0",
       synopsis: "Pengenalan mudah tentang sel hidup, DNA dan cara tubuh kita membina dirinya setiap hari." },
  41: { publisher: "Penerbit Bayu Senja", year: 2020, isbn: "978-967-5342-12-7",
       synopsis: "Bintang, planet dan galaksi diterangkan dalam bahasa yang mudah untuk pembaca semua peringkat umur." },
  42: { publisher: "Penerbit Bayu Senja", year: 2021, isbn: "978-967-5342-13-4",
       synopsis: "Mengenali hutan hujan Malaysia: tumbuhan, haiwan dan sebab kita perlu memeliharanya." },
  43: { publisher: "Halaman Press", year: 2019, isbn: "978-967-5120-08-4",
       synopsis: "The history of the Melaka River told through the traders, settlers and families who lived along its banks." },
  44: { publisher: "Teluk Indah Books", year: 2018, isbn: "978-967-5231-08-7",
       synopsis: "How merchants from China, India, Arabia and Europe turned the Straits into one of the world's busiest trade routes." },
  45: { publisher: "Kinta Valley Press", year: 2016, isbn: "978-967-5564-08-6",
       synopsis: "The tin mines, rubber estates and railways that built modern Malaya, and the workers who made them run." },
  46: { publisher: "Halaman Press", year: 2021, isbn: "978-967-5120-09-1",
       synopsis: "Old photographs and letters bring George Town's streets, shophouses and festivals back to life." },
  47: { publisher: "Penerbit Bayu Senja", year: 2017, isbn: "978-967-5342-14-1",
       synopsis: "Sejarah Kota Melaka dari zaman kesultanan hingga penjajahan Portugis, Belanda dan British." },
  48: { publisher: "Penerbit Bayu Senja", year: 2019, isbn: "978-967-5342-15-8",
       synopsis: "Kisah tokoh-tokoh pahlawan Tanah Melayu yang mempertahankan tanah air daripada penjajah." },
  49: { publisher: "Penerbit Bayu Senja", year: 2022, isbn: "978-967-5342-16-5",
       synopsis: "Warisan kesultanan Melayu yang masih hidup hari ini, daripada adat istiadat hingga seni bina istana." },
  50: { publisher: "Jade Lantern Publishing", year: 2017, isbn: "978-967-5453-09-0",
       synopsis: "A history of the Chinese communities of Malaya, from the first traders to the new villages." },
  51: { publisher: "Jade Lantern Publishing", year: 2020, isbn: "978-967-5453-10-6",
       synopsis: "Stories of the heroes of Malaya's past, from warriors and rulers to ordinary people who changed history." },
  52: { publisher: "Halaman Press", year: 2022, isbn: "978-967-5120-10-7",
       synopsis: "A gentle guide to starting the day well, built around short walks, simple breakfasts and quiet minutes." },
  53: { publisher: "Teluk Indah Books", year: 2021, isbn: "978-967-5231-09-4",
       synopsis: "Lessons from kampung life on building small daily habits that add up to big changes." },
  54: { publisher: "Halaman Press", year: 2019, isbn: "978-967-5120-11-4",
       synopsis: "How to turn a long daily commute into time for reading, learning and resting your mind." },
  55: { publisher: "Kinta Valley Press", year: 2020, isbn: "978-967-5564-09-3",
       synopsis: "Budgeting, saving and avoiding debt, explained step by step for people earning their first salary." },
  56: { publisher: "Teluk Indah Books", year: 2018, isbn: "978-967-5231-10-0",
       synopsis: "Practical exercises for speaking with confidence in class, at work and in front of an audience." },
  57: { publisher: "Penerbit Bayu Senja", year: 2021, isbn: "978-967-5342-17-2",
       synopsis: "Panduan ringkas untuk hidup dengan lebih tenang, mengurus tekanan dan menghargai perkara kecil." },
  58: { publisher: "Penerbit Bayu Senja", year: 2020, isbn: "978-967-5342-18-9",
       synopsis: "Rahsia orang yang bangun awal dan cara membina rutin pagi yang membawa kejayaan." },
  59: { publisher: "Jade Lantern Publishing", year: 2019, isbn: "978-967-5453-11-3",
       synopsis: "Short, warm essays to comfort the heart, written for readers going through a difficult season." },
  60: { publisher: "Jade Lantern Publishing", year: 2022, isbn: "978-967-5453-12-0",
       synopsis: "How to simplify your home, your schedule and your spending, and make room for what matters." },
};

// ============================================================
// ENDPOINTS
// ============================================================

// GET /books
// Query params (all optional, and all combinable in one request):
//   search   : matches the title, the author or the language - case-insensitive,
//              partial (e.g. "malay" finds every Malay book)
//   genre    : filter by genre (e.g. "Mystery") - case-insensitive
//   sort     : "title" (A to Z) or "price" (cheapest first; ties sorted by title)
//   page     : page number, default 1
//   limit    : books per page, default 10
// Search and the genre filter are applied first, then sorting, then pagination, so
// `total` and `totalPages` count only the books that match.
app.get("/books", (req, res) => {
  let results = [...books];
  const { search, genre, sort } = req.query;

  if (search) {
    const term = search.toLowerCase();
    results = results.filter(
      (book) =>
        book.title.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term) ||
        book.language.toLowerCase().includes(term)
    );
  }

  if (genre) {
    results = results.filter(
      (book) => book.genre.toLowerCase() === genre.toLowerCase()
    );
  }

  if (sort === "title") {
    results.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === "price") {
    results.sort((a, b) => a.price - b.price || a.title.localeCompare(b.title));
  }

  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const start = (page - 1) * limit;

  res.json({
    page,
    limit,
    total: results.length,
    totalPages: Math.ceil(results.length / limit),
    data: results.slice(start, start + limit),
  });
});

// GET /books/:id
// Returns one book with every field: the six list fields plus publisher,
// year (year published), isbn and synopsis. An unknown id returns 404 with
// { "error": "Book not found" }.
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((item) => item.id === id);

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.json({ ...book, ...details[book.id] });
});

// GET /genres
// Returns the list of genres used in the catalogue.
app.get("/genres", (req, res) => {
  res.json([...new Set(books.map((book) => book.genre))].sort());
});

app.listen(PORT, (error) => {
  if (error) {
    console.error(`Could not start the API on port ${PORT}: ${error.message}`);
    process.exit(1);
  }
  console.log(`Halaman Books API running on http://localhost:${PORT}`);
});
