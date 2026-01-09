import { drizzle } from "drizzle-orm/mysql2";
import { products } from "./drizzle/schema.ts";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const sampleProducts = [
  // Zioła
  // Zioła
  {
    name: "Zielona Herbata Detox",
    description: "Naturalna zielona herbata z dodatkami ziół oczyszczających. Wspomaga metabolizm i oczyszczanie organizmu.",
    category: "zioła",
    price: "45.00",
    image: "/images/herbs-collection.png",
    rating: "4.8",
    reviews: 24,
  },
  {
    name: "Mieszanka Ziół Odporności",
    description: "Tradycyjna mieszanka ziół wspierająca naturalną odporność organizmu. Zawiera echinacea, szałwię i imbir.",
    category: "zioła",
    price: "40.00",
    image: "/images/herbs-collection.png",
    rating: "4.6",
    reviews: 15,
  },
  {
    name: "Herbata Uspokajająca",
    description: "Mieszanka ziół uspokajających z rumiankiem, melisą i lawendą. Idealna na wieczór.",
    category: "zioła",
    price: "38.00",
    image: "/images/herbs-collection.png",
    rating: "4.9",
    reviews: 32,
  },
  {
    name: "Korzenie Energetyczne",
    description: "Zestaw korzeni i kory wspierających energię i witalność. Zawiera kurkumę, imbir i cynamon.",
    category: "zioła",
    price: "52.00",
    image: "/images/herbs-collection.png",
    rating: "4.7",
    reviews: 19,
  },

  // Kosmetyka
  {
    name: "Balsam Ziołowy",
    description: "Organiczny balsam z naturalnymi olejkami i woskami. Doskonały do pielęgnacji skóry.",
    category: "kosmetyka",
    price: "65.00",
    image: "/images/products-hero.png",
    rating: "4.9",
    reviews: 31,
  },
  {
    name: "Krem do Twarzy",
    description: "Naturalny krem do twarzy z ekstraktami roślin. Nawilża i regeneruje skórę.",
    category: "kosmetyka",
    price: "75.00",
    image: "/images/hero-banner.png",
    rating: "4.9",
    reviews: 42,
  },
  {
    name: "Olej Aromaterapii",
    description: "Czysty olej do aromaterapii i masażu. Zawiera mieszankę olejków eterycznych.",
    category: "kosmetyka",
    price: "85.00",
    image: "/images/herbs-collection.png",
    rating: "5.0",
    reviews: 28,
  },
  {
    name: "Serum Regenerujące",
    description: "Intensywne serum z witaminami i antyoksydantami. Regeneruje i odmładza skórę.",
    category: "kosmetyka",
    price: "95.00",
    image: "/images/products-hero.png",
    rating: "4.8",
    reviews: 26,
  },
  {
    name: "Maseczka Oczyszczająca",
    description: "Naturalna maseczka z glinką i ekstraktami ziół. Oczyszcza pory i detoksykuje.",
    category: "kosmetyka",
    price: "55.00",
    image: "/images/hero-banner.png",
    rating: "4.7",
    reviews: 20,
  },

  // Suplementy
  {
    name: "Suplement Energii",
    description: "Mieszanka ziół wspomagająca energię i witalność. Zawiera guaranę i żeń-szeń.",
    category: "suplementy",
    price: "55.00",
    image: "/images/fitness-wellness.png",
    rating: "4.7",
    reviews: 18,
  },
  {
    name: "Kompleks Witamin",
    description: "Naturalny kompleks witamin i minerałów wspierający zdrowie. Wzmacnia odporność.",
    category: "suplementy",
    price: "68.00",
    image: "/images/fitness-wellness.png",
    rating: "4.8",
    reviews: 35,
  },
  {
    name: "Suplement Snu",
    description: "Naturalny suplement wspierający zdrowy sen. Zawiera melisę, walerianę i passiflora.",
    category: "suplementy",
    price: "62.00",
    image: "/images/fitness-wellness.png",
    rating: "4.9",
    reviews: 41,
  },
  {
    name: "Suplement Detoxu",
    description: "Wspomaga naturalne oczyszczanie organizmu. Zawiera mlecz, ostrożeń i artichoke.",
    category: "suplementy",
    price: "72.00",
    image: "/images/fitness-wellness.png",
    rating: "4.6",
    reviews: 22,
  },
];

async function seedProducts() {
  try {
    const connection = await mysql.createConnection(process.env.DATABASE_URL);
    const db = drizzle(connection);

    console.log("🌱 Seeding products...");

    for (const product of sampleProducts) {
      await db.insert(products).values(product);
    }

    console.log(`✅ Successfully seeded ${sampleProducts.length} products!`);
    await connection.end();
  } catch (error) {
    console.error("❌ Error seeding products:", error);
    process.exit(1);
  }
}

seedProducts();
