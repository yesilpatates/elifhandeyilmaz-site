(() => {
  const english = document.documentElement.lang.startsWith("en");
  const videos = [
    {
      id: "2k7nKsh5J3c",
      title: "W Athletic – Yeni Yıl Çekiliş Animasyonu",
      description: "W Athletic için hazırlanan yeni yıl çekilişini tanıtan dikey sosyal medya animasyonu.",
      tags: ["Yeni Yıl", "Animasyon", "Sosyal Medya"]
    },
    {
      id: "Auo5BAkAt1k",
      title: "Alfa Sigorta – Afet Uyarı",
      description: "Alfa Sigorta için hazırlanan afet uyarısı konulu dikey bilgilendirme videosu.",
      tags: ["Afet Uyarısı", "Dikey Video", "Sosyal Medya"]
    },
    {
      id: "GJ7KQnlwJ_Q",
      title: "Alfa Sigorta – Poliçe Arası Bölüm 1: Kasko",
      description: "Alfa Sigorta için hazırlanan kasko konulu Poliçe Arası serisinin ilk bölümü.",
      tags: ["Podcast", "Dikey Video", "Sosyal Medya"]
    },
    {
      id: "KsWVmGhfWZs",
      title: "Alfa Sigorta – Konut Sigortası 2026",
      description: "Alfa Sigorta için hazırlanan konut sigortası konulu dikey animasyon.",
      tags: ["Dikey Video", "Animasyon", "YouTube Shorts"]
    },
    {
      id: "QfwLGTac3UA",
      title: "Alfa Sigorta – Konut Sigortası 2026-2",
      description: "Alfa Sigorta için hazırlanan ikinci konut sigortası tanıtım animasyonu.",
      tags: ["Dikey Video", "Animasyon", "YouTube Shorts"]
    },
    {
      id: "PmFewFdtra0",
      title: "Alfa Sigorta – Kasko 2026",
      description: "Alfa Sigorta için hazırlanan kasko konulu dikey bilgilendirme animasyonu.",
      tags: ["Dikey Video", "Animasyon", "YouTube Shorts"]
    },
    {
      id: "NqV6w15ypQ0",
      title: "Forma Kutusu – Formanı Seç 2026",
      description: "Forma Kutusu için hazırlanan forma seçimini tanıtan dikey animasyon.",
      tags: ["Dikey Video", "Animasyon", "YouTube Shorts"]
    },
    {
      id: "yRAWQz-qm-U",
      title: "Alfa Sigorta Sağlık Sigortaları Animasyonu",
      description: "Sağlık sigortası ürünlerini 8-bit oyun estetiği ve piksel animasyon diliyle anlatan dikey sosyal medya videosu.",
      tags: ["8-bit Estetik", "Piksel Animasyon", "Sosyal Medya"]
    },
    {
      id: "51PMkSZXWLU",
      title: "Alfa Sigorta – Dijital Başvuru Rehberi",
      description: "Dijital başvuru sürecini anlaşılır ve akıcı bir görsel anlatımla aktaran dikey bilgilendirme videosu.",
      tags: ["Dijital Rehber", "Motion Graphics", "Sosyal Medya"]
    },
    {
      id: "3e48OmyYAjU",
      title: "Alfa Sigorta – Konut Sigortası",
      description: "Konut sigortasının kapsamını ve güvence avantajlarını hareketli grafiklerle anlatan dikey tanıtım videosu.",
      tags: ["Konut Sigortası", "Motion Graphics", "Sosyal Medya"]
    },
    {
      id: "kd289H4ML2s",
      title: "Alfa Sigorta – 8 Mart Emekçi Kadınlar Günü",
      description: "8 Mart Emekçi Kadınlar Günü için hazırlanan, marka iletişimini destekleyen dikey özel gün videosu.",
      tags: ["Özel Gün", "Kurumsal İletişim", "Sosyal Medya"]
    },
    {
      id: "_D2ra94My-Q",
      title: "Baytekin Sigorta – 19 Mayıs Atatürk’ü Anma, Gençlik ve Spor Bayramı",
      description: "19 Mayıs Atatürk’ü Anma, Gençlik ve Spor Bayramı için hazırlanan kurumsal kutlama videosu.",
      tags: ["Özel Gün", "Motion Design", "Sosyal Medya"]
    },
    {
      id: "fw5GfijbMjE",
      title: "Baytekin Sigorta – 1 Mayıs İşçi ve Emekçi Bayramı",
      description: "1 Mayıs İşçi ve Emekçi Bayramı için hazırlanan, Baytekin Sigorta’nın kurumsal diline uyarlanmış dikey video.",
      tags: ["Özel Gün", "Kurumsal İletişim", "Sosyal Medya"]
    },
    {
      id: "zAMDZXLemEk",
      title: "Baytekin Sigorta – 8 Mart Emekçi Kadınlar Günü",
      description: "8 Mart Emekçi Kadınlar Günü için hazırlanan, kurumsal mesajı hareketli görsel anlatımla aktaran dikey video.",
      tags: ["Özel Gün", "Motion Graphics", "Sosyal Medya"]
    },
    {
      id: "3WO1q8CLIRI",
      title: "Skala Ajans – Logo Intro",
      description: "Ajans logosunu dinamik geçişler ve hareketlerle görünür kılan kısa logo intro animasyonu.",
      tags: ["Logo Animasyonu", "Intro", "Motion Design"]
    }
  ];

  const groups = [
    { name: "W Athletic", ids: ["2k7nKsh5J3c"] },
    { name: "Alfa Sigorta", ids: ["Auo5BAkAt1k","GJ7KQnlwJ_Q","KsWVmGhfWZs","QfwLGTac3UA","PmFewFdtra0","yRAWQz-qm-U","51PMkSZXWLU","3e48OmyYAjU","kd289H4ML2s"] },
    { name: "Baytekin Sigorta", ids: ["_D2ra94My-Q","fw5GfijbMjE","zAMDZXLemEk"] },
    { name: "Forma Kutusu", ids: ["NqV6w15ypQ0"] },
    { name: "Skala Ajans", ids: ["3WO1q8CLIRI"] }
  ].map(group => ({ ...group, videos: group.ids.map(id => videos.find(video => video.id === id)).filter(Boolean) }));

  const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;"
  })[character]);

  const card = [...document.querySelectorAll(".project-card")].find((item) => {
    const title = item.querySelector(".project-body h3")?.textContent?.toLocaleLowerCase("tr-TR") || "";
    return title.includes("video") && (title.includes("animasyon") || title.includes("motion"));
  });

  if (!card || card.dataset.motionReady === "true") return;
  card.dataset.motionReady = "true";
  card.classList.add("motion-project-card");
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-label", english ? "Explore video and motion projects" : "Video ve animasyon projelerini görüntüle");

  const body = card.querySelector(".project-body");
  const title = body?.querySelector("h3");

  if (title && !card.classList.contains("project-card-typography")) title.textContent = english ? "Video & Motion Design" : "Video & Animasyon Tasarımı";

  const modal = document.createElement("div");
  modal.className = "motion-modal";
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="motion-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="motion-modal-title">
      <button class="motion-modal-close" type="button" aria-label="${english ? "Close video" : "Videoyu kapat"}">×</button>
      <nav class="motion-modal-brands" aria-label="${english ? "Brands" : "Firmalar"}">
        <p class="motion-brand-label">${english ? "Projects by brand" : "Firmaya göre projeler"}</p>
        <div class="motion-brand-buttons">${groups.map((group, index) => `<button class="motion-brand-button" type="button" data-motion-group="${index}" aria-pressed="false"><span>${escapeHtml(group.name)}</span><small>${group.videos.length}</small></button>`).join("")}</div>
      </nav>
      <div class="motion-modal-layout">
        <div class="motion-modal-video"></div>
        <aside class="motion-modal-details">
          <span class="motion-modal-kicker">${english ? "Video & Motion Design" : "Video & Animasyon Tasarımı"}</span>
          <h2 id="motion-modal-title"></h2>
          <p class="motion-modal-description"></p>
          <div class="motion-modal-tags" aria-label="${english ? "Project details" : "Proje özellikleri"}"></div>
          <div class="motion-modal-footer">
            <span class="motion-modal-counter" aria-live="polite"></span>
            <div class="motion-modal-navigation">
              <button class="motion-modal-nav motion-modal-prev" type="button" aria-label="${english ? "Previous video" : "Önceki video"}">‹</button>
              <button class="motion-modal-nav motion-modal-next" type="button" aria-label="${english ? "Next video" : "Sonraki video"}">›</button>
            </div>
          </div>
          <a class="motion-modal-youtube" href="#" target="_blank" rel="noopener noreferrer">${english ? "Watch on YouTube" : "YouTube’da İzle"} <span aria-hidden="true">↗</span></a>
        </aside>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const videoFrame = modal.querySelector(".motion-modal-video");
  const modalTitle = modal.querySelector("#motion-modal-title");
  const modalDescription = modal.querySelector(".motion-modal-description");
  const modalTags = modal.querySelector(".motion-modal-tags");
  const modalCounter = modal.querySelector(".motion-modal-counter");
  const youtubeLink = modal.querySelector(".motion-modal-youtube");
  const closeButton = modal.querySelector(".motion-modal-close");
  const previousButton = modal.querySelector(".motion-modal-prev");
  const nextButton = modal.querySelector(".motion-modal-next");
  const groupButtons = [...modal.querySelectorAll("[data-motion-group]")];
  let groupIndex = 0;
  let activeIndex = 0;
  let lastFocus = null;

  const renderVideo = (autoplay = true) => {
    const group = groups[groupIndex];
    const video = group.videos[activeIndex];
    groupButtons.forEach((button, index) => button.setAttribute("aria-pressed", String(index === groupIndex)));
    previousButton.disabled = nextButton.disabled = group.videos.length < 2;
    modalTitle.textContent = video.title;
    modalDescription.textContent = video.description;
    modalTags.innerHTML = video.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");
    modalCounter.textContent = `${activeIndex + 1} / ${group.videos.length}`;
    youtubeLink.href = `https://youtube.com/shorts/${video.id}`;
    videoFrame.innerHTML = `
      <iframe
        src="https://www.youtube-nocookie.com/embed/${video.id}?autoplay=${autoplay ? 1 : 0}&rel=0&playsinline=1"
        title="${escapeHtml(video.title)}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    `;
  };

  const openModal = (videoId = videos[0].id) => {
    lastFocus = document.activeElement;
    groupIndex = Math.max(0, groups.findIndex(group => group.ids.includes(videoId)));
    activeIndex = Math.max(0, groups[groupIndex].videos.findIndex(video => video.id === videoId));
    renderVideo();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("motion-modal-open");
    closeButton.focus({ preventScroll: true });
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("motion-modal-open");
    videoFrame.replaceChildren();
    lastFocus?.focus?.({ preventScroll: true });
  };

  const showVideo = (direction) => {
    const count = groups[groupIndex].videos.length;
    if (count < 2) return;
    activeIndex = (activeIndex + direction + count) % count;
    renderVideo();
  };

  card.addEventListener("click", () => openModal());
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModal();
    }
  });
  document.querySelectorAll("[data-featured-motion-project]").forEach((featuredTrigger) => {
    featuredTrigger.addEventListener("click", () => openModal(featuredTrigger.dataset.featuredMotionProject));
  });
  groupButtons.forEach((button, index) => button.addEventListener("click", () => {
    if (groupIndex === index) return;
    groupIndex = index;
    activeIndex = 0;
    renderVideo();
  }));
  closeButton.addEventListener("click", closeModal);
  previousButton.addEventListener("click", () => showVideo(-1));
  nextButton.addEventListener("click", () => showVideo(1));
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (!modal.classList.contains("is-open")) return;
    if (event.key === "Escape") closeModal();
    if (event.key === "ArrowLeft") showVideo(-1);
    if (event.key === "ArrowRight") showVideo(1);
  });
})();
