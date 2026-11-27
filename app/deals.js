// TrueDeal's deal data: 47 Black Friday / Cyber Monday 2026 deals, each one
// found and checked on 2026-11-27 between 19:24 and 19:25 UTC.
//
// Every row records where its price was read (a store's own product page, or a
// deals source that names the store and links to the product there) and when.
// No product, price or link here was invented: a deal that could not be
// verified on an opened page was dropped instead of listed.
//
// Fields: id (page slug), name, store, cat (category), price (sale price in
// USD), was (usual/list price in USD), url (the product at the store),
// checked (when the price was read, ISO UTC), source (where it was read),
// cond (a condition the shopper needs, when there is one), tag (the honest
// "really a deal" signal: "low" = the source called it an all-time/lowest
// price, "strong" = a deep discount of 30% or more, "routine" = a normal
// sale price). The discount percentage is computed from price and was, so it
// always matches the two prices shown.

export const DEALS = [
  { id: "lg-77-c6-oled", name: "LG 77\" C6 OLED 4K TV", store: "Amazon", cat: "TVs & home theater", price: 1899.99, was: 2499.99, url: "https://www.amazon.com/dp/B0GRK913T8?tag=bgfg-pcguide-us-20", checked: "2026-11-27T19:24:00Z", source: "PC Guide Black Friday deals live page (prices correct as of Nov 27 evening)", tag: "routine" },
  { id: "sony-77-bravia-6-oled", name: "Sony 77\" BRAVIA 6 OLED 4K TV", store: "Amazon", cat: "TVs & home theater", price: 1798.00, was: 2999.99, url: "https://www.amazon.com/dp/B0HB86FWZ4?tag=bgfg-pcguide-us-20", checked: "2026-11-27T19:24:00Z", source: "PC Guide Black Friday deals live page", tag: "strong" },
  { id: "hisense-85-u6-pro", name: "Hisense 85\" U6 Pro Series 4K TV", store: "Amazon", cat: "TVs & home theater", price: 947.99, was: 1999.99, url: "https://www.amazon.com/dp/B0GT4G294Y?tag=pcguide-ad-inserter-pro-prime-day-1-20", checked: "2026-11-27T19:24:00Z", source: "PC Guide Black Friday deals live page", tag: "strong" },
  { id: "sonos-arc-ultra", name: "Sonos Arc Ultra soundbar", store: "Amazon", cat: "TVs & home theater", price: 849.00, was: 1100.00, url: "https://www.amazon.com/dp/B0DFK28LBB/?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot Best Black Friday 2026 deals (published 2026-11-26)", tag: "routine" },
  { id: "sonos-beam-gen-2", name: "Sonos Beam Gen 2 soundbar", store: "Amazon", cat: "TVs & home theater", price: 339.00, was: 499.00, url: "https://www.amazon.com/Sonos-Beam-Gen-2-Black/dp/B09GPYL7BJ?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot Best Black Friday 2026 deals", tag: "strong" },
  { id: "macbook-air-m5", name: "Apple MacBook Air 13-inch M5 (512GB, 16GB RAM)", store: "Amazon", cat: "Laptops & PCs", price: 999.00, was: 1299.00, url: "https://www.amazon.com/Apple-2026-MacBook-13-inch-Laptop/dp/B0GR1JTFP8/?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing; corroborated by 9to5toys ($999, Reg. $1,299)", tag: "routine" },
  { id: "dell-xps-13", name: "Dell XPS 13 (Intel Core 5 320, 8GB RAM, 256GB SSD)", store: "Dell", cat: "Laptops & PCs", price: 549.99, was: 749.99, url: "https://www.dell.com/en-us/shop/laptop-computers/spd/xps13dx13260", checked: "2026-11-27T19:24:00Z", source: "Dell product page (\"Lowest Price of the Year\"; one config showed a Sold Out banner while page data said InStock)", cond: "Lowest Price of the Year per Dell", tag: "low" },
  { id: "hp-omnibook-5", name: "HP OmniBook 5 14\" 2K OLED touchscreen laptop (Intel Core 5, 8GB RAM, 256GB)", store: "Best Buy", cat: "Laptops & PCs", price: 449.99, was: 799.99, url: "https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-storage-starlit-blue/J3KSW748W6/sku/6690110", checked: "2026-11-27T19:24:00Z", source: "Best Buy product page (Save $350 vs Comp. Value)", cond: "Doorbuster", tag: "strong" },
  { id: "macbook-neo", name: "Apple MacBook Neo 256GB", store: "Amazon", cat: "Laptops & PCs", price: 599.00, was: 700.00, url: "https://www.amazon.com/Apple-2026-MacBook-13-inch-Laptop/dp/B0GR6FHGXX/?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing; corroborated by 9to5toys ($599, Reg. $699)", tag: "routine" },
  { id: "surface-laptop-7", name: "Microsoft Surface Laptop 7 (Snapdragon X Elite, 16GB RAM, 256GB)", store: "Amazon", cat: "Laptops & PCs", price: 899.00, was: 1370.00, url: "https://www.amazon.com/Microsoft-Surface-Touchscreen-Snapdragon-Sapphire/dp/B0F569KLP8?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "strong" },
  { id: "samsung-9100-pro-2tb", name: "Samsung 9100 PRO 2TB NVMe SSD", store: "Amazon", cat: "Laptops & PCs", price: 349.99, was: 679.97, url: "https://www.amazon.com/dp/B0DX2DPJZ5?tag=pcguide-ad-inserter-pro-prime-day-1-20", checked: "2026-11-27T19:24:00Z", source: "PC Guide Black Friday deals live page", tag: "strong" },
  { id: "cyberpowerpc-rtx-5060-ti", name: "CyberPowerPC gaming PC (RTX 5060 Ti)", store: "Amazon", cat: "Laptops & PCs", price: 1299.99, was: 1629.99, url: "https://www.amazon.com/dp/B0DXVFR2MP?tag=pcguide-ad-inserter-pro-prime-day-1-20", checked: "2026-11-27T19:24:00Z", source: "PC Guide Black Friday deals live page", tag: "routine" },
  { id: "msi-prestige-16-flip", name: "MSI Prestige 16 Flip laptop", store: "Amazon", cat: "Laptops & PCs", price: 1789.00, was: 2149.00, url: "https://www.amazon.com/dp/B0GLTWLSX3?tag=pcguide-ad-inserter-pro-prime-day-1-20", checked: "2026-11-27T19:24:00Z", source: "PC Guide Black Friday deals live page", tag: "routine" },
  { id: "hp-hyperx-omen-16", name: "HP HyperX OMEN 16 OLED gaming laptop", store: "Amazon", cat: "Laptops & PCs", price: 2399.00, was: 3199.00, url: "https://www.amazon.com/dp/B0HJTS6S33?tag=pcguide-ad-inserter-pro-prime-day-1-20", checked: "2026-11-27T19:24:00Z", source: "PC Guide Black Friday deals live page (live text also mentioned $2,249 for a config; list pair used)", tag: "routine" },
  { id: "galaxy-s26-ultra", name: "Samsung Galaxy S26 Ultra 256GB", store: "Amazon", cat: "Phones & tablets", price: 949.00, was: 1400.00, url: "https://www.amazon.com/dp/B0G4SWDH8P/?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing ($949/$1,400; PC Guide listed $949.99/$1,399.99)", tag: "strong" },
  { id: "galaxy-s26-fe", name: "Samsung Galaxy S26 FE 128GB", store: "Amazon", cat: "Phones & tablets", price: 499.00, was: 699.00, url: "https://www.amazon.com/Samsung-Galaxy-Unlocked-Graphite-Battery/dp/B0H7SLXZPB/?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "routine" },
  { id: "google-pixel-11", name: "Google Pixel 11 256GB", store: "Amazon", cat: "Phones & tablets", price: 692.00, was: 899.00, url: "https://www.amazon.com/Google-Pixel-Smartphone-Intelligence-protection/dp/B0H836MLYT/?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing; corroborated by 9to5toys ($692, Reg. $899)", tag: "routine" },
  { id: "moto-g-stylus-2026", name: "Motorola Moto G Stylus 2026 128GB", store: "Amazon", cat: "Phones & tablets", price: 349.00, was: 500.00, url: "https://www.amazon.com/Stylus-Unlocked-SGS-Tested-Toughness-Active/dp/B0GYQGF7CD?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "strong" },
  { id: "ipad-11-a16", name: "Apple iPad 11-inch (11th gen, A16) 128GB Wi-Fi", store: "Amazon", cat: "Phones & tablets", price: 379.00, was: 450.00, url: "https://www.amazon.com/dp/B0DZ75TN5F?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing (Walmart also $379, down from $449, per DealNews)", tag: "routine" },
  { id: "ipad-air-m4", name: "Apple iPad Air 11-inch M4 Wi-Fi", store: "Amazon", cat: "Phones & tablets", price: 649.00, was: 749.00, url: "https://www.amazon.com/dp/B0GQVBJT4J?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "routine" },
  { id: "galaxy-tab-s10-fe", name: "Samsung Galaxy Tab S10 FE 10.9-inch", store: "Amazon", cat: "Phones & tablets", price: 469.00, was: 700.00, url: "https://www.amazon.com/Samsung-Processor-Note-Taking-Manufacturer-Warranty/dp/B0DVZW2HGM/?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "strong" },
  { id: "airpods-pro-3", name: "Apple AirPods Pro 3", store: "Amazon", cat: "Headphones & audio", price: 149.00, was: 250.00, url: "https://www.amazon.com/Apple-Cancellation-Translation-Headphones-High-Fidelity/dp/B0FQFB8FMG/?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing (\"usually $250\"); corroborated by 9to5toys ($149, Reg. $249) and DealNews Walmart listing ($149, down from $249)", tag: "strong" },
  { id: "sony-wh-1000xm6", name: "Sony WH-1000XM6 headphones", store: "Amazon", cat: "Headphones & audio", price: 348.00, was: 460.00, url: "https://www.amazon.com/Sony-WH-1000XM6-Headphones-Microphones-Studio-Quality/dp/B0G6J3SV7P/?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "routine" },
  { id: "sony-wh-1000xm4c", name: "Sony WH-1000XM4C headphones", store: "Amazon", cat: "Headphones & audio", price: 188.00, was: 300.00, url: "https://www.amazon.com/Sony-WH-1000XM4C-Cancelling-Lightweight-Comfortable/dp/B0HFB8N519?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "strong" },
  { id: "bose-soundlink-max", name: "Bose SoundLink Max speaker", store: "Amazon", cat: "Headphones & audio", price: 279.00, was: 399.00, url: "https://www.amazon.com/Bose-SoundLink-Portable-Waterproof-Bluetooth/dp/B0CVL1K7DX?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "strong" },
  { id: "sennheiser-momentum-4", name: "Sennheiser Momentum 4 headphones", store: "Amazon", cat: "Headphones & audio", price: 189.00, was: 299.00, url: "https://www.amazon.com/gp/product/B0B6GHW1SX?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "strong" },
  { id: "beats-pill", name: "Beats Pill speaker", store: "Amazon", cat: "Headphones & audio", price: 94.00, was: 150.00, url: "https://www.amazon.com/Beats-Portable-Bluetooth-Resistant-Compatible/dp/B0D4STT6C2/?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "strong" },
  { id: "sony-wf-1000xm5", name: "Sony WF-1000XM5 earbuds", store: "Amazon", cat: "Headphones & audio", price: 179.00, was: 299.00, url: "https://www.amazon.com/Sony-WF-1000XM5-Bluetooth-Canceling-Headphones/dp/B0C33XXS56/?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "strong" },
  { id: "switch-2-mario-kart-bundle", name: "Nintendo Switch 2 + Mario Kart World Bundle", store: "Best Buy", cat: "Gaming", price: 499.99, was: 549.99, url: "https://www.bestbuy.com/product/switch-2-mario-kart-world-bundle/J7GSL57WWG/sku/6689812", checked: "2026-11-27T19:24:00Z", source: "Best Buy product page (Save $50, deal runs 11/22–12/5; DealNews lists the same bundle at Walmart for $499)", cond: "Doorbuster; deal 11/22–12/5", tag: "routine" },
  { id: "switch-2-console", name: "Nintendo Switch 2 System (console only)", store: "Woot", cat: "Gaming", price: 469.00, was: 499.00, url: "https://electronics.woot.com/offers/new-nintendo-switch-2-system", checked: "2026-11-27T19:24:00Z", source: "Woot product page (Reference Price $499.00, limit 1 per customer, free shipping for Prime)", cond: "Limit 1 per customer", tag: "routine" },
  { id: "alienware-aw3426dw", name: "Alienware AW3426DW 34\" 280Hz QD-OLED gaming monitor", store: "Dell", cat: "Gaming", price: 649.00, was: 800.00, url: "https://www.dell.com/en-us/shop/monitors/apd/alienware-34-280hz-qd-oled-gaming-monitor-aw3426dw/aw3426dw/-", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing for price; Dell product page read for specs (price not shown in extracted page text)", tag: "routine" },
  { id: "logitech-g502-x", name: "Logitech G502 X wired gaming mouse", store: "Amazon", cat: "Gaming", price: 39.00, was: 99.00, url: "https://www.amazon.com/dp/B0943HXDVM/?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing ($39/$99); PC Guide listed $39.99/$99.99 (Amazon page itself returned only a stale 2024 crawl showing $41–$59.99, not used)", tag: "strong" },
  { id: "eero-7", name: "Amazon eero 7 Mesh Wi-Fi 7 router", store: "Amazon", cat: "Smart home", price: 229.00, was: 300.00, url: "https://www.amazon.com/dp/B0D9555PBN?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "routine" },
  { id: "tp-link-archer-ax21", name: "TP-Link Archer AX21 Wi-Fi 6 router", store: "Amazon", cat: "Smart home", price: 51.00, was: 99.00, url: "https://www.amazon.com/WiFi-6-Router-Gigabit-Wireless/dp/B08H8ZLKKK?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "strong" },
  { id: "fire-tv-stick-4k", name: "Amazon Fire TV Stick 4K", store: "Amazon", cat: "Smart home", price: 19.00, was: 60.00, url: "https://www.amazon.com/dp/B0G4XRP464?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "strong" },
  { id: "apple-watch-series-12", name: "Apple Watch Series 12", store: "Amazon", cat: "Wearables", price: 299.00, was: 400.00, url: "https://www.amazon.com/Apple-Watch-Smartwatch-Light-Aluminum/dp/B0HJ9ZXCSD/?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing ($299/$400); 9to5toys lists 42mm at $299 (Reg. $399) as \"All-time low\"; DealNews lists Walmart 42mm at $299, down from $399", tag: "low" },
  { id: "galaxy-watch-8", name: "Samsung Galaxy Watch 8", store: "Amazon", cat: "Wearables", price: 199.00, was: 350.00, url: "https://www.amazon.com/Samsung-Bluetooth-Smartwatch-Coaching-Tracking-dp-B0F7QD4HSD/dp/B0F7QD4HSD?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "strong" },
  { id: "garmin-instinct-3-solar", name: "Garmin Instinct 3 Solar smartwatch", store: "Amazon", cat: "Wearables", price: 249.00, was: 400.00, url: "https://www.amazon.com/Garmin-Instinct%C2%AE-Smartwatch-Metal-Reinforced-Flashlight/dp/B0DSG9VCRH?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing", tag: "strong" },
  { id: "google-pixel-watch-5", name: "Google Pixel Watch 5", store: "Amazon", cat: "Wearables", price: 299.00, was: 400.00, url: "https://www.amazon.com/Google-Pixel-Watch-41mm-comprehensive/dp/B0H7WSSD24?tag=httpwwwtechsp-20", checked: "2026-11-27T19:24:00Z", source: "TechSpot listing ($299/$400); 9to5toys listed 41mm at $285 (Reg. $400) \"now even lower\" — price may have dropped further", tag: "routine" },
  { id: "ninja-air-fryer-xl", name: "Ninja Air Fryer XL 5.5-quart", store: "Amazon", cat: "Kitchen & appliances", price: 89.99, was: 179.99, url: "https://www.amazon.com/dp/B08QKTXT1N?tag=camdenxpsc-20&th=1&linkCode=ll2", checked: "2026-11-27T19:25:00Z", source: "PopSci Amazon Black Friday deals page (updated Nov 24, 2026; Amazon sale runs through Nov 30)", tag: "strong" },
  { id: "dyson-v9-motorbar", name: "Dyson V9 Motorbar cordless vacuum", store: "Amazon", cat: "Kitchen & appliances", price: 269.95, was: 599.99, url: "https://www.amazon.com/dp/B0HGNPTSMT?tag=camdenxpsc-20&th=1&linkCode=ll2", checked: "2026-11-27T19:25:00Z", source: "PopSci Amazon Black Friday deals page", tag: "strong" },
  { id: "breville-barista-pro", name: "Breville Barista Pro espresso machine", store: "Amazon", cat: "Kitchen & appliances", price: 629.95, was: 849.95, url: "https://www.amazon.com/dp/B08133HX34?tag=camdenxpsc-20&th=1&linkCode=ll2", checked: "2026-11-27T19:25:00Z", source: "PopSci Amazon Black Friday deals page", tag: "routine" },
  { id: "vitamix-propel-750", name: "Vitamix Propel Series 750 blender", store: "Amazon", cat: "Kitchen & appliances", price: 359.95, was: 629.95, url: "https://www.amazon.com/dp/B0BWSJVTCJ?tag=camdenxpsc-20&th=1&linkCode=ll2", checked: "2026-11-27T19:25:00Z", source: "PopSci Amazon Black Friday deals page", tag: "strong" },
  { id: "kitchenaid-artisan-5", name: "KitchenAid Artisan Series 5 5-quart tilt-head stand mixer (Almond Cream)", store: "Amazon", cat: "Kitchen & appliances", price: 349.00, was: 499.99, url: "https://www.amazon.com/dp/B00007G309?tag=camdenxpsc-20&th=1&linkCode=ll2", checked: "2026-11-27T19:25:00Z", source: "PopSci Amazon Black Friday deals page", tag: "strong" },
  { id: "lego-battle-droid-stap", name: "LEGO Star Wars Battle Droid with STAP set", store: "Amazon", cat: "Toys", price: 83.99, was: 139.99, url: "https://www.amazon.com/dp/B0DRW6VY43?tag=camdenxpsc-20&th=1&linkCode=ll2", checked: "2026-11-27T19:25:00Z", source: "PopSci Amazon Black Friday deals page", tag: "strong" },
  { id: "magna-tiles-classic-100", name: "Magna-Tiles Classic 100-piece set", store: "Amazon", cat: "Toys", price: 83.99, was: 119.99, url: "https://www.amazon.com/dp/B000CBSNRY?tag=camdenxpsc-20&th=1&linkCode=ll2", checked: "2026-11-27T19:25:00Z", source: "PopSci Amazon Black Friday deals page", tag: "strong" },
  { id: "lego-mini-bonsai", name: "LEGO Botanicals Mini Bonsai Trees set", store: "Amazon", cat: "Toys", price: 44.99, was: 64.99, url: "https://www.amazon.com/dp/B0DRW8G3WK?tag=camdenxpsc-20&th=1&linkCode=ll2", checked: "2026-11-27T19:25:00Z", source: "PopSci Amazon Black Friday deals page", tag: "strong" },
];

// The same product priced at more than one store, found while checking the
// deals above. Walmart prices were read on DealNews's Walmart page (marked
// "Verified 1 hr ago" at read time, 2026-11-27 ~19:24 UTC); its click-through
// to walmart.com returned HTTP 429, so no direct Walmart product URL could be
// captured — those rows carry the price and its source, and no link.
export const COMPARED = [
  {
    name: "Apple AirPods Pro 3",
    verdict: "Tied at $149 — pick either store.",
    offers: [
      { store: "Amazon", price: 149.00, was: 250.00, note: "\"usually $250\"", src: "TechSpot listing; 9to5toys ($149, Reg. $249)", url: "https://www.amazon.com/Apple-Cancellation-Translation-Headphones-High-Fidelity/dp/B0FQFB8FMG/?tag=httpwwwtechsp-20" },
      { store: "Walmart", price: 149.00, was: 249.00, note: "down from $249", src: "DealNews Walmart page, verified ~1 hr before read" },
    ],
  },
  {
    name: "Apple Watch Series 12 (42mm)",
    verdict: "Tied at $299 — 9to5toys calls it an all-time low.",
    offers: [
      { store: "Amazon", price: 299.00, was: 400.00, note: "\"All-time low\" per 9to5toys (Reg. $399)", src: "TechSpot listing; 9to5toys", url: "https://www.amazon.com/Apple-Watch-Smartwatch-Light-Aluminum/dp/B0HJ9ZXCSD/?tag=httpwwwtechsp-20" },
      { store: "Walmart", price: 299.00, was: 399.00, note: "down from $399", src: "DealNews Walmart page" },
    ],
  },
  {
    name: "Apple iPad 11-inch (A16) 128GB Wi-Fi",
    verdict: "Tied at $379 at both stores.",
    offers: [
      { store: "Amazon", price: 379.00, was: 450.00, note: "was $450", src: "TechSpot listing", url: "https://www.amazon.com/dp/B0DZ75TN5F?tag=httpwwwtechsp-20" },
      { store: "Walmart", price: 379.00, was: 449.00, note: "down from $449", src: "DealNews Walmart page" },
    ],
  },
  {
    name: "Nintendo Switch 2",
    verdict: "Cheapest console: Woot ($469). Cheapest Mario Kart bundle: Walmart ($499, $0.99 under Best Buy).",
    offers: [
      { store: "Woot", price: 469.00, was: 499.00, note: "console only; limit 1 per customer", src: "Woot product page (Reference Price $499.00)", url: "https://electronics.woot.com/offers/new-nintendo-switch-2-system" },
      { store: "Walmart", price: 499.00, was: 549.99, note: "bundle with Mario Kart World", src: "DealNews Walmart page" },
      { store: "Best Buy", price: 499.99, was: 549.99, note: "bundle with Mario Kart World; doorbuster, deal 11/22–12/5", src: "Best Buy product page (Save $50)", url: "https://www.bestbuy.com/product/switch-2-mario-kart-world-bundle/J7GSL57WWG/sku/6689812" },
    ],
  },
];
