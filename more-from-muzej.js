(function () {
  var articles = [
    {"slug":"borka-avramova","href":"borka-avramova.html","title":"Borka Avramova: Modernist Concepts","kicker":"Art | Focus","dek":"In 1954, Borka Avramova presented Macedonia’s first solo sculpture exhibition, showing eleven works in Skopje.","image":"./Assets/In%20Focus/borka-avramova/lepa-perovic.webp","alt":"A sculpted head on a plinth, silhouetted against a window."},
    {"slug":"gordana-vrencoska","href":"gordana-vrencoska.html","title":"Gordana Vrencoska: Visual Cultural Heritage","kicker":"Art | Focus","dek":"A wedding flag, childhood drawings, and the objects Vrencoska brings out of her own archive.","image":"./Assets/In%20Focus/gordana-vrencoska/neverending-story.webp","alt":"Angular fabric forms arranged in a row on a pale wall."},
    {"slug":"monika-moteska","href":"monika-moteska.html","title":"Monika Moteska: Embroidery in Stone","kicker":"Art | Focus","dek":"Marble, enlarged needles, and the landscape of Prilep in Monika Moteska’s installations.","image":"./Assets/In%20Focus/monika-moteska/embroidery-in-stone.webp","alt":"Marble pieces and enlarged metal needles lit on a dark floor."},
    {
      slug: "velimir-zernovski",
      href: "velimir-zernovski.html",
      title: "Velimir Zernovski at the Venice Biennale",
      kicker: "Art | Focus",
      dek: "The Macedonian artist presented Pietà in the Emergency Blankets at the 2026 Biennale.",
      image: "./Assets/Zernovski/pieta-installation.webp",
      alt: "Zernovski’s figures wrapped in gold emergency blankets at the former Buon Pastore chapel in Venice.",
      position: "center 18%"
    },
    {
      slug: "vodici-in-bituse",
      href: "vodici-in-bituse.html",
      title: "Vodici in Bituše",
      kicker: "Traditions",
      dek: "Bread, song, and a year of responsibility in a mountain village.",
      image: "./Assets/Vodici/web/vodici-05-retouched.webp",
      alt: "A woman carrying a wicker basket against the snowy mountains of Bituše.",
      position: "center center"
    },
    {
      slug: "rusalii",
      href: "rusalii.html",
      title: "Rusalii",
      kicker: "Traditions",
      dek: "The sword dancers of Sekirnik.",
      image: "./Assets/Rusalii/rusalii-01.webp",
      alt: "Restored and colorized archival portrait of a Rusalii dancer.",
      position: "center center"
    },
    {
      slug: "lazarki",
      href: "lazarki.html",
      title: "Lazarki",
      kicker: "Traditions",
      dek: "Girls carry spring blessings from house to house through song.",
      image: "./Assets/Lazarki/lazarki-hero-portrait.webp",
      alt: "Portrait of a woman in traditional dress with a floral headdress and layered jewelry.",
      position: "center center"
    },
    {
      slug: "radio-free-macedonia",
      href: "radio-free-macedonia.html",
      title: "Radio Free Macedonia",
      kicker: "Music | Diaspora",
      dek: "Inside Macedonian community radio in Adelaide, Australia.",
      image: "./Assets/Radio%20Free%20Macedonia/radio-free-macedonia-18-cassettes.gif",
      alt: "Eighteen Macedonian music cassettes rotating on a white background.",
      position: "center center"
    },
    {
      slug: "swallows",
      href: "swallows.html",
      title: "Swallows (Ластовици)",
      kicker: "Poetry",
      dek: "Blaže Koneski, translated by Kristian Josifoski.",
      image: "./Assets/Swallows/swallows.png",
      alt: "Violet and orange twilight above layers of dark mountain ridges.",
      position: "center center"
    },
    {
      slug: "robert-gligorov",
      href: "robert-gligorov.html",
      title: "Robert Gligorov: Between the Dream and Reality",
      kicker: "Interview | Art",
      dek: "A conversation with the Macedonian artist in Milan.",
      image: "./Assets/Robert%20Gligorov/For%20Website/Gligorov-01.png",
      alt: "Robert Gligorov.",
      position: "center top"
    },
    {
      slug: "venus-of-skupi",
      href: "venus-of-skupi.html",
      title: "The Venus of Skupi",
      kicker: "Art | Antiquity",
      dek: "A monumental Roman Venus from Skupi and the classical sculptural tradition that shaped her.",
      image: "./Assets/Venus/venusskupi_website-02.png",
      alt: "The Venus of Skupi as discovered during excavation.",
      position: "center center"
    },
    {
      slug: "dodole",
      href: "dodole.html",
      title: "Dodole",
      kicker: "Traditions",
      dek: "A rain-making custom of song, water, greenery, and shared hopes for the harvest.",
      image: "./Assets/Dodole/rain2.png",
      alt: "Black-and-white archival photograph of women and girls gathered around a Macedonian rain-making ritual.",
      position: "center top"
    },
    {
      slug: "tobacco-pickers",
      href: "tobacco-pickers.html",
      title: "Tobacco Pickers (Тутуноберачите)",
      kicker: "Poetry",
      dek: "Kočo Racin’s poem on the work of picking, threading, and weighing tobacco.",
      image: "./Assets/TobaccoPickers/girl-sorting-tobacco-portrait.webp",
      alt: "A girl sits by a window, sorting tobacco leaves by hand.",
      position: "center center"
    },
    {
      slug: "peppers",
      href: "peppers.html",
      title: "Peppers (Пиперки)",
      kicker: "Poetry",
      dek: "Blaže Koneski’s depiction of Prilep’s markets and winter food preparations, translated by Kristian Josifoski.",
      image: "./Assets/Peppers/peppers.png",
      alt: "Red peppers drying from a balcony above a garden.",
      position: "center top"
    },
    {
      slug: "five-books-with-macedonian-state",
      href: "five-books-with-macedonian-state.html",
      title: "Start Here: Five Books with Macedonian State",
      kicker: "Books | History",
      dek: "A collaboration with Macedonian State on five books that open different doors into Macedonian history, identity, and independence.",
      image: "./Assets/5%20Books/Images/five-books-reading-hero.webp",
      alt: "A reader holding Macedonia and the Macedonians: A History by Andrew Rossos, with a coffee cup.",
      position: "center top"
    },
    {
      slug: "marko-micov",
      href: "marko-micov.html",
      title: "Marko Micov on Ballet",
      kicker: "Interview | Ballet",
      dek: "The Macedonian dancer discusses his training in Skopje and his career at Milwaukee Ballet.",
      image: "./Assets/Marko%20Interview/Text%20and%20Photos/Images/Micov-Color-Photo_Rachel_Malehorn-17.jpg",
      alt: "Marko Micov ballet portrait.",
      position: "center top"
    },
    {
      slug: "borko-lazeski",
      href: "borko-lazeski.html",
      title: "Borko Lazeski: Painting in Public",
      kicker: "Art | Painting",
      dek: "A railway-station fresco, a second life in Prilep, and stained glass at Makedonium.",
      image: "./Assets/Lazeski/lazeski-ilinden-hero.webp",
      alt: "Borko Lazeski seated beside his Ilinden 1903 mural.",
      position: "center center"
    },
    {
      slug: "martinoski",
      href: "martinoski.html",
      title: "Nikola Martinoski in Paris",
      kicker: "Art | Painting",
      dek: "Kiril Penušliski on the painter’s year in Paris and the Okean café frescoes.",
      image: "./Assets/Martinoski%20Article/Nikola%27s%20Hero%20Images/NewNikolaMartinoski%20copy.png",
      alt: "Nikola Martinoski holding paintbrushes.",
      position: "center center"
    },
    {
      slug: "macedonian-renaissance",
      href: "macedonian-renaissance.html",
      title: "Figures of Devotion",
      kicker: "Art | History",
      dek: "Four works of Macedonian sacred art reveal how painters shaped grief, movement, and devotion.",
      image: "./Assets/Macedonian%20Renaissance/Article%20Photos/web/new-hero.png",
      alt: "Collage detail of the Archangel Gabriel fresco and a painted hand against a blue field.",
      position: "center center"
    },
    {
      slug: "vangel-naumovski",
      href: "vangel-naumovski.html",
      title: "Vangel Naumovski: The Lake and the Cosmos",
      kicker: "Art | Painting",
      dek: "Maja Chankulovska-Mihajlovska on the world of Naumovski’s paintings.",
      image: "./Assets/Vangel/Website%20Pics/1.png",
      alt: "Portrait of Vangel Naumovski seated before one of his paintings.",
      position: "center top"
    },
    {
      slug: "before-the-dawn",
      href: "before-the-dawn.html",
      title: "Eurovision 1998: Vlado Janevski",
      kicker: "Music | Eurovision",
      dek: "Vlado Janevski gave Macedonia its first Eurovision entry, and its first taste of being seen.",
      image: "./Assets/Vlado/Pics/hero.png",
      alt: "Vlado Janevski performing on a brightly lit stage in a blue suit.",
      position: "center top"
    },
    {
      slug: "wearing-the-nation",
      href: "wearing-the-nation.html",
      title: "Macedonia’s Early National Team Shirts",
      kicker: "Sport | Design",
      dek: "Selected national team shirts, 1994–2010.",
      image: "./Assets/Wearing%20the%20Nation/e9d02185-3178-4851-b0b0-ef36d7436568.png",
      alt: "A collection of Macedonian football shirts in red, yellow, and white.",
      position: "center center"
    },
    {
      slug: "skopje-tange",
      href: "skopje-tange.html",
      title: "Tokyo on the Vardar",
      kicker: "Architecture | Urbanism",
      dek: "How Japanese urban theory found form in Macedonia.",
      image: "./Assets/Kenzo%20Article/Tange%20Pics/kenzohero.png",
      alt: "Editorial collage portrait with red geometric forms and brutalist architecture.",
      position: "center center"
    },
    {
      slug: "how-to-taste-vranec",
      href: "how-to-taste-vranec.html",
      title: "Vranec",
      kicker: "Wine | Culture",
      dek: "The vineyards and cellar decisions behind Macedonia’s best-known red.",
      image: "./Assets/Vranec/tikves-02.png",
      alt: "A man holding bunches of dark grapes in his hands.",
      position: "center 60%"
    },
    {
      slug: "prespa",
      href: "prespa.html",
      title: "Prespa",
      kicker: "Travel | Weekend Guide",
      dek: "A lake region of villages, mountain roads, beaches, wetlands, and quiet continuity.",
      image: "./Assets/prespa-hero.jpeg",
      alt: "Lake Prespa shoreline in soft evening light.",
      position: "center center"
    },
    {
      slug: "tattoo",
      href: "tattoo.html",
      title: "On a Film That Shaped the Macedonian Psyche",
      kicker: "CineMacedonia",
      dek: "CineMacedonia revisits Tattoo (1991)—the film that validated a young nation's hope for change.",
      image: "./Assets/Tattoo/hero%20image.png",
      alt: "Tattoo (1991).",
      position: "center top"
    },
    {
      slug: "lake-ohrid-architecture-memory",
      href: "lake-ohrid-architecture-memory.html",
      title: "The Ohrid House and the Logic of Place",
      kicker: "Architecture | Urbanism",
      dek: "How one Macedonian vernacular tradition turned hillside, lake, climate, and craft into architecture.",
      image: "./Assets/Ohrid%20Architecture/Images/BW%20Ohrid%20House/ohrid-house-collage.webp",
      alt: "Collage of black-and-white lake water above a terracotta-toned Ohrid house.",
      position: "center center"
    },
    {
      slug: "longing-for-south",
      href: "longing-for-south.html",
      title: "Konstantin Miladinov's Longing for the South",
      kicker: "Poetry",
      dek: "Written during Miladinov’s stay in Russia, the poem names Ohrid and Struga as places of return.",
      image: "./Assets/Longing%20for%20the%20South/longing-for-the-south.jpg",
      alt: "Lake Ohrid or Struga landscape evoking longing and memory.",
      position: "center center"
    }
  ];

  var skopjeNightRelated = [
    {
      href: "experimental-music.html",
      title: "Experimental Music in Macedonia",
      kicker: "Music | Macedonia",
      dek: "Independent radio, record labels, and ten recordings from the mid-2020s.",
      image: "./Assets/Experimental%20Music/chlen-16.webp",
      alt: "Chlen 16’s bassist performing in front of a crowd."
    },
    {
      href: "galika.html",
      title: "Galika",
      kicker: "Music | Galičnik",
      dek: "House music from dusk to dawn at a horse ranch in Galičnik.",
      image: "./Assets/Galika/galika-dance-floor.webp",
      alt: "A crowd dancing beside the DJ booth under red light."
    },
    {
      href: "skopje-brutalism.html",
      title: "Concrete Skopje",
      kicker: "Architecture | Skopje",
      dek: "Six modernist buildings in Skopje.",
      image: "./Assets/Homepage/telecommunications-centre-and-central-post-office.webp",
      alt: "The concrete forms of Skopje’s Central Post Office and telecommunications complex."
    }
  ];

  function currentSlug() {
    var file = window.location.pathname.split("/").pop() || "";
    return decodeURIComponent(file).replace(/\.html?$/i, "");
  }

  function hashSeed(value) {
    var hash = 2166136261;
    for (var index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function seededRandom(seed) {
    return function () {
      seed += 0x6D2B79F5;
      var next = seed;
      next = Math.imul(next ^ (next >>> 15), next | 1);
      next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
      return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededShuffle(items, seedValue) {
    var shuffled = items.slice();
    var random = seededRandom(hashSeed(seedValue));
    for (var index = shuffled.length - 1; index > 0; index -= 1) {
      var swapIndex = Math.floor(random() * (index + 1));
      var item = shuffled[index];
      shuffled[index] = shuffled[swapIndex];
      shuffled[swapIndex] = item;
    }
    return shuffled;
  }

  function buildCard(article) {
    var card = document.createElement("article");
    var link = document.createElement("a");
    var imageWrap = document.createElement("span");
    var image = document.createElement("img");
    var copy = document.createElement("div");
    var kicker = document.createElement("p");
    var title = document.createElement("h3");
    var dek = document.createElement("p");

    card.className = "more-from-muzej-card";
    link.className = "more-from-muzej-card-link";
    link.href = article.href;
    link.setAttribute("aria-label", "Read " + article.title);

    imageWrap.className = "more-from-muzej-card-image";
    if (article.position) {
      imageWrap.style.setProperty("--more-card-position", article.position);
    }

    image.src = article.image;
    image.alt = article.alt;
    image.loading = "lazy";
    image.decoding = "async";
    imageWrap.appendChild(image);

    copy.className = "more-from-muzej-card-copy";
    title.className = "more-from-muzej-card-title";
    title.style.fontFamily = '"plantin", Georgia, serif';
    title.style.fontWeight = "400";
    title.style.fontStyle = "normal";
    title.textContent = article.title;

    if (article.kicker) {
      kicker.className = "more-from-muzej-card-kicker";
      kicker.textContent = article.kicker;
      copy.appendChild(kicker);
    }

    copy.appendChild(title);

    if (article.dek) {
      dek.className = "more-from-muzej-card-dek";
      dek.textContent = article.dek;
      copy.appendChild(dek);
    }

    link.appendChild(imageWrap);
    link.appendChild(copy);
    card.appendChild(link);
    return card;
  }

  function renderMoreFromMuzej() {
    var slug = currentSlug();
    var isArticle = articles.some(function (article) {
      return article.slug === slug;
    });

    if (!isArticle && !document.querySelector("main [data-more-from-muzej]")) {
      return;
    }

    var main = document.querySelector("main");
    if (!main) {
      return;
    }

    var section = main.querySelector(".more-from-muzej");
    if (!section) {
      section = document.createElement("section");
      main.appendChild(section);
    }

    var isTraditions = section.getAttribute("data-more-from-muzej") === "traditions";
    var traditionsOrder = ["vodici-in-bituse", "lazarki", "rusalii", "dodole"];
    var candidates = articles.filter(function (article) {
      return article.slug !== slug && article.recommend !== false;
    });
    var related = isTraditions ? traditionsOrder.filter(function (item) {
      return item !== slug;
    }).map(function (item) {
      return candidates.find(function (article) { return article.slug === item; });
    }).filter(Boolean) : seededShuffle(candidates, "more-from-muzej:" + slug);
    if (slug === "skopje-at-night") related = skopjeNightRelated;
    related = related.slice(0, 3);

    section.className = "more-from-muzej";
    section.setAttribute("aria-labelledby", "more-from-muzej-title");
    section.textContent = "";

    var frame = document.createElement("div");
    var heading = document.createElement("h2");
    var grid = document.createElement("div");

    frame.className = "more-from-muzej-frame";
    heading.className = "more-from-muzej-title";
    heading.id = "more-from-muzej-title";
    heading.style.fontFamily = '"plantin", Georgia, serif';
    heading.style.fontWeight = "400";
    heading.style.fontStyle = "normal";
    heading.textContent = "More from Muzej";
    grid.className = "more-from-muzej-card-grid";

    related.forEach(function (article) {
      grid.appendChild(buildCard(article));
    });

    frame.appendChild(heading);
    frame.appendChild(grid);
    section.appendChild(frame);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderMoreFromMuzej);
  } else {
    renderMoreFromMuzej();
  }
})();
