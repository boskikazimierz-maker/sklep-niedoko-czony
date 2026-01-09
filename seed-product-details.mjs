import { drizzle } from "drizzle-orm/mysql2";
import { productDetails, productIngredients, productReviews } from "./drizzle/schema.ts";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const productDetailsData = [
  {
    productId: 1,
    usage: "Zalecana dawka: 1-2 łyżeczki na szklankę gorącej wody. Parzyć 3-5 minut. Pić 2-3 razy dziennie.",
    benefits: "Wspomaga metabolizm i oczyszczanie organizmu. Bogata w antyoksydanty. Wspomaga naturalną detoksykację.",
    precautions: "Nie zalecane dla kobiet w ciąży i karmiących. Konsultuj z lekarzem w przypadku przyjmowania leków.",
    storageInstructions: "Przechowywać w suchym, chłodnym miejscu, z dala od światła. Zamknąć po użyciu.",
    weight: "50g",
    origin: "Chiny",
    certifications: "Bio, Certyfikat ekologiczny",
  },
  {
    productId: 2,
    usage: "Stosować na czystą skórę, masując delikatnie. Używać rano i wieczorem.",
    benefits: "Intensywnie nawilża i regeneruje skórę. Zmniejsza zmarszczki i poprawia elastyczność. Zawiera naturalne oleje.",
    precautions: "Przed użyciem wykonaj test alergiczny. Unikać kontaktu z oczami.",
    storageInstructions: "Przechowywać w temperaturze pokojowej. Chronić przed bezpośrednim słońcem.",
    weight: "100ml",
    origin: "Polska",
    certifications: "Bio, Dermatologicznie testowany",
  },
  {
    productId: 3,
    usage: "1 kapsułka raz dziennie z posiłkiem. Nie przekraczać zalecanej dawki.",
    benefits: "Wspomaga naturalną energię i witalność. Poprawia wydolność fizyczną. Zmniejsza zmęczenie.",
    precautions: "Nie zalecane dla dzieci poniżej 12 lat. Konsultuj z lekarzem przed użyciem.",
    storageInstructions: "Przechowywać w suchym miejscu, w temperaturze poniżej 25°C.",
    weight: "60 kapsułek",
    origin: "Niemcy",
    certifications: "Bio, Testowany laboratoryjnie",
  },
];

const ingredientsData = [
  {
    productId: 1,
    ingredients: [
      { ingredient: "Zielona herbata", percentage: "100%" },
    ],
  },
  {
    productId: 2,
    ingredients: [
      { ingredient: "Olej z nasion róży", percentage: "30%" },
      { ingredient: "Wosk pszczelny", percentage: "20%" },
      { ingredient: "Ekstrakt z rumianku", percentage: "15%" },
      { ingredient: "Witamina E", percentage: "5%" },
      { ingredient: "Olej kokosowy", percentage: "30%" },
    ],
  },
  {
    productId: 3,
    ingredients: [
      { ingredient: "Guarana", percentage: "25%" },
      { ingredient: "Żeń-szeń", percentage: "20%" },
      { ingredient: "Żeń-szeń syberyjski", percentage: "15%" },
      { ingredient: "Korzeń żynseng", percentage: "15%" },
      { ingredient: "Pozostałe zioła", percentage: "25%" },
    ],
  },
];

const reviewsData = [
  {
    productId: 1,
    userId: 1,
    rating: 5,
    title: "Doskonała jakość!",
    content: "Herbata ma wspaniały smak i zapach. Czuję się bardziej energiczny po jej piciu. Polecam!",
    verified: 1,
  },
  {
    productId: 1,
    userId: 2,
    rating: 4,
    title: "Bardzo dobra herbata",
    content: "Naturalna i bez sztucznych dodatków. Trochę droga, ale warta swojej ceny.",
    verified: 1,
  },
  {
    productId: 2,
    userId: 1,
    rating: 5,
    title: "Skóra wygląda znacznie lepiej",
    content: "Po 2 tygodniach użytkowania moja skóra jest bardziej nawilżona i elastyczna. Brak podrażnień.",
    verified: 1,
  },
  {
    productId: 2,
    userId: 3,
    rating: 5,
    title: "Polecam każdemu!",
    content: "Najlepszy balsam, jaki kiedykolwiek używałem. Naturalny skład i świetne efekty.",
    verified: 1,
  },
  {
    productId: 3,
    userId: 2,
    rating: 4,
    title: "Daje energię",
    content: "Czuję się bardziej energiczny i skoncentrowany. Polecam osobom pracującym umysłowo.",
    verified: 1,
  },
  {
    productId: 3,
    userId: 4,
    rating: 5,
    title: "Fantastyczne!",
    content: "Suplement naprawdę działa. Mam więcej energii do treningu. Będę zamawiać ponownie.",
    verified: 1,
  },
];

async function seedProductData() {
  try {
    const connection = await mysql.createConnection(process.env.DATABASE_URL);
    const db = drizzle(connection);

    console.log("🌱 Seeding product details...");

    // Seed product details
    for (const detail of productDetailsData) {
      await db.insert(productDetails).values(detail);
    }

    console.log("✅ Product details seeded!");

    // Seed ingredients
    console.log("🌱 Seeding ingredients...");
    for (const product of ingredientsData) {
      for (const ing of product.ingredients) {
        await db.insert(productIngredients).values({
          productId: product.productId,
          ingredient: ing.ingredient,
          percentage: ing.percentage,
        });
      }
    }

    console.log("✅ Ingredients seeded!");

    // Seed reviews
    console.log("🌱 Seeding reviews...");
    for (const review of reviewsData) {
      await db.insert(productReviews).values(review);
    }

    console.log("✅ Reviews seeded!");
    console.log("✅ All product data successfully seeded!");

    await connection.end();
  } catch (error) {
    console.error("❌ Error seeding product data:", error);
    process.exit(1);
  }
}

seedProductData();
