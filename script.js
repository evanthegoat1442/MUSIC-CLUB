
// ===================================
// MUSIC CLUB - Main JavaScript
// ===================================

const MusicClub = {
  songs: [
    { id: 1, title: "Dreamscape", artist: "Starwave", rating: 0, favorite: false },
    { id: 2, title: "Neon Nights", artist: "Pixel Hearts", rating: 0, favorite: false },
    { id: 3, title: "Sunshine", artist: "The Daydreams", rating: 0, favorite: false },
    { id: 4, title: "Midnight Drive", artist: "Echo Avenue", rating: 0, favorite: false },
    { id: 5, title: "Cloud Nine", artist: "Luna Lights", rating: 0, favorite: false }
  ],

  playlists: [],
  discussions: [],

  init() {
    this.setupNavigation();
    this.setupProfile();
    this.setupLibrarySearch();
    this.addMusicFeatures();
    this.addWelcomeMessage();

    console.log("🎵 Music Club is ready!");
  },

  setupNavigation() {
    document.querySelectorAll("nav a").forEach(link => {
      link.addEventListener("click", () => {
        document.querySelectorAll("nav a").forEach(item => {
          item.classList.remove("active");
        });

        link.classList.add("active");
      });
    });
  },

  setupProfile() {
    const button = document.querySelector(".profile-button");

    if (!button) return;

    button.addEventListener("click", () => {
      alert("👋 Welcome to your Music Club profile!");
    });
  },

  setupLibrarySearch() {
    const library = document.querySelector("#library");
    if (!library) return;

    const search = document.createElement("input");
    search.type = "search";
    search.placeholder = "🔍 Search songs or artists...";
    search.className = "music-search";

    library.insertBefore(search, library.querySelector(".placeholder"));

    search.addEventListener("input", () => {
      const query = search.value.toLowerCase();

      library.querySelectorAll(".song-card").forEach(card => {
        card.hidden = !card.textContent.toLowerCase().includes(query);
      });
    });
  },

  addMusicFeatures() {
    const library = document.querySelector("#library");
    if (!library) return;

    const placeholder = library.querySelector(".placeholder");

    if (placeholder) placeholder.remove();

    const container = document.createElement("div");
    container.className = "song-grid";

    this.songs.forEach(song => {
      const card = document.createElement("article");
      card.className = "song-card";

      card.innerHTML = `
        <div class="album-art">🎵</div>
        <h3></h3>
        <p></p>
        <div class="song-actions">
          <button class="favorite-button">♡ Favorite</button>
        </div>
        <div class="rating">
          <span>Rate:</span>
          ${[1, 2, 3, 4, 5].map(n =>
            `<button class="star" data-rating="${n}">★</button>`
          ).join("")}
        </div>
      `;

      card.querySelector("h3").textContent = song.title;
      card.querySelector("p").textContent = song.artist;

      const favorite = card.querySelector(".favorite-button");

      favorite.addEventListener("click", () => {
        song.favorite = !song.favorite;
        favorite.textContent = song.favorite ? "♥ Favorited" : "♡ Favorite";
      });

      card.querySelectorAll(".star").forEach(star => {
        star.addEventListener("click", () => {
          song.rating = Number(star.dataset.rating);

          card.querySelectorAll(".star").forEach(item => {
            item.classList.toggle(
              "selected",
              Number(item.dataset.rating) <= song.rating
            );
          });
        });
      });

      container.appendChild(card);
    });

    library.appendChild(container);
  },

  addWelcomeMessage() {
    console.log("Welcome to Music Club! 🎧");
    console.log("Discover music. Share music. Have fun.");
  },

  createPlaylist(name) {
    if (!name.trim()) return;

    this.playlists.push({
      name: name.trim(),
      songs: []
    });

    return this.playlists[this.playlists.length - 1];
  },

  addDiscussion(message) {
    if (!message.trim()) return;

    this.discussions.push({
      message: message.trim(),
      date: new Date().toLocaleDateString()
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MusicClub.init();
});
