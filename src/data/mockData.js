import cloudsoftBabyDiapers from "../../assets/Cloudsoft baby diapers.png";
import comfortPlusAdultDiapers from "../../assets/ComfortPlus Adult Diapers.png";
import doveBabyWash from "../../assets/Dove baby wash.png";
import gentleFitBabyDiapers from "../../assets/GentleFit baby diapers.png";
import idSlipAdultDiapers from "../../assets/ID slip Adult diapers.png";
import johnsonsBabyLotion from "../../assets/Johnson's Baby lotion.png";
import maracaBodyWash from "../../assets/maraca body wash.png";
import niveaBodyLotion from "../../assets/Nivea body lotion.png";
import pigeonFeedingBottle from "../../assets/Pigeon feeding bottle.png";
import prevailAdultWipes from "../../assets/prewail Adult wipes.png";
import pureBabyDiapers from "../../assets/PureBaby baby diapers.png";
import softTouchBabyWipes from "../../assets/SoftTouch baby wipes.png";

const productImages = {
  b1: cloudsoftBabyDiapers,
  b2: gentleFitBabyDiapers,
  b3: pureBabyDiapers,
  b4: softTouchBabyWipes,
  b5: johnsonsBabyLotion,
  b6: doveBabyWash,
  b7: pigeonFeedingBottle,
  a1: comfortPlusAdultDiapers,
  a2: idSlipAdultDiapers,
  a3: prevailAdultWipes,
  a7: niveaBodyLotion,
  a8: maracaBodyWash,
};

export const categories = {
  baby: [
    { name: "Baby Diapers", slug: "diapers", emoji: "🧷" },
    { name: "Baby Wipes", slug: "wipes", emoji: "🫧" },
    { name: "Baby Skincare", slug: "skincare", emoji: "🧴" },
    { name: "Feeding Essentials", slug: "feeding", emoji: "🍼" },
  ],
  adult: [
    { name: "Adult Diapers", slug: "diapers", emoji: "📦" },
    { name: "Adult Wipes", slug: "wipes", emoji: "🫧" },
    { name: "Bed Pads", slug: "bed-pads", emoji: "🛏️" },
    { name: "Personal Hygiene", slug: "hygiene", emoji: "🧴" },
  ],
};

export const products = [
  { id: "b1", name: "CloudSoft Baby Diapers", category: "baby", subcategory: "diapers", price: 499, compareAt: 599, variant: "Medium · Pack of 30", emoji: "🧷", stock: 12 },
  { id: "b2", name: "GentleFit Baby Diapers", category: "baby", subcategory: "diapers", price: 699, compareAt: 799, variant: "Large · Pack of 30", emoji: "🧷", stock: 6 },
  { id: "b3", name: "PureBayby Baby Wipes", category: "baby", subcategory: "wipes", price: 199, compareAt: 249, variant: "Fragrance-free · Pack of 80", emoji: "🫧", stock: 24 },
  { id: "b4", name: "SoftTouch Baby Wipes", category: "baby", subcategory: "wipes", price: 149, variant: "Aloe vera · Pack of 60", emoji: "🫧", stock: 0 },
  { id: "b5", name: "Johnson's Baby Lotion", category: "baby", subcategory: "skincare", price: 299, compareAt: 349, variant: "Gentle lotion · 200 ml", emoji: "🧴", stock: 8 },
  { id: "b6", name: "Dove Baby Wash", category: "baby", subcategory: "skincare", price: 269, variant: "Tear-free · 200 ml", emoji: "🛁", stock: 11 },
  { id: "b7", name: "Pigeon Feeding Bottle", category: "baby", subcategory: "feeding", price: 349, variant: "Anti-colic · 250 ml", emoji: "🍼", stock: 10 },
  // { id: "b8", name: "Silicone Feeding Set", category: "baby", subcategory: "feeding", price: 449, variant: "Bowl, spoon & bib", emoji: "🥣", stock: 5 },
  { id: "a1", name: "ComfortPlus Adult Diapers", category: "adult", subcategory: "diapers", price: 699, compareAt: 799, variant: "Large · Pack of 10", emoji: "📦", stock: 14 },
  { id: "a2", name: "Id Slip Adult Diapers", category: "adult", subcategory: "diapers", price: 899, variant: "XL · Pack of 10", emoji: "📦", stock: 4 },
  { id: "a3", name: "Prevail Adult Wipes", category: "adult", subcategory: "wipes", price: 249, variant: "Alcohol-free · Pack of 60", emoji: "🫧", stock: 20 },
  // { id: "a4", name: "DailyEase Cleansing Wipes", category: "adult", subcategory: "wipes", price: 299, compareAt: 329, variant: "Extra-large · Pack of 50", emoji: "🫧", stock: 0 },
  // { id: "a5", name: "DryGuard Bed Pads", category: "adult", subcategory: "bed-pads", price: 349, variant: "Pack of 10", emoji: "🛏️", stock: 16 },
  // { id: "a6", name: "Overnight Bed Protection", category: "adult", subcategory: "bed-pads", price: 499, compareAt: 549, variant: "Pack of 10", emoji: "🛏️", stock: 7 },
  { id: "a7", name: "Nivea Body Lotion", category: "adult", subcategory: "hygiene", price: 399, variant: "pH balanced · 250 ml", emoji: "🧴", stock: 9 },
  { id: "a8", name: "Maraca Body Wash", category: "adult", subcategory: "hygiene", price: 329, variant: "Mild cleanser · 200 ml", emoji: "🌿", stock: 13 },
];

products.forEach((product) => {
  product.image = productImages[product.id];
});

export const trust = [
  { icon: "ShieldCheck", title: "Two-Way Verification", description: "Caregiver and household checks" },
  { icon: "HeartHandshake", title: "Caregiver Support", description: "Feedback and grievance assistance" },
  { icon: "PackageCheck", title: "Quality-Focused Products", description: "Curated hygiene essentials" },
  { icon: "Headset", title: "Customer Assistance", description: "Help with orders and bookings" },
];

export const processes = {
  care: [["ClipboardList", "Tell Us Your Needs", "Choose nanny or elderly care and share your requirements."], ["ShieldCheck", "Complete Verification", "Our operations team reviews required household and caregiver checks."], ["Users", "Get Matched", "Suitable and available caregivers are proposed."], ["HeartHandshake", "Confirm & Receive Care", "Confirm the placement, then access attendance and support."]],
  shop: [["Search", "Explore Essentials", "Browse baby and adult care products."], ["ShoppingCart", "Add to Cart", "Choose variants and quantities."], ["CreditCard", "Checkout", "Sign in and confirm delivery and payment details."], ["PackageCheck", "Track Your Order", "Follow your order status."]],
};
