// ================= 1. مكتبة التمارين بالصور =================
const exerciseCatalogData = [
  {
    name: "تبادل دمبل بايسبس (Bicep Curl)",
    muscle: "الذراع (باي وتراي)",
    sets: 3,
    reps: 12,
    weight: 10,
    tip: "ثبّت الكوع بجانب الجسم وارفع الدمبل بتحكم بدون مرجحة.",
    image: "https://uk.gymshark.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2F8urtyqugdt2l%2F4ED45oa0wztUIBA1ojKqKm%2F9891060992faed3798334e89669a0c83%2FPower_Central_Article_Tiles_Bicep.jpg&w=3840&q=85"
  },
  {
    name: "ترايسبس كابل (Tricep Pushdown)",
    muscle: "الذراع (باي وتراي)",
    sets: 3,
    reps: 15,
    weight: 15,
    tip: "افرد الذراع للأسفل مع الحفاظ على ثبات الكوع في مكانه.",
    image: "https://trainingstation.co.uk/cdn/shop/articles/Tricep-pushdown-movement_ddb8dbd8-566d-4f55-99e0-36c35790234a_1224x.png?v=1739005533"
  },
  {
    name: "بلانك ثابت (Forearm Plank)",
    muscle: "البطن والجذع (كور)",
    sets: 3,
    reps: 60,
    weight: 0,
    tip: "اجعل الجسم في خط مستقيم من الرأس للكعبين وشد عضلات البطن.",
    image: "https://static.independent.co.uk/s3fs-public/thumbnails/image/2018/01/24/19/woman-planking.jpg"
  },
  {
    name: "تمرين الضغط (Push-ups)",
    muscle: "الصدر والكتف",
    sets: 4,
    reps: 15,
    weight: 0,
    tip: "انزل بالصدر للأسفل مع استقامة الظهر وادفع للأعلى بقوة.",
    image: "https://images.ctfassets.net/0k812o62ndtw/1CBzJX5xc13JBSRgeLE4ap/f13a111f6b89e67d3a8a176ccb1491bd/SWEAT_Again_210423_Kelsey-03164-1025x683-27c3a53.jpg?w=1024&q=85"
  },
  {
    name: "قفز الركبة العالية (High Knees)",
    muscle: "كارديو ولياقة",
    sets: 4,
    reps: 40,
    weight: 0,
    tip: "ارفع الركبة لمستوى الخصر بالتبادل بسرعة وثبات.",
    image: "https://images.ctfassets.net/0k812o62ndtw/1CBzJX5xc13JBSRgeLE4ap/f13a111f6b89e67d3a8a176ccb1491bd/SWEAT_Again_210423_Kelsey-03164-1025x683-27c3a53.jpg?w=1024&q=85"
  }
];

function renderCatalog(filterMuscle = "الكل") {
  const catalogEl = document.getElementById("exerciseCatalog");
  if (!catalogEl) return;

  const filtered =
    filterMuscle === "الكل"
      ? exerciseCatalogData
      : exerciseCatalogData.filter((item) => item.muscle === filterMuscle);

  catalogEl.innerHTML = filtered
    .map(
      (ex, idx) => `
      <div class="exercise-card">
        <img src="${ex.image}" alt="${ex.name}" />
        <div class="exercise-body">
          <h3>${ex.name}</h3>
          <p><strong>العضلة:</strong> ${ex.muscle}</p>
          <p><strong>المقترح:</strong> ${ex.sets} مجموعات × ${ex.reps} (${ex.weight} كجم)</p>
          <p>${ex.tip}</p>
          <button class="btn-primary" onclick="quickAddExercise(${idx})">+ أضف لسجل التمارين</button>
        </div>
      </div>
    `
    )
    .join("");
}

function filterExercises(muscle) {
  renderCatalog(muscle);
}

function quickAddExercise(index) {
  const ex = exerciseCatalogData[index];
  if (!ex) return;
  workouts.unshift({
    id: Date.now(),
    name: ex.name,
    muscle: ex.muscle,
    sets: ex.sets,
    reps: ex.reps,
    weight: ex.weight,
    date: new Date().toLocaleDateString("ar-EG")
  });
  localStorage.setItem("myWorkouts", JSON.stringify(workouts));
  alert(`تمت إضافة "${ex.name}" إلى سجل التمارين!`);
}

// ================= 2. المؤقت (Timer) =================
let defaultSeconds = 60;
let remainingSeconds = 60;
let timerInterval = null;

function updateTimerDisplay() {
  const display = document.getElementById("timerDisplay");
  if (!display) return;
  const mins = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
  const secs = String(remainingSeconds % 60).padStart(2, "0");
  display.textContent = `${mins}:${secs}`;
}

function setTimer(seconds) {
  pauseTimer();
  defaultSeconds = seconds;
  remainingSeconds = seconds;
  updateTimerDisplay();
}

function startTimer() {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (remainingSeconds > 0) {
      remainingSeconds--;
      updateTimerDisplay();
    } else {
      pauseTimer();
      alert("⏰ انتهى وقت المؤقت!");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  pauseTimer();
  remainingSeconds = defaultSeconds;
  updateTimerDisplay();
}

// ================= 3. التمارين (Workouts) =================
let workouts = JSON.parse(localStorage.getItem("myWorkouts")) || [];

const workoutForm = document.getElementById("workoutForm");
if (workoutForm) {
  workoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newWorkout = {
      id: Date.now(),
      name: document.getElementById("exerciseName").value.trim(),
      muscle: document.getElementById("exerciseMuscle").value,
      sets: document.getElementById("exerciseSets").value,
      reps: document.getElementById("exerciseReps").value,
      weight: document.getElementById("exerciseWeight").value,
      date: new Date().toLocaleDateString("ar-EG")
    };
    workouts.unshift(newWorkout);
    localStorage.setItem("myWorkouts", JSON.stringify(workouts));
    workoutForm.reset();
    document.getElementById("exerciseWeight").value = 0;
    renderWorkouts();
  });
}

function renderWorkouts() {
  const list = document.getElementById("workoutList");
  if (!list) return;

  if (workouts.length === 0) {
    list.innerHTML = `<p class="empty-msg">لا توجد تمارين مسجلة بعد. أضف تمريناً أو اختر من مكتبة التمارين.</p>`;
    return;
  }

  list.innerHTML = workouts
    .map(
      (w) => `
      <div class="list-item">
        <div class="list-item-info">
          <strong>${w.name} (${w.muscle || "عام"})</strong>
          <span>${w.sets} مجموعات × ${w.reps} | الوزن: ${w.weight} كجم (${w.date})</span>
        </div>
        <button class="btn-danger btn-sm" onclick="deleteWorkout(${w.id})">حذف</button>
      </div>
    `
    )
    .join("");
}

function deleteWorkout(id) {
  workouts = workouts.filter((w) => w.id !== id);
  localStorage.setItem("myWorkouts", JSON.stringify(workouts));
  renderWorkouts();
}

function clearWorkouts() {
  if (confirm("هل أنت متأكد من مسح كل سجل التمارين؟")) {
    workouts = [];
    localStorage.setItem("myWorkouts", JSON.stringify(workouts));
    renderWorkouts();
  }
}

// ================= 4. الدايت والأهداف (Diet & Goals) =================
let meals = JSON.parse(localStorage.getItem("myMeals")) || [];
let dietGoals = JSON.parse(localStorage.getItem("myDietGoals")) || {
  calories: 2200,
  protein: 140
};

function saveDietGoals() {
  const calInput = Number(document.getElementById("goalCalories").value);
  const protInput = Number(document.getElementById("goalProtein").value);
  if (calInput > 0) dietGoals.calories = calInput;
  if (protInput > 0) dietGoals.protein = protInput;
  localStorage.setItem("myDietGoals", JSON.stringify(dietGoals));
  renderMeals();
}

function addQuickMeal(name, calories, protein) {
  meals.unshift({
    id: Date.now(),
    name,
    calories,
    protein
  });
  localStorage.setItem("myMeals", JSON.stringify(meals));
  renderMeals();
}

const mealForm = document.getElementById("mealForm");
if (mealForm) {
  mealForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newMeal = {
      id: Date.now(),
      name: document.getElementById("mealName").value.trim(),
      calories: Number(document.getElementById("mealCalories").value),
      protein: Number(document.getElementById("mealProtein").value)
    };
    meals.unshift(newMeal);
    localStorage.setItem("myMeals", JSON.stringify(meals));
    mealForm.reset();
    renderMeals();
  });
}

function renderMeals() {
  const list = document.getElementById("mealList");
  const totalCalEl = document.getElementById("totalCalories");
  const totalProtEl = document.getElementById("totalProtein");
  const calGoalText = document.getElementById("caloriesGoalText");
  const protGoalText = document.getElementById("proteinGoalText");

  const totalCal = meals.reduce((sum, m) => sum + m.calories, 0);
  const totalProt = meals.reduce((sum, m) => sum + m.protein, 0);

  if (totalCalEl) totalCalEl.textContent = totalCal;
  if (totalProtEl) totalProtEl.textContent = totalProt;
  if (calGoalText) calGoalText.textContent = `الهدف: ${dietGoals.calories} سعرة`;
  if (protGoalText) protGoalText.textContent = `الهدف: ${dietGoals.protein} جم`;

  if (!list) return;

  if (meals.length === 0) {
    list.innerHTML = `<p class="empty-msg">لم تسجل وجبات اليوم بعد.</p>`;
    return;
  }

  list.innerHTML = meals
    .map(
      (m) => `
      <div class="list-item">
        <div class="list-item-info">
          <strong>${m.name}</strong>
          <span>${m.calories} سعرة | ${m.protein} جم بروتين</span>
        </div>
        <button class="btn-danger btn-sm" onclick="deleteMeal(${m.id})">حذف</button>
      </div>
    `
    )
    .join("");
}

function deleteMeal(id) {
  meals = meals.filter((m) => m.id !== id);
  localStorage.setItem("myMeals", JSON.stringify(meals));
  renderMeals();
}

function clearMeals() {
  if (confirm("تصفير وجبات اليوم؟")) {
    meals = [];
    localStorage.setItem("myMeals", JSON.stringify(meals));
    renderMeals();
  }
}

// ================= 5. متابعة التطور والوزن (Progress) =================
let progressEntries = JSON.parse(localStorage.getItem("myProgress")) || [];

const progressForm = document.getElementById("progressForm");
if (progressForm) {
  progressForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const entry = {
      id: Date.now(),
      weight: Number(document.getElementById("bodyWeight").value),
      note: document.getElementById("progressNote").value.trim(),
      date: new Date().toLocaleDateString("ar-EG")
    };
    progressEntries.unshift(entry);
    localStorage.setItem("myProgress", JSON.stringify(progressEntries));
    progressForm.reset();
    renderProgress();
  });
}

function renderProgress() {
  const totalWorkoutsEl = document.getElementById("totalWorkoutsCount");
  const latestWeightEl = document.getElementById("latestWeight");
  const listEl = document.getElementById("progressList");

  if (totalWorkoutsEl) totalWorkoutsEl.textContent = workouts.length;
  if (latestWeightEl) {
    latestWeightEl.textContent =
      progressEntries.length > 0 ? `${progressEntries[0].weight} كجم` : "--";
  }

  if (!listEl) return;

  if (progressEntries.length === 0) {
    listEl.innerHTML = `<p class="empty-msg">لا توجد قراءات وزن مسجلة بعد.</p>`;
    return;
  }

  listEl.innerHTML = progressEntries
    .map(
      (p) => `
      <div class="list-item">
        <div class="list-item-info">
          <strong>${p.weight} كجم (${p.date})</strong>
          <span>${p.note}</span>
        </div>
        <button class="btn-danger btn-sm" onclick="deleteProgress(${p.id})">حذف</button>
      </div>
    `
    )
    .join("");
}

function deleteProgress(id) {
  progressEntries = progressEntries.filter((p) => p.id !== id);
  localStorage.setItem("myProgress", JSON.stringify(progressEntries));
  renderProgress();
}

function clearProgress() {
  if (confirm("مسح سجل الأوزان والملاحظات؟")) {
    progressEntries = [];
    localStorage.setItem("myProgress", JSON.stringify(progressEntries));
    renderProgress();
  }
}

// تشغيل الدوال حسب الصفحة المفتوحة
renderCatalog();
renderWorkouts();
renderMeals();
renderProgress();