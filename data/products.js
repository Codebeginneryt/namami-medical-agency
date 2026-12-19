/**
 * Product gallery — add / edit products here (developer-managed, no admin UI).
 * Images live in /public/products/{folder}/
 *
 * To add a product:
 * 1. Put optimized .webp in public/products/<folder>/
 * 2. Append an entry below with image + thumb paths
 */

import { imageBlur } from "./image-blur";


const meta = [
  { id: "products-01", name: "Tedibar", category: "Baby Care", composition: "Soap-free bathing bar & gentle baby body wash", type: "other", featured: true },
  { id: "products-02", name: "OFLAPOON-OZ", category: "Antibiotic", composition: "Ofloxacin & Ornidazole", type: "tablet", featured: false },
  { id: "products-03", name: "ALDIGESIC-SP", category: "Pain Relief", composition: "Aceclofenac, Paracetamol & Serratiopeptidase", type: "tablet", featured: true },
  { id: "products-04", name: "Dermacin-5", category: "Dermatology", composition: "Clotrimazole, Gentamicin, Tolnaftate, Iodochlorhydroxyquinoline & Clobetasol", type: "cream", featured: false },
  { id: "products-05", name: "BETNESOL", category: "Corticosteroid", composition: "Betamethasone Sodium Phosphate Injection IP", type: "injection", featured: false },
  { id: "products-06", name: "ORRO-D3", category: "Vitamin D", composition: "Cholecalciferol 60000 IU Soft Gelatin Capsules", type: "tablet", featured: true },
  { id: "products-07", name: "SUMO Pain Oil", category: "Pain Relief", composition: "Topical pain relief oil", type: "other", featured: false },
  { id: "products-08", name: "FIXIMAC-200", category: "Antibiotic", composition: "Cefixime Dispersible Tablets I.P. 200 mg", type: "tablet", featured: false },
  { id: "products-09", name: "HISTAC", category: "Gastrointestinal", composition: "Ranitidine Oral Solution IP 75 mg/5 ml", type: "syrup", featured: false },
  { id: "products-10", name: "Acekay-MR", category: "Pain Relief", composition: "Aceclofenac, Paracetamol & Chlorzoxazone", type: "tablet", featured: true },
  { id: "products-11", name: "ITROMAC-200", category: "Antifungal", composition: "Itraconazole Capsules 200 mg", type: "tablet", featured: false },
  { id: "products-12", name: "Clear Skin Face Wash", category: "Skin Care", composition: "Papaya, Vitamin E / Neem & Aloe Vera", type: "other", featured: false },
  { id: "products-13", name: "Rabilite-DSR", category: "Gastrointestinal", composition: "Rabeprazole Sodium & Domperidone SR", type: "tablet", featured: true },
  { id: "products-14", name: "Clindakem A", category: "Acne Care", composition: "Clindamycin Phosphate & Adapalene Gel", type: "cream", featured: true },
  { id: "products-15", name: "KEMLACTIN", category: "Appetite Stimulant", composition: "Cyproheptadine Hydrochloride & Tricholine Citrate", type: "syrup", featured: false },
  { id: "products-16", name: "ALKATRUE", category: "Urinary Alkalizer", composition: "Disodium Hydrogen Citrate", type: "syrup", featured: false },
  { id: "products-17", name: "Quard+KT DERM", category: "Dermatology", composition: "Ketoconazole, Clobetasol, Gentamicin & more", type: "cream", featured: true },
  { id: "products-18", name: "TOREX Oxy", category: "Nasal Care", composition: "Oxymetazoline Hydrochloride Nasal Solution", type: "other", featured: false },
  { id: "products-19", name: "TOPIBACT", category: "Antibiotic", composition: "Mupirocin Ointment I.P.", type: "cream", featured: false },
  { id: "products-20", name: "ELECTRAL", category: "ORS / Electrolytes", composition: "Oral Rehydration Salts I.P. (WHO formula)", type: "other", featured: true },
  { id: "products-21", name: "PERMETRON", category: "Anti-parasitic", composition: "Permethrin Lotion 5% w/v", type: "other", featured: false },
  { id: "products-22", name: "AMIJECT 250 NOVO", category: "Antibiotic", composition: "Amikacin Sulphate Injection IP 250 mg/2ml", type: "injection", featured: false },
  { id: "products-23", name: "WINLIN DEC-50", category: "Hormonal", composition: "Nandrolone Decanoate Injection 50 mg", type: "injection", featured: false },
  { id: "products-24", name: "Montor-LC", category: "Anti-allergic", composition: "Montelukast Sodium & Levocetirizine", type: "tablet", featured: true },
  { id: "products-25", name: "ALFLOX 400", category: "Antibiotic", composition: "Norfloxacin Tablets IP 400 mg", type: "tablet", featured: false },
  { id: "products-26", name: "CEFTORQUE 1", category: "Antibiotic", composition: "Ceftriaxone Injection IP 1 g", type: "injection", featured: false },
  { id: "products-27", name: "Domeron", category: "Gastrointestinal", composition: "Domperidone Suspension I.P.", type: "syrup", featured: false },
  { id: "products-28", name: "AMIJECT 500 NOVO", category: "Antibiotic", composition: "Amikacin Sulphate Injection IP 500 mg/2ml", type: "injection", featured: false },
  { id: "products-29", name: "Purolactin", category: "Appetite Stimulant", composition: "Cyproheptadine HCl, Tricholine Citrate & Sorbitol", type: "syrup", featured: false },
  { id: "products-30", name: "MEROTORQUE 1", category: "Antibiotic", composition: "Meropenem Injection IP 1 g", type: "injection", featured: false },
  { id: "products-31", name: "BECTODINE", category: "Antiseptic", composition: "Povidone-Iodine Ointment USP 5% w/w", type: "cream", featured: false },
  { id: "products-32", name: "Cetaphil Baby Mild Bar", category: "Baby Care", composition: "Shea butter, Olive & Avocado oil", type: "other", featured: true },
  { id: "products-33", name: "TORCAL B12", category: "Nutritional Supplement", composition: "Calcium with Vitamin D3 and B12", type: "syrup", featured: false },
  { id: "products-34", name: "ITROMAC-100", category: "Antifungal", composition: "Itraconazole Capsules I.P. 100 mg", type: "tablet", featured: false },
  { id: "products-35", name: "ZUKAMIN Cold Drops", category: "Cold & Cough", composition: "Phenylephrine HCl & Chlorpheniramine Maleate", type: "syrup", featured: false },
  { id: "products-36", name: "AMIJECT 100 NOVO", category: "Antibiotic", composition: "Amikacin Sulphate Injection IP 100 mg/2ml", type: "injection", featured: false },
  { id: "products-37", name: "Quitiderm", category: "Dermatology", composition: "Beclomethasone, Clotrimazole & Neomycin", type: "cream", featured: false },
  { id: "products-38", name: "Cetaphil Gentle Skin Cleanser", category: "Skin Care", composition: "Hydrating Glycerin, Vitamin B3, Pro-Vitamin B5", type: "other", featured: true },
  { id: "products-39", name: "TOREX Drops", category: "Pediatric Cold & Cough", composition: "Pediatric cough & cold drops", type: "syrup", featured: false },
  { id: "products-40", name: "Skinbrite Cream", category: "Dermatology", composition: "Hydroquinone, Tretinoin & Mometasone Furoate", type: "cream", featured: false },
  { id: "products-41", name: "ZUKAMIN Cold Active", category: "Cold & Flu", composition: "Paracetamol, Phenylephrine, Caffeine & Diphenhydramine", type: "tablet", featured: false },
  { id: "products-42", name: "WINLIN DEC-25", category: "Hormonal", composition: "Nandrolone Decanoate Injection I.P. 25 mg", type: "injection", featured: false },
  { id: "products-43", name: "ELECTRAL (Assorted)", category: "ORS / Electrolytes", composition: "Oral Rehydration Salts I.P. — assorted flavours", type: "other", featured: false },
  { id: "products-44", name: "Ceflox", category: "Eye / Ear Care", composition: "Ciprofloxacin, Chlorpheniramine & Zinc Sulphate", type: "other", featured: false },
  { id: "new-products-01", name: "ULTIVIT Q10", category: "Nutritional Supplement", composition: "Lycopene, Coenzyme Q10, Zinc, Selenium, Folic Acid & L-Arginine", type: "tablet", featured: true, badge: "New" },
  { id: "new-products-02", name: "Alkem HealthPro Digital Thermometer", category: "Medical Device", composition: "Fast & accurate digital thermometer with beep & auto-off", type: "device", featured: true, badge: "New" },
  { id: "new-products-03", name: "Meganerv-G NOVO", category: "Neuropathic Pain", composition: "Gabapentin and Methylcobalamin", type: "tablet", featured: true, badge: "New" },
  { id: "new-products-04", name: "ALKEMVIT", category: "Multivitamin", composition: "Multivitamin, Multimineral and Lycopene", type: "tablet", featured: true, badge: "New" },
  { id: "new-products-05", name: "SUMO Abdominal Support Belt", category: "Orthopedic Support", composition: "ORTHOFIRST abdominal support — adjustable fit", type: "device", featured: true, badge: "New" },
  { id: "new-products-06", name: "Eco Friendly Cotton Buds", category: "Personal Care", composition: "Paper stick, pure cotton, biodegradable", type: "other", featured: false, badge: "New" },
  { id: "details-01", name: "Clindakem A — Tie-up Gift Scheme", category: "Trade Scheme", composition: "Clindamycin Phosphate & Adapalene Gel 20g", type: "scheme", featured: false },
  { id: "details-02", name: "ALKEMZYME / CACHZYME+", category: "Digestive Health", composition: "Alpha Amylase & Pepsin", type: "scheme", featured: false },
  { id: "details-03", name: "Dermikem KT 5", category: "Dermatology", composition: "Clobetasol, Tolnaftate, Neomycin, Iodochlorhydroxyquinoline & Ketoconazole", type: "scheme", featured: false },
  { id: "details-04", name: "KEMLACTIN Summer Bonanza", category: "Appetite Stimulant", composition: "Kemlactin Syrup 200 ml — multi-flavour", type: "scheme", featured: false },
  { id: "details-05", name: "Clindakem A Offer", category: "Acne Care", composition: "Clindamycin Phosphate & Adapalene Gel", type: "scheme", featured: false },
  { id: "details-06", name: "MOXIKEM-CV 625", category: "Antibiotic", composition: "Amoxycillin & Potassium Clavulanate", type: "scheme", featured: true },
  { id: "details-07", name: "Dermikem KT 5 Scheme", category: "Dermatology", composition: "Multi-action derma cream scheme", type: "scheme", featured: false },
  { id: "details-08", name: "MOXIKEM-CV 625 Offer", category: "Antibiotic", composition: "Amoxycillin & Potassium Clavulanate", type: "scheme", featured: false },
  { id: "details-09", name: "Tonikem Red+", category: "Hematinic", composition: "Ferric Ammonium Citrate, Folic Acid & Vitamin B12", type: "scheme", featured: false },
  { id: "details-10", name: "Tonikem Red+ Scheme", category: "Hematinic", composition: "Ferric Ammonium Citrate, Folic Acid & Vitamin B12", type: "scheme", featured: false },
  { id: "details-11", name: "Dry Syrup Bonanza", category: "Antibiotic", composition: "Moxikem CV, PICEF, Zuracef range dry syrups", type: "scheme", featured: false },
  { id: "details-12", name: "KEMLACTIN Monsoon Bonanza", category: "Appetite Stimulant", composition: "Kemlactin Syrup 200 ml", type: "scheme", featured: false },
  { id: "details-13", name: "ALKEM MAXXIO Trade Discount", category: "Trade Scheme", composition: "Slab-based monthly / quarterly payment discounts", type: "scheme", featured: false },
  { id: "details-14", name: "Dry Syrup Monsoon Bonanza", category: "Antibiotic", composition: "Moxikem CV, PICEF, Zuracef dry syrups", type: "scheme", featured: false },
  { id: "details-15", name: "ACELOFLAM Range", category: "Pain Relief", composition: "Aceclofenac & Paracetamol — Plus / SP / XP", type: "scheme", featured: false },
  { id: "details-16", name: "MOXIKEM-CV 625 Bonanza", category: "Antibiotic", composition: "Amoxycillin & Potassium Clavulanate", type: "scheme", featured: false },
  { id: "details-17", name: "PYRAKEM NOVO", category: "Pediatric Fever", composition: "Paracetamol Paediatric Oral Suspension / Drops", type: "scheme", featured: true },
  { id: "details-18", name: "Royal Brand Bonanza", category: "Trade Scheme", composition: "MAXXIO Royal Brands trade discount + gift scheme", type: "scheme", featured: false },
];

function folderFromId(id) {
  if (id.startsWith("new-products")) return "new-products";
  if (id.startsWith("details")) return "details";
  return "products";
}

export const products = meta.map((p) => {
  const folder = folderFromId(p.id);
  const file = `${p.id}.webp`;
  const thumb = `${p.id}-thumb.webp`;
  return {
    ...p,
    slug: p.id,
    image: `/products/${folder}/${file}`,
    thumb: `/products/${folder}/${thumb}`,
    blurDataURL: imageBlur[p.id] || undefined,
    description: `${p.name} — ${p.composition}. Available at Namami Medical Agency, Palwal.`,
  };
});

export function getProductById(id) {
  return products.find((p) => p.id === id || p.slug === id);
}

export function getFeaturedProducts(limit = 8) {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getProductsByCategory() {
  const map = {};
  for (const p of products) {
    if (!map[p.category]) map[p.category] = [];
    map[p.category].push(p);
  }
  return map;
}

export function getCategories() {
  return [...new Set(products.map((p) => p.category))].sort();
}

export const galleryGroups = [
  {
    key: "stock",
    title: "Stocked Medicines",
    blurb: "Tablets, syrups, injections and topical medicines from leading brands.",
    products: products.filter((p) => p.id.startsWith("products-")),
  },
  {
    key: "new",
    title: "New Arrivals",
    blurb: "Fresh launches — devices, supplements and wellness essentials.",
    products: products.filter((p) => p.id.startsWith("new-products-")),
  },
  {
    key: "schemes",
    title: "Schemes & Offers",
    blurb: "Current trade schemes and promotional offers for retailers.",
    products: products.filter((p) => p.id.startsWith("details-")),
  },
];
