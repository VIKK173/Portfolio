document.addEventListener("DOMContentLoaded", () => {
  // Toggle mobile menu
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".main-nav ul");
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  // Example: dynamically load “news” items (stub)
  const newsData = [
    {
      title: "New Seamless Mining Tech Adopted",
      snippet: "BCCL installs state‑of‑the‑art sensors in mines for safety & efficiency.",
      image: "images/news1.jpg",
      link: "#"
    },
    {
      title: "Community Development Initiative 2025",
      snippet: "BCCL partners with local NGOs to promote education & health in mining regions.",
      image: "images/news2.jpg",
      link: "#"
    },
    {
      title: "Sustainability Report Released",
      snippet: "BCCL publishes its annual sustainability and environment report for public review.",
      image: "images/news3.jpg",
      link: "#"
    }
  ];
  const newsList = document.getElementById("news-list");
  newsData.forEach(item => {
    const card = document.createElement("div");
    card.className = "news-card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}" />
      <div class="news-content">
        <h4>${item.title}</h4>
        <p>${item.snippet}</p>
        <a href="${item.link}">Read More →</a>
      </div>
    `;
    newsList.append(card);
  });

  // Contact form submit (dummy)
  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for your message! We will get back to you soon.");
    contactForm.reset();
  });
});
