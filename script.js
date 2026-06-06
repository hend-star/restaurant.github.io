const meals = [
  {
    id: "royal-burger",
    name: "برجر نارنج الملكي",
    category: "burger",
    categoryLabel: "برجر",
    price: "69 ر.س",
    time: "18 دقيقة",
    rating: "4.9",
    description: "برجر لحم فاخر مع جبن مدخن، بصل مكرمل، صلصة نارنج الخاصة، وخبز بريوش محمص.",
    ingredients: ["لحم أنجوس", "جبن شيدر مدخن", "بصل مكرمل", "صلصة نارنج", "خس روماني", "خبز بريوش"],
    featured: true,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "oriental-pizza",
    name: "بيتزا شرقية بالفلفل المشوي",
    category: "pizza",
    categoryLabel: "بيتزا",
    price: "58 ر.س",
    time: "22 دقيقة",
    rating: "4.8",
    description: "عجينة رقيقة مخمرة، جبن موزاريلا، فلفل مشوي، زيتون، زعتر بري، ورشة سماق.",
    ingredients: ["عجينة مخمرة", "موزاريلا", "فلفل مشوي", "زيتون أسود", "زعتر بري", "سماق"],
    featured: true,
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "saffron-chicken",
    name: "دجاج الزعفران المشوي",
    category: "chicken",
    categoryLabel: "دجاج",
    price: "74 ر.س",
    time: "28 دقيقة",
    rating: "4.9",
    description: "دجاج طري بتتبيلة الزعفران والليمون، يقدم مع أرز عطري وخضار موسمية مشوية.",
    ingredients: ["دجاج طازج", "زعفران", "ليمون محفوظ", "أرز عطري", "خضار موسمية", "صلصة ثوم خفيفة"],
    featured: true,
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "truffle-burger",
    name: "برجر الكمأة",
    category: "burger",
    categoryLabel: "برجر",
    price: "82 ر.س",
    time: "20 دقيقة",
    rating: "4.7",
    description: "برجر فاخر مع صلصة الكمأة، مشروم سوتيه، جبن سويسري، وشرائح بطاطس مقرمشة.",
    ingredients: ["لحم بقري", "صلصة كمأة", "مشروم", "جبن سويسري", "جرجير", "بطاطس مقرمشة"],
    featured: false,
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "margherita-luxe",
    name: "مارغريتا فاخرة",
    category: "pizza",
    categoryLabel: "بيتزا",
    price: "52 ر.س",
    time: "19 دقيقة",
    rating: "4.6",
    description: "صلصة طماطم مطبوخة ببطء، ريحان طازج، جبن فيور دي لاتيه، وزيت زيتون بكر.",
    ingredients: ["طماطم إيطالية", "ريحان", "فيور دي لاتيه", "زيت زيتون", "ملح بحري", "عجينة حجرية"],
    featured: false,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "crispy-chicken",
    name: "دجاج كريسبي بالعسل الحار",
    category: "chicken",
    categoryLabel: "دجاج",
    price: "61 ر.س",
    time: "24 دقيقة",
    rating: "4.8",
    description: "قطع دجاج مقرمشة بصلصة عسل حار، تقدم مع سلطة خفيفة وصلصة زبادي بالنعناع.",
    ingredients: ["دجاج مقرمش", "عسل حار", "بابريكا", "زبادي", "نعناع", "سلطة ملفوف"],
    featured: false,
    image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "citrus-mocktail",
    name: "موكتيل نارنج المنعش",
    category: "drinks",
    categoryLabel: "مشروبات",
    price: "28 ر.س",
    time: "6 دقائق",
    rating: "4.9",
    description: "مزيج حمضي فاخر من البرتقال المر، النعناع، ماء الورد، والصودا الباردة.",
    ingredients: ["برتقال مر", "نعناع", "ماء ورد", "صودا", "ليمون", "ثلج مجروش"],
    featured: false,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "arabic-coffee",
    name: "قهوة عربية بالهيل",
    category: "drinks",
    categoryLabel: "مشروبات",
    price: "22 ر.س",
    time: "8 دقائق",
    rating: "4.7",
    description: "قهوة عربية محضرة بالهيل والزعفران، تقدم مع تمر فاخر وحلوى صغيرة.",
    ingredients: ["قهوة عربية", "هيل", "زعفران", "تمر فاخر", "ماء ورد", "حلوى صغيرة"],
    featured: false,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=85"
  }
];

const categoryNames = {
  all: "الكل",
  burger: "برجر",
  pizza: "بيتزا",
  chicken: "دجاج",
  drinks: "مشروبات"
};

const navLinks = document.querySelectorAll("[data-page]");
const pageViews = document.querySelectorAll(".page-view");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-links");
const featuredMeals = document.querySelector(".featured-meals");
const menuMeals = document.querySelector(".menu-meals");
const filterButtons = document.querySelectorAll("[data-filter]");
const categoryButtons = document.querySelectorAll("[data-category]");
const reservationForm = document.querySelector(".reservation-form");
const contactForm = document.querySelector(".contact-form");

function createMealCard(meal) {
  const card = document.createElement("article");
  card.className = "meal-card reveal";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `عرض تفاصيل ${meal.name}`);
  card.style.setProperty("--image", `url("${meal.image}")`);
  card.innerHTML = `
    <div class="meal-card-content">
      <span class="tag">${meal.categoryLabel}</span>
      <h3>${meal.name}</h3>
      <p>${meal.description}</p>
      <div class="meal-card-footer">
        <span class="price">${meal.price}</span>
        <span class="mini-link">التفاصيل</span>
      </div>
    </div>
  `;

  card.addEventListener("click", () => openMeal(meal.id));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openMeal(meal.id);
    }
  });

  return card;
}

function renderMeals() {
  featuredMeals.innerHTML = "";
  meals.filter((meal) => meal.featured).forEach((meal) => {
    featuredMeals.appendChild(createMealCard(meal));
  });

  renderMenu("all");
  refreshRevealObserver();
}

function renderMenu(category) {
  menuMeals.innerHTML = "";
  meals
    .filter((meal) => category === "all" || meal.category === category)
    .forEach((meal) => menuMeals.appendChild(createMealCard(meal)));
  refreshRevealObserver();
}

function showPage(page) {
  const nextPage = pageViews.length && document.querySelector(`[data-view="${page}"]`) ? page : "home";

  pageViews.forEach((view) => {
    view.classList.toggle("active", view.dataset.view === nextPage);
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.page === nextPage);
  });

  navMenu.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
  refreshRevealObserver();
}

function showReservation() {
  showPage("home");
  requestAnimationFrame(() => {
    document.querySelector("#reservation").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function openMeal(id) {
  const meal = meals.find((item) => item.id === id) || meals[0];
  document.querySelector(".meal-detail-image").style.backgroundImage = `url("${meal.image}")`;
  document.querySelector(".meal-detail-category").textContent = meal.categoryLabel;
  document.querySelector(".meal-detail-title").textContent = meal.name;
  document.querySelector(".meal-detail-desc").textContent = meal.description;
  document.querySelector(".meal-detail-price").textContent = meal.price;
  document.querySelector(".meal-detail-time").textContent = meal.time;
  document.querySelector(".meal-detail-rating").textContent = `★ ${meal.rating}`;

  const ingredients = document.querySelector(".ingredients-list");
  ingredients.innerHTML = "";
  meal.ingredients.forEach((ingredient) => {
    const item = document.createElement("li");
    item.textContent = ingredient;
    ingredients.appendChild(item);
  });

  history.pushState(null, "", `#meal/${meal.id}`);
  showPage("meal");
}

function handleHash() {
  const rawHash = window.location.hash.replace("#", "");
  const [page, id] = rawHash.split("/");

  if (page === "meal" && id) {
    openMeal(id);
    return;
  }

  if (page === "reservation") {
    showReservation();
    return;
  }

  showPage(page || "home");
}

function setFilter(category) {
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === category);
  });
  renderMenu(category);
}

let revealObserver;

function refreshRevealObserver() {
  const revealItems = document.querySelectorAll(".reveal:not(.visible)");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }

  revealItems.forEach((item) => revealObserver.observe(item));
}

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetPage = link.dataset.page;
    if (targetPage === "meal") {
      event.preventDefault();
      openMeal(meals[0].id);
      return;
    }
    showPage(targetPage);
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;
    history.pushState(null, "", "#menu");
    showPage("menu");
    setFilter(category);
  });
});

document.querySelectorAll('a[href="#reservation"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    history.pushState(null, "", "#reservation");
    showReservation();
  });
});

[reservationForm, contactForm].forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = form.querySelector(".form-message");
    message.textContent = "تم استلام طلبك بنجاح. سيتواصل معك فريق نارنج قريباً.";
    form.reset();
  });
});

window.addEventListener("hashchange", handleHash);
window.addEventListener("popstate", handleHash);

renderMeals();
handleHash();
