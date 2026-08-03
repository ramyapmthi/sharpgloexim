/**
 * SHARP GLOBAL EXIM - Standalone Application Bundle
 * Compatible with file:// protocol and http:// web servers.
 */

// 1. COUNTRY DIALING CODES
const countryCodes = [
  { "code": "+971", "name": "United Arab Emirates (UAE)", "flag": "🇦🇪", "iso": "AE" },
  { "code": "+966", "name": "Saudi Arabia", "flag": "🇸🇦", "iso": "SA" },
  { "code": "+974", "name": "Qatar", "flag": "🇶🇦", "iso": "QA" },
  { "code": "+965", "name": "Kuwait", "flag": "🇰🇼", "iso": "KW" },
  { "code": "+968", "name": "Oman", "flag": "🇴🇲", "iso": "OM" },
  { "code": "+973", "name": "Bahrain", "flag": "🇧🇭", "iso": "BH" },
  { "code": "+65", "name": "Singapore", "flag": "🇸🇬", "iso": "SG" },
  { "code": "+60", "name": "Malaysia", "flag": "🇲🇾", "iso": "MY" },
  { "code": "+84", "name": "Vietnam", "flag": "🇻🇳", "iso": "VN" },
  { "code": "+66", "name": "Thailand", "flag": "🇹🇭", "iso": "TH" },
  { "code": "+61", "name": "Australia", "flag": "🇦🇺", "iso": "AU" },
  { "code": "+64", "name": "New Zealand", "flag": "🇳🇿", "iso": "NZ" },
  { "code": "+44", "name": "United Kingdom (UK)", "flag": "🇬🇧", "iso": "GB" },
  { "code": "+49", "name": "Germany", "flag": "🇩🇪", "iso": "DE" },
  { "code": "+33", "name": "France", "flag": "🇫🇷", "iso": "FR" },
  { "code": "+31", "name": "Netherlands", "flag": "🇳🇱", "iso": "NL" },
  { "code": "+39", "name": "Italy", "flag": "🇮🇹", "iso": "IT" },
  { "code": "+34", "name": "Spain", "flag": "🇪🇸", "iso": "ES" },
  { "code": "+1", "name": "United States (USA)", "flag": "🇺🇸", "iso": "US" },
  { "code": "+1", "name": "Canada", "flag": "🇨🇦", "iso": "CA" },
  { "code": "+91", "name": "India", "flag": "🇮🇳", "iso": "IN" },
  { "code": "+81", "name": "Japan", "flag": "🇯🇵", "iso": "JP" },
  { "code": "+82", "name": "South Korea", "flag": "🇰🇷", "iso": "KR" },
  { "code": "+62", "name": "Indonesia", "flag": "🇮🇩", "iso": "ID" },
  { "code": "+63", "name": "Philippines", "flag": "🇵🇭", "iso": "PH" }
];

// 2. PRODUCTS & CATEGORIES DATASET
const defaultProductsData = {
  "categories": [
    {
      "id": "fresh-fruits",
      "name": "Fresh Fruits",
      "slug": "fresh-fruits",
      "tagline": "Sun-Ripened, APEDA Certified Premium Indian Fruits Delivered Swiftly Worldwide",
      "description": "Hand-picked export quality Indian fruits packed with natural flavor, optimal Brix sweetness, and strict cold-chain preservation.",
      "image": "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=1200&q=80",
      "productCount": 5
    },
    {
      "id": "fresh-vegetables",
      "name": "Fresh Vegetables",
      "slug": "fresh-vegetables",
      "tagline": "Farm-Fresh, Organically Cultivated & Temperature-Controlled Produce",
      "description": "Export-grade fresh vegetables sourced directly from GlobalGAP & APEDA certified farms across India.",
      "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80",
      "productCount": 5
    },
    {
      "id": "seafood",
      "name": "Seafood",
      "slug": "seafood",
      "tagline": "Sustainably Farmed & Deep-Sea Fresh Seafood Certified for Global Markets",
      "description": "Fully traceable, EU & USFDA compliant frozen shrimp and marine fish processed under strict HACCP & BRC standards.",
      "image": "https://images.unsplash.com/photo-1534483509719-3feaee7c30da?auto=format&fit=crop&w=1200&q=80",
      "productCount": 2
    },
    {
      "id": "coffee",
      "name": "Coffee",
      "slug": "coffee",
      "tagline": "Shade-Grown Arabica & Robusta Coffee from Araku Valley Highlands",
      "description": "Handcrafted, single-origin Araku Valley specialty coffee beans known for rich chocolatey body, floral aroma, and bright acidity.",
      "image": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80",
      "productCount": 1
    },
    {
      "id": "coconut-products",
      "name": "Coconut Products",
      "slug": "coconut-products",
      "tagline": "Pure Coconut Goodness from South India's Coastal Plantations",
      "description": "Premium fresh coconuts and high-grade value added derivatives including Virgin Coconut Oil, Desiccated Coconut, Coco Peat, and Shell Charcoal.",
      "image": "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=1200&q=80",
      "productCount": 2
    },
    {
      "id": "indian-spices",
      "name": "Indian Spices",
      "slug": "indian-spices",
      "tagline": "Pure, Aromatic & High-Curcumin Spices from the Spice Capital of the World",
      "description": "Premium whole, ground spices, oleoresins, and essential oils thoroughly tested for ASTA cleanliness, volatile oil, and heavy metal safety.",
      "image": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80",
      "productCount": 14
    }
  ],
  "products": [
    // ---------------------------------------------------
    // CATEGORY 1: FRESH FRUITS
    // ---------------------------------------------------
    {
      "id": "mangoes",
      "slug": "mangoes",
      "categoryId": "fresh-fruits",
      "categoryName": "Fresh Fruits",
      "name": "Indian Mangoes",
      "hsCode": "08045020",
      "tagline": "The King of Fruits - Premium Export Grade Indian Mangoes",
      "heroImage": "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=1200&q=80",
      "gallery": [
        "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1591073113125-e46713c829ed?auto=format&fit=crop&w=1200&q=80"
      ],
      "overview": "India is renowned as the world's premier producer of fine mangoes, accounting for over 40% of global harvest. Sharp Global Exim brings international buyers direct access to orchard-fresh, APEDA-certified mangoes treated under hot water or Vapour Heat Treatment (VHT) and Gamma Irradiation as mandated by importing governments including the USFDA, EU EFSA, and Japan MAFF.",
      "description": "Our export-grade Indian mangoes are cultivated in pristine microclimates across Maharashtra, Andhra Pradesh, Gujarat, Karnataka, and Uttar Pradesh. Each fruit is hand-harvested at peak physiological maturity using stem cutters to prevent latex burn. We maintain strict temperature control from harvesting through washing, desapping, grading, sizing, phytosanitary treatment, and air or sea reefer shipping. Buyers can choose from world-renowned cultivars like Alphonso (Hapus), Kesar, Banganapalli (Safeda), Totapuri, Dasheri, Langra, Himsagar, and Neelam. Every carton shipped comes backed by complete APEDA documentation, Phytosanitary certificates, and residue analysis test reports from ISO 17025 accredited labs.",
      "origin": "Maharashtra, Gujarat, Andhra Pradesh, Uttar Pradesh, India",
      "harvestSeason": "March to August (Peak: April to June)",
      "moq": "1 Metric Ton (Air Freight) / 1 x 40ft Reefer Container (Sea Freight for Totapuri/Banganapalli)",
      "loadingCapacity": "Air Cargo: 2 to 5 MT Palletized / Sea Reefer 40ft: 14 to 18 MT",
      "shelfLife": "14 to 28 Days under controlled atmosphere (11°C to 13°C)",
      "storageTemp": "11°C to 13°C (85-90% Relative Humidity)",
      "exportMarkets": "USA, UK, UAE, Saudi Arabia, Kuwait, Qatar, Japan, South Korea, Singapore, Netherlands",
      "qualityAssurance": "APEDA Registered Packhouse, Hot Water Treatment, Vapour Heat Treatment (VHT), Irradiation, GlobalGAP, ISO 22000",
      "privateLabel": "Available - Custom branded 2kg, 3kg, 4kg, 5kg air/sea export corrugated cartons",
      "benefits": [
        "Rich in Vitamin A, Vitamin C, and Dietary Fiber",
        "High Natural Brix Sweetness (up to 22° Brix in Alphonso & Kesar)",
        "Zero Chemical Ripeners (100% Naturally Tree Ripened & Ethylene Chamber Treated)",
        "Extended Shelf Life with Controlled Temperature Logistics"
      ],
      "varieties": [
        {
          "name": "Alphonso (Hapus)",
          "desc": "The undisputed King of Mangoes, famous for rich saffron pulp, creamy texture, and irresistible aroma.",
          "season": "April to May",
          "originStates": "Ratnagiri & Devgad (Maharashtra)",
          "sweetness": "19° - 22° Brix",
          "fruitSize": "200g - 300g per fruit",
          "shelfLife": "14 - 18 Days at 12°C",
          "packing": "3.5 kg / 4 kg Corrugated Export Box (9 to 12 fruits)",
          "exportCountries": "USA, UK, UAE, Japan, Singapore",
          "uses": "Table Fruit, Gourmet Desserts, Premium Mango Puree",
          "specifications": "Color: Golden Yellow with Red Blush | Fiberless Pulp | Stem-on Cut"
        },
        {
          "name": "Kesar",
          "desc": "Known as the Queen of Mangoes, characterized by intense saffron flesh and distinct sweet aroma.",
          "season": "April to June",
          "originStates": "Junagadh & Kutch (Gujarat)",
          "sweetness": "18° - 21° Brix",
          "fruitSize": "220g - 320g per fruit",
          "shelfLife": "16 - 20 Days at 12°C",
          "packing": "4 kg Export Box (10 to 12 fruits)",
          "exportCountries": "USA, Canada, UK, Netherlands, Gulf Region",
          "uses": "Fresh Consumption, Mango Pulp Processing, Ice Creams",
          "specifications": "Color: Orange Yellow | Smooth Texture | High Juice Content"
        },
        {
          "name": "Banganapalli (Safeda)",
          "desc": "Large oval mango with smooth yellow skin, firm sweet pulp, and thin seed.",
          "season": "March to June",
          "originStates": "Andhra Pradesh & Telangana",
          "sweetness": "16° - 18° Brix",
          "fruitSize": "350g - 500g per fruit",
          "shelfLife": "18 - 24 Days at 11°C",
          "packing": "5 kg / 10 kg Export Cartons",
          "exportCountries": "UAE, Qatar, Saudi Arabia, Singapore, Malaysia",
          "uses": "Fresh Slices, Fruit Salads, Canning",
          "specifications": "Color: Bright Yellow | Low Fiber | High Flesh Yield"
        },
        {
          "name": "Totapuri",
          "desc": "Parrot-beak shaped mango with tangy-sweet flavor, ideal for sea freight and commercial processing.",
          "season": "May to July",
          "originStates": "Karnataka, Andhra Pradesh, Tamil Nadu",
          "sweetness": "13° - 15° Brix",
          "fruitSize": "350g - 600g per fruit",
          "shelfLife": "25 - 30 Days at 10°C (Reefer Sea Freight)",
          "packing": "5 kg Corrugated Box / Bulk 15 kg Cartons",
          "exportCountries": "Middle East, Europe, Russia",
          "uses": "Commercial Juice Concentrates, Pickling, Chutneys",
          "specifications": "Color: Yellowish Green | Firm Flesh | Excellent Shipping Stability"
        },
        {
          "name": "Dasheri",
          "desc": "Elongated, sweet aromatic cultivar cherished in North India and international ethnic markets.",
          "season": "May to July",
          "originStates": "Uttar Pradesh & Punjab",
          "sweetness": "18° - 20° Brix",
          "fruitSize": "180g - 250g per fruit",
          "shelfLife": "12 - 15 Days at 12°C",
          "packing": "4 kg Export Boxes",
          "exportCountries": "UAE, UK, Saudi Arabia, Oman",
          "uses": "Table Fruit, Culinary Delicacies",
          "specifications": "Color: Greenish Yellow | Fiberless Juicy Pulp"
        },
        {
          "name": "Langra",
          "desc": "Renowned green-skinned mango with intensely sweet, nectar-like aromatic pulp.",
          "season": "June to July",
          "originStates": "Varanasi (Uttar Pradesh) & Bihar",
          "sweetness": "19° - 21° Brix",
          "fruitSize": "250g - 350g per fruit",
          "shelfLife": "10 - 14 Days at 12°C",
          "packing": "4 kg / 5 kg Export Cartons",
          "exportCountries": "UK, Middle East, Canada",
          "uses": "Direct Consumption, Nectars",
          "specifications": "Color: Retains Green Skin when Ripened | High Aroma"
        },
        {
          "name": "Himsagar",
          "desc": "Premium Bengali mango with rich yellow fiberless flesh and delightful honey sweetness.",
          "season": "May to June",
          "originStates": "West Bengal",
          "sweetness": "20° - 22° Brix",
          "fruitSize": "250g - 350g per fruit",
          "shelfLife": "10 - 12 Days at 12°C",
          "packing": "4 kg Export Box",
          "exportCountries": "UK, UAE, Singapore",
          "uses": "Fresh Slicing, Desserts",
          "specifications": "GI Tagged Variety | 77% Pulp Content"
        },
        {
          "name": "Neelam",
          "desc": "Late season fragrant mango with vibrant orange pulp and excellent shelf life.",
          "season": "June to August",
          "originStates": "Tamil Nadu & Andhra Pradesh",
          "sweetness": "16° - 18° Brix",
          "fruitSize": "200g - 280g per fruit",
          "shelfLife": "18 - 22 Days at 11°C",
          "packing": "5 kg Export Cartons",
          "exportCountries": "Middle East, South East Asia",
          "uses": "Fresh Fruit, Juice Blends",
          "specifications": "Smooth Skin | Vibrant Orange Inner Flesh"
        }
      ],
      "specifications": [
        { "key": "Export Grade", "value": "Class I Premium Select" },
        { "key": "Post-Harvest Treatment", "value": "Hot Water Dip / Vapour Heat Treatment (VHT) / Gamma Irradiation" },
        { "key": "Brix Level", "value": "15° to 22° Brix (varies by cultivar)" },
        { "key": "Residue Standard", "value": "Zero Chemical Residue / EU & USFDA MRL Compliant" },
        { "key": "Packaging", "value": "Ventilated 5-ply Corrugated Cartons with Poly-foam Netting" }
      ],
      "nutritionalInfo": [
        { "nutrient": "Calories", "value": "60 kcal / 100g" },
        { "nutrient": "Vitamin C", "value": "36.4 mg (44% DV)" },
        { "nutrient": "Vitamin A", "value": "1082 IU (21% DV)" },
        { "nutrient": "Potassium", "value": "168 mg" }
      ],
      "packagingOptions": [
        "2.5 kg Air Freight Master Boxes (6 to 8 counts)",
        "4.0 kg Standard Export Cartons (9, 10, 12, 14 counts)",
        "5.0 kg Sea Freight Cartons with Ethyl Absorber Sachet",
        "Palletized Loading for Euro & US Standard Wooden Pallets"
      ],
      "grades": ["Grade A Super Select", "Grade A Premium Export"],
      "applications": ["Supermarket Retail Packs", "Fresh Wholesale Distribution", "Food Processing & Puree Industries", "HORECA Gourmet Dining"],
      "faqs": [
        { "q": "Are your mangoes treated for USFDA and Japan entry requirements?", "a": "Yes, we handle Gamma Irradiation at USDA-APHIS approved facilities for US shipments and VHT treatment for Japan & South Korea." },
        { "q": "How are mangoes shipped to maintain freshness?", "a": "Air freight is utilized for Alphonso & Kesar, while sea reefer shipping with Controlled Atmosphere (CA) containers is available for Totapuri and Banganapalli." }
      ],
      "relatedProductIds": ["grapes", "bananas", "oranges"]
    },

    {
      "id": "grapes",
      "slug": "grapes",
      "categoryId": "fresh-fruits",
      "categoryName": "Fresh Fruits",
      "name": "Fresh Indian Grapes",
      "hsCode": "08061000",
      "tagline": "Crisp, Sweet & Seedless Table Grapes from Maharashtra Orchards",
      "heroImage": "https://images.unsplash.com/photo-1596368708386-5d0fba204d46?auto=format&fit=crop&w=1200&q=80",
      "gallery": [
        "https://images.unsplash.com/photo-1596368708386-5d0fba204d46?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=1200&q=80"
      ],
      "overview": "India is one of the world's leading exporters of high-quality seedless table grapes. Sharp Global Exim delivers fresh white seedless (Thompson/Sonaka) and black seedless grapes grown in Nashik, Sangli, and Solapur districts under strict GrapeNet APEDA traceability systems.",
      "description": "Our table grapes are cultivated under optimal sunshine, resulting in crunchy berries with Brix levels ranging from 16° to 20°. Harvested in sulfur dioxide (SO2) generator pads with protective punnets, our grapes retain stem freshness and natural bloom through extended 40-day reefer voyages.",
      "origin": "Nashik, Sangli, Solapur (Maharashtra), India",
      "harvestSeason": "December to April",
      "moq": "1 x 40ft Reefer Container (Approx. 2,400 Cartons / 12 to 14 MT)",
      "loadingCapacity": "2400 Cartons of 4.5kg / 5kg in 40ft High Cube Reefer",
      "shelfLife": "45 to 60 Days at 0°C to 1°C",
      "storageTemp": "0°C to 1°C (90-95% Humidity)",
      "exportMarkets": "Netherlands, Germany, UK, Russia, UAE, Saudi Arabia, Malaysia, Singapore, China",
      "qualityAssurance": "GrapeNet Traceable, GlobalGAP, BRC Packaging, MRL Tested by APEDA Accredited Labs",
      "privateLabel": "Punnets (500g) with customized EAN barcoded covers",
      "benefits": [
        "High Natural Sugar Brix Level (16° to 20°)",
        "Firm Berry Structure with Crunchy Bite",
        "100% Traceable via APEDA GrapeNet QR Code System",
        "Long Transit Shelf Life for European & Asian Sea Voyages"
      ],
      "varieties": [
        { "name": "Thompson Seedless", "desc": "Elongated amber-green berries, sweet flavor, preferred choice in European supermarkets." },
        { "name": "Sonaka Seedless", "desc": "Extra-long golden berries with superior crispness and high sugar content." },
        { "name": "Sharad Seedless", "desc": "Deep purple-black seedless berries with crisp texture and rich antioxidant profile." },
        { "name": "Flame Seedless", "desc": "Vibrant red seedless grapes with plump round berries and mild tart sweetness." },
        { "name": "Manik Chaman", "desc": "Premium long green seedless grapes with golden tinge and low shatter rate." }
      ],
      "specifications": [
        { "key": "Berry Size", "value": "16mm to 22mm+" },
        { "key": "Brix Level", "value": "16° to 20° Brix" },
        { "key": "Bunch Weight", "value": "350g to 700g" },
        { "key": "MRL Status", "value": "100% Compliant with EU & Gulf Maximum Residue Limits" }
      ],
      "nutritionalInfo": [
        { "nutrient": "Calories", "value": "69 kcal / 100g" },
        { "nutrient": "Carbohydrates", "value": "18.1 g" },
        { "nutrient": "Resveratrol", "value": "Natural Antioxidant" }
      ],
      "packagingOptions": [
        "10 x 500g Punnets in 5kg Master Carton",
        "9 kg Carry Bag Loose Packaging in Corrugated Box",
        "SO2 Dual-Release Sheets included in every carton"
      ],
      "grades": ["Class I Super Select Export", "Class I Premium Red/Black"],
      "applications": ["Retail Supermarket Chains", "Fresh Produce Importers", "Fruit Salads & Catering"],
      "faqs": [
        { "q": "What is GrapeNet?", "a": "GrapeNet is APEDA's internet-based traceability system that tracks grapes from plot registration to global destination." }
      ],
      "relatedProductIds": ["mangoes", "bananas", "oranges"]
    },

    {
      "id": "bananas",
      "slug": "bananas",
      "categoryId": "fresh-fruits",
      "categoryName": "Fresh Fruits",
      "name": "Fresh Indian Bananas",
      "hsCode": "08039010",
      "tagline": "Grand Naine G9 & Specialty Indian Bananas",
      "heroImage": "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=1200&q=80",
      "gallery": [
        "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=1200&q=80"
      ],
      "overview": "India is the global leader in banana production. Sharp Global Exim exports Cavendish Grand Naine G9 bananas grown under drip irrigation in Tamil Nadu, Maharashtra, and Andhra Pradesh, washed in alum water, vacuum packed, and shipped at 13.5°C.",
      "description": "Our bananas are harvested at 75-80% maturity stage to ensure uniform green status upon arrival at destination ports. Hands are treated to prevent crown rot, poly-bagged, and packed into 13.5 kg / 18.14 kg export cartons.",
      "origin": "Tamil Nadu, Maharashtra, Andhra Pradesh, India",
      "harvestSeason": "Year-Round",
      "moq": "1 x 40ft High Cube Reefer Container (1,540 Cartons / 20 MT)",
      "loadingCapacity": "1540 Cartons (13.5kg box) in 40ft Reefer Container",
      "shelfLife": "30 to 45 Days Green Life at 13.5°C",
      "storageTemp": "13.5°C (85-90% Relative Humidity)",
      "exportMarkets": "UAE, Saudi Arabia, Iran, Iraq, Oman, Qatar, Kuwait, Uzbekistan",
      "qualityAssurance": "GlobalGAP, APEDA Certified, Vacuum Sealed Poly Bags, De-sapping & Crown Treatment",
      "privateLabel": "Available - Custom branded export boxes with buyer logo",
      "benefits": [
        "Uniform Finger Length (18cm to 25cm)",
        "Rich Potassium & Energy Source",
        "Guaranteed 35+ Days Green Shelf Life in Reefer Transit"
      ],
      "varieties": [
        { "name": "Grand Naine G9", "desc": "High yielding Cavendish variety with attractive yellow ripening and sweet flavor." },
        { "name": "Cavendish", "desc": "Standard international commercial variety with thick skin and excellent transportability." },
        { "name": "Robusta", "desc": "Medium tall banana with sweet aromatic pulp and green skin." },
        { "name": "Yelakki (Elakki)", "desc": "Small fragrant banana highly popular in ethnic specialty retail." },
        { "name": "Nendran", "desc": "Starchy cooking banana used widely for banana chips and culinary dishes." },
        { "name": "Red Banana", "desc": "Exotic red-skinned banana with rich beta-carotene and berry-like flavor." },
        { "name": "Poovan", "desc": "Traditional acid-sweet banana variety with golden pulp." }
      ],
      "specifications": [
        { "key": "Finger Length", "value": "18 cm to 25 cm" },
        { "key": "Calibration / Diameter", "value": "39 mm to 46 mm" },
        { "key": "Hands per Carton", "value": "4, 5, 6 Hands" },
        { "key": "Packing Type", "value": "Vacuum Sealed Poly Bag in Corrugated Box" }
      ],
      "nutritionalInfo": [
        { "nutrient": "Calories", "value": "89 kcal / 100g" },
        { "nutrient": "Potassium", "value": "358 mg" }
      ],
      "packagingOptions": [
        "13.5 kg Net Weight Export Cartons",
        "18.14 kg (40 lbs) International Standard Cartons"
      ],
      "grades": ["Premium Class A Export"],
      "applications": ["Wholesale Ripening Rooms", "Supermarket Chains", "Food Service"],
      "faqs": [
        { "q": "What temperature is recommended during reefer shipping?", "a": "Bananas must be maintained at strictly +13.5°C to avoid chilling injury." }
      ],
      "relatedProductIds": ["mangoes", "grapes", "lemons"]
    },

    {
      "id": "oranges",
      "slug": "oranges",
      "categoryId": "fresh-fruits",
      "categoryName": "Fresh Fruits",
      "name": "Fresh Indian Oranges & Mandarins",
      "hsCode": "08051000",
      "tagline": "Nagpur Oranges & Kinnow Mandarins",
      "heroImage": "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=1200&q=80"],
      "overview": "India's citrus belt produces sweet, juicy Nagpur Oranges and Kinnow Mandarins. Sharp Global Exim exports washed, fungicide-waxed oranges to Gulf and Asian markets.",
      "description": "Handpicked from certified orchards, washed, graded by weight/diameter, coated with food-grade carnauba wax to prevent moisture loss, and packed in vented cartons.",
      "origin": "Nagpur (Maharashtra), Punjab, Coorg (Karnataka), India",
      "harvestSeason": "November to April",
      "moq": "1 x 40ft Reefer Container (24 MT)",
      "loadingCapacity": "24 MT in 40ft Reefer Container",
      "shelfLife": "40 to 50 Days at 5°C to 7°C",
      "storageTemp": "5°C to 7°C",
      "exportMarkets": "UAE, Saudi Arabia, Bangladesh, Malaysia, Singapore, Oman",
      "qualityAssurance": "Food-grade Carnauba Waxing, APEDA Certified, Weight Sorted",
      "privateLabel": "Available",
      "benefits": ["High Vitamin C Content", "Sweet & Tangy Juice Profile", "Food-Grade Waxed for Long Life"],
      "varieties": [
        { "name": "Nagpur Orange", "desc": "Famous Indian mandarin with easy-peel skin and sweet juicy segments." },
        { "name": "Kinnow", "desc": "High juice hybrid citrus variety grown in Punjab with rich sugar content." },
        { "name": "Coorg Orange", "desc": "GI tagged citrus from Karnataka with distinct sweet-aroma profile." },
        { "name": "Valencia", "desc": "Smooth skinned orange excellent for commercial juice extraction." },
        { "name": "Mosambi (Sweet Lime)", "desc": "Mild, non-acidic sweet lime variety popular in fresh juice bars." }
      ],
      "specifications": [
        { "key": "Diameter", "value": "65mm to 85mm" },
        { "key": "Juice Content", "value": "45% Minimum" },
        { "key": "Brix", "value": "11° to 14°" }
      ],
      "nutritionalInfo": [{ "nutrient": "Vitamin C", "value": "53.2 mg per 100g" }],
      "packagingOptions": ["10 kg / 15 kg Telescopic Vented Cartons"],
      "grades": ["Grade A Select"],
      "applications": ["Supermarket Chains", "Juice Processing Plants"],
      "faqs": [{ "q": "Are oranges waxed?", "a": "Yes, coated with approved food-grade carnauba wax for export retention." }],
      "relatedProductIds": ["lemons", "mangoes", "grapes"]
    },

    {
      "id": "lemons",
      "slug": "lemons",
      "categoryId": "fresh-fruits",
      "categoryName": "Fresh Fruits",
      "name": "Fresh Yellow & Green Lemons",
      "hsCode": "08055000",
      "tagline": "Kagzi & Eureka Export Quality Lemons",
      "heroImage": "https://images.unsplash.com/photo-1534531141161-e49d1182749e?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1534531141161-e49d1182749e?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Indian Kagzi lemons are renowned for thin rind, high citric acid, and intense aroma. Sourced from Andhra Pradesh and Gujarat.",
      "description": "We supply uniform green and yellow lemons washed, sorted, and packed in mesh bags or ventilated cartons.",
      "origin": "Andhra Pradesh, Gujarat, Maharashtra, India",
      "harvestSeason": "Year-Round",
      "moq": "1 MT (Air) / 1 x 20ft Reefer Container (Sea)",
      "loadingCapacity": "7-8 MT in 20ft Reefer / 16 MT in 40ft Reefer",
      "shelfLife": "30 to 45 Days at 8°C to 10°C",
      "storageTemp": "8°C to 10°C",
      "exportMarkets": "UAE, Qatar, Saudi Arabia, Kuwait, Maldives, Malaysia",
      "qualityAssurance": "APEDA Certified, Phytosanitary Inspection",
      "privateLabel": "Available in 3kg, 5kg net bags",
      "benefits": ["Thin Skin & Maximum Juice Yield", "High Citric Acid Purity", "Strong Aroma"],
      "varieties": [
        { "name": "Kagzi Lemon", "desc": "Traditional Indian thin-skinned lemon with exceptionally high juice yield." },
        { "name": "Eureka", "desc": "Standard commercial lemon with bright yellow rind and tart flavor." },
        { "name": "Meyer", "desc": "Slightly sweeter lemon hybrid preferred by gourmet chefs." },
        { "name": "Seedless Lemon", "desc": "Modern seedless cultivar designed for convenience in food service." },
        { "name": "Premium Yellow", "desc": "Fully tree-matured bright yellow lemons for retail display." }
      ],
      "specifications": [
        { "key": "Size", "value": "35mm to 50mm" },
        { "key": "Juice Content", "value": "40% Minimum" }
      ],
      "nutritionalInfo": [{ "nutrient": "Vitamin C", "value": "53 mg per 100g" }],
      "packagingOptions": ["3 kg / 5 kg / 7 kg Net Mesh Bags / Corrugated Boxes"],
      "grades": ["Grade A Fresh"],
      "applications": ["Retail Supermarkets", "Culinary & Beverage Industry"],
      "faqs": [{ "q": "Can you supply green lemons?", "a": "Yes, we export both green and full-yellow lemons according to buyer specifications." }],
      "relatedProductIds": ["oranges", "green-chilli", "mangoes"]
    },

    // ---------------------------------------------------
    // CATEGORY 2: FRESH VEGETABLES
    // ---------------------------------------------------
    {
      "id": "green-chilli",
      "slug": "green-chilli",
      "categoryId": "fresh-vegetables",
      "categoryName": "Fresh Vegetables",
      "name": "Fresh Green Chilli",
      "hsCode": "07096010",
      "tagline": "Pungent, Vibrant Green & Extra Crisp Export Quality Chillies",
      "heroImage": "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=1200&q=80"],
      "overview": "India is the world's largest producer and exporter of green chillies. Sharp Global Exim delivers fresh, washed, stem-on or stem-removed G4, Jwala, and Bullet chillies packed in corrugated vent boxes.",
      "description": "Sourced directly from Andhra Pradesh and Maharashtra farms, our export-grade green chillies are handpicked for uniform size, vibrant shine, and long shelf life in refrigerated containers.",
      "origin": "Andhra Pradesh, Maharashtra, Gujarat, India",
      "harvestSeason": "Year-Round",
      "moq": "1 MT (Air) / 1 x 40ft Reefer Container (Sea)",
      "loadingCapacity": "7 MT in 20ft Reefer / 14 MT in 40ft Reefer",
      "shelfLife": "21 to 30 Days at 7°C to 10°C",
      "storageTemp": "7°C to 10°C (85-90% Relative Humidity)",
      "exportMarkets": "UAE, Saudi Arabia, Qatar, Kuwait, Oman, UK, Germany, Netherlands, Malaysia, Singapore",
      "qualityAssurance": "ISO 22000, APEDA Certified, Phytosanitary Certificate, GlobalGAP Compliant",
      "privateLabel": "Available in customized 3.5kg, 4kg vented cartons",
      "benefits": ["Rich in Vitamin C & Capsaicin", "Vibrant Natural Green Color", "Low Moisture Loss"],
      "varieties": [
        { "name": "G4 Green Chilli", "desc": "Length 7-10 cm, medium spicy, high demand in Gulf and European markets." },
        { "name": "Jwala Green Chilli", "desc": "Length 10-14 cm, slender, highly pungent." },
        { "name": "Bullet Green Chilli", "desc": "Length 4-6 cm, thick skin, intensely hot." },
        { "name": "Long Green Chilli", "desc": "Mildly spicy long chillies for slicing and stuffing." },
        { "name": "Bird's Eye Chilli", "desc": "Small fiery chilli with extreme SHU pungency rating." },
        { "name": "Green Chilli Oil", "desc": "Supercritical CO2 extracted green chilli oleoresin for industrial seasonings." }
      ],
      "specifications": [
        { "key": "Length", "value": "5cm to 14cm" },
        { "key": "Pungency", "value": "25,000 to 65,000 SHU" },
        { "key": "Defect Rate", "value": "< 1%" }
      ],
      "nutritionalInfo": [{ "nutrient": "Capsaicin", "value": "High Active Content" }],
      "packagingOptions": ["3.5 kg / 4.0 kg Corrugated Boxes", "Thermocol Boxes with Ice Packs"],
      "grades": ["Grade A Export Quality"],
      "applications": ["Supermarkets", "Pickling Industry", "Hot Sauce Factories"],
      "faqs": [{ "q": "Do you offer stemless green chillies?", "a": "Yes, we provide both stem-on and de-stemmed green chillies." }],
      "relatedProductIds": ["onions", "lemons", "drumstick"]
    },

    {
      "id": "onions",
      "slug": "onions",
      "categoryId": "fresh-vegetables",
      "categoryName": "Fresh Vegetables",
      "name": "Fresh Indian Onions",
      "hsCode": "07031010",
      "tagline": "Nashik Red, White & Pink Onions",
      "heroImage": "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cf?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1618512496248-a07fe83aa8cf?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Nashik onions are globally prized for pungent aroma, firm bulbs, and long transport endurance.",
      "description": "We supply graded red, white, pink onions and shallots dried, cured, and packed in mesh net bags.",
      "origin": "Nashik, Pune (Maharashtra), Gujarat, India",
      "harvestSeason": "Year-Round",
      "moq": "1 x 40ft Ventilated Container (28 MT)",
      "loadingCapacity": "28 MT in 40ft Reefer/Vented Container",
      "shelfLife": "60 to 90 Days under proper ventilation",
      "storageTemp": "12°C to 15°C (65-70% Relative Humidity)",
      "exportMarkets": "UAE, Malaysia, Indonesia, Sri Lanka, Vietnam, Bangladesh, Saudi Arabia",
      "qualityAssurance": "APEDA Registered, Weight Grading, Fumigation Certified",
      "privateLabel": "Available in 5kg, 10kg, 18kg, 25kg, 50kg mesh bags",
      "benefits": ["Strong Pungency", "Thick Dry Outer Skin", "Minimal Sprouting"],
      "varieties": [
        { "name": "Red Onion", "desc": "Deep red dry skin, pungent white-purple flesh, standard export bulb." },
        { "name": "White Onion", "desc": "Mild sweet white onion preferred for dehydrating into powder/flakes." },
        { "name": "Pink Onion", "desc": "Medium-pungent pinkish skin with excellent culinary versatility." },
        { "name": "Yellow Onion", "desc": "Golden skin onion favored in European & Far East cooking." },
        { "name": "Shallots (Small Onion)", "desc": "Small gourmet shallots with high flavor concentration." }
      ],
      "specifications": [
        { "key": "Size Calibration", "value": "25mm-35mm, 45mm+, 55mm+, 60mm+" },
        { "key": "Moisture", "value": "Dry Skin Cured" }
      ],
      "nutritionalInfo": [{ "nutrient": "Quercetin", "value": "High Antioxidant Compound" }],
      "packagingOptions": ["5 kg, 10 kg, 25 kg Lenox Mesh Net Bags"],
      "grades": ["Grade A Select Export"],
      "applications": ["Wholesale Produce Markets", "Dehydration Plants", "Retail Chains"],
      "faqs": [{ "q": "What onion sizes do you supply?", "a": "We sort into 25-35mm (small), 45-55mm (medium), and 55mm+ (large) sizes." }],
      "relatedProductIds": ["green-chilli", "rice", "drumstick"]
    },

    {
      "id": "rice",
      "slug": "rice",
      "categoryId": "fresh-vegetables",
      "categoryName": "Fresh Vegetables",
      "name": "Premium Indian Basmati & Non-Basmati Rice",
      "hsCode": "10063020",
      "tagline": "1121 Basmati, Sona Masoori & Traditional Grains",
      "heroImage": "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Indian Basmati rice is celebrated worldwide for its unparalleled aroma, slender grain elongation, and delicate taste.",
      "description": "Sharp Global Exim supplies aged 1121 Steam/Parboiled Basmati, Traditional Basmati, Sona Masoori, IR64, and Ponni rice in non-woven, BOPP, and jute bags.",
      "origin": "Punjab, Haryana, Andhra Pradesh, Telangana, India",
      "harvestSeason": "October to December (Available Year-Round Aged)",
      "moq": "1 x 20ft Container (24 to 26 MT)",
      "loadingCapacity": "25 MT in 20ft Dry Container",
      "shelfLife": "24 Months",
      "storageTemp": "Ambient Dry Storage",
      "exportMarkets": "Saudi Arabia, UAE, Iran, Iraq, USA, UK, Kuwait, Canada, Australia",
      "qualityAssurance": "FSSAI, ISO 22000, HACCP, APEDA Rice Export Certification, GMO Free",
      "privateLabel": "Full OEM branding with 5kg, 10kg, 20kg, 40kg printed bags",
      "benefits": ["2x Elongation Upon Cooking", "Aged Minimum 12 Months", "Non-Sticky Grain Separation"],
      "varieties": [
        { "name": "1121 Basmati", "desc": "World's longest grain rice (8.35mm average un-cooked grain length)." },
        { "name": "Traditional Basmati", "desc": "Authentic aromatic basmati cultivated at Himalayan foothills." },
        { "name": "Sona Masoori", "desc": "Lightweight aromatic non-basmati rice widely consumed across South India & USA." },
        { "name": "IR64 Parboiled", "desc": "Economical long grain rice with high cooking yield." },
        { "name": "Ponni Rice", "desc": "Nutritious South Indian staple rice variety." },
        { "name": "PR11 Basmati", "desc": "Popular non-aromatic long grain basmati alternative." },
        { "name": "Jeera Samba", "desc": "Tiny aromatic grain rice prized for Biryani preparation." }
      ],
      "specifications": [
        { "key": "Average Grain Length", "value": "8.35 mm (1121 Basmati)" },
        { "key": "Moisture", "value": "12.5% Maximum" },
        { "key": "Broken", "value": "1% Max" },
        { "key": "Purity", "value": "95% Minimum" }
      ],
      "nutritionalInfo": [{ "nutrient": "Carbohydrates", "value": "78g per 100g" }],
      "packagingOptions": ["5kg, 10kg, 20kg, 40kg Non-Woven / BOPP / Jute Bags"],
      "grades": ["Extra Long Grain Raw / Steam / Sella"],
      "applications": ["Supermarket Brands", "HORECA Fine Dining", "Government Tenders"],
      "faqs": [{ "q": "Is your rice aged?", "a": "Yes, our premium Basmati varieties are aged between 12 to 24 months." }],
      "relatedProductIds": ["onions", "green-chilli", "indian-spices"]
    },

    {
      "id": "drumstick",
      "slug": "drumstick",
      "categoryId": "fresh-vegetables",
      "categoryName": "Fresh Vegetables",
      "name": "Fresh Drumstick & Organic Moringa",
      "hsCode": "07099990",
      "tagline": "PKM1, PKM2 & Organic Moringa Leaf Products",
      "heroImage": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Moringa Oleifera (Drumstick) is a nutrient superfood exported fresh or processed into leaf powder.",
      "description": "We export dark green tender drumsticks (PKM1/PKM2) and certified organic moringa powders.",
      "origin": "Tamil Nadu, Andhra Pradesh, India",
      "harvestSeason": "Year-Round",
      "moq": "500 kg (Air Freight) / 1 x 20ft Reefer",
      "loadingCapacity": "7 MT in 20ft Reefer",
      "shelfLife": "15 to 20 Days at 10°C",
      "storageTemp": "10°C",
      "exportMarkets": "UAE, Qatar, UK, USA, Germany, Malaysia, Singapore",
      "qualityAssurance": "APEDA Certified, Phytosanitary Inspection, Organic NOP/NPOP",
      "privateLabel": "Available",
      "benefits": ["Superfood Packed with 90+ Nutrients", "Tender Seeds & Soft Pods", "Zero Pesticide Residue"],
      "varieties": [
        { "name": "PKM1 Drumstick", "desc": "Pods length 45-60cm, dark green, fleshy pulp, tender seeds." },
        { "name": "PKM2 Drumstick", "desc": "Longer pod variety with extra pulp content." },
        { "name": "ODC3 Variety", "desc": "High yield traditional drumstick with long shelf life." },
        { "name": "Organic Moringa Powder", "desc": "Dehydrated shade-dried leaf powder rich in protein and vitamins." }
      ],
      "specifications": [
        { "key": "Pod Length", "value": "45 cm to 65 cm" },
        { "key": "Color", "value": "Dark Green" }
      ],
      "nutritionalInfo": [{ "nutrient": "Protein", "value": "27g per 100g (Leaf Powder)" }],
      "packagingOptions": ["5 kg Vented Corrugated Boxes"],
      "grades": ["Grade A Fresh Pods"],
      "applications": ["Fresh Produce Retail", "Nutraceutical Supplements"],
      "faqs": [{ "q": "How is fresh drumstick air shipped?", "a": "Packed in thermocol boxes with gel ice packs to maintain 10°C." }],
      "relatedProductIds": ["leafy-vegetables", "green-chilli", "onions"]
    },

    {
      "id": "leafy-vegetables",
      "slug": "leafy-vegetables",
      "categoryId": "fresh-vegetables",
      "categoryName": "Fresh Vegetables",
      "name": "Fresh Indian Leafy Vegetables",
      "hsCode": "07099910",
      "tagline": "Air-Shipped Fresh Herbs & Greens",
      "heroImage": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Air-freighted fresh leafy greens delivered within 24-48 hours of harvest to Gulf and European cities.",
      "description": "Handpicked spinach, coriander, mint, curry leaves, fenugreek, moringa leaves, amaranth, mustard greens, spring onion, and dill leaves.",
      "origin": "Maharashtra, Telangana, Karnataka, India",
      "harvestSeason": "Year-Round",
      "moq": "300 kg (Air Cargo shipments)",
      "loadingCapacity": "Air Freight LD3/Palletized Cargo",
      "shelfLife": "7 to 10 Days at 2°C to 4°C",
      "storageTemp": "2°C to 4°C",
      "exportMarkets": "UAE, Qatar, Saudi Arabia, Kuwait, UK, Singapore",
      "qualityAssurance": "APEDA Registered, Hydro-Cooled, Ozone Washed",
      "privateLabel": "Available in consumer bunches and thermocol boxes",
      "benefits": ["Ultra Fresh Harvested Same Day", "Hydro-Cooled Moisture Lock", "100% Residue Safe"],
      "varieties": [
        { "name": "Spinach (Palak)", "desc": "Tender green broad leaves." },
        { "name": "Coriander (Dhania)", "desc": "Aromatic fresh herb bunches." },
        { "name": "Mint (Pudina)", "desc": "Intensely fragrant mint leaves." },
        { "name": "Curry Leaves", "desc": "Essential South Asian seasoning leaf with long aroma retention." },
        { "name": "Fenugreek (Methi)", "desc": "Nutritious slightly bitter green leaf." },
        { "name": "Moringa Leaves", "desc": "Fresh nutrient-dense drumstick leaves." },
        { "name": "Amaranth (Chaulai)", "desc": "Red and green amaranth greens." },
        { "name": "Mustard Greens (Sarson)", "desc": "Pungent traditional winter green." },
        { "name": "Spring Onion", "desc": "Crisp green stalks with tender bulbs." },
        { "name": "Dill Leaves (Suva)", "desc": "Feathery aromatic culinary herb." }
      ],
      "specifications": [{ "key": "Washing", "value": "Triple Ozone Washed" }],
      "nutritionalInfo": [{ "nutrient": "Iron & Folate", "value": "Rich Source" }],
      "packagingOptions": ["Thermocol Boxes with Dry Ice Packs (Air Cargo)"],
      "grades": ["Premium Fresh Farm Select"],
      "applications": ["Ethnic Retail Chains", "Supermarkets", "Restaurants"],
      "faqs": [{ "q": "What is the delivery time?", "a": "Air freighted within 24-36 hours from field harvest." }],
      "relatedProductIds": ["drumstick", "green-chilli", "lemons"]
    },

    // ---------------------------------------------------
    // CATEGORY 3: SEAFOOD
    // ---------------------------------------------------
    {
      "id": "frozen-shrimps",
      "slug": "frozen-shrimps",
      "categoryId": "seafood",
      "categoryName": "Seafood",
      "name": "Frozen Indian Shrimps & Prawns",
      "hsCode": "03061720",
      "tagline": "Vannamei & Black Tiger Shrimps - IQF & Block Frozen",
      "heroImage": "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=1200&q=80"],
      "overview": "India is the world's leading exporter of frozen Vannamei and Black Tiger shrimp. Sharp Global Exim delivers fully traceable, BAP-certified shrimp from coastal Andhra Pradesh and Gujarat.",
      "description": "Processed in state-of-the-art EU approved plants. Available in HOSO, HLSO, PDTO, PD, EZ Peel forms, IQF or Block frozen.",
      "origin": "Andhra Pradesh, Odisha, Gujarat, India",
      "harvestSeason": "Year-Round",
      "moq": "1 x 40ft Reefer Container (24 to 26 MT)",
      "loadingCapacity": "25 MT in 40ft High Cube Reefer",
      "shelfLife": "24 Months at -18°C or lower",
      "storageTemp": "-18°C or lower",
      "exportMarkets": "USA, EU Countries, China, Japan, Vietnam, UAE, Canada",
      "qualityAssurance": "USFDA Approved, EU Export Approved, HACCP, BRCGS, BAP 4-Star Certified",
      "privateLabel": "Custom printed retail bags (1lb, 2lb, 1kg) and master cartons",
      "benefits": ["Farm Traceability", "Antibiotic Residue Free", "Superior Texture & Fresh Taste"],
      "varieties": [
        { "name": "Vannamei White Shrimp", "desc": "Sustainably farmed white leg shrimp, uniform sizing, sweet flavor." },
        { "name": "Black Tiger Shrimp", "desc": "Large ocean/farmed tiger shrimp with distinctive dark stripes and firm meat." },
        { "name": "Pink Shrimp", "desc": "Wild-caught marine shrimp with natural sweet pink coloration." },
        { "name": "Brown Shrimp", "desc": "Wild marine shrimp favored for canning and processing." },
        { "name": "Wild Deep-Sea Shrimp", "desc": "Ocean caught shrimp from deep coastal waters of Indian Ocean." }
      ],
      "specifications": [
        { "key": "Processing Styles", "value": "HOSO, HLSO, PDTO, PD, EZ Peel" },
        { "key": "Freezing Method", "value": "IQF (Individually Quick Frozen) / Block Frozen" },
        { "key": "Count Sizes", "value": "16/20, 21/25, 26/30, 31/40, 41/50, 51/60, 61/70 per lb" },
        { "key": "Glazing", "value": "0% to 25% Protective Ice Glaze" }
      ],
      "nutritionalInfo": [{ "nutrient": "Protein", "value": "24g per 100g" }],
      "packagingOptions": ["10 x 1kg IQF Retail Printed Bags", "6 x 2kg Block Frozen Inner Cartons"],
      "grades": ["Grade A Export Standard"],
      "applications": ["Seafood Wholesalers", "Supermarket Chains", "Seafood Processing Factories"],
      "faqs": [{ "q": "Are your shrimp antibiotic free?", "a": "Yes, 100% tested and certified free of Chloramphenicol & Nitrofurans by EIC." }],
      "relatedProductIds": ["frozen-fish"]
    },

    {
      "id": "frozen-fish",
      "slug": "frozen-fish",
      "categoryId": "seafood",
      "categoryName": "Seafood",
      "name": "Frozen Marine & Freshwater Fish",
      "hsCode": "03038990",
      "tagline": "Seer Fish, Pomfret, Ribbon Fish, Tuna & Mackerel",
      "heroImage": "https://images.unsplash.com/photo-1534483509719-3feaee7c30da?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1534483509719-3feaee7c30da?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Harvested from the Arabian Sea and Bay of Bengal, processed under strict sanitary conditions.",
      "description": "Whole round, gutted, or fillet frozen fish including Seer Fish, Pomfret, Ribbon Fish, Yellowfin Tuna, Indian Mackerel, Sardine, Tilapia, Catla, Rohu, and Hilsa.",
      "origin": "Gujarat, Maharashtra, Kerala, West Bengal, India",
      "harvestSeason": "August to May",
      "moq": "1 x 40ft Reefer Container (26 MT)",
      "loadingCapacity": "26 MT in 40ft Reefer Container",
      "shelfLife": "24 Months at -18°C",
      "storageTemp": "-18°C or lower",
      "exportMarkets": "China, Thailand, Vietnam, UAE, Saudi Arabia, USA, Europe",
      "qualityAssurance": "EIC Certified, EU Approved Plant, HACCP Compliant",
      "privateLabel": "Available",
      "benefits": ["Ocean-Fresh Blast Frozen", "High Omega-3 Fatty Acids", "Strict Chemical-Free Processing"],
      "varieties": [
        { "name": "Seer Fish (King Mackerel)", "desc": "Premium firm-fleshed steak fish." },
        { "name": "Silver / Black Pomfret", "desc": "Prized delicacy in Middle Eastern and Asian cuisine." },
        { "name": "Ribbon Fish", "desc": "Whole round grade A ribbon fish for Far East markets." },
        { "name": "Yellowfin Tuna", "desc": "Sashimi and canning grade tuna." },
        { "name": "Indian Mackerel", "desc": "Rich oily fish packed in blast frozen blocks." },
        { "name": "Sardine", "desc": "High omega-3 small marine fish." },
        { "name": "Tilapia", "desc": "Farm raised clean fillet or whole gutted tilapia." },
        { "name": "Catla & Rohu", "desc": "Freshwater carps popular in South Asian diaspora markets." },
        { "name": "Hilsa (Ilish)", "desc": "Golden silver prized Bengalee delicacy." }
      ],
      "specifications": [
        { "key": "Catch Type", "value": "Wild Caught Marine / Sustainable Aquaculture" },
        { "key": "Processing", "value": "Whole Round / GGS / Fillet / Steaks" }
      ],
      "nutritionalInfo": [{ "nutrient": "Omega-3", "value": "Rich Natural Content" }],
      "packagingOptions": ["10 kg / 20 kg Master Cartons (IWP or Block Frozen)"],
      "grades": ["Grade A Sea Frozen"],
      "applications": ["Fish Processing Facilities", "Wholesale Seafood Distributors"],
      "faqs": [{ "q": "What is the freezing technology used?", "a": "Air Blast Freezing at -40°C followed by -18°C storage." }],
      "relatedProductIds": ["frozen-shrimps"]
    },

    // ---------------------------------------------------
    // CATEGORY 4: COFFEE
    // ---------------------------------------------------
    {
      "id": "araku-coffee",
      "slug": "araku-coffee",
      "categoryId": "coffee",
      "categoryName": "Coffee",
      "name": "Araku Valley Specialty Coffee",
      "hsCode": "09011110",
      "tagline": "Single-Origin Shade-Grown Organic Arabica & Robusta",
      "heroImage": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Cultivated at 900-1100m elevation in the Eastern Ghats of Andhra Pradesh by indigenous tribal farmers. Araku coffee has won international awards for rich chocolatey notes and velvety aroma.",
      "description": "Sharp Global Exim offers raw green coffee beans, artisan roasted beans, micro-milled ground coffee, certified organic lots, and private label OEM packaging.",
      "origin": "Araku Valley, Visakhapatnam, Andhra Pradesh, India",
      "harvestSeason": "November to February",
      "moq": "1 x 20ft Container (18 MT for Green Beans) / 500 kg for Roasted",
      "loadingCapacity": "18.5 MT in 20ft Container",
      "shelfLife": "24 Months (Green Beans) / 12 Months (Roasted Vacuum Bags)",
      "storageTemp": "Cool Dry Storage (15°C to 20°C)",
      "exportMarkets": "France, Switzerland, Germany, USA, Japan, South Korea, UAE",
      "qualityAssurance": "Coffee Board of India Certified, USDA Organic, ECOCERT, Fair Trade",
      "privateLabel": "Custom foil valve pouches (250g, 500g, 1kg) with private branding",
      "benefits": ["85+ Specialty Cup Score", "Shade Grown under Silver Oak & Pepper Vines", "Zero Synthetic Chemicals"],
      "varieties": [
        { "name": "Green Coffee Beans", "desc": "Raw unroasted Arabica Plantation A & Specialty Micro-Lots." },
        { "name": "Roasted Coffee Beans", "desc": "Medium & Dark roast whole beans customized for espresso blends." },
        { "name": "Ground Specialty Coffee", "desc": "Precision ground for French Press, Drip, Pour-Over, or Espresso." },
        { "name": "Organic Certified Coffee", "desc": "100% ECOCERT & USDA Organic certified beans." },
        { "name": "Private Label Coffee", "desc": "Turnkey retail packaging with custom degassing valve pouches." }
      ],
      "specifications": [
        { "key": "Elevation", "value": "900m to 1100m ASL" },
        { "key": "Screen Size", "value": "Screen 17/18 (Plantation A)" },
        { "key": "Moisture", "value": "10.5% to 11.5%" },
        { "key": "Cupping Notes", "value": "Dark Chocolate, Caramel, Wild Berry, Citrus Finish" }
      ],
      "nutritionalInfo": [{ "nutrient": "Caffeine", "value": "1.2% Natural Content" }],
      "packagingOptions": ["60 kg Jute Bags with GrainPro Liners (Green Beans)", "250g / 1kg Valve Pouches"],
      "grades": ["Specialty Grade 1 Micro-Lot", "Plantation A Export Grade"],
      "applications": ["Specialty Coffee Roasters", "Gourmet Supermarkets", "Private Label Coffee Brands"],
      "faqs": [{ "q": "Can you provide specific roast profiles?", "a": "Yes, our master roasters customize light, medium, or dark roast profiles." }],
      "relatedProductIds": ["indian-spices", "rice"]
    },

    // ---------------------------------------------------
    // CATEGORY 5: COCONUT PRODUCTS
    // ---------------------------------------------------
    {
      "id": "fresh-coconut",
      "slug": "fresh-coconut",
      "categoryId": "coconut-products",
      "categoryName": "Coconut Products",
      "name": "Fresh Indian Coconuts",
      "hsCode": "08011910",
      "tagline": "Tender, Semi-Husked & Fully-Husked Coconuts",
      "heroImage": "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Sourced from Pollachi (Tamil Nadu) and Konkan coast, known for high water content and thick sweet copra.",
      "description": "We supply Tender green coconuts for fresh water, Semi-husked brown coconuts for retail, and Fully-husked coconuts for food processing.",
      "origin": "Pollachi (Tamil Nadu), Kerala, Karnataka, India",
      "harvestSeason": "Year-Round",
      "moq": "1 x 40ft Dry Container (approx. 45,000 to 48,000 nuts)",
      "loadingCapacity": "48,000 Nuts in 40ft High Cube Container",
      "shelfLife": "60 to 75 Days",
      "storageTemp": "Ambient dry / 13°C for tender coconuts",
      "exportMarkets": "UAE, Saudi Arabia, Kuwait, Qatar, UK, Netherlands, USA",
      "qualityAssurance": "Coconut Development Board Certified, Phytosanitary Certificate",
      "privateLabel": "Available in mesh bags (25 nuts / bag)",
      "benefits": ["High Oil Content (65%+)", "Thick Kernel Flesh", "Zero Rot or Decay Guarantee"],
      "varieties": [
        { "name": "Tender Green Coconut", "desc": "Harvested at 7 months for 400ml+ sweet electrolyte water." },
        { "name": "Semi-Husked Coconut", "desc": "Husked leaving tuft over eyes to protect germinating points." },
        { "name": "Fully-Husked Coconut", "desc": "Clean outer shell for immediate industrial oil/powder processing." },
        { "name": "Mature Brown Coconut", "desc": "High copra yield coconut for cooking and retail." }
      ],
      "specifications": [
        { "key": "Nut Weight", "value": "550g to 650g+ per nut" },
        { "key": "Circumference", "value": "12 to 14 inches" }
      ],
      "nutritionalInfo": [{ "nutrient": "Electrolytes", "value": "Rich Potassium & Magnesium" }],
      "packagingOptions": ["25 Nuts / 50 Nuts in PP Mesh Bags"],
      "grades": ["Pollachi Grade A Select"],
      "applications": ["Retail Grocery Chains", "Desiccated Coconut Mills", "Religious & Beverage Market"],
      "faqs": [{ "q": "Why Pollachi coconuts?", "a": "Pollachi coconuts are world famous for high nut weight and 65%+ copra oil yield." }],
      "relatedProductIds": ["coconut-products-derived", "araku-coffee"]
    },

    {
      "id": "coconut-products-derived",
      "slug": "coconut-products-derived",
      "categoryId": "coconut-products",
      "categoryName": "Coconut Products",
      "name": "Coconut Derivatives & Value-Added Products",
      "hsCode": "15131100",
      "tagline": "Virgin Oil, Desiccated Coconut, Milk, Flour, Coco Peat & Shell Charcoal",
      "heroImage": "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Complete spectrum of processed coconut derivatives manufactured in ISO & HACCP certified facilities.",
      "description": "Cold Pressed Virgin Coconut Oil (VCO), Sun-dried Copra, Fine/Medium Desiccated Coconut, Coconut Milk & Cream, Coconut Flour, Crunchy Coconut Chips, Coco Peat Bales (5kg), Coir Fiber, and Coconut Shell Charcoal / Activated Carbon.",
      "origin": "Tamil Nadu, Kerala, India",
      "harvestSeason": "Year-Round",
      "moq": "1 x 20ft Container (12 to 20 MT depending on product density)",
      "loadingCapacity": "24 MT for VCO / 22 MT for Coco Peat 5kg blocks",
      "shelfLife": "12 to 24 Months",
      "storageTemp": "Ambient Dry",
      "exportMarkets": "USA, EU, Australia, Japan, Middle East, South Korea",
      "qualityAssurance": "ISO 22000, HACCP, Organic NOP, Kosher, Halal Certified",
      "privateLabel": "Full retail jars, pouches, or horticultural brick wraps",
      "benefits": ["Cold-Pressed Unrefined VCO", "Low EC Compressed Coco Peat", "Food-Grade Pure Derivatives"],
      "varieties": [
        { "name": "Virgin Coconut Oil (VCO)", "desc": "Cold-pressed from fresh coconut milk, unrefined, high lauric acid." },
        { "name": "Milling Copra", "desc": "Sun-dried coconut halves with 6% max moisture for oil extraction." },
        { "name": "Desiccated Coconut Powder", "desc": "Fine and Medium grades, 65%+ fat, unsweetened." },
        { "name": "Coconut Milk & Cream", "desc": "UHT sterilized aseptic 17% and 24% fat culinary milk." },
        { "name": "Coconut Flour", "desc": "High fiber gluten-free baking flour." },
        { "name": "Coconut Chips", "desc": "Toasted crunchy organic coconut slice snacks." },
        { "name": "Pure Coconut Water", "desc": "Sterilized 100% natural coconut water in tetra packs." },
        { "name": "Coco Peat (Coir Pith)", "desc": "5kg compressed blocks (5:1 expansion) low EC <0.5 mS/cm for hydroponics." },
        { "name": "Coir Fiber", "desc": "Golden coir fiber bales for mattresses and erosion control mats." },
        { "name": "Coconut Shell Charcoal", "desc": "High fixed carbon shell charcoal and hookah/shisha briquettes." }
      ],
      "specifications": [
        { "key": "VCO Lauric Acid", "value": "48% to 52%" },
        { "key": "Coco Peat Expansion", "value": "75 Liters per 5kg block" }
      ],
      "nutritionalInfo": [{ "nutrient": "Lauric Acid", "value": "Medium Chain Triglycerides (MCT)" }],
      "packagingOptions": ["VCO: 500ml Glass Jars / 200L Drums", "Coco Peat: 5kg Blocks Palletized"],
      "grades": ["Food Grade / Industrial Grade / Horticultural Grade"],
      "applications": ["Cosmetic & Pharma", "Bakery & Confectionery", "Greenhouse Hydroponics"],
      "faqs": [{ "q": "Is your Coco Peat washed?", "a": "Yes, we produce Low EC (<0.5 mS/cm) washed coco peat specifically for commercial greenhouse growers." }],
      "relatedProductIds": ["fresh-coconut", "araku-coffee"]
    },

    // ---------------------------------------------------
    // CATEGORY 6: INDIAN SPICES
    // ---------------------------------------------------
    {
      "id": "turmeric",
      "slug": "turmeric",
      "categoryId": "indian-spices",
      "categoryName": "Indian Spices",
      "name": "Turmeric Finger & Turmeric Powder",
      "hsCode": "09103020",
      "tagline": "High Curcumin Alleppey & Salem Turmeric",
      "heroImage": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=1200&q=80"],
      "overview": "India produces 78% of global turmeric. Sharp Global Exim supplies high curcumin Alleppey, Nizamabad, and Salem turmeric fingers and steam-sterilized powder.",
      "description": "Polished double-washed turmeric fingers and fine mesh powder tested for zero Sudan dyes, lead chromate, and heavy metals.",
      "origin": "Telangana (Nizamabad), Tamil Nadu (Erode), Kerala (Alleppey), India",
      "harvestSeason": "January to April",
      "moq": "1 x 20ft Container (18 to 20 MT)",
      "loadingCapacity": "19 MT in 20ft Container",
      "shelfLife": "24 Months",
      "storageTemp": "Cool Dry Storage",
      "exportMarkets": "USA, Germany, UK, Japan, UAE, Malaysia, Netherlands, South Africa",
      "qualityAssurance": "Spice Board of India Certified, ASTA Compliant, Steam Sterilized, ETO/Gamma treated",
      "privateLabel": "Available in 100g, 250g, 1kg retail pouches and 25kg PP bags",
      "benefits": ["Curcumin Levels 3.5% to 5.5%+", "Natural Anti-Inflammatory & Antioxidant", "Zero Synthetic Color Additives"],
      "varieties": [
        { "name": "Turmeric Finger", "desc": "Polished whole turmeric fingers (Alleppey / Nizamabad / Salem)." },
        { "name": "Turmeric Powder", "desc": "100% pure fine ground powder, 80-100 mesh size." }
      ],
      "specifications": [
        { "key": "Curcumin Content", "value": "3.5% to 5.5% (as per contract)" },
        { "key": "Moisture", "value": "10% Max" },
        { "key": "Chromate / Sudan Dye", "value": "Absent / Negative" }
      ],
      "nutritionalInfo": [{ "nutrient": "Curcumin", "value": "Active Bioactive Compound" }],
      "packagingOptions": ["25 kg / 50 kg New Jute / PP Bags with inner liner"],
      "grades": ["Finger Polished Grade A", "Powder ASTA Grade"],
      "applications": ["Pharma & Nutraceutical Extraction", "Food Seasonings", "Retail Spice Packs"],
      "faqs": [{ "q": "Do you provide ETO or Steam Sterilization?", "a": "Yes, we provide Steam Sterilization or ETO according to country regulations." }],
      "relatedProductIds": ["red-chilli", "pepper", "cardamom"]
    },

    {
      "id": "red-chilli",
      "slug": "red-chilli",
      "categoryId": "indian-spices",
      "categoryName": "Indian Spices",
      "name": "Dry Red Chilli & Chilli Powder",
      "hsCode": "09042110",
      "tagline": "S17 Teja, Sannam S4 & Byadgi Red Chillies",
      "heroImage": "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=1200&q=80"],
      "overview": "From Guntur (Andhra Pradesh), the world capital of chilli trade. We supply S17 Teja (high SHU heat), Byadgi (deep red color low heat), and S4 Sannam.",
      "description": "Stem-on or stemless dry whole chillies, crushed chilli flakes, and paprika/chilli powder with guaranteed ASTA color units.",
      "origin": "Guntur (Andhra Pradesh), Byadgi (Karnataka), India",
      "harvestSeason": "February to May",
      "moq": "1 x 40ft HC Container (14 MT Whole / 24 MT Powder)",
      "loadingCapacity": "14 MT Whole in 40ft HC / 24 MT Powder in 20ft",
      "shelfLife": "24 Months",
      "storageTemp": "Cold Storage 10°C to preserve color",
      "exportMarkets": "China, USA, Vietnam, Thailand, Malaysia, Sri Lanka, UAE, Mexico",
      "qualityAssurance": "Spices Board Certified, Aflatoxin Tested (<5 ppb), ASTA Standard",
      "privateLabel": "Available",
      "benefits": ["Pungency from 15,000 to 90,000+ SHU", "High ASTA Deep Red Color Units", "Aflatoxin Safe"],
      "varieties": [
        { "name": "Red Chilli (Whole)", "desc": "S17 Teja, S4 Sannam, Byadgi, Wonder Hot." },
        { "name": "Chilli Powder", "desc": "Pure ground chilli powder in custom SHU heat grades." }
      ],
      "specifications": [
        { "key": "Pungency (SHU)", "value": "Teja: 75,000-90,000 SHU | Byadgi: 15,000-25,000 SHU" },
        { "key": "ASTA Color", "value": "50 to 160 ASTA" },
        { "key": "Stem", "value": "With Stem / Stemless" }
      ],
      "nutritionalInfo": [{ "nutrient": "Capsaicin", "value": "Natural Pungent Extract" }],
      "packagingOptions": ["25 kg / 50 kg PP Bags / Pressed Bales"],
      "grades": ["Guntur S17 Teja Supreme", "Byadgi Deep Red"],
      "applications": ["Oleoresin Extractors", "Hot Sauce Manufacturers", "Spice Blenders"],
      "faqs": [{ "q": "Can you guarantee low aflatoxin for EU market?", "a": "Yes, we conduct HPLC testing ensuring Aflatoxin B1 < 5 ppb and Total Aflatoxin < 10 ppb." }],
      "relatedProductIds": ["turmeric", "pepper", "cumin"]
    },

    {
      "id": "pepper",
      "slug": "pepper",
      "categoryId": "indian-spices",
      "categoryName": "Indian Spices",
      "name": "Malabar Black Pepper & White Pepper",
      "hsCode": "09041110",
      "tagline": "King of Spices - Tellicherry Black Pepper (TGSEB)",
      "heroImage": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Malabar black pepper from Kerala is world renowned for bold berry size, high piperine content, and intense pungency.",
      "description": "We export Tellicherry Garbled Special Extra Bold (TGSEB), TGB, MG1 black pepper berries and decorticated white pepper.",
      "origin": "Wayanad, Idukki (Kerala), Karnataka, India",
      "harvestSeason": "December to March",
      "moq": "1 x 20ft Container (15 MT)",
      "loadingCapacity": "15 MT in 20ft Container",
      "shelfLife": "36 Months",
      "storageTemp": "Ambient Dry",
      "exportMarkets": "USA, Germany, Italy, France, UK, Canada, Japan, Australia",
      "qualityAssurance": "Spices Board Certified, ASTA Clean, Piperine Verified",
      "privateLabel": "Available in pepper grinders and retail pouches",
      "benefits": ["Piperine Content 4.5% to 6.0%", "Bold Berry Sizing (4.25mm+)", "Unmatched Fragrance"],
      "varieties": [
        { "name": "Black Pepper", "desc": "Tellicherry TGSEB, TGB, MG1 whole black peppercorns." },
        { "name": "White Pepper", "desc": "Retretted decorticated cream-white peppercorns." }
      ],
      "specifications": [
        { "key": "Bulk Density", "value": "550 g/l to 600 g/l (GL)" },
        { "key": "Berry Size", "value": "4.25 mm to 4.75 mm (TGSEB)" }
      ],
      "nutritionalInfo": [{ "nutrient": "Piperine", "value": "Bioavailability Enhancer" }],
      "packagingOptions": ["25 kg / 50 kg Jute Bags with inner liner"],
      "grades": ["Tellicherry TGSEB Extra Bold"],
      "applications": ["Gourmet Food Industry", "Meat Processing", "Spice Grinders"],
      "faqs": [{ "q": "What is TGSEB grade?", "a": "TGSEB stands for Tellicherry Garbled Special Extra Bold, representing the largest 4.75mm+ peppercorns." }],
      "relatedProductIds": ["turmeric", "cardamom", "cloves"]
    },

    {
      "id": "cardamom",
      "slug": "cardamom",
      "categoryId": "indian-spices",
      "categoryName": "Indian Spices",
      "name": "Green & Black Cardamom",
      "hsCode": "09083110",
      "tagline": "Queen of Spices - Small Green Cardamom & Large Black Cardamom",
      "heroImage": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Harvested from the Western Ghats (Idukki, Kerala) and Sikkim. Small green cardamom (Alleppey Green Extra Bold - AGEB) is globally renowned for intense eucalyptus-lemon aroma.",
      "description": "Hand-picked green cardamom pods (8mm+ AGEB, 7mm+ AGB) and smoky large black cardamom pods.",
      "origin": "Idukki (Kerala), Sikkim, India",
      "harvestSeason": "August to March",
      "moq": "500 kg (Air Freight) / 1 x 20ft Container",
      "loadingCapacity": "10 MT in 20ft Container",
      "shelfLife": "24 Months",
      "storageTemp": "Cool Dark Dry Storage",
      "exportMarkets": "Saudi Arabia, UAE, Kuwait, Qatar, Jordan, Syria, USA, UK, Nordic Countries",
      "qualityAssurance": "Spices Board Certified, Color Retained Electric Dryer Processing",
      "privateLabel": "Available in 50g, 100g, 250g, 500g luxury zip pouches",
      "benefits": ["8mm+ Extra Bold Pod Size", "Deep Natural Jade-Green Color", "High Volatile Oil (7-8%)"],
      "varieties": [
        { "name": "Green Cardamom", "desc": "AGEB (8mm+), AGB (7-8mm), AGS (6-7mm) green pods." },
        { "name": "Black Cardamom", "desc": "Large dark brown pods with smoky woody aroma." }
      ],
      "specifications": [
        { "key": "Pod Diameter", "value": "8mm+ (AGEB Grade)" },
        { "key": "Volatile Oil", "value": "7.0% Minimum" }
      ],
      "nutritionalInfo": [{ "nutrient": "Cineole & Terpinyl Acetate", "value": "Essential Aroma Oils" }],
      "packagingOptions": ["10 kg Vacuum Sealed Cartons with inner foil barrier"],
      "grades": ["Alleppey Green Extra Bold (AGEB) 8mm+"],
      "applications": ["Middle Eastern Gahwa Coffee", "Bakery & Confectionery", "Luxury Tea Blends"],
      "faqs": [{ "q": "How is color preserved?", "a": "Pods are cured in closed indirect-fired electric drying chambers preserving natural green chlorophyll." }],
      "relatedProductIds": ["pepper", "cloves", "cinnamon"]
    },

    {
      "id": "cumin",
      "slug": "cumin",
      "categoryId": "indian-spices",
      "categoryName": "Indian Spices",
      "name": "Cumin Seeds (Jeera) & Cumin Powder",
      "hsCode": "09093120",
      "tagline": "Pure Machine Cleaned & Color Sorted Cumin",
      "heroImage": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80"],
      "overview": "India is the world's premier producer of Cumin seeds. Sourced from Unjha (Gujarat) and Rajasthan.",
      "description": "Supplied in 99% / 99.5% purity machine cleaned or Sortex clean grades.",
      "origin": "Unjha (Gujarat), Rajasthan, India",
      "harvestSeason": "February to April",
      "moq": "1 x 20ft Container (13 MT)",
      "loadingCapacity": "13 MT in 20ft Container",
      "shelfLife": "24 Months",
      "storageTemp": "Ambient Dry",
      "exportMarkets": "USA, UAE, Mexico, Brazil, Spain, UK, Egypt, Vietnam",
      "qualityAssurance": "ASTA Quality Cleaned, Sortex 99.5%, ETO Sterilized",
      "privateLabel": "Available",
      "benefits": ["Distinct Warm Earthy Flavor", "High Essential Oil (2.5-3.5%)", "Zero Foreign Matter"],
      "varieties": [
        { "name": "Cumin Seeds", "desc": "Machine Cleaned 99% / Sortex Clean 99.5%." },
        { "name": "Cumin Powder", "desc": "Freshly ground fragrant cumin powder." }
      ],
      "specifications": [
        { "key": "Purity", "value": "99.5% Sortex Clean" },
        { "key": "Volatile Oil", "value": "2.5% Min" }
      ],
      "nutritionalInfo": [{ "nutrient": "Cuminaldehyde", "value": "Key Active Aromatic Compound" }],
      "packagingOptions": ["25 kg / 50 kg PP / Jute Bags"],
      "grades": ["Singapore Quality 99%", "Europe Sortex 99.5%"],
      "applications": ["Tex-Mex & Curry Seasonings", "Essential Oil Distillation"],
      "faqs": [{ "q": "Where is your processing unit?", "a": "We operate near Unjha, Gujarat—the hub of global cumin trade." }],
      "relatedProductIds": ["coriander", "turmeric", "red-chilli"]
    },

    {
      "id": "coriander",
      "slug": "coriander",
      "categoryId": "indian-spices",
      "categoryName": "Indian Spices",
      "name": "Coriander Seeds & Coriander Powder",
      "hsCode": "09092110",
      "tagline": "Eagle, Scoop & Badami Coriander Seeds",
      "heroImage": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Aromatic, citrus-noted coriander seeds grown in Ramganj Mandi (Rajasthan) and Madhya Pradesh.",
      "description": "Eagle, Scoop, Single X, Double X, and Green Sortex coriander seeds and ground powder.",
      "origin": "Rajasthan, Madhya Pradesh, Gujarat, India",
      "harvestSeason": "February to April",
      "moq": "1 x 20ft Container (10.5 MT)",
      "loadingCapacity": "10.5 MT in 20ft / 22 MT in 40ft HC",
      "shelfLife": "24 Months",
      "storageTemp": "Cool Dry Storage",
      "exportMarkets": "Malaysia, Indonesia, South Africa, UAE, UK, USA, Germany",
      "qualityAssurance": "Sortex Clean, ASTA Quality, ETO/Steam Treated",
      "privateLabel": "Available",
      "benefits": ["Sweet Citrusy Essential Oil Aroma", "Uniform Golden Yellow Seeds"],
      "varieties": [
        { "name": "Coriander Seeds", "desc": "Eagle, Scoop, Badami, Green Sortex quality." },
        { "name": "Coriander Powder", "desc": "Aromatic ground coriander powder." }
      ],
      "specifications": [
        { "key": "Purity", "value": "98% to 99.5% Sortex" }
      ],
      "nutritionalInfo": [{ "nutrient": "Linalool", "value": "Pleasant Citrus Terpene" }],
      "packagingOptions": ["25 kg Jute / PP Bags"],
      "grades": ["Eagle Quality", "Green Sortex Export"],
      "applications": ["Curry Powder Blends", "Pickling Spice Mixtures"],
      "faqs": [{ "q": "What is Eagle Quality?", "a": "Eagle Quality refers to standard split/whole golden coriander seeds widely used in commercial processing." }],
      "relatedProductIds": ["cumin", "turmeric", "fennel"]
    },

    {
      "id": "aromatic-seeds",
      "slug": "aromatic-seeds",
      "categoryId": "indian-spices",
      "categoryName": "Indian Spices",
      "name": "Fennel, Fenugreek, Mustard & Ajwain Seeds",
      "hsCode": "09096110",
      "tagline": "Premium Culinary & Medicinal Seeds",
      "heroImage": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Essential seed spices including Lucknow Green Fennel (Saunf), Small/Bold Fenugreek (Methi), Yellow/Black Mustard (Rai), and Ajwain (Bishop's Weed).",
      "description": "Cleaned, de-stoned, and color-sorted aromatic seeds sourced from Gujarat and Rajasthan.",
      "origin": "Gujarat, Rajasthan, Madhya Pradesh, India",
      "harvestSeason": "February to May",
      "moq": "1 x 20ft Container (14 to 18 MT)",
      "loadingCapacity": "18 MT in 20ft Container",
      "shelfLife": "24 Months",
      "storageTemp": "Ambient Dry",
      "exportMarkets": "USA, Middle East, Europe, Malaysia, Singapore, Canada",
      "qualityAssurance": "Sortex Cleaned, ASTA Standard, Micro-tested",
      "privateLabel": "Available",
      "benefits": ["Sweet Aniseed Flavor (Fennel)", "Digestive Benefits (Ajwain/Fenugreek)", "Pure Oil Seeds"],
      "varieties": [
        { "name": "Fennel Seeds (Saunf)", "desc": "Lucknow Green & Small Machine Cleaned Fennel." },
        { "name": "Fenugreek Seeds (Methi)", "desc": "Golden yellow cuboid seeds with high saponins." },
        { "name": "Mustard Seeds (Rai)", "desc": "Bold Black, Yellow, and Brown mustard seeds." },
        { "name": "Ajwain Seeds (Bishop Weed)", "desc": "Highly aromatic thymol-rich medicinal seeds." }
      ],
      "specifications": [{ "key": "Cleanliness", "value": "99.5% Sortex Clean" }],
      "nutritionalInfo": [{ "nutrient": "Thymol & Anethole", "value": "Natural Bioactive Compounds" }],
      "packagingOptions": ["25 kg / 50 kg PP Bags"],
      "grades": ["Grade A Sortex"],
      "applications": ["Confectionery Mouth Fresheners", "Pickle Industry", "Pharma Formulations"],
      "faqs": [{ "q": "What is Lucknow Fennel?", "a": "Lucknow Fennel is small, intensely sweet green fennel seed highly prized for mouth fresheners." }],
      "relatedProductIds": ["cumin", "coriander", "exotic-spices"]
    },

    {
      "id": "exotic-spices",
      "slug": "exotic-spices",
      "categoryId": "indian-spices",
      "categoryName": "Indian Spices",
      "name": "Cloves, Cinnamon, Nutmeg, Mace & Star Anise",
      "hsCode": "09071000",
      "tagline": "Exotic Whole Aromatics from Southern Hills",
      "heroImage": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Handpicked whole exotic spices from Kerala, Tamil Nadu, and North East hills.",
      "description": "Zanzibar-style Cloves, Ceylon-style Cinnamon/Cassia, Whole Nutmeg with Mace (Javitri), and Star Anise.",
      "origin": "Kerala, Tamil Nadu, Arunachal Pradesh, India",
      "harvestSeason": "Year-Round / Seasonal",
      "moq": "500 kg (Air) / 1 x 20ft Container",
      "loadingCapacity": "12 MT in 20ft Container",
      "shelfLife": "36 Months",
      "storageTemp": "Cool Dry",
      "exportMarkets": "USA, Middle East, UK, Germany, France, Japan",
      "qualityAssurance": "Hand Sorted, ASTA Standard, High Essential Oil",
      "privateLabel": "Available",
      "benefits": ["High Eugenol Content in Cloves", "Rich Fragrant Oils", "Hand Sorted Perfection"],
      "varieties": [
        { "name": "Cloves", "desc": "Handpicked whole head cloves with high eugenol oil." },
        { "name": "Cinnamon / Cassia", "desc": "Quills and rolled bark with warm sweet aroma." },
        { "name": "Nutmeg & Mace", "desc": "Whole shelled nutmeg nuts and scarlet red mace blades." },
        { "name": "Star Anise", "desc": "8-pointed star pods with anethole aroma." }
      ],
      "specifications": [{ "key": "Eugenol Content", "value": "15%+ in Cloves" }],
      "nutritionalInfo": [{ "nutrient": "Eugenol", "value": "Potent Antimicrobial Compound" }],
      "packagingOptions": ["10 kg / 25 kg Carton / Jute Box"],
      "grades": ["Handpicked Grade A"],
      "applications": ["Gourmet Culinary", "Essential Oil Extraction", "Perfumery"],
      "faqs": [{ "q": "Are cloves headless?", "a": "No, our premium cloves retain 95%+ intact crown heads." }],
      "relatedProductIds": ["cardamom", "pepper", "ginger-bayleaf"]
    },

    {
      "id": "ginger-bayleaf",
      "slug": "ginger-bayleaf",
      "categoryId": "indian-spices",
      "categoryName": "Indian Spices",
      "name": "Dry Ginger (Sun-Dried) & Tejpatta Bay Leaves",
      "hsCode": "09101110",
      "tagline": "Cochin Dry Ginger & Himalayan Bay Leaves",
      "heroImage": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Cochin Dry Ginger is celebrated globally for low fiber, rich gingerol, and lemon-spicy aroma.",
      "description": "Bleached and unbleached Cochin dry ginger rhizomes and Indian Tejpatta (Cinnamomum tamala) bay leaves.",
      "origin": "Kerala, Assam, Megalaya, Uttarakhand, India",
      "harvestSeason": "December to March",
      "moq": "1 x 20ft Container (12 MT)",
      "loadingCapacity": "12 MT in 20ft Container",
      "shelfLife": "24 Months",
      "storageTemp": "Ambient Dry",
      "exportMarkets": "USA, UK, Middle East, Netherlands, Germany, Japan",
      "qualityAssurance": "Spices Board Certified, ASTA Clean",
      "privateLabel": "Available",
      "benefits": ["High Gingerol Active Content", "Low Crude Fiber", "Warm Cinnamon-Clove Aroma (Bay Leaf)"],
      "varieties": [
        { "name": "Dry Ginger (Whole)", "desc": "Cochin NU (Non-Bleached) & Bleached dry ginger." },
        { "name": "Tejpatta (Indian Bay Leaf)", "desc": "Whole sun-dried aromatic Indian bay leaves." }
      ],
      "specifications": [{ "key": "Moisture", "value": "11% Max" }],
      "nutritionalInfo": [{ "nutrient": "Gingerol", "value": "Digestive & Anti-Nausea Compound" }],
      "packagingOptions": ["25 kg / 50 kg Jute / Mesh Bags"],
      "grades": ["Cochin NU Grade A"],
      "applications": ["Beverages & Gingerbread", "Herbal Teas", "Culinary Seasoning"],
      "faqs": [{ "q": "What is Cochin NU?", "a": "Cochin NU means Non-Bleached dry ginger processed naturally without sulfur dioxide." }],
      "relatedProductIds": ["garlic-products", "turmeric", "exotic-spices"]
    },

    {
      "id": "garlic-products",
      "slug": "garlic-products",
      "categoryId": "indian-spices",
      "categoryName": "Indian Spices",
      "name": "Fresh Garlic, Garlic Powder & Garlic Flakes",
      "hsCode": "07032000",
      "tagline": "Mandsaur White Garlic, Powder & Dehydrated Flakes",
      "heroImage": "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Mandsaur and Ooty garlic bulbs are famous for high allicin content, strong pungent flavor, and white cloves.",
      "description": "Fresh whole garlic bulbs (45mm+), dehydrated garlic flakes, chopped garlic, and fine 80-mesh garlic powder.",
      "origin": "Madhya Pradesh (Mandsaur), Gujarat, Tamil Nadu, India",
      "harvestSeason": "February to May",
      "moq": "1 x 40ft Reefer (26 MT Fresh) / 1 x 20ft Dry (15 MT Powder)",
      "loadingCapacity": "26 MT Fresh in 40ft Reefer / 15 MT Powder in 20ft",
      "shelfLife": "6 Months Fresh / 24 Months Dehydrated",
      "storageTemp": "-1°C to 0°C (Fresh) / Ambient (Dehydrated)",
      "exportMarkets": "UAE, Malaysia, Indonesia, Vietnam, USA, Germany, UK",
      "qualityAssurance": "ISO 22000, HACCP, FSSAI, APEDA Certified",
      "privateLabel": "Available in 10kg, 20kg cartons / foil bags",
      "benefits": ["High Allicin Bioactive Level", "Ultra Pungent Aroma", "Zero Moisture Clumping"],
      "varieties": [
        { "name": "Fresh Garlic Bulbs", "desc": "White tight-skinned cloves 40mm, 45mm, 50mm, 55mm+." },
        { "name": "Garlic Powder", "desc": "Dehydrated 80-100 mesh free-flowing garlic powder." },
        { "name": "Garlic Flakes (Cloves)", "desc": "Dehydrated skinless white garlic cloves/flakes." }
      ],
      "specifications": [
        { "key": "Allicin Content", "value": "High Active Content" },
        { "key": "Moisture (Powder)", "value": "6% Max" }
      ],
      "nutritionalInfo": [{ "nutrient": "Allicin", "value": "Natural Antimicrobial & Cardiovascular Compound" }],
      "packagingOptions": ["Mesh Bags (Fresh) / 20 kg Foil Bags in Master Carton (Powder)"],
      "grades": ["Export Select White"],
      "applications": ["Food Processing & Seasonings", "Sausage & Meat Plants", "Retail Jars"],
      "faqs": [{ "q": "What is the shelf life of dehydrated garlic powder?", "a": "24 months when stored in sealed moisture-proof foil bags." }],
      "relatedProductIds": ["onion-powders", "onions", "ginger-bayleaf"]
    },

    {
      "id": "onion-powders",
      "slug": "onion-powders",
      "categoryId": "indian-spices",
      "categoryName": "Indian Spices",
      "name": "Dehydrated Onion Powder, Flakes & Kibbled",
      "hsCode": "07122000",
      "tagline": "Red, White & Pink Dehydrated Onion Products",
      "heroImage": "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cf?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1618512496248-a07fe83aa8cf?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Mahuva (Gujarat) is India's hub for world-class onion dehydration plants.",
      "description": "Dehydrated Red, White, Pink onion flakes, chopped, minced, granulated, and 80-mesh powder.",
      "origin": "Mahuva (Gujarat), Maharashtra, India",
      "harvestSeason": "Year-Round Processing",
      "moq": "1 x 20ft Container (7.5 MT Flakes / 14 MT Powder)",
      "loadingCapacity": "14 MT Powder in 20ft Container",
      "shelfLife": "24 Months",
      "storageTemp": "Cool Dry Storage",
      "exportMarkets": "USA, Germany, Russia, UK, Brazil, South Africa, UAE, Japan",
      "qualityAssurance": "ISO 22000, HACCP, BRCGS, Kosher, Halal Certified",
      "privateLabel": "Available in 14kg, 20kg poly-lined paper bags",
      "benefits": ["Instant Dissolution & Rehydration", "100% Pure Onion Flavor", "No Caking Agent Needed"],
      "varieties": [
        { "name": "Onion Powder", "desc": "White / Red / Pink fine ground 80-100 mesh." },
        { "name": "Onion Flakes (Kibbled)", "desc": "Large dry onion slices for soups and sauces." }
      ],
      "specifications": [{ "key": "Moisture", "value": "5.5% Max" }],
      "nutritionalInfo": [{ "nutrient": "Quercetin", "value": "Concentrated Antioxidant" }],
      "packagingOptions": ["14 kg / 20 kg Poly Lined Craft Paper Bags"],
      "grades": ["Grade A Dehydrated Select"],
      "applications": ["Instant Noodle Seasonings", "Canned Soups & Sauces", "Snack Food Coatings"],
      "faqs": [{ "q": "How are microbes controlled?", "a": "Continuous hot-air dehydration followed by metal detection and optical sorting." }],
      "relatedProductIds": ["garlic-products", "onions", "spice-blends"]
    },

    {
      "id": "spice-blends",
      "slug": "spice-blends",
      "categoryId": "indian-spices",
      "categoryName": "Indian Spices",
      "name": "Curry Powder, Garam Masala & Masala Blends",
      "hsCode": "09109100",
      "tagline": "Madras Curry Powder & Custom B2B Spice Formulations",
      "heroImage": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Authentic Indian blend recipes roasted and micro-ground for global food manufacturers and retail brands.",
      "description": "Madras Curry Powder (Mild & Hot), Royal Garam Masala, Biryani Masala, Tandoori Seasoning, Sambhar Powder, Chaat Masala, and bespoke proprietary buyer formulations.",
      "origin": "India",
      "harvestSeason": "Year-Round Formulations",
      "moq": "1 MT / 1 x 20ft Container (14 MT)",
      "loadingCapacity": "14 MT in 20ft Container",
      "shelfLife": "18 to 24 Months",
      "storageTemp": "Cool Dry Storage",
      "exportMarkets": "UK, USA, Canada, Australia, UAE, South Africa, Netherlands",
      "qualityAssurance": "ISO 22000, FSSAI, HACCP Certified, Steam Sterilized",
      "privateLabel": "Complete Private Label retail cans, pouches, and glass shakers",
      "benefits": ["Authentic Traditional Recipes", "Slow-Roasted Small Batch Grinding", "Custom Heat & Salt Levels"],
      "varieties": [
        { "name": "Curry Powder", "desc": "Madras Mild, Hot, and Extra Hot curry spice powders." },
        { "name": "Garam Masala", "desc": "Rich aromatic blend of cardamom, clove, cinnamon, cumin, and black pepper." },
        { "name": "Mixed Spice Blends", "desc": "Tandoori, Biryani, Chai Spice, and custom private label recipes." }
      ],
      "specifications": [{ "key": "Salt Level", "value": "0% Salt Free / Custom Salt Specs" }],
      "nutritionalInfo": [{ "nutrient": "Polyphenols", "value": "Synergistic Antioxidant Blend" }],
      "packagingOptions": ["100g, 250g, 1kg Pouches / 25 kg Drums"],
      "grades": ["Export Gourmet Blend"],
      "applications": ["Supermarket Ethnic Aisle", "Food Service Chains", "Ready Meal Manufacturers"],
      "faqs": [{ "q": "Can you match our existing spice blend recipe?", "a": "Yes, our R&D lab matches color, SHU heat, particle size, and aroma profile." }],
      "relatedProductIds": ["turmeric", "red-chilli", "spice-oleoresins"]
    },

    {
      "id": "spice-oleoresins",
      "slug": "spice-oleoresins",
      "categoryId": "indian-spices",
      "categoryName": "Indian Spices",
      "name": "Spice Oleoresins & Essential Oils",
      "hsCode": "33019010",
      "tagline": "Supercritical CO2 & Solvent Extracted Liquid Extracts",
      "heroImage": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1200&q=80",
      "gallery": ["https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1200&q=80"],
      "overview": "Concentrated liquid spice extracts for food industrial processing, beverages, cosmetics, and pharmaceuticals.",
      "description": "Turmeric Curcumin 95%, Capsicum Oleoresin 1 Million SHU, Black Pepper Oleoresin, Cardamom Essential Oil, Ginger Oleoresin, and Cumin Oil extracted using CO2 or food-grade solvents.",
      "origin": "Kerala, Andhra Pradesh, India",
      "harvestSeason": "Year-Round Production",
      "moq": "50 kg Drums",
      "loadingCapacity": "Air Freight / ISO Tank / IBC Tote Containers",
      "shelfLife": "24 Months in sealed aluminum/HDPE drums",
      "storageTemp": "15°C to 20°C Cool Storage",
      "exportMarkets": "USA, Germany, Switzerland, UK, Japan, South Korea, France, UAE",
      "qualityAssurance": "FSSC 22000, ISO 9001, USFDA Registered, Halal, Kosher Certified",
      "privateLabel": "Available in 5kg, 20kg, 50kg aluminum/HDPE cans",
      "benefits": ["Standardized Active Potency", "100% Micro-Free Liquid Form", "Space-Saving Concentrates"],
      "varieties": [
        { "name": "Oleoresins", "desc": "Capsicum (100k - 1M SHU), Turmeric 95%, Black Pepper, Ginger, Cardamom." },
        { "name": "Essential Oils", "desc": "Steam-distilled Black Pepper Oil, Cardamom Oil, Ginger Oil, Cumin Oil." }
      ],
      "specifications": [{ "key": "Solvent Residue", "value": "< 10 ppm (EU/USFDA Compliant)" }],
      "nutritionalInfo": [{ "nutrient": "Active Extract", "value": "100% Concentrated Essential Fraction" }],
      "packagingOptions": ["25 kg / 50 kg HDPE Drums / Aluminum Cans"],
      "grades": ["Pharma & Food Grade Standardized"],
      "applications": ["Industrial Sauce Factories", "Flavor & Fragrance Houses", "Pharma Formulations"],
      "faqs": [{ "q": "Is CO2 extraction available?", "a": "Yes, we offer Supercritical CO2 extracts for solvent-free green certification." }],
      "relatedProductIds": ["turmeric", "red-chilli", "pepper"]
    }
  ]
};

// 3. STORAGE & STATE MANAGEMENT (LOCALSTORAGE BACKED CMS)
const CMS_STORAGE_KEY = 'sharp_cms_data_v2';
const RFQ_STORAGE_KEY = 'sharp_rfq_inquiries_v2';

function getCMSData() {
  const existing = localStorage.getItem(CMS_STORAGE_KEY);
  if (!existing) {
    localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(defaultProductsData));
    return defaultProductsData;
  }
  try {
    return JSON.parse(existing);
  } catch (e) {
    localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(defaultProductsData));
    return defaultProductsData;
  }
}

function getCategories() {
  return getCMSData().categories || [];
}

function getCategoryBySlug(slug) {
  return getCategories().find(c => c.slug === slug || c.id === slug);
}

function getProducts() {
  return getCMSData().products || [];
}

function getProductById(id) {
  return getProducts().find(p => p.id === id || p.slug === id);
}

function getProductsByCategory(categoryId) {
  return getProducts().filter(p => p.categoryId === categoryId);
}

function saveCategory(catObj) {
  const data = getCMSData();
  const index = data.categories.findIndex(c => c.id === catObj.id);
  if (index >= 0) {
    data.categories[index] = { ...data.categories[index], ...catObj };
  } else {
    data.categories.push(catObj);
  }
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
  return true;
}

function deleteCategory(catId) {
  const data = getCMSData();
  data.categories = data.categories.filter(c => c.id !== catId);
  data.products = data.products.filter(p => p.categoryId !== catId);
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
  return true;
}

function saveProduct(prodObj) {
  const data = getCMSData();
  const index = data.products.findIndex(p => p.id === prodObj.id);
  if (index >= 0) {
    data.products[index] = { ...data.products[index], ...prodObj };
  } else {
    data.products.push(prodObj);
  }
  data.categories.forEach(cat => {
    cat.productCount = data.products.filter(p => p.categoryId === cat.id).length;
  });
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
  return true;
}

function deleteProduct(prodId) {
  const data = getCMSData();
  data.products = data.products.filter(p => p.id !== prodId);
  data.categories.forEach(cat => {
    cat.productCount = data.products.filter(p => p.categoryId === cat.id).length;
  });
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
  return true;
}

function saveVariety(productId, varietyObj) {
  const data = getCMSData();
  const product = data.products.find(p => p.id === productId);
  if (!product) return false;
  if (!product.varieties) product.varieties = [];
  const index = product.varieties.findIndex(v => v.name.toLowerCase() === varietyObj.name.toLowerCase());
  if (index >= 0) {
    product.varieties[index] = { ...product.varieties[index], ...varietyObj };
  } else {
    product.varieties.push(varietyObj);
  }
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
  return true;
}

function deleteVariety(productId, varietyName) {
  const data = getCMSData();
  const product = data.products.find(p => p.id === productId);
  if (!product || !product.varieties) return false;
  product.varieties = product.varieties.filter(v => v.name.toLowerCase() !== varietyName.toLowerCase());
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
  return true;
}

function getInquiries() {
  const existing = localStorage.getItem(RFQ_STORAGE_KEY);
  if (!existing) return [];
  try {
    return JSON.parse(existing);
  } catch (e) {
    return [];
  }
}

function saveInquiry(inquiry) {
  const inquiries = getInquiries();
  const newLead = {
    id: 'RFQ-' + Date.now().toString(36).toUpperCase(),
    timestamp: new Date().toISOString(),
    status: 'New',
    ...inquiry
  };
  inquiries.unshift(newLead);
  localStorage.setItem(RFQ_STORAGE_KEY, JSON.stringify(inquiries));
  return newLead;
}

function updateInquiryStatus(inquiryId, status) {
  const inquiries = getInquiries();
  const lead = inquiries.find(i => i.id === inquiryId);
  if (lead) {
    lead.status = status;
    localStorage.setItem(RFQ_STORAGE_KEY, JSON.stringify(inquiries));
    return true;
  }
  return false;
}

function resetCMSToDefaults() {
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(defaultProductsData));
}

// 4. DYNAMIC SEO MANAGER
function updateSEO({
  title = "Sharp Global Exim | Connecting India's Finest Products with Global Markets",
  description = "Billion-dollar enterprise B2B exporter of premium Indian fresh produce, seafood, rice, Araku coffee & spices to USA, Europe, UAE, Australia & Asia.",
  url = window.location.href,
  image = "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80",
  schema = null
}) {
  document.title = title;

  const setMeta = (selector, attribute, value) => {
    let element = document.querySelector(selector);
    if (!element) {
      element = document.createElement('meta');
      if (selector.startsWith('meta[name=')) {
        const nameMatch = selector.match(/name="([^"]+)"/);
        if (nameMatch) element.setAttribute('name', nameMatch[1]);
      } else if (selector.startsWith('meta[property=')) {
        const propMatch = selector.match(/property="([^"]+)"/);
        if (propMatch) element.setAttribute('property', propMatch[1]);
      }
      document.head.appendChild(element);
    }
    element.setAttribute(attribute, value);
  };

  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:image"]', 'content', image);
  setMeta('meta[property="og:url"]', 'content', url);
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
  setMeta('meta[name="twitter:image"]', 'content', image);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', url);

  let jsonLdScript = document.getElementById('schema-jsonld');
  if (!jsonLdScript) {
    jsonLdScript = document.createElement('script');
    jsonLdScript.id = 'schema-jsonld';
    jsonLdScript.type = 'application/ld+json';
    document.head.appendChild(jsonLdScript);
  }

  const defaultSchema = {
    "@context": "https://schema.org",
    "@type": "ExportBusiness",
    "name": "Sharp Global Exim",
    "url": "https://sharpglobalexim.com",
    "telephone": "+91-6302846370",
    "email": "trade@sharpglobalexim.com"
  };
  jsonLdScript.textContent = JSON.stringify(schema || defaultSchema, null, 2);
}

// 5. CLIENT SIDE ROUTER & VIEW RENDERERS
function handleWhyUsScroll() {
  const section = document.getElementById('whyUsProcessSection');
  const track = document.getElementById('whyUsHorizontalTrack');
  if (!section || !track) return;

  const rect = section.getBoundingClientRect();
  const scrollOffset = window.scrollY - section.offsetTop;
  const maxScroll = section.offsetHeight - window.innerHeight;

  let progress = 0;
  if (scrollOffset >= 0 && scrollOffset <= maxScroll) {
    progress = scrollOffset / maxScroll;
  } else if (scrollOffset < 0) {
    progress = 0;
  } else {
    progress = 1;
  }

  const maxTranslate = track.scrollWidth - window.innerWidth;
  const currentTranslate = progress * maxTranslate;
  track.style.transform = `translateX(-${currentTranslate}px)`;

  // Scroll animations for individual slides
  const slides = track.querySelectorAll('.horizontal-slide');
  slides.forEach(slide => {
    const slideRect = slide.getBoundingClientRect();
    const slideLeft = slideRect.left;
    const slideWidth = slideRect.width;

    // Check if the slide is visible in the viewport with a small buffer for trigger feel
    if (slideLeft < window.innerWidth - 120 && slideLeft + slideWidth > 120) {
      slide.classList.add('in-view');

      // Slow parallax movement for the image using CSS custom property
      const img = slide.querySelector('.slide-media img');
      if (img) {
        const screenCenter = window.innerWidth / 2;
        const slideCenter = slideLeft + slideWidth / 2;
        const relativePos = (slideCenter - screenCenter) / (window.innerWidth / 2 + slideWidth / 2);
        
        // Translate image slightly in opposite direction (parallax offset in px)
        const parallaxAmount = relativePos * -25;
        img.style.setProperty('--parallax-x', `${parallaxAmount}px`);
      }
    } else {
      slide.classList.remove('in-view');
    }
  });
}

function initWhyUsAnimations() {
  // Timeline/reveal animations on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.timeline-item, .trust-card, .reveal-on-scroll').forEach(el => {
    observer.observe(el);
  });

  // Animated counters for stats
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target') || '0', 10);
        if (!target) return;

        let count = 0;
        const speed = target / 40;
        const update = () => {
          count += speed;
          if (count < target) {
            el.innerText = Math.ceil(count) + '+';
            setTimeout(update, 25);
          } else {
            el.innerText = target + '+';
          }
        };
        update();
        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.animated-counter').forEach(num => countObserver.observe(num));

  // Initialize animated map canvases on Why Us page
  setTimeout(() => {
    initWorldMap('whyUsGlobalReachCanvas');
  }, 150);
}

function initCertificationsObserver() {
  const cards = document.querySelectorAll('.cert-parallax-card');
  if (cards.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  cards.forEach((card, idx) => {
    card.style.transitionDelay = `${(idx % 5) * 0.1}s`;
    observer.observe(card);
  });
}

function initRouter() {
  const appContainer = document.getElementById('appContainer');

  function route() {
    const hash = window.location.hash || '#/';
    window.scrollTo(0, 0);

    // Remove Why Us scroll listener to prevent errors on other pages
    window.removeEventListener('scroll', handleWhyUsScroll);

    if (hash === '#/' || hash === '') {
      renderHome(appContainer);
    } else if (hash === '#/why-us') {
      renderWhyUs(appContainer);
      window.addEventListener('scroll', handleWhyUsScroll);
    } else if (hash === '#/export') {
      renderExportIndex(appContainer);
    } else if (hash.startsWith('#/export/')) {
      const categoryId = hash.replace('#/export/', '');
      renderCategoryPage(appContainer, categoryId);
    } else if (hash.startsWith('#/product/')) {
      const productId = hash.replace('#/product/', '');
      renderProductPage(appContainer, productId);
    } else if (hash === '#/import') {
      renderImportPage(appContainer);
    } else if (hash === '#/connect') {
      renderConnectPage(appContainer);
    } else {
      render404Page(appContainer);
    }

    // Attach dynamic RFQ triggers
    document.querySelectorAll('.open-rfq-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openRFQModal(btn.getAttribute('data-product') || '', btn.getAttribute('data-variant') || '');
      });
    });

    // Update active nav highlights
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === hash || (hash.startsWith('#/export') && href === '#/export')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('hashchange', route);
  window.addEventListener('load', route);
  route();
}

// Render Home View
function renderHome(container) {
  updateSEO({
    title: "Sharp Global Exim | Premium B2B Export Portal",
    description: "Exporter of premium Fresh Fruits, Vegetables, Seafood, Araku Coffee, Coconuts and Spices. certified by APEDA, GlobalGAP, FSSAI & HACCP."
  });

  const categories = getCategories();

  container.innerHTML = `
    <!-- HERO SECTION -->
    <section class="hero-wrapper">
      <div class="container hero-content" style="position: relative; z-index: 2;">
        <div style="max-width: 840px;">
          <div class="section-tag" style="background: rgba(212,175,55,0.15); color: #F7E5A9; border-color: rgba(212,175,55,0.4);">
            ✨ Apple-Grade Luxury B2B Export Portal
          </div>
          <h1 class="hero-title">Connecting India's Finest Export Products with Global Importers</h1>
          <p class="hero-sub">
            Direct orchard sourcing, certified GlobalGAP farms, continuous cold-chain reefer delivery, and 100% APEDA export compliance. Sourcing Fresh Fruits, Vegetables, Shrimps, Araku Coffee, and Aromatic Spices.
          </p>
          <div class="hero-buttons">
            <button class="btn btn-gold open-rfq-btn" data-product="General Export Request">Request B2B Quotation</button>
            <a href="#/export" class="btn btn-outline" style="color: #FFF; border-color: rgba(255,255,255,0.4);">Explore All Products</a>
            <button class="btn btn-outline-gold download-catalogue-btn">Download Corporate Catalogue</button>
          </div>
        </div>

        <div class="hero-badge-grid">
          <div class="hero-badge-item">
            <div style="font-size: 1.8rem;">🚢</div>
            <div>
              <div style="font-weight: 700; color: #FFF; font-size: 0.95rem;">Reefer Logistics</div>
              <div style="font-size: 0.8rem; color: rgba(255,255,255,0.7);">Cold-Chain Preservation</div>
            </div>
          </div>
          <div class="hero-badge-item">
            <div style="font-size: 1.8rem;">🏅</div>
            <div>
              <div style="font-weight: 700; color: #FFF; font-size: 0.95rem;">Global GAP & APEDA</div>
              <div style="font-size: 0.8rem; color: rgba(255,255,255,0.7);">100% Certified Farms</div>
            </div>
          </div>
          <div class="hero-badge-item">
            <div style="font-size: 1.8rem;">📦</div>
            <div>
              <div style="font-weight: 700; color: #FFF; font-size: 0.95rem;">Custom Private Label</div>
              <div style="font-size: 0.8rem; color: rgba(255,255,255,0.7);">OEM Retail Packaging</div>
            </div>
          </div>
          <div class="hero-badge-item">
            <div style="font-size: 1.8rem;">🌍</div>
            <div>
              <div style="font-weight: 700; color: #FFF; font-size: 0.95rem;">50+ Export Markets</div>
              <div style="font-size: 0.8rem; color: rgba(255,255,255,0.7);">USA, EU, Gulf & Asia</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- STATS COUNTER BAR -->
    <section class="section-padding stats-section">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-number" data-target="50">0+</div>
            <div style="color: var(--text-light); font-size: 0.9rem; font-weight: 600;">Export Destinations</div>
          </div>
          <div class="stat-card">
            <div class="stat-number" data-target="1000">0+</div>
            <div style="color: var(--text-light); font-size: 0.9rem; font-weight: 600;">Successful Containers Shipped</div>
          </div>
          <div class="stat-card">
            <div class="stat-number" data-target="30">0+</div>
            <div style="color: var(--text-light); font-size: 0.9rem; font-weight: 600;">Product Categories & Line Items</div>
          </div>
          <div class="stat-card">
            <div class="stat-number" data-target="100">0%</div>
            <div style="color: var(--text-light); font-size: 0.9rem; font-weight: 600;">Quality & APEDA Inspection Passed</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CATEGORIES SHOWCASE GRID -->
    <section class="section-padding" style="background: #FFF;">
      <div class="container">
        <div style="text-align: center; max-width: 700px; margin: 0 auto 50px;">
          <div class="section-tag">Primary Export Divisions</div>
          <h2 style="font-size: 2.5rem; margin-bottom: 16px;">Curated B2B Export Categories</h2>
          <p style="color: var(--text-muted);">Sourced directly from certified agricultural clusters across India with complete quality assurance.</p>
        </div>

        <div class="grid-3">
          ${categories.map(cat => `
            <div class="category-card">
              <div class="category-img-wrap">
                <img src="${cat.image}" alt="${cat.name}" class="category-img" />
                <div style="position: absolute; top: 16px; right: 16px; background: rgba(11,61,46,0.85); backdrop-filter: blur(8px); color: var(--accent-light); font-size: 0.75rem; font-weight: 800; padding: 4px 12px; border-radius: 999px; border: 1px solid var(--border-gold);">
                  ${cat.productCount || 0} Products
                </div>
              </div>
              <div class="category-body">
                <h3 class="category-title">${cat.name}</h3>
                <div style="font-size: 0.85rem; color: var(--accent-dark); font-weight: 600; margin-bottom: 8px;">${cat.tagline || ''}</div>
                <p class="category-desc">${cat.description}</p>
                <a href="#/export/${cat.slug}" class="btn btn-outline" style="margin-top: auto;">Explore ${cat.name} &rarr;</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>


    <!-- PREMIUM APPLE-STYLE PARALLAX CERTIFICATIONS SECTION -->
    <section class="section-padding parallax-cert-section" style="background: #062019; color: #FFF;">
      <div class="container">
        <div style="text-align: center; max-width: 800px; margin: 0 auto 50px;">
          <div class="section-tag" style="background: rgba(212,175,55,0.15); color: var(--accent-light);">Credentials & Compliance</div>
          <h2 style="font-size: 2.8rem; margin-bottom: 16px; font-family: 'Playfair Display', serif;">Enterprise Certifications & Export Compliance</h2>
          <p style="color: var(--text-light); font-size: 1.05rem;">We maintain the highest levels of food safety, product standardization, and customs documentation required by global regulatory authorities.</p>
        </div>

        <div class="cert-parallax-grid">
          <!-- Card 1 -->
          <div class="cert-parallax-card">
            <span class="cert-icon-lg">🏅</span>
            <h4 style="color: var(--accent-light); margin-bottom: 8px; font-size: 1.1rem;">APEDA Registered</h4>
            <p style="font-size: 0.82rem; color: var(--text-light); line-height: 1.4;">Official Agricultural & Processed Food Products Export Development Authority registration.</p>
          </div>
          <!-- Card 2 -->
          <div class="cert-parallax-card">
            <span class="cert-icon-lg">📄</span>
            <h4 style="color: var(--accent-light); margin-bottom: 8px; font-size: 1.1rem;">IEC License</h4>
            <p style="font-size: 0.82rem; color: var(--text-light); line-height: 1.4;">Importer Exporter Code registered with the Directorate General of Foreign Trade (DGFT), India.</p>
          </div>
          <!-- Card 3 -->
          <div class="cert-parallax-card">
            <span class="cert-icon-lg">🥗</span>
            <h4 style="color: var(--accent-light); margin-bottom: 8px; font-size: 1.1rem;">FSSAI Certified</h4>
            <p style="font-size: 0.82rem; color: var(--text-light); line-height: 1.4;">Food Safety and Standards Authority of India licensing for bulk agricultural packaging.</p>
          </div>
          <!-- Card 4 -->
          <div class="cert-parallax-card">
            <span class="cert-icon-lg">🛡️</span>
            <h4 style="color: var(--accent-light); margin-bottom: 8px; font-size: 1.1rem;">HACCP Certified</h4>
            <p style="font-size: 0.82rem; color: var(--text-light); line-height: 1.4;">Hazard Analysis Critical Control Point system certification for safe seafood & agro-processing.</p>
          </div>
          <!-- Card 5 -->
          <div class="cert-parallax-card">
            <span class="cert-icon-lg">🔬</span>
            <h4 style="color: var(--accent-light); margin-bottom: 8px; font-size: 1.1rem;">ISO 22000</h4>
            <p style="font-size: 0.82rem; color: var(--text-light); line-height: 1.4;">International Food Safety Management standards compliance across the supply chain.</p>
          </div>
          <!-- Card 6 -->
          <div class="cert-parallax-card">
            <span class="cert-icon-lg">🌱</span>
            <h4 style="color: var(--accent-light); margin-bottom: 8px; font-size: 1.1rem;">GlobalG.A.P.</h4>
            <p style="font-size: 0.82rem; color: var(--text-light); line-height: 1.4;">Good Agricultural Practices compliance ensuring traceability at the orchard level.</p>
          </div>
          <!-- Card 7 -->
          <div class="cert-parallax-card">
            <span class="cert-icon-lg">🧪</span>
            <h4 style="color: var(--accent-light); margin-bottom: 8px; font-size: 1.1rem;">Phytosanitary</h4>
            <p style="font-size: 0.82rem; color: var(--text-light); line-height: 1.4;">Certified disease-free and pest-free agricultural products cleared for international entry.</p>
          </div>
          <!-- Card 8 -->
          <div class="cert-parallax-card">
            <span class="cert-icon-lg">❄️</span>
            <h4 style="color: var(--accent-light); margin-bottom: 8px; font-size: 1.1rem;">Cold Chain Logistics</h4>
            <p style="font-size: 0.82rem; color: var(--text-light); line-height: 1.4;">Strict temperature-controlled handling from cold room pre-cooling to reefer shipping.</p>
          </div>
          <!-- Card 9 -->
          <div class="cert-parallax-card">
            <span class="cert-icon-lg">🔍</span>
            <h4 style="color: var(--accent-light); margin-bottom: 8px; font-size: 1.1rem;">Quality Inspection</h4>
            <p style="font-size: 0.82rem; color: var(--text-light); line-height: 1.4;">Third-party SGS / Bureau Veritas quality inspection checks prior to port loading.</p>
          </div>
          <!-- Card 10 -->
          <div class="cert-parallax-card">
            <span class="cert-icon-lg">📁</span>
            <h4 style="color: var(--accent-light); margin-bottom: 8px; font-size: 1.1rem;">Export Docs</h4>
            <p style="font-size: 0.82rem; color: var(--text-light); line-height: 1.4;">Complete export files including Bill of Lading, Fumigation certificate, and COO.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- QUICK CONTACT SECTION -->
    <section class="section-padding" style="background: radial-gradient(circle at bottom, #0F4536 0%, #062019 100%); border-top: 1px solid rgba(212, 175, 55, 0.15); padding: 80px 0 60px;">
      <div class="container">
        <div style="text-align: center; max-width: 700px; margin: 0 auto 50px;">
          <div class="section-tag" style="background: rgba(212,175,55,0.15); color: var(--accent-light);">Direct Assistance</div>
          <h2 style="font-size: 2.5rem; font-family: 'Playfair Display', serif; color: #FFF; margin-bottom: 16px;">Quick Contact Channels</h2>
          <p style="color: var(--text-light); font-size: 0.95rem;">Reach our global trade desk instantly through your preferred channel for real-time support.</p>
        </div>

        <div class="quick-contact-grid">
          
          <!-- WhatsApp Card -->
          <a href="https://wa.me/916302846370?text=Hello%20SHARP%20GLOBAL%20EXIM%2C%0A%0AI%20am%20interested%20in%20your%20export%20products%20and%20would%20like%20to%20receive%20more%20information%20regarding%20pricing%2C%20product%20specifications%2C%20packaging%2C%20and%20shipment%20details.%0A%0APlease%20assist%20me.%0A%0AThank%20you." target="_blank" class="quick-contact-card" style="text-decoration: none;">
            <div class="quick-contact-icon" style="background: rgba(37, 211, 102, 0.1); color: #25D366;">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" style="width: 32px; height: 32px;"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
            </div>
            <h4>WhatsApp Chat</h4>
            <p>Connect with our specialists instantly for quick inquiries and messaging.</p>
            <span class="quick-contact-action">Chat Now &rarr;</span>
          </a>

          <!-- Email Card -->
          <a href="mailto:trade@sharpglobalexim.com" class="quick-contact-card" style="text-decoration: none;">
            <div class="quick-contact-icon" style="background: rgba(245, 224, 163, 0.1); color: #F5E0A3;">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" style="width: 30px; height: 30px;"><path d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"/></svg>
            </div>
            <h4>Official Email</h4>
            <p>Send details to our corporate inbox for structured B2B inquiries.</p>
            <span class="quick-contact-action" style="color: #F5E0A3;">Email Us &rarr;</span>
          </a>

          <!-- Phone Card -->
          <a href="tel:+916302846370" class="quick-contact-card" style="text-decoration: none;">
            <div class="quick-contact-icon" style="background: rgba(212, 175, 55, 0.1); color: var(--accent-light);">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" style="width: 28px; height: 28px;"><path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L183.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"/></svg>
            </div>
            <h4>Direct Call</h4>
            <p>Speak directly with our trade desk officers during business hours.</p>
            <span class="quick-contact-action">Call Now &rarr;</span>
          </a>

          <!-- Request a Quote Card -->
          <div class="quick-contact-card open-rfq-btn" data-product="Quick Contact" style="cursor: pointer;">
            <div class="quick-contact-icon" style="background: rgba(255, 255, 255, 0.05); color: #FFFFFF;">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" fill="currentColor" style="width: 26px; height: 26px;"><path d="M64 0C28.7 0 0 28.7 0 64V448c0 35.3 28.7 64 64 64H320c35.3 0 64-28.7 64-64V160L224 0H64zM256 160V48l128 112H256zM96 96h64c8.8 0 16 7.2 16 16s-7.2 16-16 16H96c-8.8 0-16-7.2-16-16s7.2-16 16-16zm0 64h64c8.8 0 16 7.2 16 16s-7.2 16-16 16H96c-8.8 0-16-7.2-16-16s7.2-16 16-16zm0 128H288c8.8 0 16 7.2 16 16s-7.2 16-16 16H96c-8.8 0-16-7.2-16-16s7.2-16 16-16zm0 64H288c8.8 0 16 7.2 16 16s-7.2 16-16 16H96c-8.8 0-16-7.2-16-16s7.2-16 16-16z"/></svg>
            </div>
            <h4>Request a Quote</h4>
            <p>Fill out our digital RFQ form for custom specifications and volume quotes.</p>
            <span class="quick-contact-action" style="color: #FFFFFF;">Submit RFQ &rarr;</span>
          </div>

        </div>
      </div>
    </section>

    <!-- CALL TO ACTION -->
    <section class="section-padding" style="background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%); color: #FFF; text-align: center;">
      <div class="container" style="max-width: 800px;">
        <div class="section-tag" style="background: rgba(212,175,55,0.2); color: var(--accent-light);">Partner With Us</div>
        <h2 style="font-size: 2.8rem; color: #FFF; margin-bottom: 20px;">Ready to Source Premium Indian Exports?</h2>
        <p style="font-size: 1.1rem; color: rgba(255,255,255,0.85); margin-bottom: 36px;">
          Submit your RFQ to receive competitive FOB/CIF pricing, phytosanitary certifications, packaging mockups, and container loading schedules within 24 hours.
        </p>
        <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-gold open-rfq-btn" data-product="General Inquiry">Request Official Quotation</button>
          <a href="#/connect" class="btn btn-outline" style="color: #FFF; border-color: rgba(255,255,255,0.4);">Contact Export Desk</a>
        </div>
      </div>
    </section>
  `;
  initCounters();
  initCertificationsObserver();
}

// Render Why Us
function renderWhyUs(container) {
  updateSEO({
    title: "Why Us | Sharp Global Exim B2B Export Excellence",
    description: "Discover why global importers trust Sharp Global Exim for premium agricultural and seafood exports."
  });

  container.innerHTML = `
    <!-- SECTION 1: HERO BANNER -->
    <section class="whyus-hero" style="padding-top: 100px;">
      <div class="container" style="position: relative; z-index: 2;">
        <div class="glass-card-overlay reveal-on-scroll active" style="max-width: 800px; margin: 0 auto; text-align: center;">
          <div class="section-tag" style="background: rgba(212,175,55,0.2); color: var(--accent-light); margin-bottom: 12px; display: inline-block;">
            ✨ Story of Trust & Quality
          </div>
          <h1 style="font-size: 3.2rem; color: #FFF; font-family: 'Playfair Display', serif; margin-bottom: 20px; line-height: 1.2;">
            Why Choose SHARP GLOBAL EXIM
          </h1>
          <p style="font-size: 1.25rem; color: #F7E5A9; font-weight: 500; line-height: 1.6; margin-bottom: 30px;">
            Connecting Indian Excellence with Global Markets through Quality, Trust & Long-Term Partnerships.
          </p>
          <div style="display: flex; gap: 12px; justify-content: center;">
            <button class="btn btn-gold open-rfq-btn" data-product="Why Us General Inquiry">Partner With Us</button>
            <a href="#/export" class="btn btn-outline" style="color: #FFF; border-color: rgba(255,255,255,0.4);">Browse Products</a>
          </div>
        </div>
      </div>
      <!-- Background floating particles -->
      <div style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80') center center / cover; opacity: 0.15; pointer-events: none;"></div>
    </section>

    <!-- SECTION 2: OUR JOURNEY (Vision, Mission & Timeline) -->
    <section class="section-padding" style="background: #062019; color: #FFF; position: relative; overflow: hidden;">
      <div class="container">
        <div style="text-align: center; max-width: 700px; margin: 0 auto 50px;">
          <div class="section-tag">Legacy & Vision</div>
          <h2 style="font-size: 2.8rem; font-family: 'Playfair Display', serif; color: #FFF; margin-bottom: 16px;">Our Journey & Commitment</h2>
          <p style="color: var(--text-light); font-size: 1rem;">From humble beginnings to a globally trusted enterprise partner, our journey is defined by sustainable practices and uncompromising quality.</p>
        </div>

        <div class="timeline-container">
          <div class="timeline-line"></div>
          
          <!-- Vision -->
          <div class="timeline-item timeline-item-left">
            <div class="timeline-dot"></div>
            <div class="timeline-card">
              <div style="font-size: 2rem; margin-bottom: 10px;">👁️</div>
              <h3 style="color: var(--accent-light); margin-bottom: 8px; font-size: 1.3rem;">Company Vision</h3>
              <p style="color: var(--text-light); font-size: 0.88rem; line-height: 1.6;">
                To establish India as the global benchmark for high-quality, sustainable food exports, and to be the first choice B2B sourcing partner for importers worldwide.
              </p>
            </div>
          </div>

          <!-- Mission -->
          <div class="timeline-item timeline-item-right">
            <div class="timeline-dot"></div>
            <div class="timeline-card">
              <div style="font-size: 2rem; margin-bottom: 10px;">🎯</div>
              <h3 style="color: var(--accent-light); margin-bottom: 8px; font-size: 1.3rem;">Our Mission</h3>
              <p style="color: var(--text-light); font-size: 0.88rem; line-height: 1.6;">
                To deliver fresh, hygienic, and authentic agricultural products and seafood directly from source, empowering local farmers while meeting stringent global import safety standard requirements.
              </p>
            </div>
          </div>

          <!-- Growth Story -->
          <div class="timeline-item timeline-item-left">
            <div class="timeline-dot"></div>
            <div class="timeline-card">
              <div style="font-size: 2rem; margin-bottom: 10px;">📈</div>
              <h3 style="color: var(--accent-light); margin-bottom: 8px; font-size: 1.3rem;">Growth Story</h3>
              <p style="color: var(--text-light); font-size: 0.88rem; line-height: 1.6;">
                By combining automated sorting, weight grading, state-of-the-art cold preservation and direct farmer agreements, we've scaled to shipping hundreds of reefer units annually.
              </p>
            </div>
          </div>

          <!-- Export Commitment -->
          <div class="timeline-item timeline-item-right">
            <div class="timeline-dot"></div>
            <div class="timeline-card">
              <div style="font-size: 2rem; margin-bottom: 10px;">🏅</div>
              <h3 style="color: var(--accent-light); margin-bottom: 8px; font-size: 1.3rem;">Export Commitment</h3>
              <p style="color: var(--text-light); font-size: 0.88rem; line-height: 1.6;">
                We guarantee 100% traceabilty on fresh lots, complete phytosanitary compliance, official fumigation, and cold chain logs for absolute buyer peace of mind.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 3: HOW WE WORK (HORIZONTAL PARALLAX) -->
    <section class="horizontal-scroll-section" id="whyUsProcessSection">
      <div class="sticky-wrapper">
        <div style="position: absolute; top: 8vh; left: 10vw; z-index: 10; max-width: 500px;">
          <div class="section-tag" style="background: rgba(212,175,55,0.15); color: var(--accent-light);">Our Workflow</div>
          <h2 style="font-size: 2.5rem; color: #FFF; font-family: 'Playfair Display', serif; margin-top: 10px;">How We Work</h2>
          <p style="color: var(--text-light); font-size: 0.95rem;">Scroll down to follow our farm-to-shipment export process stage by stage.</p>
        </div>
        <div class="horizontal-track" id="whyUsHorizontalTrack">
          <!-- Slide 01: Farmer Network -->
          <div class="horizontal-slide">
            <div class="slide-number">01</div>
            <div class="slide-content">
              <div class="section-tag" style="color: var(--accent-light);">Stage 01</div>
              <h3 style="font-size: 2rem; color: #FFF; margin: 12px 0; font-family: 'Playfair Display', serif;">Farmer Network & Sourcing</h3>
              <p style="color: var(--text-light); font-size: 0.92rem; line-height: 1.6; margin-bottom: 16px;">
                We initiate our export supply chain through a vetted, direct-contract network of <span class="text-gold">APEDA-registered agricultural cooperatives</span> and contract farming clusters across India's premium growing zones. Sourcing directly at the farm gate ensures <span class="text-gold">absolute traceability</span> and <span class="text-gold">uncompromising freshness</span> from physiological maturity. This relationship-first model eliminates intermediaries, allowing us to enforce strict agricultural standards, such as <span class="text-gold">zero-residue cultivation</span> and organic fertilization. For global buyers, this guarantees <span class="text-gold">price stability</span>, sustainable supply agreements, and agricultural produce that strictly complies with international pesticide residue limits and phytosanitary mandates.
              </p>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; color: var(--text-light); font-size: 0.88rem;">
                <li>✓ Direct sourcing at the <span class="text-gold">orchard & farm gate</span></li>
                <li>✓ Contract farming with <span class="text-gold">GlobalGAP certified</span> growers</li>
                <li>✓ Compliance with international <span class="text-gold">phytosanitary standards</span></li>
                <li>✓ <span class="text-gold">100% traceable</span> batch records from harvest</li>
              </ul>
            </div>
            <div class="slide-media">
              <img src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80" alt="Farmer Network" />
            </div>
          </div>

          <!-- Slide 02: Quality Inspection -->
          <div class="horizontal-slide">
            <div class="slide-number">02</div>
            <div class="slide-content">
              <div class="section-tag" style="color: var(--accent-light);">Stage 02</div>
              <h3 style="font-size: 2rem; color: #FFF; margin: 12px 0; font-family: 'Playfair Display', serif;">Quality Inspection & Sorting</h3>
              <p style="color: var(--text-light); font-size: 0.92rem; line-height: 1.6; margin-bottom: 16px;">
                Upon arrival at our grading hubs, all agricultural lots undergo a multi-layered quality control inspection conducted by <span class="text-gold">certified agronomy experts</span>. Utilizing <span class="text-gold">optical grading technology</span> and digital weight calibration, we systematically filter produce based on size, color, blemish tolerances, and internal quality parameters like <span class="text-gold">Brix levels</span>. Samples are analyzed in specialized laboratories to confirm <span class="text-gold">chemical cleanliness</span> and heavy metal compliance. This strict vetting process ensures that only the finest grades proceed to packing. Consequently, overseas buyers receive premium consignments that meet EU, USFDA, and GCC food safety regulations, <span class="text-gold">eliminating the risk of port rejections</span>.
              </p>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; color: var(--text-light); font-size: 0.88rem;">
                <li>✓ Rigorous <span class="text-gold">optical & manual</span> quality grading</li>
                <li>✓ Laboratory analysis for <span class="text-gold">heavy metal safety</span></li>
                <li>✓ Standardized calibration of <span class="text-gold">weight & size</span></li>
                <li>✓ Compliance with strict <span class="text-gold">EU, USFDA, & GCC</span> limits</li>
              </ul>
            </div>
            <div class="slide-media">
              <img src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80" alt="Quality Inspection" />
            </div>
          </div>

          <!-- Slide 03: Processing -->
          <div class="horizontal-slide">
            <div class="slide-number">03</div>
            <div class="slide-content">
              <div class="section-tag" style="color: var(--accent-light);">Stage 03</div>
              <h3 style="font-size: 2rem; color: #FFF; margin: 12px 0; font-family: 'Playfair Display', serif;">Modern Processing & Cold Chain</h3>
              <p style="color: var(--text-light); font-size: 0.92rem; line-height: 1.6; margin-bottom: 16px;">
                Sourced produce is immediately transferred to our state-of-the-art processing facility to halt deterioration. Here, we deploy <span class="text-gold">rapid pre-cooling</span>, <span class="text-gold">ozone washing</span>, and advanced <span class="text-gold">IQF (Individual Quick Freezing)</span> tunnels to lock in vitamins and structural integrity. The entire plant operates under strict <span class="text-gold">HACCP and ISO 22000</span> hygiene protocols, with technicians wearing full personal protective equipment. Maintaining a <span class="text-gold">continuous cold chain</span> from processing to shipping container seal is crucial for preserving shelf life. This modern post-harvest treatment ensures that delicate commodities arrive at destination ports in optimal condition, preserving texture, flavor, and visual appeal for premium retail display.
              </p>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; color: var(--text-light); font-size: 0.88rem;">
                <li>✓ State-of-the-art <span class="text-gold">ozone disinfection washing</span></li>
                <li>✓ Shock-freezing via <span class="text-gold">blast IQF tunnels</span></li>
                <li>✓ Strict <span class="text-gold">HACCP & ISO 22000</span> sanitation</li>
                <li>✓ <span class="text-gold">Uninterrupted cold chain</span> telemetry integration</li>
              </ul>
            </div>
            <div class="slide-media">
              <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80" alt="Processing" />
            </div>
          </div>

          <!-- Slide 04: Packaging -->
          <div class="horizontal-slide">
            <div class="slide-number">04</div>
            <div class="slide-content">
              <div class="section-tag" style="color: var(--accent-light);">Stage 04</div>
              <h3 style="font-size: 2rem; color: #FFF; margin: 12px 0; font-family: 'Playfair Display', serif;">Packaging & OEM Private Label</h3>
              <p style="color: var(--text-light); font-size: 0.92rem; line-height: 1.6; margin-bottom: 16px;">
                To protect product integrity during maritime and air transit, we utilize advanced packaging engineering. We offer <span class="text-gold">custom B2B packaging</span> solutions, including <span class="text-gold">high-barrier vacuum sealing</span>, modified atmosphere packaging (MAP), and custom-branded <span class="text-gold">5-ply corrugated export cartons</span>. All packaging lines support detailed barcode labeling and lot tracking to ensure traceability throughout the retail distribution chain. Our <span class="text-gold">private label capabilities</span> enable global distributors to receive market-ready retail packaging tailored to regional consumer preferences. By utilizing impact-resistant materials and custom palletization, we protect the cargo from <span class="text-gold">transit damage</span>, maximizing retail margins at destination.
              </p>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; color: var(--text-light); font-size: 0.88rem;">
                <li>✓ Specialized <span class="text-gold">modified atmosphere (MAP)</span> sealing</li>
                <li>✓ Durable <span class="text-gold">5-ply corrugated cartons</span> calibration</li>
                <li>✓ Complete <span class="text-gold">OEM private labeling</span> services</li>
                <li>✓ <span class="text-gold">Palletized cargo consolidation</span> and banding</li>
              </ul>
            </div>
            <div class="slide-media">
              <img src="https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=800&q=80" alt="Packaging" />
            </div>
          </div>

          <!-- Slide 05: Export Documentation -->
          <div class="horizontal-slide">
            <div class="slide-number">05</div>
            <div class="slide-content">
              <div class="section-tag" style="color: var(--accent-light);">Stage 05</div>
              <h3 style="font-size: 2rem; color: #FFF; margin: 12px 0; font-family: 'Playfair Display', serif;">Flawless Export Documentation</h3>
              <p style="color: var(--text-light); font-size: 0.92rem; line-height: 1.6; margin-bottom: 16px;">
                Our dedicated compliance desk manages the complex regulatory paperwork required for <span class="text-gold">international customs clearance</span>, ensuring seamless transit across global borders. We compile and verify all necessary certificates, including <span class="text-gold">APEDA registrations</span>, Import-Export Codes (IEC), <span class="text-gold">phytosanitary clearances</span>, official fumigation certificates, and Certificates of Origin. Every document undergoes dual-stage auditing to eliminate clerical errors that cause port delays. For global importers, our bureaucratic precision guarantees that cargo releases immediately upon arrival at destination ports, avoiding costly <span class="text-gold">demurrage fees</span> and securing an <span class="text-gold">uninterrupted cold chain</span> from India directly to your distribution centers.
              </p>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; color: var(--text-light); font-size: 0.88rem;">
                <li>✓ Double-audited <span class="text-gold">APEDA & IEC</span> documentation</li>
                <li>✓ Seamless <span class="text-gold">phytosanitary & fumigation</span> clearances</li>
                <li>✓ Zero-delay processing of <span class="text-gold">Bills of Lading</span></li>
                <li>✓ Avoidance of destination <span class="text-gold">demurrage charges</span></li>
              </ul>
            </div>
            <div class="slide-media">
              <img src="https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80" alt="Documentation" />
            </div>
          </div>

          <!-- Slide 06: Global Logistics -->
          <div class="horizontal-slide">
            <div class="slide-number">06</div>
            <div class="slide-content">
              <div class="section-tag" style="color: var(--accent-light);">Stage 06</div>
              <h3 style="font-size: 2rem; color: #FFF; margin: 12px 0; font-family: 'Playfair Display', serif;">Global Logistics & Port Delivery</h3>
              <p style="color: var(--text-light); font-size: 0.92rem; line-height: 1.6; margin-bottom: 16px;">
                Leveraging long-term service agreements with <span class="text-gold">tier-one shipping lines</span> and international air freight networks, we orchestrate precision <span class="text-gold">port delivery and containerized logistics</span>. We manage full container load (FCL) and less than container load (LCL) bookings, prioritizing high-efficiency <span class="text-gold">reefer containers</span> equipped with real-time temperature and humidity <span class="text-gold">tracking telemetry</span>. Our logistics desk monitors every milestone from Indian customs clearance to final destination arrival, providing buyers with daily transit updates. This logistical excellence ensures <span class="text-gold">reliable shipping schedules</span> and fast transit times, enabling global buyers to maintain lean inventory levels with absolute confidence in shipment arrivals.
              </p>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; color: var(--text-light); font-size: 0.88rem;">
                <li>✓ Long-term allocations with <span class="text-gold">top-tier maritime lines</span></li>
                <li>✓ <span class="text-gold">Smart reefer containers</span> with telemetry tracking</li>
                <li>✓ Seamless <span class="text-gold">FCL & LCL</span> port delivery logistics</li>
                <li>✓ <span class="text-gold">24/7 shipment dispatch</span> monitoring and tracking</li>
              </ul>
            </div>
            <div class="slide-media">
              <img src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=800&q=80" alt="Logistics" />
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- SECTION 4: WHY BUYERS TRUST US -->
    <section class="section-padding" style="background: #0B3D2E; color: #FFF;">
      <div class="container">
        <div style="text-align: center; max-width: 700px; margin: 0 auto 50px;">
          <div class="section-tag" style="background: rgba(212,175,55,0.15); color: var(--accent-light);">Enterprise Values</div>
          <h2 style="font-size: 2.8rem; font-family: 'Playfair Display', serif; color: #FFF; margin-bottom: 16px;">Why Buyers Trust Us</h2>
          <p style="color: var(--text-light); font-size: 1rem;">Built on the foundation of transparency, strict quality monitoring, and flawless delivery records.</p>
        </div>

        <div class="trust-grid">
          <!-- Card 1 -->
          <div class="trust-card">
            <div class="trust-icon">🏅</div>
            <h4 style="color: var(--accent-light); margin-bottom: 10px; font-size: 1.15rem;">100% Export Quality</h4>
            <p style="color: var(--text-light); font-size: 0.85rem; line-height: 1.5;">Every product meets ASTA spices purity, strict fruit calibration sizes, and USFDA/EU MRL limits.</p>
          </div>
          <!-- Card 2 -->
          <div class="trust-card">
            <div class="trust-icon">⚙️</div>
            <h4 style="color: var(--accent-light); margin-bottom: 10px; font-size: 1.15rem;">Reliable Supply Chain</h4>
            <p style="color: var(--text-light); font-size: 0.85rem; line-height: 1.5;">End-to-end direct contracts with growers ensure stable supply contracts even during seasonal changes.</p>
          </div>
          <!-- Card 3 -->
          <div class="trust-card">
            <div class="trust-icon">💰</div>
            <h4 style="color: var(--accent-light); margin-bottom: 10px; font-size: 1.15rem;">Competitive Pricing</h4>
            <p style="color: var(--text-light); font-size: 0.85rem; line-height: 1.5;">Direct orchard and farm cluster sourcing eliminates broker fees to pass cost benefits to buyers.</p>
          </div>
          <!-- Card 4 -->
          <div class="trust-card">
            <div class="trust-icon">⏱️</div>
            <h4 style="color: var(--accent-light); margin-bottom: 10px; font-size: 1.15rem;">On-Time Delivery</h4>
            <p style="color: var(--text-light); font-size: 0.85rem; line-height: 1.5;">Prompt customs file compilation and carrier booking ensure shipments leave ports exactly as scheduled.</p>
          </div>
          <!-- Card 5 -->
          <div class="trust-card">
            <div class="trust-icon">📞</div>
            <h4 style="color: var(--accent-light); margin-bottom: 10px; font-size: 1.15rem;">Dedicated Support</h4>
            <p style="color: var(--text-light); font-size: 0.85rem; line-height: 1.5;">Our global trade desk operates 24/7, providing daily cargo tracking reports and shipping line updates.</p>
          </div>
          <!-- Card 6 -->
          <div class="trust-card">
            <div class="trust-icon">🏷️</div>
            <h4 style="color: var(--accent-light); margin-bottom: 10px; font-size: 1.15rem;">Private Labeling</h4>
            <p style="color: var(--text-light); font-size: 0.85rem; line-height: 1.5;">Bespoke supermarket packaging, dynamic barcoding, and custom carton layouts are fully managed.</p>
          </div>
          <!-- Card 7 -->
          <div class="trust-card">
            <div class="trust-icon">🌍</div>
            <h4 style="color: var(--accent-light); margin-bottom: 10px; font-size: 1.15rem;">Worldwide Shipping</h4>
            <p style="color: var(--text-light); font-size: 0.85rem; line-height: 1.5;">LCL/FCL reefer shipping to major destinations across the Gulf, Americas, Europe, and Asia.</p>
          </div>
          <!-- Card 8 -->
          <div class="trust-card">
            <div class="trust-icon">📜</div>
            <h4 style="color: var(--accent-light); margin-bottom: 10px; font-size: 1.15rem;">International Standards</h4>
            <p style="color: var(--text-light); font-size: 0.85rem; line-height: 1.5;">100% compliant with FSSAI, APEDA, ISO 22000, HACCP, GlobalG.A.P., and destination port customs.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5: OUR GLOBAL REACH -->
    <section class="section-padding" style="background: var(--dark-bg); color: #FFF;">
      <div class="container">
        <div style="text-align: center; max-width: 800px; margin: 0 auto 50px;">
          <div class="section-tag" style="background: rgba(212,175,55,0.15); color: var(--accent-light);">Global Distribution network</div>
          <h2 style="font-size: 2.8rem; color: #FFF; font-family: 'Playfair Display', serif; margin-bottom: 16px;">Our Global Sourcing & Reach</h2>
          <p style="color: var(--text-light); font-size: 1.05rem;">We connect regional farming clusters across India with major distributors, supermarkets, and wholesale importers across 50+ countries.</p>
        </div>

        <div class="grid-2" style="align-items: center; gap: 50px;">
          <div class="reveal-on-scroll">
            <canvas id="whyUsGlobalReachCanvas" style="width: 100%; height: 380px; border-radius: 20px; background: transparent; display: block;"></canvas>
          </div>
          <div class="reveal-on-scroll" style="display: flex; flex-direction: column; gap: 30px;">
            <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(250,220,100,0.1); padding: 24px; border-radius: 16px;">
              <h4 style="color: var(--accent-light); font-size: 1.2rem; margin-bottom: 8px;">Key Export Regions Handled</h4>
              <p style="color: var(--text-light); font-size: 0.92rem; line-height: 1.6;">
                We ship weekly refrigerated (reefer) containers to GCC Countries, the European Union, the United Kingdom, North America, Southeast Asia, and Australia.
              </p>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
              <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(250,220,100,0.1); padding: 20px; border-radius: 16px; text-align: center;">
                <div class="stat-number animated-counter" data-target="50" style="font-size: 2.8rem; margin-bottom: 4px;">0+</div>
                <div style="color: var(--text-light); font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Countries Served</div>
              </div>
              <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(250,220,100,0.1); padding: 20px; border-radius: 16px; text-align: center;">
                <div class="stat-number animated-counter" data-target="80" style="font-size: 2.8rem; margin-bottom: 4px;">0+</div>
                <div style="color: var(--text-light); font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Export Ports Loaded</div>
              </div>
            </div>

            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
              <span style="background: rgba(212,175,55,0.15); border: 1px solid rgba(212,175,55,0.3); color: var(--accent-light); padding: 4px 12px; border-radius: 999px; font-size: 0.8rem; font-weight: 700;">🇺🇸 United States</span>
              <span style="background: rgba(212,175,55,0.15); border: 1px solid rgba(212,175,55,0.3); color: var(--accent-light); padding: 4px 12px; border-radius: 999px; font-size: 0.8rem; font-weight: 700;">🇬🇧 United Kingdom</span>
              <span style="background: rgba(212,175,55,0.15); border: 1px solid rgba(212,175,55,0.3); color: var(--accent-light); padding: 4px 12px; border-radius: 999px; font-size: 0.8rem; font-weight: 700;">🇦🇪 UAE (Dubai)</span>
              <span style="background: rgba(212,175,55,0.15); border: 1px solid rgba(212,175,55,0.3); color: var(--accent-light); padding: 4px 12px; border-radius: 999px; font-size: 0.8rem; font-weight: 700;">🇸🇦 Saudi Arabia</span>
              <span style="background: rgba(212,175,55,0.15); border: 1px solid rgba(212,175,55,0.3); color: var(--accent-light); padding: 4px 12px; border-radius: 999px; font-size: 0.8rem; font-weight: 700;">🇳🇱 Netherlands</span>
              <span style="background: rgba(212,175,55,0.15); border: 1px solid rgba(212,175,55,0.3); color: var(--accent-light); padding: 4px 12px; border-radius: 999px; font-size: 0.8rem; font-weight: 700;">🇸🇬 Singapore</span>
              <span style="background: rgba(212,175,55,0.15); border: 1px solid rgba(212,175,55,0.3); color: var(--accent-light); padding: 4px 12px; border-radius: 999px; font-size: 0.8rem; font-weight: 700;">🇦🇺 Australia</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 6: CALL TO ACTION -->
    <section class="section-padding" style="background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%); color: #FFF; text-align: center;">
      <div class="container" style="max-width: 800px;">
        <div class="section-tag" style="background: rgba(212,175,55,0.2); color: var(--accent-light);">Partner With Us</div>
        <h2 style="font-size: 2.8rem; color: #FFF; font-family: 'Playfair Display', serif; margin-bottom: 20px;">Let's Build Long-Term Business Together</h2>
        <p style="font-size: 1.1rem; color: rgba(255,255,255,0.85); margin-bottom: 36px;">
          Submit your product requirements or request a customized OEM private label branding pack from our trade specialists today.
        </p>
        <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-gold open-rfq-btn" data-product="Why Us Partnership Request">Request Quote</button>
          <a href="#/connect" class="btn btn-outline" style="color: #FFF; border-color: rgba(255,255,255,0.4);">Contact Sales</a>
        </div>
      </div>
    </section>
  `;

  initWhyUsAnimations();
}

// Render Master Export Catalog Index
function renderExportIndex(container) {
  updateSEO({
    title: "Export Products Directory | Sharp Global Exim",
    description: "Browse our complete catalog of fresh fruits, vegetables, seafood, coffee, coconut products and spices."
  });

  const categories = getCategories();
  const products = getProducts();

  container.innerHTML = `
    <section class="section-padding" style="background: var(--dark-bg); color: #FFF; padding-top: 140px;">
      <div class="container">
        <div style="max-width: 800px;">
          <div class="section-tag" style="background: rgba(212,175,55,0.2); color: var(--accent-light);">Master B2B Catalogue</div>
          <h1 style="font-size: 3rem; color: #FFF; margin-bottom: 16px;">Indian Export Products Directory</h1>
          <p style="font-size: 1.1rem; color: rgba(255,255,255,0.85);">
            Explore premium agricultural produce, seafood, coffee, coconut products & spices available for containerized global shipping.
          </p>
        </div>
      </div>
    </section>

    <section class="section-padding" style="background: #FFF;">
      <div class="container">
        
        <!-- SEARCH & CATEGORY FILTER TABS -->
        <div style="margin-bottom: 40px; display: flex; flex-direction: column; gap: 20px;">
          <div style="display: flex; gap: 16px; flex-wrap: wrap; justify-content: space-between; align-items: center;">
            <input type="text" id="catalogSearchInput" class="form-control" placeholder="🔍 Search by product name, HS Code, or variety..." style="max-width: 420px; padding: 12px 18px;" />
            <button class="btn btn-gold download-catalogue-btn">Download Full PDF Catalogue</button>
          </div>

          <div style="display: flex; gap: 10px; flex-wrap: wrap;" id="categoryFilterContainer">
            <button class="cat-filter-btn active" data-cat="all">All Products (${products.length})</button>
            ${categories.map(c => `
              <button class="cat-filter-btn" data-cat="${c.id}">${c.name} (${products.filter(p => p.categoryId === c.id).length})</button>
            `).join('')}
          </div>
        </div>

        <!-- PRODUCTS GRID -->
        <div class="grid-3" id="masterProductGrid">
          ${products.map(p => renderProductCardHTML(p)).join('')}
        </div>

      </div>
    </section>
  `;

  const searchInput = container.querySelector('#catalogSearchInput');
  const catButtons = container.querySelectorAll('.cat-filter-btn');
  const productGrid = container.querySelector('#masterProductGrid');

  let activeCategory = 'all';

  function filterProducts() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const filtered = products.filter(p => {
      const matchCat = activeCategory === 'all' || p.categoryId === activeCategory;
      const matchQuery = !query || 
        p.name.toLowerCase().includes(query) || 
        (p.hsCode && p.hsCode.includes(query)) ||
        (p.description && p.description.toLowerCase().includes(query)) ||
        (p.varieties && p.varieties.some(v => v.name.toLowerCase().includes(query)));
      return matchCat && matchQuery;
    });

    if (filtered.length === 0) {
      productGrid.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 60px 20px; text-align: center; background: var(--bg-light); border-radius: 20px;">
          <div style="font-size: 2.5rem; margin-bottom: 12px;">🔍</div>
          <h3 style="font-size: 1.4rem; color: var(--primary); margin-bottom: 8px;">No matching products found</h3>
          <p style="color: var(--text-muted);">Try adjusting your search terms or selecting a different category filter.</p>
        </div>
      `;
    } else {
      productGrid.innerHTML = filtered.map(p => renderProductCardHTML(p)).join('');
    }

    // Bind click events on newly rendered card buttons
    productGrid.querySelectorAll('.open-rfq-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openRFQModal(btn.getAttribute('data-product'), '');
      });
    });
  }

  if (searchInput) searchInput.addEventListener('input', filterProducts);
  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      catButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-cat');
      filterProducts();
    });
  });
}

function renderProductCardHTML(p) {
  return `
    <div class="product-card">
      <div class="product-img-wrap">
        <img src="${p.heroImage}" alt="${p.name}" class="product-img" />
        <div style="position: absolute; top: 14px; left: 14px; background: rgba(11,61,46,0.9); backdrop-filter: blur(6px); color: var(--accent-light); font-size: 0.75rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; border: 1px solid var(--border-gold);">
          ${p.categoryName || 'Export Item'}
        </div>
        ${p.hsCode ? `<div style="position: absolute; bottom: 14px; right: 14px; background: rgba(0,0,0,0.75); color: #FFF; font-size: 0.72rem; font-family: monospace; padding: 2px 8px; border-radius: 4px;">HS: ${p.hsCode}</div>` : ''}
      </div>
      <div class="product-body">
        <h3 class="product-title">${p.name}</h3>
        <div class="product-origin">📍 ${p.origin ? p.origin.split(',')[0] : 'India'}</div>
        <p class="product-desc">${p.tagline || (p.description ? p.description.substring(0, 95) + '...' : '')}</p>
        <div style="margin-top: auto; display: flex; gap: 8px;">
          <a href="#/product/${p.id}" class="btn btn-outline" style="flex: 1; padding: 10px 14px; font-size: 0.85rem; text-align: center;">View Details</a>
          <button class="btn btn-gold open-rfq-btn" data-product="${p.name}" style="padding: 10px 16px; font-size: 0.85rem;">Get RFQ</button>
        </div>
      </div>
    </div>
  `;
}

// Render Category Page
function renderCategoryPage(container, categoryId) {
  const category = getCategoryBySlug(categoryId);
  if (!category) {
    render404Page(container);
    return;
  }

  const categoryProducts = getProductsByCategory(category.id);

  updateSEO({
    title: `${category.name} Export | Sharp Global Exim`,
    description: category.description
  });

  container.innerHTML = `
    <!-- CATEGORY HERO -->
    <section class="section-padding" style="background: linear-gradient(135deg, #072B24 0%, #0B3D2E 100%); color: #FFF; padding-top: 140px;">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 40px; align-items: center;">
          <div>
            <div class="section-tag" style="background: rgba(212,175,55,0.2); color: var(--accent-light);">Category Landing Page</div>
            <h1 style="font-size: 3rem; color: #FFF; margin-bottom: 16px;">${category.name}</h1>
            <p style="font-size: 1.15rem; color: var(--accent-light); font-weight: 600; margin-bottom: 16px;">${category.tagline || ''}</p>
            <p style="color: rgba(255,255,255,0.85); line-height: 1.7; margin-bottom: 24px;">${category.description}</p>
            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
              <button class="btn btn-gold open-rfq-btn" data-product="${category.name} Category Inquiry">Inquire Category Bulk Supply</button>
              <button class="btn btn-outline-gold download-catalogue-btn">Download Category Specs</button>
            </div>
          </div>
          <div>
            <img src="${category.image}" alt="${category.name}" style="width: 100%; height: 320px; object-fit: cover; border-radius: 24px; border: 1px solid var(--border-gold); box-shadow: var(--shadow-lg);" />
          </div>
        </div>
      </div>
    </section>

    <!-- PRODUCTS IN THIS CATEGORY -->
    <section class="section-padding" style="background: #FFF;">
      <div class="container">
        <div style="margin-bottom: 40px;">
          <h2 style="font-size: 2.2rem; margin-bottom: 10px;">Available ${category.name} Lineup (${categoryProducts.length} Items)</h2>
          <p style="color: var(--text-muted);">Select any product to view variety details, specifications, packing formats and certifications.</p>
        </div>

        <div class="grid-3">
          ${categoryProducts.map(p => renderProductCardHTML(p)).join('')}
        </div>
      </div>
    </section>

    <!-- CATEGORY COMPLIANCE BAR -->
    <section class="section-padding" style="background: var(--bg-light); border-top: 1px solid var(--border-light);">
      <div class="container">
        <div style="text-align: center; max-width: 700px; margin: 0 auto 30px;">
          <h3 style="font-size: 1.8rem; margin-bottom: 10px;">Quality & Compliance Certifications</h3>
          <p style="color: var(--text-muted);">Every shipment of ${category.name} adheres strictly to international import regulations.</p>
        </div>

        <div style="display: flex; justify-content: center; align-items: center; gap: 24px; flex-wrap: wrap;">
          <div class="cert-badge">APEDA Compliant</div>
          <div class="cert-badge">FSSAI Certified</div>
          <div class="cert-badge">HACCP Certified</div>
          <div class="cert-badge">ISO 22000</div>
          <div class="cert-badge">GlobalG.A.P.</div>
          <div class="cert-badge">Phytosanitary Certified</div>
        </div>
      </div>
    </section>
  `;
}

// Render Premium Product Detail Page View
function renderProductPage(container, productId) {
  const product = getProductById(productId);
  if (!product) {
    render404Page(container);
    return;
  }

  updateSEO({
    title: `${product.name} Export | Sharp Global Exim`,
    description: product.description ? product.description.substring(0, 160) : `Detailed specifications, varieties, HS Codes, packaging, and inquiry options for export grade ${product.name}.`
  });

  const varieties = product.varieties || [];
  const specs = product.specifications || [];
  const packaging = product.packagingOptions || [];
  const benefits = product.benefits || [];
  const faqs = product.faqs || [];

  container.innerHTML = `
    <!-- BREADCRUMB HEADER -->
    <div style="background: var(--dark-bg); color: #FFF; padding-top: 130px; padding-bottom: 30px; border-bottom: 1px solid var(--border-gold);">
      <div class="container">
        <div style="font-size: 0.85rem; color: var(--text-light); margin-bottom: 12px; display: flex; gap: 8px; align-items: center;">
          <a href="#/" style="color: var(--accent-light); text-decoration: none;">Home</a> /
          <a href="#/export" style="color: var(--accent-light); text-decoration: none;">Export Products</a> /
          <a href="#/export/${product.categoryId}" style="color: var(--accent-light); text-decoration: none;">${product.categoryName}</a> /
          <span style="color: #FFF;">${product.name}</span>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
          <div>
            <div class="section-tag" style="background: rgba(212,175,55,0.2); color: var(--accent-light); margin-bottom: 8px;">
              ${product.categoryName} Export Division
            </div>
            <h1 style="font-size: 2.8rem; color: #FFF; margin-bottom: 6px;">${product.name}</h1>
            <div style="color: var(--accent-light); font-weight: 600; font-size: 1.05rem;">${product.tagline || ''}</div>
          </div>
          <div>
            <button class="btn btn-gold open-rfq-btn" data-product="${product.name}" style="padding: 14px 28px; font-size: 1rem;">
              Request Quotation (RFQ)
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- MAIN PRODUCT DETAIL CONTAINER -->
    <section class="section-padding" style="background: #FFF;">
      <div class="container">
        
        <!-- TOP PRODUCT GRID (GALLERY & QUICK SUMMARY) -->
        <div class="grid-2" style="margin-bottom: 60px; align-items: start;">
          
          <!-- IMAGE GALLERY -->
          <div>
            <div style="position: relative; overflow: hidden; border-radius: 20px; border: 1px solid var(--border-light); margin-bottom: 16px; height: 420px;">
              <img id="mainGalleryImg" src="${product.heroImage}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease;" />
              <div style="position: absolute; bottom: 16px; left: 16px; background: rgba(11,61,46,0.9); backdrop-filter: blur(8px); color: var(--accent-light); padding: 6px 14px; border-radius: 999px; font-size: 0.8rem; font-weight: 700; border: 1px solid var(--border-gold);">
                📍 Origin: ${product.origin || 'India'}
              </div>
            </div>

            <!-- THUMBNAIL STRIP -->
            <div style="display: flex; gap: 12px; overflow-x: auto; padding-bottom: 8px;">
              <img class="thumb-img active" src="${product.heroImage}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 12px; cursor: pointer; border: 2px solid var(--accent);" />
              ${(product.gallery || []).map(imgUrl => `
                <img class="thumb-img" src="${imgUrl}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 12px; cursor: pointer; border: 2px solid transparent;" />
              `).join('')}
            </div>
          </div>

          <!-- PRODUCT SUMMARY CARD -->
          <div style="background: var(--bg-light); padding: 32px; border-radius: 24px; border: 1px solid var(--border-light); box-shadow: var(--shadow-sm);">
            <h3 style="font-size: 1.4rem; margin-bottom: 16px; color: var(--primary);">Export Snapshot</h3>
            
            <div style="display: flex; flex-direction: column; gap: 14px; margin-bottom: 24px; font-size: 0.95rem;">
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-light); padding-bottom: 8px;">
                <span style="color: var(--text-muted); font-weight: 600;">HS Code:</span>
                <span style="font-weight: 800; font-family: monospace; color: var(--primary);">${product.hsCode || 'N/A'}</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-light); padding-bottom: 8px;">
                <span style="color: var(--text-muted); font-weight: 600;">Harvest Season:</span>
                <span style="font-weight: 700; color: var(--primary);">${product.harvestSeason || 'Year-Round'}</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-light); padding-bottom: 8px;">
                <span style="color: var(--text-muted); font-weight: 600;">MOQ (Minimum Order):</span>
                <span style="font-weight: 700; color: var(--accent-dark);">${product.moq || '1 x 20ft / 40ft Container'}</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-light); padding-bottom: 8px;">
                <span style="color: var(--text-muted); font-weight: 600;">Loading Capacity:</span>
                <span style="font-weight: 700; color: var(--primary);">${product.loadingCapacity || 'Standard Reefer Container'}</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-light); padding-bottom: 8px;">
                <span style="color: var(--text-muted); font-weight: 600;">Shelf Life & Temp:</span>
                <span style="font-weight: 700; color: var(--primary);">${product.shelfLife || ''} (${product.storageTemp || ''})</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-light); padding-bottom: 8px;">
                <span style="color: var(--text-muted); font-weight: 600;">Private Labeling:</span>
                <span style="font-weight: 700; color: #10B981;">Available (OEM)</span>
              </div>
            </div>

            <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 24px;">
              <span style="background: rgba(11,61,46,0.1); color: var(--primary); font-size: 0.75rem; font-weight: 800; padding: 4px 10px; border-radius: 999px;">APEDA</span>
              <span style="background: rgba(11,61,46,0.1); color: var(--primary); font-size: 0.75rem; font-weight: 800; padding: 4px 10px; border-radius: 999px;">FSSAI</span>
              <span style="background: rgba(11,61,46,0.1); color: var(--primary); font-size: 0.75rem; font-weight: 800; padding: 4px 10px; border-radius: 999px;">HACCP</span>
              <span style="background: rgba(11,61,46,0.1); color: var(--primary); font-size: 0.75rem; font-weight: 800; padding: 4px 10px; border-radius: 999px;">GlobalG.A.P.</span>
            </div>

            <div style="display: flex; gap: 12px;">
              <button class="btn btn-gold open-rfq-btn" data-product="${product.name}" style="flex: 1; justify-content: center;">
                Request Quote
              </button>
              <button class="btn btn-outline-gold download-catalogue-btn" style="padding: 12px 18px;">
                PDF Specs
              </button>
            </div>
          </div>
        </div>

        <!-- OVERVIEW & PRODUCT STORY (500+ WORDS) -->
        <div style="margin-bottom: 60px; max-width: 960px;">
          <div class="section-tag">Product Story & Overview</div>
          <h2 style="font-size: 2rem; margin-bottom: 18px;">Comprehensive Overview</h2>
          <div style="font-size: 1.05rem; color: var(--text-main); line-height: 1.8; space-y: 16px;">
            <p style="margin-bottom: 16px;">${product.overview || ''}</p>
            <p style="margin-bottom: 16px;">${product.description || ''}</p>
          </div>
        </div>

        <!-- VARIETIES SECTION WITH DETAIL MODAL CARDS -->
        ${varieties.length > 0 ? `
          <div style="margin-bottom: 60px;">
            <div class="section-tag">Product Varieties & Cultivars</div>
            <h2 style="font-size: 2rem; margin-bottom: 24px;">Available Varieties (${varieties.length})</h2>
            <div class="grid-3" id="varietiesGrid">
              ${varieties.map((v, idx) => `
                <div class="variety-card" style="background: #FFF; border: 1px solid var(--border-light); border-radius: 16px; padding: 22px; display: flex; flex-direction: column; transition: var(--transition);">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <h4 style="font-size: 1.2rem; color: var(--primary);">${v.name}</h4>
                    <span style="font-size: 0.75rem; background: var(--accent-light); color: var(--accent-dark); padding: 3px 8px; border-radius: 999px; font-weight: 800;">Variety #${idx + 1}</span>
                  </div>
                  <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 16px; flex-grow: 1;">${v.desc || ''}</p>
                  
                  <div style="font-size: 0.85rem; display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px;">
                    ${v.season ? `<div><strong>Season:</strong> ${v.season}</div>` : ''}
                    ${v.sweetness ? `<div><strong>Sweetness/Brix:</strong> ${v.sweetness}</div>` : ''}
                    ${v.originStates ? `<div><strong>Origin:</strong> ${v.originStates}</div>` : ''}
                  </div>

                  <button class="btn btn-outline btn-view-variety-detail" data-variety-idx="${idx}" style="font-size: 0.82rem; padding: 8px 14px; text-align: center;">
                    View Variety Specs &rarr;
                  </button>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- SPECIFICATIONS TABLE -->
        ${specs.length > 0 ? `
          <div style="margin-bottom: 60px;">
            <div class="section-tag">Quality Parameters</div>
            <h2 style="font-size: 2rem; margin-bottom: 24px;">Technical Specifications Table</h2>
            <div style="background: var(--bg-light); border-radius: 20px; border: 1px solid var(--border-light); overflow: hidden;">
              <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.95rem;">
                <thead>
                  <tr style="background: var(--primary); color: #FFF;">
                    <th style="padding: 14px 24px; font-size: 1rem;">Parameter / Characteristic</th>
                    <th style="padding: 14px 24px; font-size: 1rem;">Export Specification Value</th>
                  </tr>
                </thead>
                <tbody>
                  ${specs.map((s, i) => `
                    <tr style="border-bottom: 1px solid var(--border-light); background: ${i % 2 === 0 ? '#FFF' : 'var(--bg-light)'};">
                      <td style="padding: 14px 24px; font-weight: 700; color: var(--primary);">${s.key}</td>
                      <td style="padding: 14px 24px; color: var(--text-main);">${s.value}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}

        <!-- WHATSAPP ENQUIRY CARD -->
        <div style="background: rgba(11, 61, 46, 0.04); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border: 2px solid var(--border-gold); border-radius: 24px; padding: 40px; margin-bottom: 60px; text-align: center; box-shadow: var(--shadow-md); position: relative; overflow: hidden;">
          <div style="position: absolute; top: -50px; right: -50px; width: 150px; height: 150px; background: rgba(37, 211, 102, 0.05); border-radius: 50%; pointer-events: none;"></div>
          <div style="font-size: 3rem; margin-bottom: 16px;">💬</div>
          <h3 style="font-size: 1.8rem; color: var(--primary); margin-bottom: 12px; font-family: 'Playfair Display', serif;">Request a Quote Instantly</h3>
          <p style="color: var(--text-main); font-size: 1.05rem; line-height: 1.6; max-width: 680px; margin: 0 auto 28px;">
            Connect directly with our export specialists to discuss pricing, product specifications, packaging, MOQ, shipping schedules, and custom requirements.
          </p>
          <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;">
            <a href="https://wa.me/916302846370?text=Hello%20SHARP%20GLOBAL%20EXIM%2C%0A%0AI%20am%20interested%20in%20your%20export%20products%20and%20would%20like%20to%20receive%20more%20information%20regarding%20pricing%2C%20product%20specifications%2C%20packaging%2C%20and%20shipment%20details.%0A%0APlease%20assist%20me.%0A%0AThank%20you." target="_blank" class="btn btn-whatsapp-cta" style="padding: 14px 32px; font-size: 1rem;">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" style="width: 20px; height: 20px; margin-right: 8px;"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
              📞 WhatsApp Now
            </a>
            <a href="mailto:trade@sharpglobalexim.com" class="btn btn-outline-gold" style="padding: 14px 32px; font-size: 1rem; display: inline-flex; align-items: center; border-radius: 30px;">
              📧 Email Us
            </a>
          </div>
        </div>

        <!-- NUTRITIONAL INFO & HEALTH BENEFITS -->
        <div class="grid-2" style="margin-bottom: 60px;">
          ${product.nutritionalInfo ? `
            <div style="background: var(--bg-light); padding: 30px; border-radius: 20px; border: 1px solid var(--border-light);">
              <h3 style="font-size: 1.3rem; margin-bottom: 18px; color: var(--primary);">Nutritional Information (per 100g)</h3>
              <table style="width: 100%; border-collapse: collapse; font-size: 0.9rem;">
                ${product.nutritionalInfo.map(n => `
                  <tr style="border-bottom: 1px solid var(--border-light);">
                    <td style="padding: 10px 0; color: var(--text-muted); font-weight: 600;">${n.nutrient}</td>
                    <td style="padding: 10px 0; text-align: right; font-weight: 800; color: var(--primary);">${n.value}</td>
                  </tr>
                `).join('')}
              </table>
            </div>
          ` : ''}

          ${benefits.length > 0 ? `
            <div style="background: var(--bg-light); padding: 30px; border-radius: 20px; border: 1px solid var(--border-light);">
              <h3 style="font-size: 1.3rem; margin-bottom: 18px; color: var(--primary);">Key Health & Commercial Benefits</h3>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 12px;">
                ${benefits.map(b => `
                  <li style="display: flex; align-items: start; gap: 10px; font-size: 0.95rem;">
                    <span style="color: var(--accent); font-weight: 900;">✓</span>
                    <span>${b}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}
        </div>

        <!-- PACKAGING & EXPORT MARKETS -->
        <div class="grid-2" style="margin-bottom: 60px;">
          <div style="background: #FFF; border: 1px solid var(--border-light); padding: 30px; border-radius: 20px; box-shadow: var(--shadow-sm);">
            <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--primary);">Available Export Packaging Options</h3>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 10px; font-size: 0.92rem;">
              ${packaging.map(pk => `
                <li style="display: flex; align-items: center; gap: 10px; padding: 10px; background: var(--bg-light); border-radius: 10px;">
                  <span>📦</span>
                  <span style="font-weight: 600;">${pk}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <div style="background: #FFF; border: 1px solid var(--border-light); padding: 30px; border-radius: 20px; box-shadow: var(--shadow-sm);">
            <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--primary);">Major Export Destinations</h3>
            <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 16px;">Country-wise high export demand locations for ${product.name}:</p>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
              ${(product.exportMarkets || 'USA, UAE, UK, Germany, Saudi Arabia, Japan, Singapore').split(',').map(c => `
                <span style="background: rgba(11,61,46,0.08); border: 1px solid var(--border-gold); color: var(--primary); padding: 6px 14px; border-radius: 999px; font-weight: 700; font-size: 0.85rem;">
                  🌐 ${c.trim()}
                </span>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- FREQUENTLY ASKED QUESTIONS -->
        ${faqs.length > 0 ? `
          <div style="margin-bottom: 60px; max-width: 900px; margin-left: auto; margin-right: auto;">
            <div class="section-tag" style="text-align: center;">Buyer Queries</div>
            <h2 style="font-size: 2rem; text-align: center; margin-bottom: 24px;">Frequently Asked Questions</h2>
            <div style="display: flex; flex-direction: column; gap: 14px;">
              ${faqs.map((faq, i) => `
                <div style="background: var(--bg-light); border: 1px solid var(--border-light); border-radius: 14px; padding: 20px;">
                  <div style="font-weight: 800; font-size: 1.05rem; color: var(--primary); margin-bottom: 8px;">
                    Q${i+1}: ${faq.q}
                  </div>
                  <div style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.6;">
                    ${faq.a}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

      </div>
    </section>

    <!-- VARIETY DETAIL MODAL -->
    <div id="varietyDetailModal" class="modal-overlay">
      <div class="modal-card" style="max-width: 640px;">
        <button class="modal-close" id="btnCloseVarietyModal">&times;</button>
        <div id="varietyModalContent"></div>
      </div>
    </div>
  `;

  // Main gallery thumbnail handlers
  const mainImg = container.querySelector('#mainGalleryImg');
  const thumbs = container.querySelectorAll('.thumb-img');
  thumbs.forEach(t => {
    t.addEventListener('click', () => {
      thumbs.forEach(other => other.style.borderColor = 'transparent');
      t.style.borderColor = 'var(--accent)';
      if (mainImg) mainImg.src = t.src;
    });
  });

  // Variety Modal handlers
  const vModal = container.querySelector('#varietyDetailModal');
  const vModalContent = container.querySelector('#varietyModalContent');
  const btnCloseVModal = container.querySelector('#btnCloseVarietyModal');

  if (btnCloseVModal) {
    btnCloseVModal.addEventListener('click', () => vModal.classList.remove('active'));
  }

  container.querySelectorAll('.btn-view-variety-detail').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-variety-idx'), 10);
      const v = varieties[idx];
      if (!v) return;

      vModalContent.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 16px;">
          <span style="font-size: 1.5rem;">🌿</span>
          <div>
            <h3 style="font-size: 1.5rem; color: var(--primary); margin: 0;">${v.name}</h3>
            <div style="font-size: 0.8rem; color: var(--accent-dark); font-weight: 700;">Variety Specification Breakdown</div>
          </div>
        </div>

        <p style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 20px; line-height: 1.6;">${v.desc || ''}</p>

        <div style="display: flex; flex-direction: column; gap: 10px; background: var(--bg-light); padding: 20px; border-radius: 16px; border: 1px solid var(--border-light); font-size: 0.9rem; margin-bottom: 20px;">
          ${v.season ? `<div><strong>Harvest Season:</strong> ${v.season}</div>` : ''}
          ${v.originStates ? `<div><strong>Origin States:</strong> ${v.originStates}</div>` : ''}
          ${v.sweetness ? `<div><strong>Sweetness / Brix:</strong> ${v.sweetness}</div>` : ''}
          ${v.fruitSize ? `<div><strong>Fruit / Grain Size:</strong> ${v.fruitSize}</div>` : ''}
          ${v.shelfLife ? `<div><strong>Shelf Life:</strong> ${v.shelfLife}</div>` : ''}
          ${v.packing ? `<div><strong>Export Packing:</strong> ${v.packing}</div>` : ''}
          ${v.exportCountries ? `<div><strong>Major Buyers:</strong> ${v.exportCountries}</div>` : ''}
          ${v.uses ? `<div><strong>Commercial Uses:</strong> ${v.uses}</div>` : ''}
        </div>

        <div style="text-align: right;">
          <button class="btn btn-gold open-rfq-btn" data-product="${product.name}" data-variant="${v.name}" style="padding: 10px 24px;">
            Inquire for ${v.name}
          </button>
        </div>
      `;

      vModal.classList.add('active');

      // Bind click trigger for RFQ button inside the newly generated modal
      vModalContent.querySelector('.open-rfq-btn').addEventListener('click', (e) => {
        e.preventDefault();
        vModal.classList.remove('active');
        openRFQModal(product.name, v.name);
      });
    });
  });
}

// Render Import Page
function renderImportPage(container) {
  updateSEO({
    title: "Import Operations | Sharp Global Exim",
    description: "Import operations bringing premium almonds, walnuts, dates and timber commodities into India."
  });

  container.innerHTML = `
    <section class="section-padding" style="background: var(--dark-bg); color: #FFF; padding-top: 140px;">
      <div class="container">
        <div style="max-width: 800px;">
          <div class="section-tag" style="background: rgba(212,175,55,0.2); color: var(--accent-light);">Import Division</div>
          <h1 style="font-size: 3rem; color: #FFF; margin-bottom: 16px;">Sourcing Global Commodities into India</h1>
          <p style="font-size: 1.1rem; color: rgba(255,255,255,0.85);">
            Facilitating seamless customs clearance, warehousing, and pan-India distribution for international dry fruits, timber, and agro-commodities.
          </p>
        </div>
      </div>
    </section>

    <section class="section-padding" style="background: #FFF;">
      <div class="container">
        <div class="grid-3">
          <div style="background: var(--bg-light); border-radius: 20px; padding: 30px; border: 1px solid var(--border-light);">
            <div style="font-size: 2.5rem; margin-bottom: 16px;">🥜</div>
            <h3 style="font-size: 1.3rem; margin-bottom: 10px;">California Almonds & Walnuts</h3>
            <p style="font-size: 0.9rem; color: var(--text-muted);">In-shell and kernel imports from USA and Chile distributed across Indian wholesale markets.</p>
          </div>
          <div style="background: var(--bg-light); border-radius: 20px; padding: 30px; border: 1px solid var(--border-light);">
            <div style="font-size: 2.5rem; margin-bottom: 16px;">🌴</div>
            <h3 style="font-size: 1.3rem; margin-bottom: 10px;">Middle Eastern Medjool Dates</h3>
            <p style="font-size: 0.9rem; color: var(--text-muted);">Direct imports of Medjool and Ajwa dates from Saudi Arabia, UAE, and Jordan.</p>
          </div>
          <div style="background: var(--bg-light); border-radius: 20px; padding: 30px; border: 1px solid var(--border-light);">
            <div style="font-size: 2.5rem; margin-bottom: 16px;">🪵</div>
            <h3 style="font-size: 1.3rem; margin-bottom: 10px;">Specialty Timber & Pulses</h3>
            <p style="font-size: 0.9rem; color: var(--text-muted);">Bulk import of yellow peas, chickpeas, and hardwood timber logs into major Indian sea ports.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

// Render Contact/Connect Page
function renderConnectPage(container) {
  updateSEO({
    title: "Contact Export Desk | Sharp Global Exim",
    description: "Connect with our global trade desk for product pricing, packing details, and shipping timelines."
  });

  container.innerHTML = `
    <section class="section-padding" style="background: var(--dark-bg); color: #FFF; padding-top: 140px;">
      <div class="container">
        <div style="max-width: 800px;">
          <div class="section-tag" style="background: rgba(212,175,55,0.2); color: var(--accent-light);">Global Trade Desk</div>
          <h1 style="font-size: 3rem; color: #FFF; margin-bottom: 16px;">Connect with Our Export Division</h1>
          <p style="font-size: 1.1rem; color: rgba(255,255,255,0.85);">
            Our international trade desk operates 24/7 to support importers, distributors, and supermarket buyers worldwide.
          </p>
        </div>
      </div>
    </section>

    <section class="section-padding" style="background: #FFF;">
      <div class="container">
        <div class="grid-2">
          <div>
            <!-- HEADQUARTERS & LOGISTICS HUB CARD -->
            <div style="background: #FFF; border: 1px solid var(--border-light); padding: 30px; border-radius: 20px; box-shadow: var(--shadow-sm); margin-bottom: 24px;">
              <h2 style="font-size: 1.6rem; margin-bottom: 20px; color: var(--primary);">Headquarters & Logistics Hub</h2>
              
              <div style="display: flex; flex-direction: column; gap: 20px; margin-bottom: 24px;">
                <div style="display: flex; gap: 16px;">
                  <div style="font-size: 1.5rem; color: var(--accent);">📍</div>
                  <div>
                    <h4 style="font-size: 1.1rem; margin-bottom: 4px;">Corporate Headquarters</h4>
                    <p style="color: var(--text-muted); font-size: 0.95rem;">World Trade Center Complex, Tower B, Cuffe Parade, Mumbai, Maharashtra 400005, India</p>
                  </div>
                </div>
                <div style="display: flex; gap: 16px;">
                  <div style="font-size: 1.5rem; color: var(--accent);">📞</div>
                  <div>
                    <h4 style="font-size: 1.1rem; margin-bottom: 4px;">Direct Phone & WhatsApp</h4>
                    <p style="color: var(--text-muted); font-size: 0.95rem;">+91 6302846370 (Export Desk) / +91 22 4567 8900 (Office)</p>
                  </div>
                </div>
                <div style="display: flex; gap: 16px;">
                  <div style="font-size: 1.5rem; color: var(--accent);">✉️</div>
                  <div>
                    <h4 style="font-size: 1.1rem; margin-bottom: 4px;">Official Email</h4>
                    <p style="color: var(--text-muted); font-size: 0.95rem;">trade@sharpglobalexim.com / info@sharpglobalexim.com</p>
                  </div>
                </div>
              </div>

              <button class="btn btn-gold open-rfq-btn" data-product="General Inquiry" style="width: 100%; justify-content: center; padding: 14px 30px;">
                Open Request for Quotation (RFQ) Form
              </button>
            </div>

            <!-- DEDICATED WHATSAPP CONTACT CARD -->
            <div style="background: rgba(37, 211, 102, 0.05); border: 2px solid rgba(37, 211, 102, 0.25); padding: 30px; border-radius: 20px; box-shadow: var(--shadow-sm); display: flex; flex-direction: column; align-items: flex-start;">
              <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
                <div style="font-size: 2rem; color: #25D366;">💬</div>
                <h3 style="font-size: 1.4rem; color: var(--primary); margin: 0;">WhatsApp Business</h3>
              </div>
              <div style="font-size: 1.05rem; margin-bottom: 12px; font-weight: 700; color: var(--primary);">
                +91 6302846370
              </div>
              <div style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 20px; display: flex; flex-direction: column; gap: 4px;">
                <span><strong>Availability:</strong> Monday – Saturday</span>
                <span>9:00 AM – 7:00 PM (IST)</span>
              </div>
              <a href="https://wa.me/916302846370?text=Hello%20SHARP%20GLOBAL%20EXIM%2C%0A%0AI%20am%20interested%20in%20your%20export%20products%20and%20would%20like%20to%20receive%20more%20information%20regarding%20pricing%2C%20product%20specifications%2C%20packaging%2C%20and%20shipment%20details.%0A%0APlease%20assist%20me.%0A%0AThank%20you." target="_blank" class="btn btn-whatsapp-cta" style="width: 100%; justify-content: center; font-size: 0.95rem; padding: 12px 24px;">
                Start WhatsApp Chat
              </a>
            </div>
          </div>

          <div style="background: var(--bg-light); padding: 36px; border-radius: 24px; border: 1px solid var(--border-light);">
            <h3 style="font-size: 1.5rem; margin-bottom: 16px; color: var(--primary);">Quick Inquiry Message</h3>
            <form id="contactQuickForm">
              <div class="form-group">
                <label class="form-label">Your Name*</label>
                <input type="text" class="form-control" required placeholder="Full Name" />
              </div>
              <div class="form-group">
                <label class="form-label">Email Address*</label>
                <input type="email" class="form-control" required placeholder="name@company.com" />
              </div>
              <div class="form-group">
                <label class="form-label">Country*</label>
                <input type="text" class="form-control" required placeholder="Destination Country" />
              </div>
              <div class="form-group">
                <label class="form-label">Message / Inquiry Details</label>
                <textarea class="form-control" rows="4" placeholder="Detail your product requirements, container quantity & destination port..."></textarea>
              </div>
              <button type="submit" class="btn btn-primary" style="width: 100%;">Send Inquiry</button>
            </form>
            <!-- IMMEDIATE WHATSAPP CONTACT FOR QUICK FORM -->
            <div style="margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--border-light); text-align: center;">
              <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 12px; font-weight: 500;">
                Need an immediate response?<br />📲 Chat with our export experts on WhatsApp.
              </p>
              <a href="https://wa.me/916302846370?text=Hello%20SHARP%20GLOBAL%20EXIM%2C%0A%0AI%20am%20interested%20in%20your%20export%20products%20and%20would%20like%20to%20receive%20more%20information%20regarding%20pricing%2C%20product%20specifications%2C%20packaging%2C%20and%20shipment%20details.%0A%0APlease%20assist%20me.%0A%0AThank%20you." target="_blank" class="btn btn-whatsapp-cta" style="width: 100%; justify-content: center; padding: 10px 24px; font-size: 0.9rem;">
                WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const qForm = container.querySelector('#contactQuickForm');
  if (qForm) {
    qForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! Your message has been sent to our export desk. We will respond within 12 hours.');
      qForm.reset();
    });
  }
}
// CMS Admin Dashboard functions removed to optimize B2B portal speed and presentation.

// 404 Renderer
function render404Page(container) {
  container.innerHTML = `
    <div class="container section-padding" style="padding-top: 160px; text-align: center;">
      <h1 style="font-size: 4rem; color: var(--primary);">404</h1>
      <h2>Page Not Found</h2>
      <p style="color: var(--text-muted); margin: 16px 0 30px;">The requested page or product details do not exist.</p>
      <a href="#/export" class="btn btn-gold">Browse Products Directory</a>
    </div>
  `;
}

// 6. ANIMATIONS & MICRO-INTERACTIONS
function initCustomCursor() {
  const dot = document.querySelector('.custom-cursor-dot');
  const ring = document.querySelector('.custom-cursor-ring');

  if (!dot || !ring) return;

  window.addEventListener('mousemove', (e) => {
    const { clientX: x, clientY: y } = e;
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    
    ring.animate({
      left: `${x}px`,
      top: `${y}px`
    }, { duration: 250, fill: 'forwards' });
  });

  document.querySelectorAll('a, button, .category-card, .product-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

function initStickyHeader() {
  const header = document.querySelector('.header-sticky');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  });
}

function initMobileNav() {
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.nav-menu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => menu.classList.remove('active'));
  });
}

function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target') || '0', 10);
        if (!target) return;

        let count = 0;
        const speed = target / 50;
        const update = () => {
          count += speed;
          if (count < target) {
            el.innerText = Math.ceil(count) + '+';
            setTimeout(update, 30);
          } else {
            el.innerText = target + '+';
          }
        };
        update();
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-number').forEach(num => observer.observe(num));
}

// Interactive Map Canvas
function initWorldMap(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = 420;

  const hub = { name: "SHARP EXPORT HUB (INDIA)", x: 70, y: 52 };
  const destinations = [
    { name: "Dubai, UAE", x: 64, y: 48, align: "left", ox: 8, oy: 4 },
    { name: "Riyadh, KSA", x: 61, y: 50, align: "right", ox: -8, oy: 12 },
    { name: "Rotterdam, NL", x: 49, y: 28, align: "left", ox: 8, oy: 4 },
    { name: "London, UK", x: 47, y: 28, align: "right", ox: -8, oy: -8 },
    { name: "New York, USA", x: 24, y: 33, align: "right", ox: -8, oy: 4 },
    { name: "Singapore", x: 78, y: 60, align: "left", ox: 8, oy: 4 },
    { name: "Sydney, AU", x: 90, y: 84, align: "left", ox: 8, oy: 4 }
  ];

  const particles = destinations.map(d => ({
    dest: d,
    progress: Math.random(),
    speed: 0.002 + Math.random() * 0.003
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const W = canvas.width;
    const H = canvas.height;

    const hubX = (hub.x / 100) * W;
    const hubY = (hub.y / 100) * H;

    // Draw active routes (curved gradients)
    destinations.forEach(d => {
      const dx = (d.x / 100) * W;
      const dy = (d.y / 100) * H;
      const midX = (hubX + dx) / 2;
      const midY = (hubY + dy) / 2 - 40; // curved upward arc

      // Glowing route gradient
      ctx.beginPath();
      ctx.moveTo(hubX, hubY);
      ctx.quadraticCurveTo(midX, midY, dx, dy);
      
      const grad = ctx.createLinearGradient(hubX, hubY, dx, dy);
      grad.addColorStop(0, "rgba(212, 175, 55, 0.65)"); // Gold origin
      grad.addColorStop(0.5, "rgba(212, 175, 55, 0.35)");
      grad.addColorStop(1, "rgba(212, 175, 55, 0.1)");  // Fading
      
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Destination Node Pin
      ctx.beginPath();
      ctx.arc(dx, dy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = "#D4AF37";
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1.5;
      ctx.shadowColor = "#D4AF37";
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0; // reset

      // Legible Destination Label
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "600 11px 'Inter', sans-serif";
      ctx.textAlign = d.align;
      ctx.fillText(d.name, dx + d.ox, dy + d.oy);
    });

    // Draw active shipping particles
    particles.forEach(p => {
      p.progress += p.speed;
      if (p.progress > 1) p.progress = 0;

      const dx = (p.dest.x / 100) * W;
      const dy = (p.dest.y / 100) * H;
      const midX = (hubX + dx) / 2;
      const midY = (hubY + dy) / 2 - 40;
      const t = p.progress;

      // Quadratic bezier curve interpolation
      const px = Math.pow(1 - t, 2) * hubX + 2 * (1 - t) * t * midX + Math.pow(t, 2) * dx;
      const py = Math.pow(1 - t, 2) * hubY + 2 * (1 - t) * t * midY + Math.pow(t, 2) * dy;

      ctx.beginPath();
      ctx.arc(px, py, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.shadowColor = "#D4AF37";
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0; // reset
    });

    // Pulsing Central India Hub (SHARP GLOBAL HUB)
    const time = Date.now() * 0.003;
    const pulseRadius = 8 + Math.sin(time) * 4;

    // Glowing outer halo
    ctx.beginPath();
    ctx.arc(hubX, hubY, pulseRadius + 6, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(212, 175, 55, 0.22)";
    ctx.fill();

    // Core Ring
    ctx.beginPath();
    ctx.arc(hubX, hubY, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#022C22";
    ctx.strokeStyle = "#D4AF37";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fill();

    // Center point
    ctx.beginPath();
    ctx.arc(hubX, hubY, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#D4AF37";
    ctx.fill();

    // Central Hub label
    ctx.fillStyle = "#D4AF37";
    ctx.font = "bold 12px 'Playfair Display', serif";
    ctx.textAlign = "center";
    ctx.shadowColor = "rgba(0,0,0,0.6)";
    ctx.shadowBlur = 4;
    ctx.fillText(hub.name, hubX, hubY - 18);
    ctx.shadowBlur = 0;

    requestAnimationFrame(draw);
  }

  draw();
}

// 7. RFQ INQUIRY SYSTEM & MODALS
function initQuoteManager() {
  const modal = document.getElementById('rfqModal');
  const closeBtn = document.getElementById('rfqModalClose');
  const form = document.getElementById('rfqForm');
  const countryCodeSelect = document.getElementById('rfqCountryCode');

  if (!modal || !form) return;

  // Populate dialing codes
  if (countryCodeSelect && countryCodeSelect.options.length <= 1) {
    countryCodeSelect.innerHTML = countryCodes.map(c => 
      `<option value="${c.code}">${c.flag} ${c.code} (${c.iso})</option>`
    ).join('');
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('rfqName').value.trim();
    const companyName = document.getElementById('rfqCompany').value.trim();
    const email = document.getElementById('rfqEmail').value.trim();
    const country = document.getElementById('rfqCountry').value.trim();
    const code = document.getElementById('rfqCountryCode').value;
    const mobile = document.getElementById('rfqMobile').value.trim();
    const productName = document.getElementById('rfqProduct').value.trim();
    const variantName = document.getElementById('rfqVariant').value.trim() || 'Standard';
    const quantityVal = document.getElementById('rfqQuantity').value.trim();
    const unit = document.getElementById('rfqUnit').value;
    const destination = document.getElementById('rfqDestination').value.trim();
    const message = document.getElementById('rfqMessage').value.trim() || 'None';

    // Save lead to local storage lead manager
    saveInquiry({
      fullName,
      companyName,
      email,
      country,
      phone: `${code} ${mobile}`,
      productName,
      variantName,
      quantity: `${quantityVal} ${unit}`,
      destination,
      incoterms: 'FOB / CIF',
      message
    });

    const whatsappMessage = `Hello Sharp Global Exim,

I would like to request a formal quotation.

Name: ${fullName}
Company: ${companyName}
Email: ${email}
Country: ${country}
Phone: ${code} ${mobile}
Product: ${productName}
Variant: ${variantName}
Quantity: ${quantityVal} ${unit}
Destination Port: ${destination}
Notes: ${message}

Please share your best FOB/CIF quotation, specification sheet, packaging options, and delivery lead time.

Thank you.`;

    const encodedMsg = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/916302846370?text=${encodedMsg}`;

    modal.classList.remove('active');
    form.reset();

    alert('Thank you! Your quotation request has been recorded. Opening WhatsApp for instant B2B quotation...');
    window.open(whatsappUrl, '_blank');
  });
}

function openRFQModal(productName = '', variantName = '') {
  const modal = document.getElementById('rfqModal');
  const productInput = document.getElementById('rfqProduct');
  const variantInput = document.getElementById('rfqVariant');

  if (!modal) return;

  if (productInput) productInput.value = productName;
  if (variantInput) variantInput.value = variantName;

  modal.classList.add('active');
}

// Catalogue Modal
function initCatalogueManager() {
  const modal = document.getElementById('catalogueModal');
  const closeBtn = document.getElementById('catalogueModalClose');
  const confirmBtn = document.getElementById('confirmDownloadBtn');

  if (!modal) return;

  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  }

  // Use event delegation for dynamically rendered download buttons
  document.addEventListener('click', (e) => {
    const targetBtn = e.target.closest('.download-catalogue-btn');
    if (targetBtn) {
      e.preventDefault();
      modal.classList.add('active');
    }
  });

  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      modal.classList.remove('active');
      alert('Your download of the Sharp Global Exim 2026 Corporate Catalogue has started successfully!');
    });
  }
}

// 8. ON DOM CONTENT LOADED - INITIALIZER
document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initStickyHeader();
  initMobileNav();
  initQuoteManager();
  initCatalogueManager();
  initRouter();
});
