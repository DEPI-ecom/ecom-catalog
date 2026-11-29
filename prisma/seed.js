import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * Where product images are served from.
 *  - Default: same-origin path served by the ecom-web nginx container
 *    (files in ecom-web/public/images/products/<slug>.jpg)
 *  - IMAGE_BASE_URL=https://my-bucket.s3.eu-central-1.amazonaws.com/products
 *    switches to S3/CloudFront later without touching this file.
 *  - USE_PLACEHOLDERS=true uses picsum.photos (random photos, no files needed).
 */
const IMAGE_BASE_URL = (process.env.IMAGE_BASE_URL || "/images/products").replace(/\/$/, "");
const USE_PLACEHOLDERS = process.env.USE_PLACEHOLDERS === "true";
const RESET_STOCK = process.env.RESET_STOCK === "true";

const imageFor = (slug) =>
    USE_PLACEHOLDERS
        ? `https://picsum.photos/seed/${slug}/800/800`
        : `${IMAGE_BASE_URL}/${slug}.jpg`;

const categories = [
    { name: "Electronics", slug: "electronics", description: "Electronic devices and accessories" },
    { name: "Clothing", slug: "clothing", description: "Clothes and fashion accessories" },
    { name: "Home and Living", slug: "home-living", description: "Products for your home" },
    { name: "Sports and Outdoors", slug: "sports-outdoors", description: "Gear for training and outdoor adventures" },
    { name: "Books and Stationery", slug: "books-stationery", description: "Notebooks, planners and office essentials" },
    { name: "Beauty and Care", slug: "beauty-care", description: "Personal care and grooming products" }
];

const products = [
    // Electronics
    { name: "Wireless Headphones", slug: "wireless-headphones", description: "Wireless headphones with clear sound and comfortable ear cushions.", price: "1499.99", stock: 25, categorySlug: "electronics" },
    { name: "Smart Watch", slug: "smart-watch", description: "Smart watch with activity tracking and notifications.", price: "2199.00", stock: 15, categorySlug: "electronics" },
    { name: "Bluetooth Speaker", slug: "bluetooth-speaker", description: "Portable Bluetooth speaker for everyday use.", price: "899.50", stock: 30, categorySlug: "electronics" },
    { name: "Mechanical Keyboard", slug: "mechanical-keyboard", description: "Compact mechanical keyboard with tactile switches and backlight.", price: "1299.00", stock: 22, categorySlug: "electronics" },
    { name: "Wireless Mouse", slug: "wireless-mouse", description: "Ergonomic wireless mouse with adjustable DPI.", price: "349.00", stock: 60, categorySlug: "electronics" },
    { name: "Power Bank 20000mAh", slug: "power-bank-20000", description: "High-capacity power bank with fast charging and dual USB ports.", price: "749.99", stock: 40, categorySlug: "electronics" },
    { name: "Webcam 1080p", slug: "webcam-1080p", description: "Full HD webcam with built-in microphone for calls and streaming.", price: "649.00", stock: 28, categorySlug: "electronics" },

    // Clothing
    { name: "Basic T-Shirt", slug: "basic-t-shirt", description: "Comfortable everyday cotton T-shirt.", price: "299.99", stock: 50, categorySlug: "clothing" },
    { name: "Casual Hoodie", slug: "casual-hoodie", description: "A comfortable hoodie for casual wear.", price: "749.00", stock: 20, categorySlug: "clothing" },
    { name: "Slim Fit Jeans", slug: "slim-fit-jeans", description: "Stretch denim jeans with a modern slim fit.", price: "599.00", stock: 35, categorySlug: "clothing" },
    { name: "Running Sneakers", slug: "running-sneakers", description: "Lightweight sneakers with cushioned soles for daily runs.", price: "1199.00", stock: 24, categorySlug: "clothing" },
    { name: "Baseball Cap", slug: "baseball-cap", description: "Adjustable cotton cap with a curved brim.", price: "149.50", stock: 70, categorySlug: "clothing" },

    // Home and Living
    { name: "Desk Lamp", slug: "desk-lamp", description: "Adjustable desk lamp suitable for studying and working.", price: "450.00", stock: 18, categorySlug: "home-living" },
    { name: "Ceramic Coffee Mug Set", slug: "ceramic-mug-set", description: "Set of four ceramic mugs, microwave and dishwasher safe.", price: "275.00", stock: 45, categorySlug: "home-living" },
    { name: "Throw Pillow", slug: "throw-pillow", description: "Soft decorative pillow with removable washable cover.", price: "199.00", stock: 55, categorySlug: "home-living" },
    { name: "Scented Candle", slug: "scented-candle", description: "Hand-poured soy candle with a calming vanilla scent.", price: "159.00", stock: 80, categorySlug: "home-living" },
    { name: "Wall Clock", slug: "wall-clock", description: "Minimalist silent wall clock for any room.", price: "320.00", stock: 26, categorySlug: "home-living" },

    // Sports and Outdoors
    { name: "Yoga Mat", slug: "yoga-mat", description: "Non-slip 6mm yoga mat with carrying strap.", price: "379.00", stock: 40, categorySlug: "sports-outdoors" },
    { name: "Insulated Water Bottle", slug: "insulated-water-bottle", description: "Stainless steel bottle that keeps drinks cold for 24 hours.", price: "249.00", stock: 65, categorySlug: "sports-outdoors" },
    { name: "Adjustable Dumbbell Set", slug: "dumbbell-set", description: "Adjustable dumbbells for home strength training.", price: "1899.00", stock: 12, categorySlug: "sports-outdoors" },
    { name: "Hiking Backpack 30L", slug: "hiking-backpack-30l", description: "Water-resistant 30 liter backpack with padded straps.", price: "899.00", stock: 19, categorySlug: "sports-outdoors" },

    // Books and Stationery
    { name: "Hardcover Notebook", slug: "hardcover-notebook", description: "A5 hardcover notebook with 200 dotted pages.", price: "129.00", stock: 90, categorySlug: "books-stationery" },
    { name: "Gel Pen Pack", slug: "gel-pen-pack", description: "Pack of 12 smooth-writing gel pens in assorted colors.", price: "89.00", stock: 120, categorySlug: "books-stationery" },
    { name: "Weekly Planner", slug: "weekly-planner", description: "Undated weekly planner with goal and habit trackers.", price: "169.00", stock: 48, categorySlug: "books-stationery" },

    // Beauty and Care
    { name: "Face Moisturizer", slug: "face-moisturizer", description: "Lightweight daily moisturizer for all skin types.", price: "219.00", stock: 52, categorySlug: "beauty-care" },
    { name: "Beard Trimmer", slug: "beard-trimmer", description: "Rechargeable trimmer with adjustable length settings.", price: "699.00", stock: 21, categorySlug: "beauty-care" },
    { name: "Hair Dryer", slug: "hair-dryer", description: "Ionic hair dryer with three heat settings and cool shot.", price: "849.00", stock: 17, categorySlug: "beauty-care" }
];

async function main() {
    for (const category of categories) {
        await prisma.category.upsert({
            where: { slug: category.slug },
            update: category,
            create: category
        });
    }

    const categoryRows = await prisma.category.findMany({
        select: { id: true, slug: true }
    });
    const categoryIdBySlug = new Map(categoryRows.map((c) => [c.slug, c.id]));

    for (const product of products) {
        const categoryId = categoryIdBySlug.get(product.categorySlug);
        if (!categoryId) {
            throw new Error(`Unknown category slug "${product.categorySlug}" for product "${product.slug}"`);
        }

        const data = {
            name: product.name,
            description: product.description,
            price: product.price,
            imageUrl: imageFor(product.slug),
            isActive: true,
            categoryId
        };

        await prisma.product.upsert({
            where: { slug: product.slug },
            // Re-running the seed must not wipe stock changed by real orders,
            // unless RESET_STOCK=true is passed explicitly.
            update: RESET_STOCK ? { ...data, stock: product.stock } : data,
            create: { ...data, slug: product.slug, stock: product.stock }
        });
    }

    console.log(
        `Catalog seed completed: ${categories.length} categories, ${products.length} products` +
        ` (images: ${USE_PLACEHOLDERS ? "picsum placeholders" : IMAGE_BASE_URL}).`
    );
}

main()
    .catch((error) => {
        console.error("Catalog seed failed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });