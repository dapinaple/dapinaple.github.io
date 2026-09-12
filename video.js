const videos = [
  {
    id: "YmvTv--1hFE",
    type: "short" // Galneryus - Raise My Sword
  },
  {
    id: "wu1giNm8KW0",
    type: "short" // A7X - Seize the Day
  },
  {
    id: "kvzGww_DpeA",
    type: "short" // A7X - Beast and the Harlot
  }
  
];

const grid = document.getElementById("videoGrid");

videos.forEach(({ id, type }) => {
  const card = document.createElement("div");
  card.className = `video-card ${type}`;

  card.innerHTML = `
    <button type="button" class="video-thumb" aria-label="Play video">
      <img src="https://img.youtube.com/vi/${id}/hqdefault.jpg" alt="">
      <span class="play-button">&#9654;</span>
    </button>
  `;

  card.querySelector(".video-thumb").addEventListener("click", () => {
    card.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${id}?autoplay=1"
        title="YouTube video player"
        allow="autoplay; encrypted-media"
        allowfullscreen>
      </iframe>
    `;
  });

  grid.appendChild(card);
});