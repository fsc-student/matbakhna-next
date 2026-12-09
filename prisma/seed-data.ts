// Fictional demo data for مطبخنا (same people and recipes as the earlier parts).

export const users = [
  { id: "user_sara", name: "سارة", email: "sara@example.com", role: "ADMIN" as const },
  { id: "user_omar", name: "عمر", email: "omar@example.com", role: "USER" as const },
  { id: "user_layla", name: "ليلى", email: "layla@example.com", role: "USER" as const },
  { id: "user_yousef", name: "يوسف", email: "yousef@example.com", role: "USER" as const },
  { id: "user_hala", name: "هالة", email: "hala@example.com", role: "USER" as const },
];

export const categories = [
  { id: 1, name: "مقبلات", nameEn: "Starters", slug: "starters" },
  { id: 2, name: "أطباق رئيسية", nameEn: "Mains", slug: "mains" },
  { id: 3, name: "حلويات", nameEn: "Desserts", slug: "desserts" },
];

export const recipes = [
  { id: 1, title: "حمّص", titleEn: "Hummus", categoryId: 1, authorId: "user_sara", minutes: 20, servings: 4,
    ingredients: ["حمّص حب مسلوق", "طحينة", "ليمون", "ثوم", "ملح"],
    ingredientsEn: ["Boiled chickpeas", "Tahini", "Lemon", "Garlic", "Salt"],
    steps: ["اطحنوا الحمّص", "زيدوا الطحينة والليمون والثوم", "زيّنوا بزيت الزيتون"],
    stepsEn: ["Blend the chickpeas", "Add the tahini, lemon and garlic", "Finish with olive oil"] },
  { id: 2, title: "فتّوش", titleEn: "Fattoush", categoryId: 1, authorId: "user_layla", minutes: 15, servings: 4,
    ingredients: ["خس", "بندورة", "خيار", "خبز محمّص", "دبس رمّان"],
    ingredientsEn: ["Lettuce", "Tomatoes", "Cucumber", "Toasted bread", "Pomegranate molasses"],
    steps: ["قطّعوا الخضرة", "حمّصوا الخبز", "اخلطوا مع الصلصة"],
    stepsEn: ["Chop the vegetables", "Toast the bread", "Toss with the dressing"] },
  { id: 3, title: "كبّة", titleEn: "Kibbeh", categoryId: 2, authorId: "user_omar", minutes: 60, servings: 6,
    ingredients: ["برغل", "لحمة مفرومة", "بصل", "صنوبر", "بهارات"],
    ingredientsEn: ["Bulgur", "Minced meat", "Onion", "Pine nuts", "Spices"],
    steps: ["حضّروا العجينة", "حضّروا الحشوة", "شكّلوا واقلوا أو اخبزوا"],
    stepsEn: ["Make the dough", "Make the filling", "Shape, then fry or bake"] },
  { id: 4, title: "مقلوبة", titleEn: "Maqluba", categoryId: 2, authorId: "user_sara", minutes: 75, servings: 6,
    ingredients: ["رز", "باذنجان", "دجاج", "بهارات"],
    ingredientsEn: ["Rice", "Eggplant", "Chicken", "Spices"],
    steps: ["اقلوا الباذنجان", "رتّبوا الطبقات", "اطبخوا واقلبوا الطنجرة"],
    stepsEn: ["Fry the eggplant", "Layer everything", "Cook, then flip the pot"] },
  { id: 5, title: "شيش طاووق", titleEn: "Shish Tawook", categoryId: 2, authorId: "user_yousef", minutes: 40, servings: 4,
    ingredients: ["صدر دجاج", "لبن", "ثوم", "ليمون", "بهارات"],
    ingredientsEn: ["Chicken breast", "Yogurt", "Garlic", "Lemon", "Spices"],
    steps: ["تبّلوا الدجاج", "اتركوه ساعة", "اشووه على النار"],
    stepsEn: ["Marinate the chicken", "Leave it for an hour", "Grill it"] },
  { id: 6, title: "كنافة", titleEn: "Knafeh", categoryId: 3, authorId: "user_hala", minutes: 50, servings: 8,
    ingredients: ["عجينة كنافة", "جبنة حلوة", "سمنة", "قطر"],
    ingredientsEn: ["Kataifi dough", "Sweet cheese", "Ghee", "Syrup"],
    steps: ["افردوا العجينة بالسمنة", "زيدوا الجبنة", "اخبزوا وزيدوا القطر"],
    stepsEn: ["Spread the dough with ghee", "Add the cheese", "Bake, then add the syrup"] },
  { id: 7, title: "مهلبية", titleEn: "Muhallabia", categoryId: 3, authorId: null, minutes: 25, servings: 6,
    ingredients: ["حليب", "نشا", "سكر", "ماء ورد"],
    ingredientsEn: ["Milk", "Cornstarch", "Sugar", "Rose water"],
    steps: ["اخلطوا الحليب والنشا والسكر", "حرّكوا على النار", "بردّوها بالبراد"],
    stepsEn: ["Mix the milk, starch and sugar", "Stir over the heat", "Chill in the fridge"] },
  { id: 8, title: "متبّل", titleEn: "Mutabbal", categoryId: 1, authorId: "user_sara", minutes: 30, servings: 4,
    ingredients: ["باذنجان مشوي", "طحينة", "لبن", "ثوم", "ليمون"],
    ingredientsEn: ["Roasted eggplant", "Tahini", "Yogurt", "Garlic", "Lemon"],
    steps: ["اشووا الباذنجان", "قشّروه واهرسوه", "اخلطوه مع الباقي"],
    stepsEn: ["Roast the eggplant", "Peel and mash it", "Mix in the rest"] },
];

// [recipeId, userId, rating, comment, days ago]
export const reviews: [number, string, number, string | null, number][] = [
  [1, "user_omar", 5, "طيب كتير", 80], [1, "user_layla", 4, null, 70], [1, "user_yousef", 5, null, 62],
  [2, "user_sara", 4, null, 55], [2, "user_hala", 3, null, 50],
  [3, "user_sara", 5, null, 45], [3, "user_layla", 4, null, 40], [3, "user_hala", 5, null, 33], [3, "user_yousef", 4, null, 30],
  [4, "user_omar", 5, null, 27], [4, "user_layla", 5, null, 21],
  [5, "user_sara", 3, null, 18], [5, "user_omar", 4, null, 14],
  [6, "user_sara", 5, null, 12], [6, "user_omar", 5, null, 9], [6, "user_layla", 5, null, 6], [6, "user_yousef", 4, null, 4],
  [8, "user_yousef", 3, null, 2],
];
