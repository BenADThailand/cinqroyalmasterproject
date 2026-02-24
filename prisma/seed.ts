import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// Pre-computed hash of "1234" for demo seed data
const DEMO_PIN_HASH = bcrypt.hashSync("1234", 10);

const unitStories = [
  { number: 1, slug: "the-eighteen", titleEn: "The Eighteen", storyEn: "Where vision meets legacy. The first residence of Cinq Royal was designed for those who dare to begin a dynasty. Perched on the highest point of the estate, it commands sweeping views of the championship course and the ancient treeline beyond.", videoPlaybackId: "ucXUAKUjZYw" },
  { number: 2, slug: "the-fairway-view", titleEn: "The Fairway View", storyEn: "Dawn breaks differently here. This residence captures the ethereal quality of Myanmar's golden mornings, with east-facing panoramic windows that flood every room with the soft warmth of a new day.", videoPlaybackId: "P2V0qhiof_M" },
  { number: 3, slug: "the-scholars-gate", titleEn: "The Scholar's Gate", storyEn: "For those whose passion lives on the green. This residence sits directly along the 7th fairway, offering an unmatched private vista of the championship course.", videoPlaybackId: "FAlbmd5UdzA" },
  { number: 4, slug: "the-grand-expanse", titleEn: "The Grand Expanse", storyEn: "Inspired by the timeless elegance of imperial Myanmar, this residence blends traditional architectural motifs with contemporary luxury.", videoPlaybackId: "AwhBTrzzqeg" },
  { number: 5, slug: "the-three-generations", titleEn: "The Three Generations", storyEn: "Rooted in permanence. Named after the ancient banyan tree that graces its garden, this residence embodies the enduring strength of family.", videoPlaybackId: "O4HmbEbCT2c" },
  { number: 6, slug: "the-bespoke-canvas", titleEn: "The Bespoke Canvas", storyEn: "Woven with intention. Every detail of this residence reflects the artistry of Myanmar's silk-weaving heritage, translated into architectural poetry.", videoPlaybackId: "GOUvZrKiRI8" },
  { number: 7, slug: "the-bangna-address", titleEn: "The Bangna Address", storyEn: "Rare beauty, cultivated with care. This residence draws its spirit from Myanmar's legendary orchids — delicate yet enduring, hidden yet unforgettable.", videoPlaybackId: "tECRNxNh0vk" },
  { number: 8, slug: "the-colonial-modern", titleEn: "The Colonial Modern", storyEn: "Where the day surrenders to golden hour. West-facing verandas capture the most spectacular sunsets over the championship greens.", videoPlaybackId: "VifGQZVJ7ns" },
  { number: 9, slug: "the-east-west-pavilion", titleEn: "The East-West Pavilion", storyEn: "Built to embrace the rain. Deep overhangs, covered walkways, and the soothing sound of water create a symphony of tropical living.", videoPlaybackId: "S-tZTiVp3v8" },
  { number: 10, slug: "the-private-ascent", titleEn: "The Private Ascent", storyEn: "Commanding presence. Elevated above the estate, this residence offers 360-degree views and an unparalleled sense of dominion.", videoPlaybackId: "g4d2osT8TXs" },
  { number: 11, slug: "the-motor-court", titleEn: "The Motor Court", storyEn: "Precious and rare. This residence takes its name from Myanmar's legendary sapphires, reflecting their depth of colour in every material choice.", videoPlaybackId: "yjhibJ-OqxE" },
  { number: 12, slug: "the-complete-estate", titleEn: "The Complete Estate", storyEn: "Strength carved from nature. Built around a framework of reclaimed Myanmar teak, this residence honours the nation's most treasured timber.", videoPlaybackId: "V-f-g4Sszhg" },
  { number: 13, slug: "the-lifestyle-quarter", titleEn: "The Lifestyle Quarter", storyEn: "Peace rises from stillness. Centered around a private lotus pond, this residence is designed for contemplation and renewal.", videoPlaybackId: "C7YVI5UT4cY" },
  { number: 14, slug: "the-connected-gateway", titleEn: "The Connected Gateway", storyEn: "Where sky meets earth. Floor-to-ceiling windows dissolve the boundary between interior luxury and the vast Myanmar landscape.", videoPlaybackId: "n50DZvVAulM" },
  { number: 15, slug: "the-private-grounds", titleEn: "The Private Grounds", storyEn: "Luminous refinement. Named for the iridescent quality of Myanmar's cultured pearls, every surface in this residence catches and reflects light.", videoPlaybackId: "iyVlA4UilSI" },
  { number: 16, slug: "the-grand-plot", titleEn: "The Grand Plot", storyEn: "Reserved for distinction. The largest corner residence, offering dual aspects and the most generous proportions in the collection.", videoPlaybackId: "3BWuIVcEA0s" },
  { number: 17, slug: "the-growth-estate", titleEn: "The Growth Estate", storyEn: "Fragrance and memory. Approached through a garden of jasmine and frangipani, this residence engages every sense before you cross the threshold.", videoPlaybackId: "fNjstF6lzqA" },
  { number: 18, slug: "the-asset-five-legacy", titleEn: "The Asset Five Legacy", storyEn: "The crown of Cinq Royal. The final and most exclusive residence, designed for a family whose legacy will define the estate for generations.", videoPlaybackId: "_H2xmRseiDw" },
];

const sellingPoints = [
  { order: 1, sellingPoint: "Absolute Exclusivity (Only 18 Families)", themeEn: "Absolute Scarcity", headlineEn: "A curated enclave strictly limited to eighteen privileged families. True luxury is defined not by who is invited, but by the profound rarity of the invitation." },
  { order: 2, sellingPoint: "Championship Golf Course Views", themeEn: "The Uninterrupted Horizon", headlineEn: "Wake up to the serene, sweeping vistas of the Muang Kaew Golf Course's 15th hole. An emerald sanctuary that seamlessly extends your private domain, offering a quiet counter-narrative to the world's noise." },
  { order: 3, sellingPoint: "Proximity to Concordian International School", themeEn: "Scholastic Foundations", headlineEn: "Anchored merely one kilometer from the prestigious Concordian International School. A strategic geographic advantage ensuring a world-class intellectual continuity for the next generation." },
  { order: 4, sellingPoint: "Up to 1,070 sqm Living Space", themeEn: "Architectural Scale", headlineEn: "Expansive interior landscapes culminating in up to 1,070 square meters of masterfully proportioned living space. A physical testament to the ultimate luxury of absolute, uncompromised volume." },
  { order: 5, sellingPoint: "Multi-Generational Floor Plans", themeEn: "Dynastic Harmony", headlineEn: "Intelligently engineered floor plans designed to honor the distinct rhythms of three generations. A unified estate where both communal legacy and individual solitude effortlessly coexist under one roof." },
  { order: 6, sellingPoint: "20% Customizable Interior Space", themeEn: "Sovereign Canvas", headlineEn: "Over twenty percent of the interior footprint is purposefully unassigned, awaiting your bespoke vision. An architectural invitation to sculpt an environment that is uncompromisingly yours." },
  { order: 7, sellingPoint: "Bangna KM.7 Corridor Location", themeEn: "The Strategic Node", headlineEn: "Positioned in the tranquil yet highly connected Bangna KM.7 corridor, the vanguard of Bangkok's new CBD. A quiet harbor that commands immediate access to the metropolis while remaining insulated from its chaos." },
  { order: 8, sellingPoint: "Colonial International New-age Quality Design", themeEn: "Enduring Symmetry", headlineEn: "Rooted in the proprietary Colonial International New-age Quality design philosophy. An aesthetic legacy built upon timeless geometric principles to gracefully transcend the fleeting trends of the era." },
  { order: 9, sellingPoint: "East-West Architectural Fusion", themeEn: "Cultural Synthesis", headlineEn: "A masterful architectural dialogue bridging the classical elegance of Western Colonial forms with the sleek tranquility of Eastern Modern Luxury." },
  { order: 10, sellingPoint: "Private Elevator in Every Residence", themeEn: "Vertical Discretion", headlineEn: "Seamless, unseen movement through the heart of the estate via a dedicated private elevator. An engineering quietude designed to preserve personal energy and absolute privacy across all three levels." },
  { order: 11, sellingPoint: "Multi-Car Private Garage", themeEn: "Motorized Gallery", headlineEn: "An expansive, secure staging ground capable of sheltering an extensive collection of elite vehicles. Designed for the flawless mechanics of dignified, private arrivals and departures." },
  { order: 12, sellingPoint: "Up to 6 Beds, 8 Baths, Dual Maid Quarters", themeEn: "Uncompromised Function", headlineEn: "Featuring up to six bedrooms, eight baths, and dual maid quarters, the residence anticipates every operational necessity of a prominent household. A meticulously calibrated machine for living gracefully." },
  { order: 13, sellingPoint: "Near Mega Bangna & Lifestyle Amenities", themeEn: "Curated Convenience", headlineEn: "Situated moments away from Mega Bangna and top-tier retail destinations, bringing international lifestyle amenities directly to your periphery. Unmatched convenience, safely distanced from the daily clamor." },
  { order: 14, sellingPoint: "Airport & Expressway Access", themeEn: "Borderless Agility", headlineEn: "Effortless access to Suvarnabhumi Airport and arterial expressways transforms international deployment into a seamless maneuver. A sophisticated home base engineered for the globally mobile family." },
  { order: 15, sellingPoint: "Private Park, Pavilions & Courts", themeEn: "The Inner Sanctum", headlineEn: "Beyond the private gates lies a meticulously landscaped park, serene pavilions, and recreational courts. A self-contained ecosystem of leisure exclusive to only eighteen households." },
  { order: 16, sellingPoint: "Plots Up to 276 Square Wah", themeEn: "Geographic Distance", headlineEn: "Set upon expansive plots extending up to 276 square wah, securing profound physical and acoustic distance from the outside world." },
  { order: 17, sellingPoint: "High-Growth Investment Corridor", themeEn: "Intrinsic Wealth", headlineEn: "Anchored in a high-growth corridor driven by continuous infrastructure investment, ensuring your sanctuary is also an unyielding financial asset." },
  { order: 18, sellingPoint: "Developed by Asset Five", themeEn: "Proven Custodianship", headlineEn: "Forged by Asset Five, a visionary developer with an uncompromising track record in the ultra-luxury residential sector. A guarantee of enduring quality and masterfully executed vision." },
];

async function main() {
  console.log("Seeding database...");

  // Create admin user
  await prisma.adminUser.upsert({
    where: { email: "admin@cinqroyal.com" },
    update: {},
    create: {
      email: "admin@cinqroyal.com",
      passwordHash: "$2b$10$placeholder", // demo password hash
      fullName: "AD Burmese Desk",
      role: "SUPER_ADMIN",
    },
  });

  // Seed 18 units
  for (const unit of unitStories) {
    await prisma.unit.upsert({
      where: { unitNumber: unit.number },
      update: {
        slug: unit.slug,
        titleEn: unit.titleEn,
        descriptionEn: unit.storyEn.substring(0, 120) + "...",
        storyEn: unit.storyEn,
        videoPlaybackId: unit.videoPlaybackId,
        posterImage: `/residences/cover_${unit.number}.jpg`,
      },
      create: {
        unitNumber: unit.number,
        slug: unit.slug,
        titleEn: unit.titleEn,
        titleMy: "",
        descriptionEn: unit.storyEn.substring(0, 120) + "...",
        descriptionMy: "",
        storyEn: unit.storyEn,
        storyMy: "",
        videoPlaybackId: unit.videoPlaybackId,
        posterImage: `/residences/cover_${unit.number}.jpg`,
        status: unit.number <= 14 ? "AVAILABLE" : unit.number <= 16 ? "RESERVED" : "AVAILABLE",
        sortOrder: unit.number,
        galleryImages: JSON.stringify([]),
        priceUsd: null,
      },
    });
  }

  // Seed 18 selling points
  for (const sp of sellingPoints) {
    await prisma.sellingPoint.upsert({
      where: { order: sp.order },
      update: {},
      create: {
        order: sp.order,
        sellingPoint: sp.sellingPoint,
        themeEn: sp.themeEn,
        headlineEn: sp.headlineEn,
      },
    });
  }

  // Create sample buyer user
  const buyerUser = await prisma.user.upsert({
    where: { phone: "+959123456789" },
    update: {},
    create: {
      fullName: "U Kyaw Min",
      phone: "+959123456789",
      email: "kyawmin@example.com",
      role: "BUYER",
      status: "ACTIVE",
      preferredLocale: "en",
    },
  });

  // Issue passport key with PIN hash
  await prisma.passportKey.upsert({
    where: { userId: buyerUser.id },
    update: {},
    create: {
      userId: buyerUser.id,
      keyCode: "CR-2026-001",
      pinHash: DEMO_PIN_HASH,
    },
  });

  // Create sample agent
  const agentUser = await prisma.user.upsert({
    where: { phone: "+959987654321" },
    update: {},
    create: {
      fullName: "Daw Aye Aye",
      phone: "+959987654321",
      email: "ayeaye@example.com",
      role: "AGENT",
      status: "ACTIVE",
      preferredLocale: "en",
    },
  });

  // Create agent profile
  const agentProfile = await prisma.agentProfile.upsert({
    where: { userId: agentUser.id },
    update: {},
    create: {
      userId: agentUser.id,
      tierLevel: "SILVER",
      commissionRate: 0.03,
      totalReferrals: 4,
      totalEarnings: 15000,
    },
  });

  // Issue passport key for agent
  await prisma.passportKey.upsert({
    where: { userId: agentUser.id },
    update: {},
    create: {
      userId: agentUser.id,
      keyCode: "CR-2026-002",
      pinHash: DEMO_PIN_HASH,
    },
  });

  // Create sample referrals
  await prisma.referral.upsert({
    where: { referralCode: "REF-AYEAYE-001" },
    update: {},
    create: {
      agentId: agentProfile.id,
      referredUserId: buyerUser.id,
      referralCode: "REF-AYEAYE-001",
      status: "CONVERTED",
    },
  });

  await prisma.referral.upsert({
    where: { referralCode: "REF-AYEAYE-002" },
    update: {},
    create: {
      agentId: agentProfile.id,
      referralCode: "REF-AYEAYE-002",
      status: "PENDING",
    },
  });

  // Create sample events
  const event1 = await prisma.event.create({
    data: {
      titleEn: "Private Golf Experience",
      titleMy: "သီးသန့် ဂေါက်သီး အတွေ့အကြုံ",
      descriptionEn: "An exclusive morning on the championship course, followed by a private tasting at the clubhouse.",
      descriptionMy: "ချန်ပီယံကွင်းတွင် သီးသန့်နံနက်ခင်း",
      location: "Cinq Royal Golf Club",
      startDate: new Date("2026-03-15T08:00:00Z"),
      endDate: new Date("2026-03-15T14:00:00Z"),
      maxCapacity: 20,
    },
  });

  await prisma.eventTimeSlot.create({
    data: {
      eventId: event1.id,
      startTime: new Date("2026-03-15T08:00:00Z"),
      endTime: new Date("2026-03-15T10:00:00Z"),
      maxCapacity: 10,
      currentCount: 3,
    },
  });

  await prisma.eventTimeSlot.create({
    data: {
      eventId: event1.id,
      startTime: new Date("2026-03-15T10:00:00Z"),
      endTime: new Date("2026-03-15T12:00:00Z"),
      maxCapacity: 10,
      currentCount: 1,
    },
  });

  await prisma.event.create({
    data: {
      titleEn: "Residence Unveiling Dinner",
      titleMy: "လူနေအိမ် ဖွင့်ပွဲ ညစာ",
      descriptionEn: "Join us for an intimate evening as we unveil three new residences from The Collection. Fine dining, live music, and architectural storytelling.",
      descriptionMy: "The Collection မှ လူနေအိမ်သစ်သုံးလုံး ဖွင့်ပွဲ",
      location: "Cinq Royal Grand Pavilion",
      startDate: new Date("2026-04-05T18:00:00Z"),
      endDate: new Date("2026-04-05T22:00:00Z"),
      maxCapacity: 40,
    },
  });

  // Create sample viewing request
  await prisma.viewingRequest.create({
    data: {
      userId: buyerUser.id,
      unitId: (await prisma.unit.findFirst({ where: { unitNumber: 1 } }))!.id,
      status: "CONFIRMED",
      preferredDate: new Date("2026-03-10"),
      preferredTime: "10:00 AM",
      notes: "Interested in the panoramic views",
    },
  });

  // Create content blocks
  await prisma.contentBlock.upsert({
    where: { page_section: { page: "landing", section: "hero" } },
    update: {},
    create: {
      page: "landing",
      section: "hero",
      type: "TEXT",
      contentEn: "18 Families. One Golf Legacy.",
      contentMy: "မိသားစု ၁၈ စု။ ဂေါက်သီးအမွေအနှစ်တစ်ခု။",
    },
  });

  console.log("Seeding complete!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
