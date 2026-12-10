(() => {
  "use strict";

  // --- Toast Helper ---
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  // --- Mobile Navigation ---
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileDrawer.hidden = expanded;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  // --- Class Schedule Data & Rendering ---
  const scheduleData = [
    { id: "mon-1", day: "Mon", time: "06:30 AM", duration: "45 min", title: "Metabolic Ignite HIIT", coach: "Devon Reyes", category: "Conditioning", level: "All Levels", spots: 5 },
    { id: "mon-2", day: "Mon", time: "12:15 PM", duration: "50 min", title: "Foundational Barbell Strength", coach: "Maya Kapoor", category: "Strength", level: "Beginner–Int", spots: 4 },
    { id: "mon-3", day: "Mon", time: "06:00 PM", duration: "55 min", title: "Upper Body Hypertrophy", coach: "Maya Kapoor", category: "Strength", level: "Intermediate", spots: 3 },
    { id: "mon-4", day: "Mon", time: "07:15 PM", duration: "45 min", title: "Athletic Mobility & Decompress", coach: "Sofia Lin", category: "Recovery", level: "All Levels", spots: 8 },

    { id: "tue-1", day: "Tue", time: "07:00 AM", duration: "50 min", title: "Kettlebell & Core Engine", coach: "Devon Reyes", category: "Strength", level: "All Levels", spots: 6 },
    { id: "tue-2", day: "Tue", time: "05:30 PM", duration: "45 min", title: "Turf Sleds & Conditioning", coach: "Devon Reyes", category: "Conditioning", level: "Int–Adv", spots: 4 },
    { id: "tue-3", day: "Tue", time: "06:45 PM", duration: "50 min", title: "Vinyasa Flow & Breathwork", coach: "Sofia Lin", category: "Recovery", level: "All Levels", spots: 7 },

    { id: "wed-1", day: "Wed", time: "06:30 AM", duration: "55 min", title: "Lower Body Power & Glutes", coach: "Maya Kapoor", category: "Strength", level: "All Levels", spots: 3 },
    { id: "wed-2", day: "Wed", time: "12:15 PM", duration: "40 min", title: "Express Row & Ski Conditioning", coach: "Devon Reyes", category: "Conditioning", level: "All Levels", spots: 9 },
    { id: "wed-3", day: "Wed", time: "06:30 PM", duration: "50 min", title: "Joint Longevity & Spine Reset", coach: "Sofia Lin", category: "Recovery", level: "All Levels", spots: 6 },

    { id: "thu-1", day: "Thu", time: "07:00 AM", duration: "45 min", title: "Full-Body Athletic Circuit", coach: "Devon Reyes", category: "Conditioning", level: "All Levels", spots: 5 },
    { id: "thu-2", day: "Thu", time: "05:45 PM", duration: "55 min", title: "Deadlift & Posterior Chain", coach: "Maya Kapoor", category: "Strength", level: "Intermediate", spots: 4 },
    { id: "thu-3", day: "Thu", time: "07:00 PM", duration: "45 min", title: "Deep Stretch & Cold Contrast Prep", coach: "Sofia Lin", category: "Recovery", level: "All Levels", spots: 10 },

    { id: "fri-1", day: "Fri", time: "06:30 AM", duration: "50 min", title: "Total Body Strength Lab", coach: "Maya Kapoor", category: "Strength", level: "All Levels", spots: 4 },
    { id: "fri-2", day: "Fri", time: "05:15 PM", duration: "45 min", title: "Friday Burnout Conditioning", coach: "Devon Reyes", category: "Conditioning", level: "All Levels", spots: 6 },

    { id: "sat-1", day: "Sat", time: "08:30 AM", duration: "60 min", title: "Weekend Team Turf Challenge", coach: "Devon Reyes", category: "Conditioning", level: "All Levels", spots: 5 },
    { id: "sat-2", day: "Sat", time: "10:00 AM", duration: "60 min", title: "Barbell Club Technique", coach: "Maya Kapoor", category: "Strength", level: "All Levels", spots: 3 },
    { id: "sat-3", day: "Sat", time: "11:30 AM", duration: "50 min", title: "Restorative Mobility Flow", coach: "Sofia Lin", category: "Recovery", level: "All Levels", spots: 8 },

    { id: "sun-1", day: "Sun", time: "09:30 AM", duration: "55 min", title: "Sunday Slow Strength", coach: "Maya Kapoor", category: "Strength", level: "All Levels", spots: 7 },
    { id: "sun-2", day: "Sun", time: "11:00 AM", duration: "60 min", title: "Recovery Yoga & Guided Breath", coach: "Sofia Lin", category: "Recovery", level: "All Levels", spots: 9 }
  ];

  const scheduleList = document.getElementById("scheduleList");
  const dayTabs = document.querySelectorAll(".day-tab");
  const filterPills = document.querySelectorAll(".filter-pill");
  const reservedIds = new Set();

  let activeDay = "Mon";
  let activeCategory = "All";

  function renderSchedule() {
    if (!scheduleList) return;
    const filtered = scheduleData.filter((item) => {
      const dayMatch = item.day === activeDay;
      const catMatch = activeCategory === "All" || item.category === activeCategory;
      return dayMatch && catMatch;
    });

    if (filtered.length === 0) {
      scheduleList.innerHTML = `<div class="schedule-empty">No ${activeCategory.toLowerCase()} classes scheduled for ${activeDay}. Try another filter or day.</div>`;
      return;
    }

    scheduleList.innerHTML = filtered
      .map((item) => {
        const isReserved = reservedIds.has(item.id);
        const remaining = isReserved ? Math.max(0, item.spots - 1) : item.spots;
        return `
          <div class="class-row">
            <div class="class-time">
              <strong>${item.time}</strong>
              <span>${item.duration} · ${remaining} spots left</span>
            </div>
            <div class="class-info">
              <h3>${item.title}</h3>
              <p>Coach: ${item.coach} · ${item.level}</p>
            </div>
            <span class="class-badge">${item.category}</span>
            <button
              type="button"
              class="reserve-btn ${isReserved ? "reserved" : ""}"
              data-id="${item.id}"
              data-title="${item.title}"
            >
              ${isReserved ? "Spot Reserved ✓" : "Reserve Spot"}
            </button>
          </div>
        `;
      })
      .join("");
  }

  dayTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      dayTabs.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      activeDay = tab.dataset.day || "Mon";
      renderSchedule();
    });
  });

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((btn) => btn.classList.remove("active"));
      pill.classList.add("active");
      activeCategory = pill.dataset.cat || "All";
      renderSchedule();
    });
  });

  if (scheduleList) {
    scheduleList.addEventListener("click", (event) => {
      const btn = event.target.closest(".reserve-btn");
      if (!btn) return;
      const id = btn.dataset.id;
      const title = btn.dataset.title;
      if (!id) return;

      if (reservedIds.has(id)) {
        reservedIds.delete(id);
        showToast(`Cancelled reservation for ${title}.`);
      } else {
        reservedIds.add(id);
        showToast(`Spot reserved for ${title} (${activeDay})!`);
      }
      renderSchedule();
    });
    renderSchedule();
  }

  // --- Interactive BMI, Calorie & Protein Calculator ---
  const healthCalcForm = document.getElementById("healthCalcForm");
  const unitBtns = document.querySelectorAll(".unit-btn");
  const heightLabel = document.getElementById("heightLabel");
  const weightLabel = document.getElementById("weightLabel");
  const calcAge = document.getElementById("calcAge");
  const calcSex = document.getElementById("calcSex");
  const calcHeight = document.getElementById("calcHeight");
  const calcWeight = document.getElementById("calcWeight");
  const calcActivity = document.getElementById("calcActivity");
  const calcGoal = document.getElementById("calcGoal");
  const resBmi = document.getElementById("resBmi");
  const resBmiCat = document.getElementById("resBmiCat");
  const resCalories = document.getElementById("resCalories");
  const resProtein = document.getElementById("resProtein");

  let unitMode = "metric";

  function classifyBmi(bmi) {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Healthy Range";
    if (bmi < 30) return "Overweight";
    return "High Risk Range";
  }

  function computeHealthTargets() {
    if (!calcAge || !calcHeight || !calcWeight || !calcActivity || !calcGoal || !calcSex) return;
    const age = Number(calcAge.value);
    let heightCm = Number(calcHeight.value);
    let weightKg = Number(calcWeight.value);
    const activity = Number(calcActivity.value);
    const sex = calcSex.value;
    const goal = calcGoal.value;

    if (unitMode === "imperial") {
      heightCm = heightCm * 2.54;
      weightKg = weightKg * 0.45359237;
    }

    if (!Number.isFinite(age) || !Number.isFinite(heightCm) || !Number.isFinite(weightKg) || heightCm <= 0 || weightKg <= 0) {
      return;
    }

    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);

    // Mifflin-St Jeor BMR
    const sexOffset = sex === "male" ? 5 : -161;
    const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + sexOffset;
    let tdee = bmr * activity;

    if (goal === "loss") tdee -= 400;
    if (goal === "gain") tdee += 300;
    const calories = Math.max(1200, Math.round(tdee / 10) * 10);

    // Protein target (~1.8g - 2.1g per kg depending on goal)
    const proteinMultiplier = goal === "maintain" ? 1.8 : 2.0;
    const protein = Math.round(weightKg * proteinMultiplier);

    if (resBmi) resBmi.textContent = bmi.toFixed(1);
    if (resBmiCat) resBmiCat.textContent = classifyBmi(bmi);
    if (resCalories) resCalories.textContent = calories.toLocaleString();
    if (resProtein) resProtein.textContent = `${protein}g`;
  }

  unitBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextUnit = btn.dataset.unit;
      if (!nextUnit || nextUnit === unitMode) return;

      unitBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      unitMode = nextUnit;

      if (unitMode === "imperial") {
        if (heightLabel) heightLabel.textContent = "Height (inches)";
        if (weightLabel) weightLabel.textContent = "Weight (lbs)";
        if (calcHeight) {
          calcHeight.min = "48";
          calcHeight.max = "96";
          calcHeight.value = String(Math.round(Number(calcHeight.value) / 2.54));
        }
        if (calcWeight) {
          calcWeight.min = "80";
          calcWeight.max = "500";
          calcWeight.value = String(Math.round(Number(calcWeight.value) * 2.20462));
        }
      } else {
        if (heightLabel) heightLabel.textContent = "Height (cm)";
        if (weightLabel) weightLabel.textContent = "Weight (kg)";
        if (calcHeight) {
          calcHeight.min = "100";
          calcHeight.max = "240";
          calcHeight.value = String(Math.round(Number(calcHeight.value) * 2.54));
        }
        if (calcWeight) {
          calcWeight.min = "35";
          calcWeight.max = "250";
          calcWeight.value = String(Math.round(Number(calcWeight.value) / 2.20462));
        }
      }
      computeHealthTargets();
    });
  });

  if (healthCalcForm) {
    healthCalcForm.addEventListener("submit", (event) => {
      event.preventDefault();
      computeHealthTargets();
      showToast("Updated your BMI, calorie, and protein targets.");
    });

    healthCalcForm.querySelectorAll("input, select").forEach((el) => {
      el.addEventListener("change", computeHealthTargets);
    });
    computeHealthTargets();
  }

  // --- Billing Cycle Toggle ---
  const billBtns = document.querySelectorAll(".bill-btn");
  const planAmounts = document.querySelectorAll(".plan-price .amount");

  billBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cycle = btn.dataset.billing;
      if (!cycle) return;
      billBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      planAmounts.forEach((amountEl) => {
        const val = cycle === "annual" ? amountEl.dataset.annual : amountEl.dataset.monthly;
        if (val) amountEl.textContent = val;
      });
    });
  });

  // --- Plan & Coach Quick Selectors ---
  const memberPlan = document.getElementById("memberPlan");
  const memberGoal = document.getElementById("memberGoal");

  document.querySelectorAll(".select-plan").forEach((link) => {
    link.addEventListener("click", () => {
      const plan = link.dataset.plan;
      if (memberPlan && plan) {
        memberPlan.value = plan;
        showToast(`Selected ${plan} for your free 7-day trial.`);
      }
    });
  });

  document.querySelectorAll(".coach-book").forEach((link) => {
    link.addEventListener("click", () => {
      const coach = link.dataset.coach;
      if (memberPlan) memberPlan.value = "1-on-1 Intro Session";
      if (memberGoal && coach) {
        memberGoal.value = `Intro coaching session with ${coach}`;
      }
      if (coach) showToast(`Pre-filled intro session request with ${coach}.`);
    });
  });

  // --- FAQ Accordion ---
  const faqButtons = document.querySelectorAll(".faq-q");
  faqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      const answer = btn.nextElementSibling;
      btn.setAttribute("aria-expanded", String(!isOpen));
      if (answer) answer.hidden = isOpen;
    });
  });

  // --- Trial Registration Form ---
  const trialForm = document.getElementById("trialForm");
  const formFeedback = document.getElementById("formFeedback");

  if (trialForm && formFeedback) {
    trialForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("memberName");
      const emailInput = document.getElementById("memberEmail");

      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const plan = memberPlan ? memberPlan.value : "All-Access Wellness";

      if (name.length < 2) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "Please enter your full name so we can prepare your pass.";
        formFeedback.hidden = false;
        nameInput?.focus();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "Please enter a valid email address to receive your pass.";
        formFeedback.hidden = false;
        emailInput?.focus();
        return;
      }

      formFeedback.className = "form-feedback success";
      formFeedback.textContent = `Welcome to Healthy Gym, ${name}! Your 7-day ${plan} pass has been registered for ${email}. Show this confirmation at our front desk anytime from 5:00 AM.`;
      formFeedback.hidden = false;
      showToast("Free 7-day pass activated!");
      trialForm.reset();
    });
  }

  // --- Footer Year ---
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
