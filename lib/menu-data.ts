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
        "https://images.unsplash.com/photo-1626074353765-517a681e40be", // Fine dining appetizer
        "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d", // Gourmet salad
        "https://images.unsplash.com/photo-1559339352-11d035aa65de", // Soup (High quality)
    ],
    "Main Course": [
        "https://images.unsplash.com/photo-1544025162-d76694265947", // Royal Steak
        "https://images.unsplash.com/photo-1551183053-bf91a1d81141", // Artisan Pasta
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836", // Signature Platter
    ],
    "Fast Food": [
        "https://images.unsplash.com/photo-1594007654729-407eedc4be65", // Artisan Pizza
        "https://images.unsplash.com/photo-1561043433-aaf687c4cf04", // Gourmet Burger
        "https://images.unsplash.com/photo-1550547660-d9450f859349", // Luxury Burger
    ],
    Signature: [
        "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b", // Fine Dining
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187", // Chef Special
        "https://images.unsplash.com/photo-1559339352-11d035aa65de", // Gourmet Soup
        "https://images.unsplash.com/photo-1467003909585-2f8a72700288", // Gourmet Plating
        "https://images.unsplash.com/photo-1544025162-d76694265947", // Royal Steak
        "https://images.unsplash.com/photo-1551183053-bf91a1d81141", // Artisan Pasta
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0", // French Dining
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836", // Signature Platter
        "https://images.unsplash.com/photo-1504639725590-34d0984388bd", // Roasted Duck
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd", // Gourmet Bowl
        "https://images.unsplash.com/photo-1555244162-803834f70033", // Small Plates
        "https://images.unsplash.com/photo-1546241072-48010ad2862c", // Luxury Seafood
        "https://images.unsplash.com/photo-1550966841-3ee7adac1af8", // Luxury Setting
    ],
    Beverages: [
        "https://images.unsplash.com/photo-1551024709-8f23befc6f87", // Luxury Cocktails
        "https://images.unsplash.com/photo-1556679343-c7306c1976bc", // Premium Drinks
    ],
    Desserts: [
        "https://images.unsplash.com/photo-1551024506-0bccd828d307", // Luxury Cake
        "https://images.unsplash.com/photo-1567171466295-4afa63d45416", // Gourmet Sweet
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
