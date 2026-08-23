"use strict";

/* =============================================
   EDITABLE CONTENT
============================================= */

const memories = [
  {
    title: "Cineplex",
    date: "MEMORY 01",
    image: "assets/photos/photo-01.jpg",
    text:
      "Hi love. Remember this? This is our first meet up with alley because duhhh, Im a shy type🙈. This is the time that I didn’t expect to fall for you. This is the day that I learned a lot about myself that I thought that it doesn’t exists. I didn’t know that simple glances and light touches would give me those butterflies. The feeling is just so different. Your smell is so calming that it made me weirdly want to be close with you all the time. Isn’t that crazy? Me? Being clingy? That’s CRAZY! Cuz I know to myself that I am not like that? And then suddenly it’s okay?"
  },
  {
    title: "Home",
    date: "MEMORY 02",
    image: "assets/photos/photo-02.jpg",
    text:
      "Well this? This day we made everything official. I mean you know how it happened HAHAHAHAHAHA. I don’t regret it tho. I love how you respect me and made me feel that it won’t be just for fun or for a time being. I wouldn’t say that this is where our journey begins because it began way before this day. I am glad that I said yes and I know that you are glad that you asked because if you didn’t, you wouldn’t have this loving, caring, pretty, and pretty psychotic girlfriend. Hehe🥰"
  },
  {
    title: "Window",
    date: "MEMORY 03",
    image: "assets/photos/photo-03.jpg",
    text:
      "Well after all those confessions that we made and our relationship became genuine. We started sleeping together all the time like every day, as much as we can. Leaving you early in the morning is so hard because I have to work and all we want is to cuddle all day. We were so used to being together all the time that made us decide to live in together, I mean I want to be with you and you want me to go there with you, so it is decided. Right?."
  },
  {
    title: "Lots of pictures",
    date: "MEMORY 04",
    image: "assets/photos/photo-04.jpg",
    text:
      "When we started dating, we always go out to eat, walk, shop, watch movie, etc. That drained our savings, but we didn’t stop dating, we always made ways to spend time together. We would make our own food and go eat at the park or we would go see the lake. Remember my 19th birthday? At first I didnt appreciate it that much because I felt like “oh does my birthday really matter to you?” just because I didn’t get a lot from you like you know… surprises… But little did I know that you spent all your money in your bank just to buy me those stuffs. I appreciate it now, I appreciate you giving me all the things that I want like no hesitance, even though you don’t even get it for yourself. I love you not because of your money and things that you give, but I love you because you always give me all the things I like just to make me happy. Thats what I call effort, and I love it."
  },
  {
    title: "Luna",
    date: "MEMORY 05",
    image: "assets/photos/photo-05.jpg",
    text:
      "Remember the time that we went to a pet store? You badly want to get a cat. That cat that we are looking at wasn’t even Luna, it was Candy… and we found out that she is already getting adopted, so we looked and looked and looked and we found Luna. We both fell inlove with her, thats when we knew that we have to get her. She made us more bonded, she made us a family.. My little family."
  },
  {
    title: "Travel",
    date: "MEMORY 06",
    image: "assets/photos/photo-06.jpg",
    text:
      "We stared travelling together… I feel like that this made us know each other more. It showed me your character and personality and for sure that mine showed too. I just hope that next time we travel together, we wont fight again HAHAHAHAHA. I just remember that we started small, like kinda near but far. We went to Niagara falls, then we went to Calgary, then Mexico, then Dominican Republic, then Mexico again. Help me to get my citizenship and we will travel more soon!! We will live our life well and full of memories, thats what I promise you.",
  }
];

const reminders = [
  {
    title: "Sushi",
    image: "assets/photos/sushi.jpg",
    reason:
      "This is just our common food that we usually get anywhere and we both like. And I remember that this is the food that we ate when we met."
  },
  {
    title: "Momo",
    image: "assets/photos/momo.jpg",
    reason:
      " I just feel like this food became one of the foods that we cannot get over with. Thank you for introducing this kind of food to me."
  },
  {
    title: "Pho",
    image: "assets/photos/pho.jpg",
    reason:
      "Remember when we got hangover so bad, we usually go to that one restaurant near your place. And at first, I don't like it because of the flavour, but got used to it."
  },
  {
    title: "Roses",
    image: "assets/photos/roses.jpg",
    reason:
      "This is just the first flower that I gave you to symbolize my love and sincerity for you."
  },
  {
    title: "CNE",
    image: "assets/photos/cne.jpg",
    reason:
      "This is our first official date. I didn't even know that this kind of thing existed until I met you. That date made us go there every single year to experience and recreate all those memories that we had."
  },
  {
    title: "Matcha",
    image: "assets/photos/matcha.jpg",
    reason:
      "I don't know why I always remember you when Im ordering matcha latte? Maybe because thats what you usually get before you go to work.?."
  },
  {
    title: "E-bike",
    image: "assets/photos/e-bike.jpg",
    reason:
      "BING-BONG. Bing-bong was part of our journey for the whole year. It helped us to go to our destinations where we created all our memories. The hatid-sundo everyday because you always have work.🙄"
  },
  {
    title: "Arcades",
    image: "assets/photos/arcade.jpg",
    reason:
      "Well, this is where it all began. This is the place where I felt all the sparks, butterflies and nervousness. It just reminds me of everything. "
  },
  {
    title: "Park",
    image: "assets/photos/park.jpg",
    reason:
      "Maybe because whenever we don't have enough money before, we still found a way to celebrate us or have a picnic date whenever we cannot afford to eat out."
  }
];

const songs = [
  {
    title: "Ikaw Lang",
    artist: "NOBITA",
    cover: "assets/covers/cover-01.jpg",
    src: "assets/music/ikaw-lang.mp3"
  },
  {
    title: "Sweet",
    artist: "Cigarettes After Sex",
    cover: "assets/covers/cover-02.jpg",
    src: "assets/music/sweet.mp3"
  },
  {
    title: "Tadhana",
    artist: "Up Dharma Down",
    cover: "assets/covers/cover-03.jpg",
    src: "assets/music/tadhana.mp3"
  },
  {
    title: "Isa Lang",
    artist: "Arthur Nery",
    cover: "assets/covers/cover-04.jpg",
    src: "assets/music/isa-lang.mp3"
  },
  {
    title: "Love Me Harder",
    artist: "Ariana Grande",
    cover: "assets/covers/cover-05.jpg",
    src: "assets/music/love-me-harder.mp3"
  },
  {
    title: "Lover",
    artist: "Taylor Swift",
    cover: "assets/covers/cover-06.jpg",
    src: "assets/music/lover.mp3"
  },
  {
    title: "Love",
    artist: "Kendrick",
    cover: "assets/covers/cover-07.jpg",
    src: "assets/music/love-kendrick.mp3"
  },
  {
    title: "One Less Lonely Girl",
    artist: "Justin Bieber",
    cover: "assets/covers/cover-08.jpg",
    src: "assets/music/one-less-lonely-girl.mp3"
  },
  {
    title: "Versace on the Floor",
    artist: "Bruno Mars",
    cover: "assets/covers/cover-09.jpg",
    src: "assets/music/versace-on-the-floor.mp3"
  },
  {
    title: "Every Time",
    artist: "Ariana Grande",
    cover: "assets/covers/cover-10.jpg",
    src: "assets/music/every-time.mp3"
  },
  {
    title: "You're Still the One",
    artist: "Shania Twain",
    cover: "assets/covers/cover-11.jpg",
    src: "assets/music/youre-still-the-one.mp3"
  },
  {
    title: "Ocean Eyes",
    artist: "Billie",
    cover: "assets/covers/cover-12.jpg",
    src: "assets/music/ocean-eyes.mp3"
  },
  {
    title: "U + Me = <3",
    artist: "Olivia Rodrigo",
    cover: "assets/covers/cover-13.jpg",
    src: "assets/music/u-plus-me.mp3"
  },
  {
    title: "Tingin",
    artist: "Cup of Joe",
    cover: "assets/covers/cover-14.jpg",
    src: "assets/music/tingin.mp3"
  },
  {
    title: "I'm Yours",
    artist: "Jason Mraz",
    cover: "assets/covers/cover-15.jpg",
    src: "assets/music/im-yours.mp3"
  },
  {
    title: "Love",
    artist: "Keyshia",
    cover: "assets/covers/cover-16.jpg",
    src: "assets/music/love-keyshia.mp3"
  },
  {
    title: "Next to You",
    artist: "Chris Brown",
    cover: "assets/covers/cover-17.jpg",
    src: "assets/music/next-to-you.mp3"
  },
  {
    title: "One Time",
    artist: "Justin Bieber",
    cover: "assets/covers/cover-18.jpg",
    src: "assets/music/one-time.mp3"
  },
  {
    title: "With You",
    artist: "Chris Brown",
    cover: "assets/covers/cover-19.jpg",
    src: "assets/music/with-you.mp3"
  },
  {
    title: "Mahal Kape Tayo",
    artist: "Ej Clarks",
    cover: "assets/covers/cover-20.jpg",
    src: "assets/music/mahal-kape-tayo.mp3"
  },
  {
    title: "You Belong with me",
    artist: "Taylor Swift",
    cover: "assets/covers/cover-21.jpg",
    src: "assets/music/you-belong-with-me.mp3"
  },
  {
    title: "Leonora",
    artist: "Chris Brown",
    cover: "assets/covers/cover-22.jpg",
    src: "assets/music/leonora.mp3"
  },
  {
    title: "Oui",
    artist: "Jeremih",
    cover: "assets/covers/cover-23.jpg",
    src: "assets/music/oui.mp3"
  },
  {
    title: "Very Special Love",
    artist: "Sarah Geronimo",
    cover: "assets/covers/cover-24.jpg",
    src: "assets/music/very-special-love.mp3"
  },
  {
    title: "Every Woman in the World",
    artist: "Air Supply",
    cover: "assets/covers/cover-25.jpg",
    src: "assets/music/every-woman-in-the-world.mp3"
  }
];

const flowerMessages = [
  {
    label: "Sad?",
    title: "For the heavy days",
    text:
      "Well, that is very normal. If you ever need hugs, kisses and comfort… You know where to find me!😘😉" 
  },
  {
    label: "Down?",
    title: "A small lift",
    text:
      "I am here for you! I’ll always support you no matter what. I will always love you.😚😚"
  },
  {
    label: "Not loved enough?",
    title: "You are loved enough",
    text:
      "Says who?? I DO LOVE YOU! ALWAYS!!! read it again!!🙄"
  },
  {
    label: "Annoyed?",
    title: "Permission to be annoyed",
    text:
      "I get that you are irritated, upset, or annoyed. However, you have to take a deep breathe and think of the good side or good looking person, me 😉 🥰🫰"
  },
  {
    label: "Happy?",
    title: "Keep this feeling",
    text:
      "I want you to know that I am always here supporting you and I am proud of you, ALWAYS!! 😚❤️"
  },
  {
    label: "Overwhelmed?",
    title: "One thing at a time",
    text:
      "I know that everything is too much, but look at you! You are thriving! And you are doing great!!👏🎉"
  },
  {
    label: "Mad?",
    title: "Let yourself feel",
    text:
      "I know how you react whenever you are mad. And always remember before you talk, think about me and luna if that would hurt us. Your feelings are valid, and I know that. Im here when you are ready to talk about it.☺️."
  }
];

const ourflixTitles = [
  {
    id: "1st Anniversary",
    type: "series",
    title: "Our 1st Anniversary",
    subtitle: " The chapter where it all became unforgettable video: clip 1",
    image: "assets/thumbnails/Anniversary.jpg",
    video: "assets/video/clip-01.mp4",
    year: "2024",
    rating: "ALL AGES",
    length: "1 Season",
    match: "99% Match",
    tags: [
      "Romance",
      "Soft",
      "Heartwarming"
    ],
    summary:
      "Our first anniversary. A quiet surprise that became one of the moments we’d always come back to. Looking at it now, it wasn’t just the beginning of another year together; it was the start of a story that keeps getting better with every chapter."
  },
  {
    id: "Laughing Filter",
    type: "series",
    title: "The Laugh Filter",
    subtitle: "When we couldn’t stop laughing.",
    image: "assets/thumbnails/Funny filters.jpg",
    video: "assets/video/clip-02.mp4",
    year: "2025",
    rating: "ALL AGES",
    length: "0:22",
    match: "97% Match",
    tags: [
      "Comfort",
      "Feel-good",
      "Cozy"
    ],
    summary:
      "Two people accidentally discover that the best memories aren’t the planned ones—they’re the ones where they’re laughing so hard they can’t breathe. A reminder that happiness has always looked like this.."
  },
  {
    id: "Quiet Day at Centre Island",
    type: "series",
    title: "A Quiet Day at Centre Island",
    subtitle: "Sometimes the best dates are the simplest.",
    image: "assets/thumbnails/Park_with_the_birds.jpg",
    video: "assets/video/clip-03.mp4",
    year: "2024",
    rating: "ALL AGES",
    length: "1:04",
    match: "99% Match",
    tags: [
      "Comedy",
      "Friendship",
      "Heartwarming"
    ],
    summary:
      "No plans. No rush. Just two people wandering through Centre Island, listening to birds, watching ducks drift across the water, and enjoying each other’s company. Proof that home isn’t always a place—sometimes it’s a person beside you"
  },
  {
    id: "Crossing",
    type: "series",
    title: "Crossing",
    subtitle: "Every great love story has a first frame.",
    image: "assets/thumbnails/Scooters.jpg",
    video: "assets/video/clip-04.mp4",
    year: "2026",
    rating: "ALL AGES",
    length: "Limited Series",
    match: "96% Match",
    tags: [
      "Meet Cute",
      "Romance",
      "Slow Motion"
    ],
    summary:
      "Two strangers. Two scooters. One perfectly timed crossing. In another universe, it was just a ride. In ours, it looked like fate pressed play"
  },
  {
    id: "Me & You",
    type: "series",
    title: "Me & You",
    subtitle: "A day we'll never outgrow.",
    image: "assets/thumbnails/Swimming_pool.jpg",
    video: "assets/video/clip-05.mp4",
    year: "2024",
    rating: "ALL AGES",
    length: "0:33",
    match: "95% Match",
    tags: [
      "Cozy",
      "Slice of Life",
      "Quiet"
    ],
    summary:
      "Just floating through the day together, sharing laughs, little conversations, and peaceful moments. Nothing extraordinary happened—but somehow, it became one of our favorite memories."
  },
  {
    id: "Our Little Escape",
    type: "series",
    title: "Our Little Escape",
    subtitle: "Romance • 1h 55m",
    image: "assets/thumbnails/Canon cam.jpg",
    video: "assets/video/clip-06.mp4",
    year: "2024",
    rating: "ALL AGES",
    length: "0:16",
    match: "99% Match",
    tags: [
      "Romance",
      "Feel-good",
      "Top Pick"
    ],
    summary:
      "While the world moved above us, we stayed right where we were—sharing a meal, watching planes fly by, listening to nature, and enjoying the comfort of each other’s presence. No big plans, just a beautiful reminder that ordinary days can become unforgettable"
  },
  {
    id: "Player Two",
    type: "series",
    title: "Player Two",
    subtitle: "Everything’s more fun together.",
    image: "assets/thumbnails/Arcade.jpg",
    video: "assets/video/clip-07.mp4",
    year: "2023",
    rating: "ALL AGES",
    length: "0:20",
    match: "94% Match",
    tags: [
      "Reality",
      "Date Night ",
      "Teamwork"
    ],
    summary:
      "Turns out, the best prize wasn’t winning the games; it was spending the day laughing, cheering each other on, and making every moment feel like a victory. Every game was better with my favorite Player Two."
  },
  {
    id: "Self-Care, Together",
    type: "series",
    title: "Self-Care, Together",
    subtitle: "Love is in the little routines.",
    image: "assets/thumbnails/Clip 8.jpg",
    video: "assets/video/clip-08.mp4",
    year: "2023",
    rating: "SPG",
    length: "0:21",
    match: "94% Match",
    tags: [
      "Reality",
      "Kisses",
      "Hugs"
    ],
    summary:
      "Face masks, gentle laughs, kisses, warm hugs, and taking care of each other—proof that even the simplest routines become special when we do them together. Home has always felt a little more like you."
  },
  {
    id: "Little Surprises, Big Love",
    type: "series",
    title: "Little Surprises, Big Love",
    subtitle: " It’s always the thought that counts.",
    image: "assets/thumbnails/Clip 9.jpg",
    video: "assets/video/clip-09.mp4",
    year: "2026",
    rating: "SPG",
    length: "0:12",
    match: "94% Match",
    tags: [
      "Gifts",
      "Appreciation",
      "Love"
    ],
    summary:
      "Not because of how big the surprises were, but because of the love behind them. Every little gift, every thoughtful gesture, and every smile reminded us that the best way to say “I love you” is simply by showing up for each other."
  },
  {
    id: "The Story So Far",
    type: "movies",
    title: "The Story So Far",
    subtitle: "And this is only the beginning",
    image: "assets/thumbnails/Hdv camera.jpg",
    video: "assets/video/clip-10.mp4",
    year: "2023- 2026",
    rating: "ALL AGES",
    length: "1:04",
    match: "94% Match",
    tags: [
      "Forever",
      "Memories",
      "Growth"
    ],
    summary:
      "Three years. Hundreds of memories. Countless smiles. Through every adventure, quiet night, silly moment, and simple day together, we built a story that belongs only to us. Looking back at every clip, one thing is clear—my favorite moments have always been the ones with you"
  },
  {
    id: "Meet Luna",
    type: "movies",
    title: "Meet Luna",
    subtitle: "The smallest paws left the biggest mark.",
    image: "assets/thumbnails/Luna.jpg",
    video: "assets/video/clip-11.mp4",
    year: "2024",
    rating: "ALL AGES",
    length: "1:00",
    match: "94% Match",
    tags: [
      "Family",
      "Forever Home",
      "Memories"
    ],
    summary:
      "Some stories are written with words. Ours was written with tiny paws, soft purrs, and endless love. The day Luna came home wasn’t just an adoption—it was the day our family grew."
  },
  {
    id: "Lost in Mexico, Found in Memories",
    type: "movies",
    title: "Lost in Mexico, Found in Memories",
    subtitle: "New places, new adventures, same favorite person",
    image: "assets/thumbnails/Mexico travel.jpg",
    video: "assets/video/clip-12.mp4",
    year: "2025",
    rating: "ALL AGES",
    length: "1:00",
    match: "94% Match",
    tags: [
      "Travel",
      "Exploration",
      "Adventure"
    ],
    summary:
      "A new country, a new island, and another adventure to add to our story. From riding ATVs through Isla Mujeres, exploring local streets, discovering hidden spots, and experiencing the beauty beyond the usual tourist paths—we made every moment count. Another chapter filled with laughter, curiosity, and memories created together."
  },
  {
    id: "Chasing Adventure Through the Storm",
    type: "movies",
    title: "Chasing Adventure Through the Storm",
    subtitle: "The rain was part of the story.",
    image: "assets/thumbnails/Punta cana travel.jpg",
    video: "assets/video/clip-13.mp4",
    year: "2026",
    rating: "ALL AGES",
    length: "0:42",
    match: "94% Match",
    tags: [
      "Adventure",
      "ATV",
      "Travel"
    ],
    summary:
      "A rainy vacation? We made it an adventure. Covered in mud, chasing new experiences, and laughing along the way—our ATV ride became one of those unforgettable moments that reminded us the best trips aren’t about perfect weather, they’re about the person beside you."
  },
  {
    id: "Our Winter Chapter",
    type: "movies",
    title: "Our Winter Chapter",
    subtitle: "A season made sweeter with you.",
    image: "assets/thumbnails/Everywoman in the world.jpg",
    video: "assets/video/clip-14.mp4",
    year: "2024-2025",
    rating: "ALL AGES",
    length: "0:34",
    match: "94% Match",
    tags: [
      "Reality",
      "Funny",
      "No Script"
    ],
    summary:
      "In the middle of the cold nights and Christmas lights, we found warmth in each other. Little dates, endless hugs, and cups of hot chocolate became the moments we wanted to remember forever. A simple season, made unforgettable by the person beside us."
  },
  {
    id: "Our First Adventure",
    type: "movies",
    title: "Our First Adventure",
    subtitle: "The beginning of our journey together.",
    image: "assets/thumbnails/Calgary Travel.jpg",
    video: "assets/video/clip-15.mp4",
    year: "2024",
    rating: "ALL AGES",
    length: "1:01",
    match: "94% Match",
    tags: [
      "Lakes",
      "First Trip",
      "Adventure"
    ],
    summary:
      "Our first trip together—a new place, breathtaking views, and countless moments to remember. From exploring the beautiful lakes of Calgary to simply enjoying the journey side by side, this was the beginning of many adventures waiting for us."
  }
];

/* =============================================
   BASIC ELEMENTS
============================================= */

const $ = (id) =>
  document.getElementById(id);

const pages = [
  ...document.querySelectorAll(".page")
];

const siteHeader =
  $("siteHeader");

const modalBackdrop =
  $("modalBackdrop");

const modalCard =
  $("modalCard");

const modalContent =
  $("modalContent");

const modalCloseButton =
  $("modalCloseButton");

const toast =
  $("toast");

const petalLayer =
  $("petalLayer");

let toastTimer;

/* =============================================
   PLACEHOLDER IMAGES
============================================= */

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function createPlaceholder(
  label = "Add your photo"
) {
  const safe =
    escapeXml(label);

  const svg = `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="900"
      height="700"
    >
      <defs>
        <linearGradient
          id="g"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop
            offset="0"
            stop-color="#f8e7d2"
          />

          <stop
            offset="1"
            stop-color="#e8bfd0"
          />
        </linearGradient>
      </defs>

      <rect
        width="900"
        height="700"
        fill="url(#g)"
      />

      <circle
        cx="450"
        cy="260"
        r="95"
        fill="#fff9f2"
        opacity=".75"
      />

      <text
        x="450"
        y="292"
        text-anchor="middle"
        font-size="90"
        font-family="Arial"
        fill="#8b3c53"
      >
        ♡
      </text>

      <text
        x="450"
        y="430"
        text-anchor="middle"
        font-size="42"
        font-family="Arial"
        font-weight="700"
        fill="#741c32"
      >
        ${safe}
      </text>

      <text
        x="450"
        y="485"
        text-anchor="middle"
        font-size="25"
        font-family="Arial"
        fill="#82645d"
      >
        Replace this file inside your assets folder
      </text>
    </svg>
  `;

  return (
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(svg)
  );
}

function activateFallbacks(
  root = document
) {
  root
    .querySelectorAll("img")
    .forEach((image) => {
      if (
        image.dataset.fallbackReady ===
        "true"
      ) {
        return;
      }

      image.dataset.fallbackReady =
        "true";

      image.addEventListener(
        "error",
        () => {
          if (
            image.dataset.fallbackApplied ===
            "true"
          ) {
            return;
          }

          image.dataset.fallbackApplied =
            "true";

          image.src =
            createPlaceholder(
              image.dataset.placeholder ||
              image.alt ||
              "Add your photo"
            );
        }
      );
    });
}

/* =============================================
   TOAST
============================================= */

function showToast(message) {
  clearTimeout(toastTimer);

  toast.textContent =
    message;

  toast.classList.add("show");

  toastTimer =
    setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
}

/* =============================================
   MODAL
============================================= */

function openModal(
  html,
  mode = "default"
) {
  modalContent.innerHTML =
    html;

  modalCard.classList.remove(
    "ourflix-modal",
    "watch-modal"
  );

  if (mode === "ourflix") {
    modalCard.classList.add(
      "ourflix-modal"
    );
  }

  if (mode === "watch") {
    modalCard.classList.add(
      "watch-modal"
    );
  }

  modalBackdrop.classList.remove(
    "hidden"
  );

  document.body.style.overflow =
    "hidden"

  activateFallbacks(
    modalContent
  );
}

function closeModal() {
  modalBackdrop.classList.add(
    "hidden"
  );

  modalContent
    .querySelectorAll("video")
    .forEach((video) => {
      video.pause();
    });

  modalContent.innerHTML = "";

  document.body.style.overflow = "";
}

modalCloseButton.addEventListener(
  "click",
  closeModal
);

modalBackdrop.addEventListener(
  "click",
  (event) => {
    if (
      event.target ===
      modalBackdrop
    ) {
      closeModal();
    }
  }
);

document.addEventListener(
  "keydown",
  (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  }
);

/* =============================================
   PAGE NAVIGATION
============================================= */

function showPage(pageName) {
  pages.forEach((page) => {
    page.classList.toggle(
      "active",
      page.dataset.page === pageName
    );
  });

  document
    .querySelectorAll(".nav-btn")
    .forEach((button) => {
      button.classList.toggle(
        "active",
        button.dataset.page === pageName
      );
    });

  siteHeader.classList.toggle(
    "ourflix-mode",
    pageName === "ourflix"
  );

  if (pageName !== "ourflix") {
    stopHero();
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

document.addEventListener(
  "click",
  (event) => {
    const button =
      event.target.closest(
        "[data-page]"
      );

    if (button) {
      showPage(
        button.dataset.page
      );
    }
  }
);

/* =============================================
   PHOTO LIGHTBOX
============================================= */

document.addEventListener(
  "click",
  (event) => {
    const button =
      event.target.closest(
        "[data-lightbox]"
      );

    if (!button) {
      return;
    }

    openModal(`
      <img
        class="lightbox-image"
        src="${button.dataset.lightbox}"
        alt="Expanded scrapbook photo"
        data-placeholder="Scrapbook photo"
      />

      <p class="lightbox-caption">
        ${
          button.dataset.caption ||
          "A favorite memory."
        }
      </p>
    `);
  }
);

/* =============================================
   HEART EFFECT
============================================= */

function burstHearts(origin) {
  const rect =
    origin.getBoundingClientRect();

  const x =
    rect.left +
    rect.width / 2;

  const y =
    rect.top +
    rect.height / 2;

  for (
    let index = 0;
    index < 20;
    index += 1
  ) {
    const heart =
      document.createElement("span");

    heart.className =
      "heart-confetti";

    heart.textContent =
      Math.random() > 0.35
        ? "♥"
        : "♡";

    heart.style.left =
      `${x}px`;

    heart.style.top =
      `${y}px`;

    heart.style.fontSize =
      `${
        12 +
        Math.random() * 18
      }px`;

    heart.style.setProperty(
      "--dx",
      `${
        (Math.random() - 0.5) *
        340
      }px`
    );

    heart.style.setProperty(
      "--dy",
      `${
        -70 -
        Math.random() * 260
      }px`
    );

    heart.style.setProperty(
      "--rotation",
      `${
        (Math.random() - 0.5) *
        420
      }deg`
    );

    document.body.appendChild(
      heart
    );

    setTimeout(() => {
      heart.remove();
    }, 1900);
  }
}

/* =============================================
   MEMORIES
============================================= */

const memoryGrid =
  $("memoryGrid");

memories.forEach(
  (memory, index) => {
    const button =
      document.createElement(
        "button"
      );

    button.type =
      "button";

    button.className =
      "memory-envelope";

    button.innerHTML = `
      <span class="envelope-number">
        ${String(index + 1).padStart(2, "0")}
      </span>

      <span class="envelope">
        <span class="envelope-letter">
          <img
            src="${memory.image}"
            alt=""
            data-placeholder="${memory.title}"
          />

          <strong>
            ${memory.title}
          </strong>

          <small>
            ${memory.date}
          </small>
        </span>

        <span class="envelope-seal">
          ♥
        </span>
      </span>
    `;

    button.addEventListener(
      "click",
      () => {
        if (
          button.classList.contains(
            "opening"
          )
        ) {
          return;
        }

        button.classList.add(
          "opening"
        );

        burstHearts(button);

        setTimeout(() => {
          openModal(`
            <div class="memory-modal">
              <img
                src="${memory.image}"
                alt="${memory.title}"
                data-placeholder="${memory.title}"
              />

              <div>
                <span class="date">
                  ${memory.date}
                </span>

                <h3>
                  ${memory.title}
                </h3>

                <p>
                  ${memory.text}
                </p>
              </div>
            </div>
          `);

          button.classList.remove(
            "opening"
          );
        }, 700);
      }
    );

    memoryGrid.appendChild(
      button
    );
  }
);

/* =============================================
   REMINDER CARDS
============================================= */

const reminderGrid =
  $("reminderGrid");

reminders.forEach((item) => {
  const card =
    document.createElement(
      "article"
    );

  card.className =
    "reminder-card";

  card.innerHTML = `
    <div class="reminder-photo">
      <img
        src="${item.image}"
        alt="${item.title}"
        data-placeholder="${item.title}"
      />
    </div>

    <h3>
      ${item.title}
    </h3>

    <p>
      ${item.reason}
    </p>

    <button
      class="reminder-read"
      type="button"
    >
      Open this reminder
    </button>
  `;

  card
    .querySelector(
      ".reminder-read"
    )
    .addEventListener(
      "click",
      () => {
        openModal(`
          <div class="reminder-modal">
            <img
              class="lightbox-image"
              src="${item.image}"
              alt="${item.title}"
              data-placeholder="${item.title}"
            />

            <h3>
              ${item.title}
            </h3>

            <p>
              ${item.reason}
            </p>
          </div>
        `);
      }
    );

  reminderGrid.appendChild(card);
});

/* =============================================
   PLAYLIST
============================================= */

const audioPlayer =
  $("audioPlayer");

const trackList =
  $("trackList");

const currentCover =
  $("currentCover");

const currentSongTitle =
  $("currentSongTitle");

const currentSongArtist =
  $("currentSongArtist");

const audioCurrentTime =
  $("audioCurrentTime");

const audioDuration =
  $("audioDuration");

const audioProgress =
  $("audioProgress");

const mainAudioPlay =
  $("mainAudioPlay");

let currentTrackIndex = 0;

songs.forEach((song, index) => {
  const row =
    document.createElement("div");

  row.className =
    "track-row";

  row.innerHTML = `
    <span class="track-number">
      ${String(index + 1).padStart(2, "0")}
    </span>

    <img
      src="${song.cover}"
      alt="${song.title} cover"
      data-placeholder="${song.title}"
    />

    <div class="track-copy">
      <strong>
        ${song.title}
      </strong>

      <small>
        ${song.artist}
      </small>
    </div>

    <span class="track-duration">
      audio
    </span>

    <button
      class="track-play"
      type="button"
    >
      ▶
    </button>
  `;

  row
    .querySelector(
      ".track-play"
    )
    .addEventListener(
      "click",
      () => {
        if (
          currentTrackIndex === index &&
          !audioPlayer.paused
        ) {
          audioPlayer.pause();
        } else {
          loadTrack(index, true);
        }
      }
    );

  trackList.appendChild(row);
});

function loadTrack(
  index,
  autoplay = false
) {
  currentTrackIndex =
    (index + songs.length) %
    songs.length;

  const song =
    songs[currentTrackIndex];

  audioPlayer.src =
    song.src;

  currentCover.src =
    song.cover;

  currentSongTitle.textContent =
    song.title;

  currentSongArtist.textContent =
    song.artist;

  document
    .querySelectorAll(
      ".track-row"
    )
    .forEach(
      (row, rowIndex) => {
        row.classList.toggle(
          "active",
          rowIndex ===
          currentTrackIndex
        );
      }
    );

  if (autoplay) {
    audioPlayer
      .play()
      .catch(() => {
        showToast(
          "Press play again if your browser blocked audio."
        );
      });
  }
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) {
    return "0:00";
  }

  const minutes =
    Math.floor(seconds / 60);

  const remaining =
    Math.floor(seconds % 60)
      .toString()
      .padStart(2, "0");

  return `${minutes}:${remaining}`;
}

function updateTrackButtons() {
  document
    .querySelectorAll(
      ".track-play"
    )
    .forEach(
      (button, index) => {
        button.textContent =
          index === currentTrackIndex &&
          !audioPlayer.paused
            ? "❚❚"
            : "▶";
      }
    );
}

mainAudioPlay.addEventListener(
  "click",
  () => {
    if (audioPlayer.paused) {
      audioPlayer
        .play()
        .catch(() => {
          showToast(
            "Check the music file path."
          );
        });
    } else {
      audioPlayer.pause();
    }
  }
);

$("previousSong").addEventListener(
  "click",
  () => {
    loadTrack(
      currentTrackIndex - 1,
      true
    );
  }
);

$("nextSong").addEventListener(
  "click",
  () => {
    loadTrack(
      currentTrackIndex + 1,
      true
    );
  }
);

$("audioMute").addEventListener(
  "click",
  (event) => {
    audioPlayer.muted =
      !audioPlayer.muted;

    event.currentTarget.textContent =
      audioPlayer.muted
        ? "🔇"
        : "🔊";
  }
);

audioPlayer.addEventListener(
  "play",
  () => {
    mainAudioPlay.textContent =
      "❚❚";

    updateTrackButtons();
  }
);

audioPlayer.addEventListener(
  "pause",
  () => {
    mainAudioPlay.textContent =
      "▶";

    updateTrackButtons();
  }
);

audioPlayer.addEventListener(
  "ended",
  () => {
    loadTrack(
      currentTrackIndex + 1,
      true
    );
  }
);

audioPlayer.addEventListener(
  "loadedmetadata",
  () => {
    audioDuration.textContent =
      formatTime(
        audioPlayer.duration
      );
  }
);

audioPlayer.addEventListener(
  "timeupdate",
  () => {
    audioProgress.value =
      audioPlayer.duration
        ? (
            audioPlayer.currentTime /
            audioPlayer.duration
          ) * 100
        : 0;

    audioCurrentTime.textContent =
      formatTime(
        audioPlayer.currentTime
      );
  }
);

audioProgress.addEventListener(
  "input",
  () => {
    if (audioPlayer.duration) {
      audioPlayer.currentTime =
        (
          audioProgress.value /
          100
        ) *
        audioPlayer.duration;
    }
  }
);

audioPlayer.addEventListener(
  "error",
  () => {
    showToast(
      "Audio file missing. Check assets/music."
    );
  }
);

loadTrack(0);

/* =============================================
   HANDMADE SVG BOUQUET
============================================= */

const flowerButtonWrap =
  $("flowerMessageButtons");

const bouquetStage =
  $("bouquetStage");

const svgFlowers = [
  ...document.querySelectorAll(
    ".message-flower"
  )
];

const flowerButtons = [];

let bouquetFloating = false;

/* Create the message buttons beside the bouquet. */

flowerMessages.forEach(
  (message, index) => {
    const button =
      document.createElement(
        "button"
      );

    button.type =
      "button";

    button.textContent =
      message.label;

    button.addEventListener(
      "click",
      () => {
        pickFlower(index);
      }
    );

    flowerButtonWrap.appendChild(
      button
    );

    flowerButtons.push(button);
  }
);

/* Make every SVG flower clickable. */

svgFlowers.forEach((flower) => {
  const index =
    Number(
      flower.dataset.flowerIndex
    );

  flower.addEventListener(
    "click",
    (event) => {
      /*
        Prevent the whole-bouquet animation from
        running when a single flower is selected.
      */
      event.preventDefault();
      event.stopPropagation();

      pickFlower(index);
    }
  );

  flower.addEventListener(
    "keydown",
    (event) => {
      if (
        event.key === "Enter" ||
        event.key === " "
      ) {
        event.preventDefault();
        event.stopPropagation();

        pickFlower(index);
      }
    }
  );
});

/* Float the complete bouquet. */

function floatBouquet() {
  if (
    !bouquetStage ||
    bouquetFloating
  ) {
    return;
  }

  bouquetFloating = true;

  bouquetStage.classList.remove(
    "bouquet-floating"
  );

  /*
    Force the browser to restart the animation.
  */
  void bouquetStage.offsetWidth;

  bouquetStage.classList.add(
    "bouquet-floating"
  );

  setTimeout(() => {
    burstHearts(bouquetStage);
  }, 380);

  setTimeout(() => {
    bouquetStage.classList.remove(
      "bouquet-floating"
    );

    bouquetFloating = false;
  }, 1500);
}

bouquetStage.addEventListener(
  "click",
  (event) => {
    /*
      Clicking a flower opens its message.
      Clicking anything else makes the bouquet float.
    */
    if (
      event.target.closest(
        ".message-flower"
      )
    ) {
      return;
    }

    floatBouquet();
  }
);

bouquetStage.addEventListener(
  "keydown",
  (event) => {
    if (
      (
        event.key === "Enter" ||
        event.key === " "
      ) &&
      !event.target.closest(
        ".message-flower"
      )
    ) {
      event.preventDefault();
      floatBouquet();
    }
  }
);

function pickFlower(index) {
  const flower =
    svgFlowers[index];

  const message =
    flowerMessages[index];

  if (!flower || !message) {
    return;
  }

  flowerButtons.forEach((button) => {
    button.classList.remove(
      "active"
    );
  });

  svgFlowers.forEach((item) => {
    item.classList.remove(
      "active",
      "picking"
    );
  });

  flowerButtons[index]
    .classList.add("active");

  flower.classList.add(
    "active",
    "picking"
  );

  setTimeout(() => {
    burstHearts(flower);

    openModal(`
      <article class="flower-note">
        <div class="flower-note-icon">
          ✿
        </div>

        <span class="flower-note-label">
          ${message.label}
        </span>

        <h3>
          ${message.title}
        </h3>

        <p>
          ${message.text}
        </p>
      </article>
    `);
  }, 220);

  setTimeout(() => {
    flower.classList.remove(
      "picking"
    );
  }, 900);
}

/* =============================================
   OURFLIX STORAGE
============================================= */

function readMyList() {
  try {
    return new Set(
      JSON.parse(
        localStorage.getItem(
          "ourflix-my-list"
        ) || "[]"
      )
    );
  } catch {
    return new Set();
  }
}

let myList =
  readMyList();

let currentOurflixView =
  "home";

let currentHeroIndex = 0;

let currentHeroItem =
  ourflixTitles[0];

let heroTimer;

const ourflixLogin =
  $("ourflixLogin");

const profileScreen =
  $("ourflixProfileScreen");

const ourflixBrowse =
  $("ourflixBrowse");

const ourflixHomeView =
  $("ourflixHomeView");

const ourflixCatalogView =
  $("ourflixCatalogView");

const catalogGrid =
  $("catalogGrid");

const emptyCatalog =
  $("emptyCatalog");

const continueRow =
  $("continueWatchingRow");

const seriesRow =
  $("ourflixSeriesRow");

const moviesRow =
  $("ourflixMoviesRow");

const heroVideo =
  $("heroVideo");

const heroSource =
  $("heroVideoSource");

const heroItems = [
  ourflixTitles[0],
  ourflixTitles[2],
  ourflixTitles[3],
  ourflixTitles[5],
  ourflixTitles[7]
];

function saveMyList() {
  localStorage.setItem(
    "ourflix-my-list",
    JSON.stringify(
      [...myList]
    )
  );
}

function closeAccountMenu() {
  $("ourflixAccountMenu")
    .classList.add("hidden");
}

/* =============================================
   OURFLIX CARDS
============================================= */

function createOurflixCard(
  item,
  progress = 0
) {
  const card =
    document.createElement(
      "button"
    );

  card.type =
    "button";

  card.className =
    "ourflix-card";

  card.innerHTML = `
    <span class="ourflix-card-media">
      <img
        src="${item.image}"
        alt="${item.title}"
        data-placeholder="${item.title}"
      />

      <video
        muted
        loop
        playsinline
        preload="none"
        poster="${item.image}"
      ></video>

      ${
        progress
          ? `
            <span class="watch-progress">
              <span
                style="width:${progress}%"
              ></span>
            </span>
          `
          : ""
      }
    </span>

    <span class="ourflix-card-body">
      <strong>
        ${item.title}
      </strong>

      <small>
        ${item.subtitle}
      </small>

      <span class="ourflix-card-tags">
        ${item.tags
          .map(
            (tag) =>
              `<span>${tag}</span>`
          )
          .join("")}
      </span>
    </span>
  `;

  const preview =
    card.querySelector("video");

  let timer;

  const stopPreview = () => {
    clearTimeout(timer);

    card.classList.remove(
      "previewing"
    );

    preview.pause();

    preview.removeAttribute(
      "src"
    );

    preview.load();
  };

  card.addEventListener(
    "mouseenter",
    () => {
      if (
        !matchMedia(
          "(hover:hover)"
        ).matches
      ) {
        return;
      }

      timer =
        setTimeout(() => {
          preview.src =
            item.video;

          preview
            .play()
            .then(() => {
              card.classList.add(
                "previewing"
              );
            })
            .catch(() => {});
        }, 600);
    }
  );

  card.addEventListener(
    "mouseleave",
    stopPreview
  );

  card.addEventListener(
    "click",
    () => {
      stopPreview();
      openDetails(item);
    }
  );

  activateFallbacks(card);

  return card;
}

function renderRows() {
  continueRow.innerHTML = "";
  seriesRow.innerHTML = "";
  moviesRow.innerHTML = "";

  const progressValues = [
    36,
    68,
    47,
    81,
    23,
    55
  ];

  ourflixTitles
    .slice(0, 6)
    .forEach(
      (item, index) => {
        continueRow.appendChild(
          createOurflixCard(
            item,
            progressValues[index]
          )
        );
      }
    );

  ourflixTitles
    .filter(
      (item) =>
        item.type === "series"
    )
    .forEach((item) => {
      seriesRow.appendChild(
        createOurflixCard(item)
      );
    });

  ourflixTitles
    .filter(
      (item) =>
        item.type === "movie"
    )
    .forEach((item) => {
      moviesRow.appendChild(
        createOurflixCard(item)
      );
    });
}

function renderCatalog(items) {
  catalogGrid.innerHTML = "";

  emptyCatalog.classList.toggle(
    "hidden",
    items.length > 0
  );

  items.forEach((item) => {
    catalogGrid.appendChild(
      createOurflixCard(item)
    );
  });
}

/* =============================================
   OURFLIX VIEWS
============================================= */

function setOurflixView(view) {
  currentOurflixView =
    view;

  document
    .querySelectorAll(
      ".ourflix-tab"
    )
    .forEach((button) => {
      button.classList.toggle(
        "active",
        button.dataset.ourflixView ===
          view
      );
    });

  if (view === "home") {
    ourflixHomeView.classList.remove(
      "hidden"
    );

    ourflixCatalogView.classList.add(
      "hidden"
    );

    startHero();

    return;
  }

  ourflixHomeView.classList.add(
    "hidden"
  );

  ourflixCatalogView.classList.remove(
    "hidden"
  );

  stopHero();
  heroVideo.pause();

  let items;

  if (view === "series") {
    $("catalogEyebrow")
      .textContent =
      "Browse by category";

    $("catalogTitle")
      .textContent =
      "Series";

    $("catalogDescription")
      .textContent =
      "Stories, episodes, and comfort shows made for rewatching.";

    items =
      ourflixTitles.filter(
        (item) =>
          item.type === "series"
      );
  } else if (view === "movies") {
    $("catalogEyebrow")
      .textContent =
      "Browse by category";

    $("catalogTitle")
      .textContent =
      "Movies";

    $("catalogDescription")
      .textContent =
      "Complete stories for movie nights and soft days.";

    items =
      ourflixTitles.filter(
        (item) =>
          item.type === "movie"
      );
  } else {
    $("catalogEyebrow")
      .textContent =
      "Your saved titles";

    $("catalogTitle")
      .textContent =
      "My List";

    $("catalogDescription")
      .textContent =
      "Everything you saved to watch again later.";

    items =
      ourflixTitles.filter(
        (item) =>
          myList.has(item.id)
      );
  }

  renderCatalog(items);
}

/* =============================================
   HERO ROTATION
============================================= */

function setHero(item) {
  currentHeroItem =
    item;

  heroVideo.classList.add(
    "changing"
  );

  setTimeout(() => {
    $("heroTitle")
      .textContent =
      item.title.toUpperCase();

    $("heroSummary")
      .textContent =
      item.summary;

    $("heroMeta")
      .innerHTML = `
        <span class="match">
          ${item.match}
        </span>

        <span>${item.year}</span>
        <span>${item.rating}</span>
        <span>${item.length}</span>
      `;

    heroVideo.poster =
      item.image;

    heroSource.src =
      item.video;

    heroVideo.load();

    heroVideo
      .play()
      .catch(() => {});

    heroVideo.classList.remove(
      "changing"
    );
  }, 400);
}

function startHero() {
  stopHero();

  setHero(
    heroItems[
      currentHeroIndex
    ]
  );

  heroTimer =
    setInterval(() => {
      currentHeroIndex =
        (
          currentHeroIndex + 1
        ) %
        heroItems.length;

      setHero(
        heroItems[
          currentHeroIndex
        ]
      );
    }, 9000);
}

function stopHero() {
  clearInterval(heroTimer);
  heroTimer = null;
}

/* =============================================
   OURFLIX DETAILS
============================================= */

function openDetails(item) {
  const saved =
    myList.has(item.id);

  openModal(`
    <div class="ourflix-detail-media">
      <img
        src="${item.image}"
        alt="${item.title}"
        data-placeholder="${item.title}"
      />

      <video
        autoplay
        muted
        loop
        playsinline
        poster="${item.image}"
      >
        <source
          src="${item.video}"
          type="video/mp4"
        />
      </video>

      <div class="ourflix-detail-gradient"></div>

      <h2 class="ourflix-detail-title">
        ${item.title}
      </h2>
    </div>

    <div class="ourflix-detail-copy">
      <div class="ourflix-detail-meta">
        <span class="match">
          ${item.match}
        </span>

        <span>${item.year}</span>
        <span>${item.rating}</span>
        <span>${item.length}</span>
      </div>

      <p>
        ${item.summary}
      </p>

      <div class="ourflix-detail-actions">
        <button
          class="detail-play"
          type="button"
          data-watch-title="${item.id}"
        >
          ▶ Play
        </button>

        <button
          class="detail-list ${
            saved
              ? "saved"
              : ""
          }"
          type="button"
          data-list-title="${item.id}"
        >
          ${
            saved
              ? "✓ In My List"
              : "＋ My List"
          }
        </button>
      </div>
    </div>
  `, "ourflix");
}

function openWatch(item) {
  openModal(`
    <video
      class="watch-video"
      autoplay
      controls
      playsinline
      poster="${item.image}"
    >
      <source
        src="${item.video}"
        type="video/mp4"
      />

      Your browser does not support video playback.
    </video>
  `, "watch");

  modalContent
    .querySelector("video")
    ?.play()
    .catch(() => {
      showToast(
        "Press play if your browser blocked playback."
      );
    });
}

/* =============================================
   OURFLIX EVENTS
============================================= */

document
  .querySelectorAll(
    ".ourflix-tab"
  )
  .forEach((button) => {
    button.addEventListener(
      "click",
      () => {
        setOurflixView(
          button.dataset.ourflixView
        );
      }
    );
  });

$("ourflixLogoButton")
  .addEventListener(
    "click",
    () => {
      setOurflixView("home");
    }
  );

$("ourflixLoginForm")
  .addEventListener(
    "submit",
    (event) => {
      event.preventDefault();

      if (
        !$("ourflixEmail")
          .value
          .trim() ||
        !$("ourflixPassword")
          .value
          .trim()
      ) {
        showToast(
          "Enter both fields to continue."
        );

        return;
      }

      ourflixLogin.classList.add(
        "hidden"
      );

      profileScreen.classList.remove(
        "hidden"
      );
    }
  );

$("ourflixHelp")
  .addEventListener(
    "click",
    () => {
      showToast(
        "Use any non-empty email and password. Nothing is uploaded."
      );
    }
  );

$("ourflixProfile")
  .addEventListener(
    "click",
    () => {
      profileScreen.classList.add(
        "hidden"
      );

      ourflixBrowse.classList.remove(
        "hidden"
      );

      renderRows();
      setOurflixView("home");
    }
  );

$("heroPlayButton")
  .addEventListener(
    "click",
    () => {
      openWatch(
        currentHeroItem
      );
    }
  );

$("heroInfoButton")
  .addEventListener(
    "click",
    () => {
      openDetails(
        currentHeroItem
      );
    }
  );

$("heroSoundButton")
  .addEventListener(
    "click",
    (event) => {
      heroVideo.muted =
        !heroVideo.muted;

      event.currentTarget
        .textContent =
        heroVideo.muted
          ? "🔇"
          : "🔊";
    }
  );

$("ourflixAvatarButton")
  .addEventListener(
    "click",
    (event) => {
      event.stopPropagation();

      $("ourflixAccountMenu")
        .classList.toggle(
          "hidden"
        );
    }
  );

$("changeOurflixProfile")
  .addEventListener(
    "click",
    () => {
      closeAccountMenu();
      stopHero();

      ourflixBrowse.classList.add(
        "hidden"
      );

      profileScreen.classList.remove(
        "hidden"
      );
    }
  );

$("signOutOurflix")
  .addEventListener(
    "click",
    () => {
      closeAccountMenu();
      stopHero();

      ourflixBrowse.classList.add(
        "hidden"
      );

      profileScreen.classList.add(
        "hidden"
      );

      ourflixLogin.classList.remove(
        "hidden"
      );

      showToast(
        "Signed out of OurFlix."
      );
    }
  );

document.addEventListener(
  "click",
  (event) => {
    if (
      !event.target.closest(
        ".account-area"
      )
    ) {
      closeAccountMenu();
    }
  }
);

document.addEventListener(
  "click",
  (event) => {
    const watchButton =
      event.target.closest(
        "[data-watch-title]"
      );

    if (watchButton) {
      const item =
        ourflixTitles.find(
          (entry) =>
            entry.id ===
            watchButton.dataset.watchTitle
        );

      if (item) {
        openWatch(item);
      }

      return;
    }

    const listButton =
      event.target.closest(
        "[data-list-title]"
      );

    if (!listButton) {
      return;
    }

    const id =
      listButton.dataset.listTitle;

    if (myList.has(id)) {
      myList.delete(id);

      listButton.textContent =
        "＋ My List";

      listButton.classList.remove(
        "saved"
      );
    } else {
      myList.add(id);

      listButton.textContent =
        "✓ In My List";

      listButton.classList.add(
        "saved"
      );
    }

    saveMyList();

    if (
      currentOurflixView ===
      "mylist"
    ) {
      renderCatalog(
        ourflixTitles.filter(
          (item) =>
            myList.has(item.id)
        )
      );
    }
  }
);

/* =============================================
   ROW SCROLL BUTTONS
============================================= */

document
  .querySelectorAll(
    "[data-scroll-row]"
  )
  .forEach((button) => {
    button.addEventListener(
      "click",
      () => {
        const row =
          $(
            button.dataset.scrollRow
          );

        if (!row) {
          return;
        }

        row.scrollBy({
          left:
            Math.min(
              720,
              row.clientWidth * 0.88
            ) *
            Number(
              button.dataset.scrollDirection
            ),

          behavior: "smooth"
        });
      }
    );
  });

/* =============================================
   FALLING PETALS
============================================= */

function spawnPetal() {
  if (
    document.hidden ||
    petalLayer.children.length > 28
  ) {
    return;
  }

  const petal =
    document.createElement(
      "span"
    );

  petal.className =
    "global-petal";

  petal.style.left =
    `${Math.random() * 100}%`;

  petal.style.animationDuration =
    `${
      7 +
      Math.random() * 6
    }s`;

  petal.style.setProperty(
    "--drift",
    `${
      -120 +
      Math.random() * 240
    }px`
  );

  petalLayer.appendChild(
    petal
  );

  setTimeout(() => {
    petal.remove();
  }, 14000);
}

/* =============================================
   START WEBSITE
============================================= */

activateFallbacks();

setInterval(
  spawnPetal,
  760
);

showPage("home");