export type MenuCategory =
    | "Starters"
    | "Main Course"
    | "Fast Food"
    | "Signature"
    | "Beverages"
    | "Desserts";

export type MealTime = "morning" | "lunch" | "evening" | "dinner";

export interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: number;
    category: MenuCategory;
    image: string;
    badge?: string;
    mealTime: MealTime[];
    isTopItem?: boolean;
}

const descriptions = [
    "Seasonal ingredients, secret spices.",
    "Slow-roasted with artisanal herbs.",
    "Organic produce, world-class technique.",
    "A signature Petuk creation.",
    "Harmonious balance of bold flavors.",
];

// Verified high-quality food photography IDs
const images = {
    Starters: [
        "https://images.unsplash.com/photo-1541529086526-db283c563270", // Appetizer
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c", // Salad
        "https://images.unsplash.com/photo-1559339352-11d035aa65de", // Soup
    ],
    "Main Course": [
        "https://images.unsplash.com/photo-1544025162-d76694265947", // Steak
        "https://images.unsplash.com/photo-1560717789-0ac7c58ac90a", // Pasta
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38", // Main
    ],
    "Fast Food": [
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd", // Burger
        "https://images.unsplash.com/photo-1513104890138-7c749659a591", // Pizza
        "https://images.unsplash.com/photo-1534422298391-e4f8c170db0f", // Tacos
    ],
    Signature: [
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1", // Signature dish
        "https://images.unsplash.com/photo-1567620832903-9fc6debc209f", // Gourmet
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836", // Platter
        "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b", // Fine dining
    ],
    Beverages: [
        "https://images.unsplash.com/photo-1544145945-f904253d0c71", // Cocktail
        "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd", // Coffee
    ],
    Desserts: [
        "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e", // Cake
        "https://images.unsplash.com/photo-1488477181946-6428a0291777", // Pastry
    ],
};

const categories: MenuCategory[] = [
    "Starters",
    "Main Course",
    "Fast Food",
    "Signature",
    "Beverages",
    "Desserts",
];

// Generate 60 items with direct Unsplash access
export const menuItems: MenuItem[] = Array.from({ length: 60 }).map((_, i) => {
    const category = categories[i % categories.length];
    const catImages = images[category];
    const baseUrl = catImages[i % catImages.length];

    // Very standard Unsplash query for compatibility
    const image = `${baseUrl}?q=80&w=800&auto=format&fit=crop`;

    return {
        id: i + 1,
        name: `${category} Delight #${i + 1}`,
        description: descriptions[i % descriptions.length],
        price: parseFloat((15 + (i % 20) + (i % 5) * 0.5).toFixed(2)),
        category,
        image,
        badge: i % 10 === 0 ? "Signature" : undefined,
        mealTime: i % 4 === 0 ? ["morning", "lunch"] : i % 3 === 0 ? ["lunch", "evening"] : ["evening", "dinner"],
        isTopItem: i < 8,
    };
});

export const menuCategories = categories;
