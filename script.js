    const POSTS = [
      { t: "Designing with motion", ex: "Small animations can guide attention and make an interface feel alive without slowing it down.", cat: "Design", emoji: "🎨", c: "linear-gradient(135deg,#f472b6,#fb7185)", a: "AS", by: "Aisha", min: 4 },
      { t: "Building a fast React app", ex: "Learn how code splitting, memoization and smart state can keep your app quick on slow devices.", cat: "Dev", emoji: "⚡", c: "linear-gradient(135deg,#38bdf8,#6366f1)", a: "RM", by: "Rohan", min: 7 },
      { t: "Data stories that stick", ex: "A chart alone does not explain much. Pair it with a sentence and a clear takeaway.", cat: "Data", emoji: "📊", c: "linear-gradient(135deg,#34d399,#06b6d4)", a: "EB", by: "Elena", min: 5 },
      { t: "Quiet mornings, big ideas", ex: "A short routine before work can help you think more clearly and plan the day with less stress.", cat: "Life", emoji: "☕", c: "linear-gradient(135deg,#facc15,#f97316)", a: "MS", by: "Mira", min: 3 },
    ];
    const grid = document.getElementById("grid");
    const liked = new Set();
    let counts = POSTS.map(() => 12);

    grid.innerHTML = POSTS.map((p, i) => `
      <article class="post" style="--d:${i * .1}s">
        <div class="cover" style="--c:${p.c}">
          <span class="cat">${p.cat}</span>
          <span>${p.emoji}</span>
        </div>
        <div class="body">
          <div class="title">${p.t}</div>
          <p class="excerpt">${p.ex}</p>
          <div class="meta"><div class="av">${p.a}</div><span>${p.by} · ${p.min} min read</span></div>
          <div class="actions">
            <button class="act" data-i="${i}"><span>♡</span> <b class="n">${counts[i]}</b></button>
            <button class="act">Share</button>
          </div>
        </div>
      </article>`).join("");

    grid.addEventListener("click", e => {
      const btn = e.target.closest(".act[data-i]");
      if (!btn) return;
      const i = +btn.dataset.i;
      const isLiked = btn.classList.toggle("liked");
      counts[i] += isLiked ? 1 : -1;
      btn.querySelector("span").textContent = isLiked ? "♥" : "♡";
      btn.querySelector(".n").textContent = counts[i];
    });
  
