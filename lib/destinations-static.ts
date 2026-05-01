
import type { ExploreResponse } from "./claude";

export const STATIC_EXPLORE_DATA: Record<string, ExploreResponse> = {
  // ─── lookup by slug ───────────────────────────────────────────────────────
  tokyo: {
    country_name: "Japan",
    capital: "Tokyo",
    best_season: "March–May for cherry blossoms; September–November for crisp autumn days",
    top_5_experiences: [
      {
        title: "Shibuya Crossing at Rush Hour",
        emoji: "🚦",
        description: "Stand at the centre of the world's busiest pedestrian intersection as 3,000 people flow around you from every direction simultaneously. The choreography is spontaneous and never collides. At night, the neon reflections on wet pavement turn it into something cinematic.",
        local_tip: "Watch from the second-floor Starbucks window for a god's-eye view, or stand in the middle for the full immersion. Friday evenings at 6pm are peak volume.",
      },
      {
        title: "3am Ramen in Shinjuku",
        emoji: "🍜",
        description: "Descend into Shinjuku's Memory Lane (Omoide Yokocho) — a narrow alley of smoky yakitori stalls — then find a ramen counter still serving at 3am. The city runs 24 hours and its best food appears after midnight when the salarymen loosen their ties.",
        local_tip: "Fuunji in Shinjuku opens at 11am and sells out by 3pm — their tsukemen is worth the queue. For late night, Ichiran's solo booths are open all night near Kabukicho.",
      },
      {
        title: "Senso-ji Temple at Dawn",
        emoji: "⛩️",
        description: "Walk through Senso-ji in Asakusa at 5:30am before the crowds arrive — the Kaminarimon gate lantern glowing red, incense smoke rising straight up in still air, the five-storey pagoda against a pale sky. Tokyo's oldest temple, founded 628 AD, still operating.",
        local_tip: "The temple grounds are open 24 hours; only the inner sanctuary has opening times. Come before 7am to have it nearly to yourself. The Nakamise shopping street opens at 10am.",
      },
      {
        title: "TeamLab Planets",
        emoji: "🌊",
        description: "Wade barefoot through ankle-deep water that reflects infinite digital flowers above and below you. TeamLab's immersive digital art installations in Toyosu dissolve the boundary between body and environment — you become part of the artwork.",
        local_tip: "Book tickets weeks in advance online — walk-up tickets rarely available. The last entry slot (8pm) has the shortest queues. Wear clothes you don't mind getting slightly wet.",
      },
      {
        title: "Tsukiji Outer Market Breakfast",
        emoji: "🐟",
        description: "The inner wholesale market moved to Toyosu, but the outer market in Tsukiji still sells the finest seafood breakfast in the world — fresh uni on rice, grilled tamagoyaki, oysters shucked to order, all eaten standing at tiny counters by 8am.",
        local_tip: "Arrive by 7am before queues build. The best stalls are in the covered outer market lanes, not on the main tourist street. Bring cash — most stalls don't take cards.",
      },
    ],
    must_try_foods: [
      {
        name: "Tsukemen (Dipping Ramen)",
        description: "Thick, chewy noodles served cold alongside a concentrated hot dipping broth of fish and pork — you dip rather than slurp. Invented in Tokyo in the 1960s, now a citywide obsession. The broth is three times more intense than regular ramen.",
        where_to_find: "Fuunji in Shinjuku or Rokurinsha in Tokyo Station — both have queues that start before opening.",
      },
      {
        name: "Katsu Sando",
        description: "A thick pork or wagyu beef cutlet, breaded and fried until golden, placed between pillowy Japanese milk bread with tonkatsu sauce and shredded cabbage. Simple, perfect, eaten standing up.",
        where_to_find: "Maisen in Omotesando — the classic version. Or Katsu Midori in Shibuya for a more casual version.",
      },
      {
        name: "Omakase Sushi",
        description: "Chef's choice sushi at a counter — each piece arriving one at a time, rice at body temperature, fish at peak ripeness. You eat with your hands. No menu. Completely unlike any sushi elsewhere.",
        where_to_find: "Sushi Saito or Harutaka in Tokyo for the pinnacle (book months ahead). Lunch omakase at midrange restaurants is half the price.",
      },
      {
        name: "Yakitori",
        description: "Every part of the chicken on skewers over binchotan charcoal — thigh, skin, cartilage, liver, heart — each seasoned with either tare glaze or salt. Eaten at a smoky counter with cold draft beer.",
        where_to_find: "The alley restaurants under the Yamanote Line tracks at Yurakucho — the most atmospheric setting in Tokyo.",
      },
      {
        name: "Taiyaki",
        description: "Fish-shaped waffles filled with sweet red bean paste or custard, cooked in cast iron moulds on street corners. Eaten hot, crackling at the edges, from a paper sleeve.",
        where_to_find: "Naniwaya Sohonten in Azabu-Juban — the original shop, open since 1909.",
      },
    ],
    hidden_gems: [
      {
        name: "Yanaka Cemetery and Village",
        story: "A Meiji-era neighbourhood that survived WWII bombing intact — narrow lanes of wooden shophouses, a cemetery where old Tokyo is buried, cats sleeping on graves, a shotengai (covered shopping street) selling sembei crackers and pottery. The Tokyo that existed before neon.",
      },
      {
        name: "Koenji's Vintage Shops",
        story: "A west Tokyo neighbourhood of secondhand clothing stores, jazz bars, and independent record shops where the city's creative class has lived for 40 years. Walk from Koenji station north through the shotengai then south through the vintage shop cluster. No tourists.",
      },
      {
        name: "Hamarikyu Garden at Dusk",
        story: "A 17th-century feudal garden at the mouth of the Sumida River, surrounded by skyscrapers — tidal ponds, plum groves, a traditional teahouse on the water. The contrast of old garden and glass towers is perfectly Tokyo. Almost empty after 4pm.",
      },
    ],
    cultural_etiquette: [
      "Never eat or drink while walking — consume food standing at the stall or sit down. Walking and eating is considered rude.",
      "Queue in single file and in silence everywhere — train platforms, combini checkouts, ramen shops. The queue is sacred.",
      "Carry cash at all times — many Tokyo restaurants, especially traditional ones, are cash only.",
      "Remove shoes whenever you see a step up at an entrance or slippers set out — in homes, ryokans, some restaurants.",
      "Keep your voice low on trains and never take phone calls — priority seating near doors is for elderly and pregnant passengers.",
    ],
    survival_phrases: [
      { phrase: "Sumimasen", pronunciation: "soo-mee-mah-sen", meaning: "Excuse me / Sorry — use to get attention or apologise" },
      { phrase: "Kore wa ikura desu ka?", pronunciation: "ko-reh wah ee-koo-rah des kah", meaning: "How much is this?" },
      { phrase: "Eigo no menyu wa arimasu ka?", pronunciation: "ay-go no men-yoo wah ah-ree-mah-su kah", meaning: "Do you have an English menu?" },
      { phrase: "Okaikei onegaishimasu", pronunciation: "oh-kai-kay oh-neh-guy-she-mah-su", meaning: "The bill, please" },
      { phrase: "Doko desu ka?", pronunciation: "doh-koh des kah", meaning: "Where is it?" },
      { phrase: "Arigatou gozaimasu", pronunciation: "ah-ree-gah-toh go-zah-ee-mah-su", meaning: "Thank you very much" },
    ],
    vibe_score: { adventure: 7, relaxation: 4, culture: 9, food: 10 },
    one_paragraph_sensory_description: "Tokyo smells of soy sauce and charcoal smoke drifting from a yakitori alley, of vending machine coffee cans warm in your hand at midnight, of rain on hot asphalt outside a konbini. It sounds like train departure chimes tuned to different keys at every station, the clatter of pachinko, and the eerie quiet of a residential street at 2am where everything is spotless and no one is awake. The city is enormous and functions perfectly. Every surface is considered. The convenience stores sell better food than most restaurants elsewhere. Tokyo is the future that arrived quietly and decided to be polite about it.",
  },

  kyoto: {
    country_name: "Japan",
    capital: "Kyoto",
    best_season: "Late March–April for cherry blossoms; mid-November for crimson maple leaves",
    top_5_experiences: [
      {
        title: "Fushimi Inari at Dawn",
        emoji: "⛩️",
        description: "Walk the tunnels of thousands of vermilion torii gates up Mt. Inari before sunrise — the gates glow in the early light, cedar forest surrounds the path, and the city glitters below through gaps in the trees. The upper trails are where the crowds disappear entirely.",
        local_tip: "Start at 5am. The famous lower tunnel is packed by 9am. The 2-hour loop to the upper shrine and back takes you past smaller shrines, fox statues, and almost no other visitors.",
      },
      {
        title: "Arashiyama Bamboo Grove",
        emoji: "🎋",
        description: "Walk through the Arashiyama bamboo grove at 6am when the light filters green through the stalks and the sound of wind through bamboo is audible. The grove is 500 metres long and planted in the 8th century.",
        local_tip: "The grove itself takes 10 minutes to walk through. Go immediately after it opens. Combine with Tenryu-ji garden (the moss and pond garden behind) which opens at 8:30am and is far less crowded than it should be.",
      },
      {
        title: "Gion at Dusk",
        emoji: "🏮",
        description: "Walk through the Gion geisha district in the early evening — the wooden machiya townhouses lit from within, the occasional geiko (Kyoto geisha) or maiko (apprentice) moving quickly through the lanes in full dress, lacquered shoes clicking on stone.",
        local_tip: "Hanamikoji Street is the main lane — crowded. Walk two blocks east to Shirakawa canal and Shinbashi for the same architecture with a fraction of the people. Never block a geiko's path or photograph without permission.",
      },
      {
        title: "Ryokan Breakfast",
        emoji: "🍵",
        description: "Wake up in a traditional inn, walk to a low table in a tatami room, and eat a multi-dish Japanese breakfast — miso soup, grilled fish, pickled vegetables, soft tofu, rice, tamagoyaki — while looking into a raked gravel garden. The best possible morning.",
        local_tip: "Book a ryokan in the northern Higashiyama neighbourhood for the quietest experience. Request a room with a garden view. Meals are served in your room at the best ryokans.",
      },
      {
        title: "Philosopher's Path in Autumn",
        emoji: "🍂",
        description: "A 2km canal-side walk between Ginkaku-ji and Nanzen-ji lined with cherry trees in spring (pink) and maple trees in autumn (red). Small temples and cafés open onto the path. The scale is human and quiet even when busy.",
        local_tip: "Walk south to north (Nanzen-ji to Ginkaku-ji) for the best light in the afternoon. The small Otoyo Shrine at the south end has fox statues and almost no visitors.",
      },
    ],
    must_try_foods: [
      {
        name: "Kaiseki",
        description: "Kyoto's contribution to world cuisine: a sequence of 8–12 courses following the seasons, ingredients sourced that morning, every element of presentation considered. Eating kaiseki is a different relationship with food.",
        where_to_find: "Kikunoi Honten for a Michelin-starred entry point. Lunch kaiseki at midrange restaurants runs ¥5,000–8,000 — half the dinner price.",
      },
      {
        name: "Yudofu (Tofu Hot Pot)",
        description: "Silken tofu simmered in kombu stock at the table, dipped in a light ponzu and eaten with grated ginger and spring onion. Kyoto produces Japan's finest tofu — this dish exists to prove it.",
        where_to_find: "Okutan near Nanzen-ji — a 350-year-old restaurant specialising in nothing else. Garden seating available.",
      },
      {
        name: "Matcha Everything",
        description: "Uji matcha — grown 15 minutes from central Kyoto — in ceremonial-grade green tea, soft serve ice cream, warabi mochi, tiramisu, and soba noodles. The bitterness here is real and correct.",
        where_to_find: "Nakamura Tokichi in Uji for the full spectrum. In central Kyoto, Gion Tsujiri on Shijo for matcha parfait.",
      },
      {
        name: "Obanzai",
        description: "Kyoto-style home cooking: small dishes of seasonal vegetables, tofu, pickles, and fish served at room temperature. Found at traditional restaurants and market stalls. Simple, quiet, perfect.",
        where_to_find: "Nishiki Market (Kyoto's kitchen) — a covered five-block market of 100+ stalls where obanzai is assembled and sold throughout the day.",
      },
      {
        name: "Kyoto-style Ramen",
        description: "Lighter and more delicate than Tokyo or Fukuoka ramen — a chicken and pork broth, thin noodles, bamboo shoots, and a characteristic garlic oil finish. Less famous than other regional styles and better for it.",
        where_to_find: "Ippudo Kyoto on Kawaramachi or the ramen stalls inside Nishiki Market.",
      },
    ],
    hidden_gems: [
      {
        name: "Kurama and Kibune",
        story: "Two mountain villages north of Kyoto connected by a hiking trail through cedar forest — onsen in Kurama, kawadoko (riverside dining platforms over the stream) in Kibune in summer. Reachable by a tiny two-carriage mountain railway. Completely off the standard tourist circuit.",
      },
      {
        name: "Fushimi Sake District",
        story: "The southern part of Kyoto produces some of Japan's finest sake, using water from underground springs. The warehouse district around Gekkeikan Okura Sake Museum has canals, willow trees, and sake tasting for ¥300. Almost no foreign tourists visit.",
      },
      {
        name: "Daitoku-ji Temple Complex",
        story: "A walled complex of 22 sub-temples in northwest Kyoto — only a handful are open to the public, and only a handful of those have English signs. Ryogen-in has five different karesansui (dry rock) gardens in one small space. You will likely have them to yourself.",
      },
    ],
    cultural_etiquette: [
      "In Kyoto more than anywhere in Japan, do not photograph geiko or maiko without permission — it is now a finable offence in Gion.",
      "Temples and shrines require silence — speaking loudly or playing music is considered disrespectful.",
      "Remove shoes at all ryokans, traditional restaurants, and temple interiors — follow the host's lead.",
      "Do not walk and eat — Nishiki Market vendors specifically ask visitors to eat at their stall, not while walking.",
      "The bow in Kyoto is deeper and more formal than in Tokyo — Kyoto manners are considered the strictest in Japan.",
    ],
    survival_phrases: [
      { phrase: "Sumimasen", pronunciation: "soo-mee-mah-sen", meaning: "Excuse me — use constantly" },
      { phrase: "Arigatou gozaimasu", pronunciation: "ah-ree-gah-toh go-zah-ee-mah-su", meaning: "Thank you very much" },
      { phrase: "Ikura desu ka?", pronunciation: "ee-koo-rah des kah", meaning: "How much is it?" },
      { phrase: "Eigo wa hanasemasu ka?", pronunciation: "ay-go wah hah-nah-seh-mah-su kah", meaning: "Do you speak English?" },
      { phrase: "Okaikei onegaishimasu", pronunciation: "oh-kai-kay oh-neh-guy-she-mah-su", meaning: "The bill, please" },
      { phrase: "Doko desu ka?", pronunciation: "doh-koh des kah", meaning: "Where is it?" },
    ],
    vibe_score: { adventure: 5, relaxation: 8, culture: 10, food: 8 },
    one_paragraph_sensory_description: "Kyoto smells of incense drifting from temple gates, of matcha ground fresh in a wooden bowl, of cedar and moss and the particular stillness of a raked gravel garden at 6am. It sounds like water running over stones in a garden, the distant bell of a temple marking the hour, wooden sandals on stone paths. The light in November turns every maple tree into a small fire. You eat in silence at a low table while a garden adjusts itself outside the window. Kyoto is what Japan looked like before it became Tokyo — and it has decided, quietly and completely, to remain itself.",
  },

  bali: {
    country_name: "Indonesia",
    capital: "Denpasar",
    best_season: "May–September (dry season) — clear skies, lower humidity, perfect surf",
    top_5_experiences: [
      {
        title: "Tegallalang Rice Terraces at Sunrise",
        emoji: "🌾",
        description: "Stand above the UNESCO-listed Tegallalang rice terraces as the sun rises behind Gunung Agung — the stepped paddies catching the light in sequence, palm trees reflected in the flooded fields below. The engineering of Balinese subak irrigation is 1,000 years old and still in use.",
        local_tip: "Arrive at 6am before the tourist cafés open their swing sets. Walk down into the terraces rather than watching from above — the paths between paddies are open and free.",
      },
      {
        title: "Temple Ceremony in Ubud",
        emoji: "🕌",
        description: "Attend a temple ceremony — daily offerings, gamelan music, women in ceremonial dress carrying towers of fruit on their heads, incense everywhere. Bali has more than 20,000 temples and ceremonies happen constantly. They are not performances.",
        local_tip: "Ask your guesthouse when the nearest village temple ceremony is — they happen weekly. Dress respectfully (sarong and sash required — rentable at temple gates) and observe quietly from the periphery.",
      },
      {
        title: "Surfing Uluwatu",
        emoji: "🏄",
        description: "Surf the left-hand reef break at Uluwatu — one of the world's great waves, breaking in front of a cliff-top temple. The cave entrance to the break, the paddle out through the cave, and the wave itself are collectively one of surfing's great experiences.",
        local_tip: "The break suits intermediate to advanced surfers. Hire a local guide for the first session — the cave exit is confusing. Watch the Kecak fire dance at the Uluwatu temple at sunset, then eat at the warung above the break.",
      },
      {
        title: "Cooking Class in Ubud",
        emoji: "🍳",
        description: "Start at a morning market with a local chef, buy the ingredients, then spend three hours cooking a full Balinese meal — sambal matah, lawar, bebek betutu — in an open-air kitchen above rice paddies. Then eat everything.",
        local_tip: "Casa Luna and Paon Bali are both excellent. Book the morning market visit version rather than the class-only option — the market context makes the food make sense.",
      },
      {
        title: "Mount Batur Sunrise Trek",
        emoji: "🌋",
        description: "Hike the active volcano Mt. Batur in darkness, reaching the 1,717m summit as the sun rises over the caldera lake and the sea below. The volcano last erupted in 2000 and steam still rises from the crater. Guides cook eggs in the volcanic vents.",
        local_tip: "Depart at 2am from Kintamani for a 4am summit arrival. The trek takes 2 hours up. Hire a guide — not optional and not expensive. Bring warm layers; the summit is cold.",
      },
    ],
    must_try_foods: [
      {
        name: "Babi Guling (Suckling Pig)",
        description: "A whole pig stuffed with spices — turmeric, lemongrass, galangal, shrimp paste — then spit-roasted over coconut husks for hours. The skin crisps to crackling, the meat is tender and deeply aromatic. Bali's most important ceremonial food, now served daily.",
        where_to_find: "Ibu Oka in Ubud — the most famous version, open from 11am and often sold out by 1pm. Get there early.",
      },
      {
        name: "Nasi Campur",
        description: "A mound of steamed rice surrounded by small portions of multiple dishes — satay, lawar (chopped meat and vegetable salad), sambal, tempeh, a boiled egg. The Balinese version is spicier and more complex than elsewhere in Indonesia.",
        where_to_find: "Any warungs (local restaurants) in Ubud or Seminyak. The version at Warung Babi Guling Pak Malen is excellent.",
      },
      {
        name: "Sambal Matah",
        description: "A raw Balinese sambal of sliced shallots, lemongrass, kaffir lime leaves, chilli, and coconut oil — pungent, sharp, and fresh. Served alongside almost everything. Nothing else in Indonesian cuisine tastes quite like it.",
        where_to_find: "Made fresh daily at any traditional Balinese restaurant. Ask for it specifically — it is different from cooked sambal.",
      },
      {
        name: "Sate Lilit",
        description: "Balinese satay — minced fish, coconut, lime leaves, and spices moulded around lemongrass stalks and grilled over charcoal. Different in texture and flavour from the peanut sauce satay found elsewhere in Indonesia.",
        where_to_find: "Night markets in Ubud or Seminyak. Warung Babi Guling also serves excellent sate lilit alongside the suckling pig.",
      },
      {
        name: "Jamu",
        description: "A traditional herbal tonic of turmeric, ginger, tamarind, and coconut water — bright yellow, earthy, slightly bitter and sweet. Drunk at dawn as a daily health ritual by Balinese women, now sold at every café. Actually works.",
        where_to_find: "Any health café in Ubud. The jamu sellers who walk the streets of traditional villages in the early morning carry the most authentic version.",
      },
    ],
    hidden_gems: [
      {
        name: "Sidemen Valley",
        story: "A valley east of Ubud with rice terraces more dramatic than Tegallalang, a direct view of Gunung Agung, and almost no tourists. A handful of guesthouses built into the terraces offer simple rooms above the paddies. The village weaves traditional endek cloth. Go for two nights and do nothing.",
      },
      {
        name: "Amed and the USS Liberty Wreck",
        story: "A fishing village on Bali's northeast coast where Japanese-style fishing boats are still painted in traditional style. The USS Liberty cargo ship, torpedoed in 1942, lies in 3–30 metres of water 30 metres offshore — the most accessible wreck dive in the world. Walk in from the beach.",
      },
      {
        name: "Tirta Gangga Water Palace",
        story: "An eastern Bali royal water palace of tiered fountains, stone carvings, and stepping stones across koi ponds — built in 1948, damaged in the 1963 eruption, restored and still functioning. A swimming pool fed by the palace springs is open to visitors. Surrounded by rice terraces.",
      },
    ],
    cultural_etiquette: [
      "Bali is a deeply Hindu island in a Muslim-majority country — respect temple customs absolutely: sarong and sash required, no entry during menstruation.",
      "Do not step on, kick, or move the small daily offerings (canang sari) placed on the ground — they are sacred.",
      "The head is sacred and the feet are unclean — never touch someone's head and don't point your feet at a person or shrine.",
      "Dress modestly outside beach and tourist areas — shoulders and knees covered in villages and at temples.",
      "Bargaining is expected at markets and with transport; agree on a price before getting in any vehicle.",
    ],
    survival_phrases: [
      { phrase: "Om Swastiastu", pronunciation: "om swas-tee-as-too", meaning: "Balinese Hindu greeting — deeply appreciated when used" },
      { phrase: "Suksma", pronunciation: "sook-smah", meaning: "Thank you in Balinese" },
      { phrase: "Terima kasih", pronunciation: "teh-ree-mah kah-see", meaning: "Thank you in Indonesian" },
      { phrase: "Berapa harganya?", pronunciation: "beh-rah-pah har-gah-nyah", meaning: "How much is the price?" },
      { phrase: "Tidak pedas", pronunciation: "tee-dak peh-das", meaning: "Not spicy — say this if you mean it" },
      { phrase: "Enak sekali!", pronunciation: "eh-nak seh-kah-lee", meaning: "Very delicious!" },
    ],
    vibe_score: { adventure: 8, relaxation: 9, culture: 8, food: 7 },
    one_paragraph_sensory_description: "Bali smells of frangipani and incense and petrol and the particular sweetness of offerings left at a stone gate — marigold petals and rice and a burning stick of sandalwood. It sounds like gamelan music drifting from an unseen temple, the clap of a priest's bell, motorbikes on a narrow road at dusk. The light in the rice terraces in the morning is green and gold simultaneously. You eat at a plastic table under a palm tree and the food is better than the restaurant that cost twenty times more. Bali is not relaxed despite the tourism — it is deeply occupied with its own spiritual life, which continues around you whether you notice it or not.",
  },

  "chiang-mai": {
    country_name: "Thailand",
    capital: "Chiang Mai",
    best_season: "November–February — cool, dry, smoke-free, ideal temperature",
    top_5_experiences: [
      {
        title: "Sunday Night Walking Street",
        emoji: "🏮",
        description: "Walk Wualai Road on Sunday evening as it becomes a kilometre of hill tribe crafts, northern Thai street food, and live traditional music. Local families eat here alongside tourists. The side lanes have the best food and the lowest prices.",
        local_tip: "Start at the south end at 5pm before it gets crowded. Eat from stalls with the longest queues. The khao soi vendor halfway down on the left is the best in the market.",
      },
      {
        title: "Doi Inthanon Summit Drive",
        emoji: "🏔️",
        description: "Drive or motorbike to Thailand's highest peak (2,565m) through hill tribe villages and cloud forest, past twin royal chedis and into a summit that looks like the Scottish Highlands. The temperature drops 15°C from the valley. Bring a jacket.",
        local_tip: "Leave Chiang Mai by 7am to beat clouds and heat. The Karen village of Ban Mae Klang Luang near the summit sells excellent coffee. The twin royal chedis have extraordinary mosaic work and gardens.",
      },
      {
        title: "Doi Suthep Temple at Dusk",
        emoji: "⛪",
        description: "Climb the 309 naga-flanked steps to Wat Phra That Doi Suthep as the sun sets over Chiang Mai below — the golden chedi glowing, monks chanting inside, the city spread across the valley. The temple has stood since 1383.",
        local_tip: "Take a songthaew (red truck taxi) from near Chiang Mai Zoo — about 50 baht each way. Arrive at 5pm for sunset. The back of the temple complex has a quieter viewpoint with the same vista.",
      },
      {
        title: "Thai Cooking Class",
        emoji: "👨‍🍳",
        description: "Start at a morning market then spend four hours making Northern Thai dishes — khao soi, larb, pad see ew — in an open-air kitchen with a Chiang Mai family. Northern Thai cuisine is distinctly different from Bangkok food: more fermented, more herbal, less sweet.",
        local_tip: "Thai Farm Cooking School and Baan Thai are both excellent. Choose a class that includes a market visit. Cook at least one dish you've never heard of.",
      },
      {
        title: "Muay Thai Fight Night",
        emoji: "🥊",
        description: "Attend a Muay Thai bout at Kawila Boxing Stadium or Thapae Boxing Stadium — real events with local fighters competing for ranking, not tourist shows. The ritual pre-fight ceremony, traditional music, and technical precision of the fighting are completely absorbing.",
        local_tip: "Tuesday and Friday evenings at Thapae Stadium for the most authentic experience. Buy ringside seats. The tourist-facing shows near the Night Bazaar are staged.",
      },
    ],
    must_try_foods: [
      {
        name: "Khao Soi",
        description: "Chiang Mai's defining dish: egg noodles in a rich coconut milk and red curry broth, topped with crispy deep-fried noodles, pickled mustard greens, shallots, and lime. Northern Thai food — the version of Thai cuisine that conquered nothing and is better for it.",
        where_to_find: "Khao Soi Khun Yai near Nimman Road — arrives before noon, sells out by 1pm. Khao Soi Islam near Charoen Rat Road for a different (Muslim) version.",
      },
      {
        name: "Sai Oua (Northern Sausage)",
        description: "Grilled pork sausage heavily spiced with lemongrass, kaffir lime leaves, galangal, and dried chilli — the smell as it grills is extraordinary. Eaten with sticky rice and fresh vegetables.",
        where_to_find: "Any market or street stall. The Warorot Market (Kad Luang) near the river has the best selection.",
      },
      {
        name: "Larb Moo",
        description: "A northern Thai minced pork salad with toasted rice powder, fish sauce, lime, shallots, mint, and dried chilli — sharp, herbaceous, and addictive. The northern version uses more herbs and less sugar than the Isaan version.",
        where_to_find: "Any local restaurant. Huen Muan Jai near the old city for the most authentic northern Thai version.",
      },
      {
        name: "Mango Sticky Rice",
        description: "Glutinous rice cooked in sweetened coconut milk, served warm with cold slices of ripe Nam Dok Mai mango and thick coconut cream. April–June is mango season when the fruit is at its best.",
        where_to_find: "Night markets throughout Chiang Mai. The vendor outside Warorot Market has served it for 20 years.",
      },
      {
        name: "Khanom Krok",
        description: "Small coconut rice pancakes cooked in a cast iron mould — crispy outside, custardy within, topped with spring onion or corn. Eaten hot from the cart, two bites each.",
        where_to_find: "Street carts outside temples and at the Sunday and Saturday night markets.",
      },
    ],
    hidden_gems: [
      {
        name: "Pai, Mae Hong Son",
        story: "A small valley town 130km from Chiang Mai, reachable by a road with 762 curves — rice paddies, hot springs, waterfalls, and a main street of wooden shophouses. The ride on a small motorbike over the mountain pass is the journey.",
      },
      {
        name: "Chiang Rai's White Temple",
        story: "Wat Rong Khun (the White Temple) in Chiang Rai — an active Buddhist temple covered entirely in white plaster and mirror mosaic by artist Chalermchai Kositpipat. Bizarre, beautiful, and unlike any other temple in Thailand. Three hours north of Chiang Mai by bus.",
      },
      {
        name: "Doi Ang Khang Royal Agricultural Station",
        story: "A mountain plateau at 1,400m near the Myanmar border where the King established an agricultural research station in the 1960s — strawberry fields, peach orchards, and Japanese-style gardens at high altitude. The air is cold and the flowers are extraordinary in winter.",
      },
    ],
    cultural_etiquette: [
      "The monarchy is sacred — never criticise the King or royal family in any context. Lèse-majesté laws carry real prison sentences.",
      "Remove shoes at every temple and many guesthouses and restaurants.",
      "The head is sacred; never touch anyone's head. The feet are unclean; don't point them at people or Buddha images.",
      "Dress modestly at temples: covered shoulders, knees, and ideally ankles.",
      "The wai (pressing palms together and bowing) is the correct greeting — return it at the same level if someone wais you first.",
    ],
    survival_phrases: [
      { phrase: "Sawadee krap / ka", pronunciation: "sah-wah-dee krap / kah", meaning: "Hello — krap for men, ka for women" },
      { phrase: "Khop khun krap / ka", pronunciation: "kop-koon krap / kah", meaning: "Thank you" },
      { phrase: "Tao rai?", pronunciation: "tao rye", meaning: "How much?" },
      { phrase: "Mai ao", pronunciation: "my ow", meaning: "I don't want it — for persistent vendors" },
      { phrase: "Aroi mak!", pronunciation: "ah-roy mak", meaning: "Very delicious!" },
      { phrase: "Mai pen rai", pronunciation: "my pen rye", meaning: "Never mind / It's fine" },
    ],
    vibe_score: { adventure: 7, relaxation: 7, culture: 8, food: 9 },
    one_paragraph_sensory_description: "Chiang Mai smells of woodsmoke and lemongrass and the frangipani offerings at a spirit house at dawn. It sounds like temple bells at 6am, the sizzle of a wok in a night market lane, and the distant thrum of a motorbike climbing toward the mountain. The old city moat reflects the evening light. You eat khao soi at a plastic table with a condensed milk coffee and understand why people come here for a week and stay for a year. The north of Thailand is cooler and quieter than Bangkok, more Buddhist, more forested, and the food is completely different. Chiang Mai is the Thailand that exists when you stop rushing.",
  },

  marrakech: {
    country_name: "Morocco",
    capital: "Rabat (Marrakech is the cultural capital)",
    best_season: "March–May or October–November — cool enough to walk, warm enough to sit outside",
    top_5_experiences: [
      {
        title: "Lost in the Marrakech Medina",
        emoji: "🕌",
        description: "Wander the souks of Marrakech's medieval medina without a destination — dyers pulling cloth from vats of colour, carpenters carving cedar in workshops open to the lane, the smell of cumin and leather changing every hundred metres. Getting lost is not a failure; it is the experience.",
        local_tip: "The tourist souk near Djemaa el-Fna is expensive. Walk 10 minutes deeper into the Mouassine neighbourhood for local prices. The Mellah (Jewish quarter) near the royal palace is almost entirely unvisited.",
      },
      {
        title: "Djemaa el-Fna at Sunset",
        emoji: "🎪",
        description: "The central square transforms at dusk — food stalls appearing from nowhere, smoke rising from 100 grills, storytellers and musicians working the space, snake charmers and acrobats at the edges. Sit on a rooftop café terrace and watch it assemble below you.",
        local_tip: "The square is spectacle, not dinner — food stalls are overpriced. Eat at restaurants inside the medina, return to the square to watch. The best rooftop view is from Café de France.",
      },
      {
        title: "Majorelle Garden",
        emoji: "🌿",
        description: "The cobalt-blue villa and garden of French painter Jacques Majorelle, later owned by Yves Saint Laurent — cacti, bamboo groves, and lotus pools around buildings painted in a blue so vivid it has its own name: Majorelle Blue.",
        local_tip: "Book tickets online to avoid queues. Go at opening time (8am). The YSL Museum next door is worth the extra ticket. The garden was nearly developed into a hotel before Saint Laurent bought it.",
      },
      {
        title: "Hammam at Dawn",
        emoji: "♨️",
        description: "Wake at 6am and walk to a traditional neighbourhood hammam — a public bathhouse of steam rooms and marble slabs where an attendant scrubs years of dead skin from your body with a kessa mitt, then soaps and rinses you. The oldest social institution in the Arab world.",
        local_tip: "Use a local hammam, not a tourist spa — Hammam Bab Doukkala near the medina gate is traditional and open to visitors. Bring flip-flops, a towel, and 50 dirhams.",
      },
      {
        title: "Day Trip to the Atlas Mountains",
        emoji: "⛰️",
        description: "Drive an hour south of Marrakech into the High Atlas and hike between Berber villages on mule tracks — walnut orchards, terraced fields, mud-brick kasbahs, and the snowy peak of Jbel Toubkal (4,167m) above. Have lunch in a family home.",
        local_tip: "Hire a local guide from Imlil village rather than a Marrakech tour company — the money stays in the valley and the knowledge is genuine. The walk between Imlil and Aroumd takes 3 hours through extraordinary scenery.",
      },
    ],
    must_try_foods: [
      {
        name: "Lamb Tagine with Preserved Lemon",
        description: "Slow-cooked in a conical clay pot over charcoal — lamb falling from the bone, preserved lemon adding a sharp saltiness, green olives, and ras el hanout spice blend. The condensation inside the lid self-bastes throughout. Sweet, savoury, deeply aromatic.",
        where_to_find: "Dar Yacout in the medina for an event. For honest pricing, any restaurant in the Mouassine neighbourhood frequented by locals at lunch.",
      },
      {
        name: "Pastilla",
        description: "Morocco's most extraordinary dish: shredded pigeon or chicken with almonds, eggs, and saffron enclosed in warqa pastry (thinner than filo), baked golden, then dusted with powdered sugar and cinnamon. Sweet and savoury simultaneously — confusing then converting.",
        where_to_find: "Order in advance at Dar Moha or any traditional riad restaurant — it takes preparation time. Worth every minute.",
      },
      {
        name: "Harira",
        description: "A thick tomato, lentil, and chickpea soup with fresh herbs, beaten egg for body, and lemon. The Ramadan fast-breaker, served all day in Marrakech. Eaten with chebakia (honey and sesame pastry) beside it.",
        where_to_find: "Any street stall in the medina in the late afternoon. Ask for it specifically — it comes in a clay bowl with bread.",
      },
      {
        name: "Mint Tea Ceremony",
        description: "Gunpowder green tea with fresh spearmint and a tremendous amount of sugar, poured from height into small glasses to create foam. Refusing is impolite. The ritual exists in every shop and home. The first glass is bitter; the third is gentle.",
        where_to_find: "Everywhere — in any shop you enter. Accept it; it costs nothing and obliges you to nothing.",
      },
      {
        name: "Mechoui (Whole Roasted Lamb)",
        description: "A whole lamb slow-roasted in a clay oven underground until the meat falls from the bone at a touch. Eaten on Fridays. Sold from underground kitchens in the medina by weight, with cumin salt and bread.",
        where_to_find: "The mechoui stalls near Djemaa el-Fna on Fridays — arrive by noon. Sold out by 2pm.",
      },
    ],
    hidden_gems: [
      {
        name: "The Mellah (Jewish Quarter)",
        story: "Marrakech's former Jewish quarter adjacent to the royal palace — narrow streets, wooden-balconied houses, a covered gold souk, and a cemetery with Hebrew inscriptions hidden behind a gate. Almost no tourists come here. The neighbourhood was home to a thriving community until the 1960s.",
      },
      {
        name: "Jardin Secret",
        story: "A restored 16th-century private garden hidden behind a medina wall — two courtyards of fountains, fruit trees, and flowering plants that were private for 400 years. Discovered by accident during renovation of the surrounding riads. A tower gives the best overhead view of the medina.",
      },
      {
        name: "Ksar Char-Bagh Gardens",
        story: "A private palace garden north of the medina with 7 hectares of formal French and Moroccan garden, open for afternoon tea. The cypress allées and rose parterre are maintained by 40 gardeners. Almost no one knows it exists.",
      },
    ],
    cultural_etiquette: [
      "Dress conservatively in the medina — covered shoulders and knees for all genders. The tourist areas are more lenient; the residential medina is not.",
      "Accept mint tea in any shop — refusing is genuinely impolite and the offer carries zero obligation to buy.",
      "Bargaining in souks is expected, enjoyable, and always starts at approximately double the fair price.",
      "Use your right hand for eating, giving, and receiving — the left is considered unclean.",
      "During Ramadan, do not eat, drink, or smoke in public during daylight hours — it is offensive and illegal.",
    ],
    survival_phrases: [
      { phrase: "As-salamu alaykum", pronunciation: "as-sah-lah-moo ah-lay-koom", meaning: "Peace be upon you — standard greeting" },
      { phrase: "Shukran", pronunciation: "shoo-kran", meaning: "Thank you" },
      { phrase: "La, shukran", pronunciation: "lah shoo-kran", meaning: "No, thank you" },
      { phrase: "Bshal hada?", pronunciation: "beh-shal hah-dah", meaning: "How much is this?" },
      { phrase: "Imshi", pronunciation: "im-shee", meaning: "Go away — firm, not aggressive, for persistent vendors" },
      { phrase: "Zween", pronunciation: "zwine", meaning: "Beautiful / Nice — used appreciatively" },
    ],
    vibe_score: { adventure: 7, relaxation: 5, culture: 10, food: 9 },
    one_paragraph_sensory_description: "Marrakech smells of cumin and charcoal and orange blossom water and tannery leather you smell before you see. It sounds like the call to prayer bouncing between minarets at dawn, the negotiation of the souk, a hammer on copper in a workshop you can't find again. The colours are merciless: saffron walls, indigo tiles, the red dust of the Djemaa el-Fna at noon. You accept mint tea in every shop you enter and drink it slowly. Morocco operates on its own time and its own logic — patient, hospitable, ancient, and completely indifferent to your schedule.",
  },

  "cape-town": {
    country_name: "South Africa",
    capital: "Cape Town (legislative capital)",
    best_season: "October–April — warm, dry, and the Cape's wildflowers are in bloom",
    top_5_experiences: [
      {
        title: "Table Mountain at Sunrise",
        emoji: "🏔️",
        description: "Hike the Platteklip Gorge trail to the flat summit of Table Mountain as the sun rises over the Cape Peninsula — the city below, the Atlantic on one side, False Bay on the other, and the tablecloth of cloud forming above you. 3,000 plant species grow on this mountain, more than in the entire British Isles.",
        local_tip: "Check the cable car website for wind closures before hiking. The Platteklip route takes 2–3 hours. Sunrise at the summit in October–November is magical and nearly crowd-free.",
      },
      {
        title: "Boulders Beach Penguins",
        emoji: "🐧",
        description: "Walk among a colony of 3,000 African penguins at Boulders Beach near Simon's Town — the penguins are completely habituated to humans and will walk past your feet. They nest under the boardwalk, squabble on the sand, and surf in the waves.",
        local_tip: "The official boardwalk charges an entry fee. The beach south of the colony (Foxy Beach) is free and often closer to the penguins. Arrive early morning when they are most active.",
      },
      {
        title: "Cape Point Drive",
        emoji: "🌊",
        description: "Drive the Cape Peninsula to its southern tip — through Chapman's Peak (a cliff road carved by hand in the 1920s), past Cape Point lighthouse, and around to the Cape of Good Hope where the Atlantic meets the Indian Ocean in permanent turbulence.",
        local_tip: "Drive anticlockwise (south on the Atlantic side, return on the False Bay side) for the best views. Stop at Misty Cliffs and Scarborough on the way. Baboons at Cape Point are smart and aggressive — keep windows closed.",
      },
      {
        title: "Bo-Kaap Walking Tour",
        emoji: "🏘️",
        description: "Walk the pastel-painted streets of Bo-Kaap — the Cape Malay neighbourhood on Signal Hill where the descendants of freed slaves from Malaysia, Indonesia, and India have lived since the 18th century. The mosques, the Cape Malay cuisine, and the weekly cannon shot from Signal Hill are all still here.",
        local_tip: "Walk on your own from the lower end of Wale Street uphill — the street art, architecture, and community feel are accessible without a guide. Lunchtime at any Cape Malay restaurant for home cooking.",
      },
      {
        title: "Constantia Winelands",
        emoji: "🍷",
        description: "South Africa's oldest wine estate (1685) is 20 minutes from central Cape Town — vine-covered mountains, Cape Dutch architecture, and wines from one of the world's most scenic appellations. Constantia Valley's cool microclimate produces outstanding Sauvignon Blanc.",
        local_tip: "Klein Constantia is the most historically significant estate. Steenberg has the best restaurant. The Constantia wine route is walkable between estates in good weather.",
      },
    ],
    must_try_foods: [
      {
        name: "Braai",
        description: "South Africa's sacred fire ritual — not a barbecue, a braai. Lamb chops, boerewors (spiced sausage coil), and sosaties (skewers) over wood coals, with pap (maize porridge) and chakalaka (spiced vegetable relish). It is a social institution as much as a meal.",
        where_to_find: "Any South African home on a weekend. For a restaurant version, Gold Restaurant in the city or any steakhouse in Constantia.",
      },
      {
        name: "Boerewors Roll",
        description: "A coil of spiced pork-and-beef sausage (coriander, nutmeg, cloves) grilled over coals and served in a hotdog roll with tomato and onion relish. The South African street food. Eaten at sports events, markets, and roadside stalls.",
        where_to_find: "The Old Biscuit Mill Saturday market in Woodstock. Any petrol station forecourt in the Western Cape on a weekend.",
      },
      {
        name: "Linefish of the Day",
        description: "Cape Town's position between two oceans means extraordinary fresh fish — snoek, kabeljou, yellowtail, kingklip — grilled simply with lemon butter. The daily catch at Kalk Bay harbour determines the menu.",
        where_to_find: "Harbour House at Kalk Bay or Fish on the Rocks at Hout Bay — both use the day's catch from boats 50 metres away.",
      },
      {
        name: "Malva Pudding",
        description: "A sticky, sweet baked pudding of apricot jam and sponge cake soaked in a hot cream and butter sauce — served warm, the sauce absorbed into the cake. The defining Cape Afrikaner dessert.",
        where_to_find: "Any traditional South African restaurant. The Roundhouse in Camps Bay has a refined version; every supermarket sells a takeaway version.",
      },
      {
        name: "Gatsby",
        description: "A Cape Town-specific hero sandwich: a full French loaf filled with masala steak or calamari, chips (inside the bread), lettuce, tomato, and a slathering of sauce. Created in the 1970s in the Cape Flats. Enormous, cheap, specific to this city.",
        where_to_find: "Super Fisheries in Athlone — the original. Or any takeaway in the Cape Flats suburbs.",
      },
    ],
    hidden_gems: [
      {
        name: "Skeleton Gorge, Kirstenbosch",
        story: "A hiking trail that starts inside the Kirstenbosch Botanical Garden and climbs through indigenous forest to the back of Table Mountain — past waterfalls, ancient yellowwood trees, and streams. Takes 3 hours to the summit. Most Cape Town residents have never done it.",
      },
      {
        name: "Muizenberg's Surf Scene",
        story: "A beach town 30 minutes south of Cape Town with South Africa's best beginner surf, Victorian beach huts painted in primary colours, and a surf culture that has existed since the 1970s. Learn to surf here in a morning, eat at the food market, and be back in the city by evening.",
      },
      {
        name: "Oranjezicht City Farm Market",
        story: "A Saturday morning market on the slopes of Signal Hill where Cape Town's small-scale farmers sell directly to buyers — heirloom tomatoes, artisanal cheese, Cape Malay koeksisters, and the city's best coffee. The mountain above, the city below, the food extraordinary.",
      },
    ],
    cultural_etiquette: [
      "South Africa has 11 official languages — in Cape Town, Afrikaans and isiXhosa are most common alongside English. A few words of greeting in either language are very warmly received.",
      "The legacy of apartheid is recent and present — listen and learn before offering opinions on politics or race.",
      "Tipping is important — 10–15% at restaurants, 10 rand minimum to petrol station attendants who pump your fuel (it's illegal to self-serve).",
      "Personal safety awareness is necessary — know which areas to avoid at night and don't display expensive items publicly.",
      "Ubuntu (I am because we are) is the foundational social ethic — generosity, community, and mutual respect underpin interactions.",
    ],
    survival_phrases: [
      { phrase: "Howzit", pronunciation: "how-zit", meaning: "How are you? — South African English greeting" },
      { phrase: "Lekker", pronunciation: "leh-ker", meaning: "Nice / Good / Delicious — universal positive adjective" },
      { phrase: "Braai", pronunciation: "bry", meaning: "Barbecue — but calling it a barbecue is wrong" },
      { phrase: "Eish", pronunciation: "aysh", meaning: "Expression of surprise or frustration" },
      { phrase: "Sho't left", pronunciation: "shot left", meaning: "A short detour — also a minibus taxi direction" },
      { phrase: "Yebo", pronunciation: "yeh-boh", meaning: "Yes in Zulu — widely understood" },
    ],
    vibe_score: { adventure: 9, relaxation: 7, culture: 7, food: 8 },
    one_paragraph_sensory_description: "Cape Town smells of the Atlantic on a south-easterly wind — cold, kelp-scented, arriving over the top of Table Mountain with a force that rattles windows. It smells of fynbos burning on a hillside in summer, of woodsmoke from a braai, of salt and sunscreen on Clifton beach. It sounds like the noon cannon from Signal Hill and the call to prayer from a Bo-Kaap mosque and the crowd at Newlands. The mountain is always there — above the city, above the sea, changing colour with the light. Cape Town is complicated and beautiful and the food is better than you expect and the wine is better than you've heard.",
  },

  santorini: {
    country_name: "Greece",
    capital: "Fira (island capital)",
    best_season: "May–June or September — warm Aegean, manageable crowds, all ferries running",
    top_5_experiences: [
      {
        title: "Oia Sunset",
        emoji: "🌅",
        description: "Watch the sun drop into the caldera from the cliffside village of Oia — the sky turns orange then pink then violet, the whitewashed houses glow, and the flooded caldera below reflects everything. The reputation is completely earned.",
        local_tip: "Walk 15 minutes north of Oia's main viewpoint along the cliff path to the lighthouse — same sunset, quarter of the people. Book a guesthouse with a west-facing terrace for a private version.",
      },
      {
        title: "Caldera Sailing",
        emoji: "⛵",
        description: "Sail around the volcanic caldera on a catamaran — stopping to snorkel above the submerged volcanic crater, swim in the hot springs at Palea Kameni, and watch the island from sea level as the sun sets on the white villages above.",
        local_tip: "Sunset sailing catamarans book out weeks in advance in July–August. The afternoon tours (departing 3pm) are less crowded than the full sunset tours and the light on the caldera is equally extraordinary.",
      },
      {
        title: "Akrotiri Archaeological Site",
        emoji: "🏺",
        description: "The Minoan city buried by the 1650 BC volcanic eruption that destroyed Santorini — preserved under ash like Pompeii, with three-storey buildings, drainage systems, and frescoes still intact. Less famous than its significance deserves.",
        local_tip: "Open mornings only. Take a guide or the audio tour — the context is everything. The frescoes are now in the Athens National Archaeological Museum.",
      },
      {
        title: "Hike Fira to Oia",
        emoji: "🚶",
        description: "Walk the 10km caldera path from Fira to Oia along the cliff edge — past donkey paths, windmills, and the villages of Imerovigli and Skaros rock. The views across the caldera change every bend. Takes 3–4 hours.",
        local_tip: "Start early morning (6am) to beat the heat and end in Oia for lunch. Walk Fira to Oia, not the reverse — the views are better facing north. Wear proper shoes; the path is rocky.",
      },
      {
        title: "Santorinian Wine Tasting",
        emoji: "🍷",
        description: "Taste Assyrtiko, the indigenous white grape grown in ancient basket-shaped vines trained low to the ground to withstand caldera winds — volcanic soil, mineral intensity, high acidity. The wine tastes like nowhere else on earth because it grows nowhere else on earth.",
        local_tip: "Santo Wines has the best caldera view tasting terrace. Domaine Sigalas in Oia for the finest Assyrtiko. The local Vinsanto (sweet) wine is extraordinary.",
      },
    ],
    must_try_foods: [
      {
        name: "Fava",
        description: "Yellow split peas grown in Santorini's volcanic soil, cooked to a smooth purée with olive oil and lemon, topped with capers and raw red onion. A PDO product — the volcanic soil gives it a sweetness and mineral quality found nowhere else.",
        where_to_find: "Any taverna in Santorini. The version at Metaxy Mas in Exo Gonia is definitive.",
      },
      {
        name: "Tomato Keftedes",
        description: "Fried patties of Santorinian cherry tomatoes, flour, onion, mint, and basil — crispy outside, bursting inside with the concentrated sweetness of volcanic-grown tomatoes. A Santorini speciality that has been made the same way for centuries.",
        where_to_find: "Every traditional restaurant on the island. The tomatoes are grown in the volcanic soil without irrigation.",
      },
      {
        name: "Fresh Grilled Octopus",
        description: "Caught, dried in the sun, then chargrilled until the edges char and the inside stays tender. Eaten with lemon and olive oil at a harbourside table. The Aegean version, dried before grilling, is different from any other preparation.",
        where_to_find: "The old port of Ammoudi below Oia — a tiny fishing harbour with four seafood tavernas built into the cliff. Katina's is the oldest.",
      },
      {
        name: "Chlorotyri Cheese",
        description: "A fresh, creamy cheese made from goat's and sheep's milk, tangy and soft — spread on bread with honey and sesame. Made traditionally on the island and rarely found elsewhere.",
        where_to_find: "Local shops in Pyrgos or Megalochori. Morning markets in Fira sell it fresh.",
      },
      {
        name: "Loukoumades with Thyme Honey",
        description: "Fried dough balls soaked in Santorini thyme honey (the bees feed on wild thyme above the caldera, producing honey of unusual intensity) and dusted with cinnamon.",
        where_to_find: "Street stalls in Fira. Any café in the villages serves them for breakfast.",
      },
    ],
    hidden_gems: [
      {
        name: "Pyrgos Village",
        story: "The highest village on Santorini, built around a Venetian castle at the island's centre — not on the caldera edge, so almost entirely tourist-free. The medieval lanes wind up to a 360-degree view of the entire island. Three restaurants, one café, no souvenir shops.",
      },
      {
        name: "Red Beach",
        story: "A beach of deep red volcanic pebbles and cliffs of compressed volcanic rock at the south of the island near Akrotiri. Accessible only by a 15-minute walk along a cliff path. The colours are genuinely surreal — red rock, black sand, blue Aegean.",
      },
      {
        name: "Emporio Village",
        story: "A fortified medieval village in the island's interior — a labyrinth of tunnels and arched passages designed to confuse pirates. The village has a windmill, a Byzantine church, and a kafeneio where old men play backgammon. No tourist infrastructure.",
      },
    ],
    cultural_etiquette: [
      "Greeks are among the most hospitable people on earth — never refuse food or drink offered in a home or by a host.",
      "'No' in Greek is a single upward head tilt (and sometimes a soft 'tsk' sound) — not a horizontal shake. Takes time to read.",
      "Lunch runs 2–4pm; dinner rarely before 9pm. Arriving at a restaurant at 7pm is considered very early.",
      "Tipping 10% is appreciated but not required — round up the bill.",
      "Dress modestly for churches and monasteries — covered shoulders and knees.",
    ],
    survival_phrases: [
      { phrase: "Yia sas / Yia sou", pronunciation: "yah-sas / yah-soo", meaning: "Hello (formal/plural) / Hello (informal) — also goodbye" },
      { phrase: "Efharisto", pronunciation: "ef-hah-rees-toh", meaning: "Thank you" },
      { phrase: "Parakalo", pronunciation: "pah-rah-kah-loh", meaning: "Please / You're welcome" },
      { phrase: "Poso kani?", pronunciation: "poh-soh kah-nee", meaning: "How much is it?" },
      { phrase: "Ton logariasmo parakalo", pronunciation: "ton lo-gahr-yaz-moh pah-rah-kah-loh", meaning: "The bill, please" },
      { phrase: "Stin iyia mas!", pronunciation: "steen ee-yah mas", meaning: "To our health! — the toast" },
    ],
    vibe_score: { adventure: 4, relaxation: 9, culture: 7, food: 8 },
    one_paragraph_sensory_description: "Santorini smells of salt wind off the caldera and volcanic dust and wild thyme on the hillside and sunscreen on white steps. It sounds like the clinking of wine glasses on a terrace at sunset and donkeys on the path between Fira and the old port and the ferries arriving from Athens at midnight. The light here is the light that appears in every photograph of Greece taken since cameras existed — white walls, blue domes, the Aegean impossibly blue below. You eat fava that tastes of the volcanic earth it grew in and drink Assyrtiko that tastes of the sea wind. Santorini is unapologetically beautiful and knows it.",
  },

  dubrovnik: {
    country_name: "Croatia",
    capital: "Zagreb (Dubrovnik is the tourism capital)",
    best_season: "May–June or September — warm Adriatic, half the August crowds",
    top_5_experiences: [
      {
        title: "City Walls at Dawn",
        emoji: "🏰",
        description: "Walk the 2km medieval city walls encircling Dubrovnik's old town at 8am when they open — the terracotta rooftops below, the Adriatic impossibly blue, the city still waking up. The walls are 25 metres high and 6 metres thick, built between the 13th and 16th centuries.",
        local_tip: "Buy tickets at the Pile gate entrance when it opens. The walls take 1.5–2 hours to walk fully. Go clockwise for the best light on the seaward side in the morning.",
      },
      {
        title: "Lokrum Island",
        emoji: "🏝️",
        description: "Take the 15-minute ferry from the old port to this forested island directly across from the city walls — botanical garden, ruined Benedictine monastery, a saltwater lake in the interior, and rocky swimming coves around the entire coast. No overnight stays permitted.",
        local_tip: "The ferry runs every 30–45 minutes from the old port. The dead calm swimming cove on the island's east side is the best swimming near Dubrovnik. Bring lunch — the island café is expensive.",
      },
      {
        title: "Stradun at Midnight",
        emoji: "🌙",
        description: "Walk the Stradun — Dubrovnik's main marble promenade — after midnight when the day-trippers have gone and the cruise ships have sailed. The limestone polished smooth by 700 years of feet, the baroque churches lit, a few locals walking dogs. The city as it is when it belongs to itself.",
        local_tip: "Most tourists leave by 7pm. Stay in the old city (expensive but worth it) to experience Dubrovnik without the crowds. The morning is equally quiet.",
      },
      {
        title: "Kayaking the City Walls",
        emoji: "🚣",
        description: "Paddle a sea kayak around the base of the city walls at water level — the walls rising above you, the Adriatic below, stopping to swim in coves only accessible by water.",
        local_tip: "Adriatic Kayak Tours runs small group morning paddles departing at 9am. Book in advance in peak season. The sunset kayak tour is also excellent.",
      },
      {
        title: "Cable Car to Mount Srđ",
        emoji: "🚠",
        description: "Ride the cable car to the 412m summit of Mount Srđ above the old city — the bird's-eye view shows the complete geometry of the city walls, the islands, and the Adriatic from a height that makes everything make sense.",
        local_tip: "Go at sunset. The cable car queue can be long — buy tickets online. The Napoleonic fortress at the summit has a war museum about the 1991 siege of Dubrovnik.",
      },
    ],
    must_try_foods: [
      {
        name: "Peka (Under the Bell)",
        description: "A traditional Dalmatian slow-cooking method: lamb, vegetables, and potatoes placed in a clay dish, covered with a domed lid (peka), then buried under embers for 3–4 hours. The result is fall-off-the-bone tenderness and extraordinary depth of flavour.",
        where_to_find: "Must be ordered 24 hours in advance at any traditional konoba (tavern). Konoba Kolona outside the old city walls is authentic.",
      },
      {
        name: "Black Risotto (Crni Rižot)",
        description: "Squid ink risotto — the ink turns the rice jet black and adds a briny intensity, the squid pieces tender throughout. A classic Dalmatian dish served across Croatia but best in Dubrovnik's coastal restaurants.",
        where_to_find: "Restaurant 360° for the spectacular old city view version. Konoba Dubrava outside the walls for the honest local price.",
      },
      {
        name: "Prstaci (Date Mussels) — historically",
        description: "Once Dubrovnik's most famous delicacy — date mussels pried from rocks. Now protected and illegal to harvest (their collection destroyed the coastline). Order fresh local mussels instead, which are excellent.",
        where_to_find: "Any seafood restaurant on the Lapad peninsula. Ask what came in that morning.",
      },
      {
        name: "Rožata",
        description: "Dubrovnik's version of crème caramel — baked custard with a caramel top, flavoured with rožata liqueur (rose water and herbs). Creamier and more fragrant than the French version. The city's most traditional dessert.",
        where_to_find: "Restaurant Pantarul in Lapad — the most consistent version. Or any traditional konoba in the old city.",
      },
      {
        name: "Plavac Mali Wine",
        description: "The Dalmatian coast's red grape — dark, tannic, high alcohol, tasting of dried fig, cherry, and Mediterranean herbs. Grown on cliff-face vineyards that must be harvested by hand. The wine of the Pelješac peninsula is considered the finest.",
        where_to_find: "Wine Bar Dubrovnik on the Stradun for a tasting flight. Or visit Pelješac peninsula wineries on a day trip.",
      },
    ],
    hidden_gems: [
      {
        name: "Konavle Valley",
        story: "A rural valley southeast of Dubrovnik — horse riding, wine estates, traditional embroidery workshops, and a konoba serving home-grown food in a stone farmhouse. Twenty minutes by car from the city; completely separate from the tourist economy.",
      },
      {
        name: "Mljet Island",
        story: "A large forested island two hours by ferry from Dubrovnik — a national park covers half the island, with two saltwater lakes connected to the sea, a 12th-century monastery on an island within the lake, and cycling paths through the forest. Accommodation is limited and advance booking essential.",
      },
      {
        name: "Ston's Oyster Beds",
        story: "The town of Ston, 50km from Dubrovnik, has been farming oysters in the same bay since Roman times — the Malostonski zaljev bay has the ideal mix of salt and fresh water. Buy oysters directly from the farmers, eat them at the waterside tables with local Pošip white wine. The medieval walls of Ston are the second-longest defensive walls in the world.",
      },
    ],
    cultural_etiquette: [
      "Respect the old city — it is a living community, not a theme park. Keep noise down late at night.",
      "Tipping 10% is normal and appreciated in restaurants.",
      "Croatians are proud of their coastal heritage — acknowledge Dubrovnik as Croatian, not Yugoslavian.",
      "Dress modestly for churches — covered shoulders required to enter.",
      "The sea is for swimming, not just looking at — locals swim daily and will point you to the best coves.",
    ],
    survival_phrases: [
      { phrase: "Dobar dan", pronunciation: "doh-bar dan", meaning: "Good day — standard greeting" },
      { phrase: "Hvala", pronunciation: "hvah-lah", meaning: "Thank you" },
      { phrase: "Molim", pronunciation: "moh-leem", meaning: "Please / You're welcome" },
      { phrase: "Koliko košta?", pronunciation: "koh-lee-koh kosh-tah", meaning: "How much does it cost?" },
      { phrase: "Račun molim", pronunciation: "rah-choon moh-leem", meaning: "The bill, please" },
      { phrase: "Živjeli!", pronunciation: "zhiv-yeh-lee", meaning: "Cheers!" },
    ],
    vibe_score: { adventure: 5, relaxation: 8, culture: 9, food: 7 },
    one_paragraph_sensory_description: "Dubrovnik smells of the Adriatic — salt and warm stone and the pine resin of the island across the water. It sounds like the Stradun at 7am before the cruise ships dock, the sound of your own footsteps on limestone worn smooth by seven centuries of the same walk. The city walls contain something complete: a medieval republic that lasted 450 years by being cleverer than every empire around it. The sea below is the colour of the word teal. You swim off a rock ledge below the walls at noon and the water is so clear you can see the bottom six metres down. Dubrovnik is, genuinely, one of the most beautiful cities on earth — and it knows, and is exhausted by, the knowing.",
  },

  lisbon: {
    country_name: "Portugal",
    capital: "Lisbon",
    best_season: "May–June or September — warm without August heat, fado season, affordable",
    top_5_experiences: [
      {
        title: "Tram 28 Through Alfama",
        emoji: "🚋",
        description: "Ride the iconic yellow tram up through Lisbon's oldest neighbourhood at golden hour — climbing impossible gradients, windows open, the orange light on azulejo tile facades, the city spreading below the Castelo. Alfama is a medieval Moorish neighbourhood that survived the 1755 earthquake.",
        local_tip: "Board at Martim Moniz (not the tourist end) to get a seat. Stand on the outside running board if brave. Keep your phone in a front pocket — pickpockets know this route well.",
      },
      {
        title: "Fado in a Lisbon Tasca",
        emoji: "🎵",
        description: "Hear fado — Portugal's national music of longing and loss — in a small restaurant where the singer is accompanied by Portuguese guitar and viola baixo and the room goes completely silent when the performance begins. Fado sounds like someone made music from missing things.",
        local_tip: "Avoid tourist fado restaurants with fixed menus on the main Alfama streets. Mesa de Frades in Mouraria is authentic — book a table, order dinner, music starts around 10pm.",
      },
      {
        title: "Belém at Dawn",
        emoji: "🏰",
        description: "Walk to the Belém Tower and Jerónimos Monastery before 9am — the light off the Tagus estuary is horizontal and golden, the monastery's Manueline stonework glowing, the square empty. Then eat a pastel de nata at Pastéis de Belém, hot from the oven.",
        local_tip: "The monastery opens at 10am. The tower opens at 10am. Go for the exterior and the light first, then eat. The pastelaria has been open since 1837 — eat in the tiled dining room, not standing at the counter.",
      },
      {
        title: "Sintra Palace Forest",
        emoji: "🌲",
        description: "The hilltop above Sintra holds palaces built by Portuguese royalty into a eucalyptus cloud forest — the polychrome Pena Palace, the Moorish Castle ruins, the mysterious Quinta da Regaleira with its 27-metre initiatic well.",
        local_tip: "Take the first train from Rossio station at 7:30am to arrive before the coach tours. Walk between palaces rather than taking the tourist tuk-tuks — the forest paths are part of the experience.",
      },
      {
        title: "Douro Valley Wine Tour",
        emoji: "🍇",
        description: "Take the scenic train or drive north to the Douro Valley — terraced quintas dropping to the river, vintage port wine tastings at the lodges, and lunch above the river as the afternoon light turns the vineyards gold.",
        local_tip: "The Douro train from Porto (not Lisbon) is the most scenic journey in Portugal. Book a quinta lunch in advance — they often include a tour of the vineyards and a tasting of both port and dry wines.",
      },
    ],
    must_try_foods: [
      {
        name: "Pastel de Nata",
        description: "A custard tart in a caramelised, shatteringly flaky pastry shell — the custard slightly wobbly, charred on top, dusted with cinnamon. Created by monks at the Jerónimos monastery in Belém in the 18th century. The original bakery is still there.",
        where_to_find: "Pastéis de Belém in Belém — hot from the oven since 1837. Any pastelaria in Lisbon for a good version. Never from a supermarket.",
      },
      {
        name: "Bacalhau à Brás",
        description: "Shredded salt cod scrambled with matchstick chips, egg, onion, and olive oil — scattered with olives and parsley. One of 365 codfish recipes. The result is richer and more complex than it sounds.",
        where_to_find: "Cervejaria Ramiro in Lisbon (also outstanding seafood). Or any traditional tasca.",
      },
      {
        name: "Bifanas",
        description: "Pork steak sandwiches with mustard — the pork marinated in garlic and white wine, griddled fast, served in a papo-seco roll with Portuguese mustard. Lisbon's essential street food.",
        where_to_find: "O Trevo near Praça da Figueira. Or any petiscos bar in the Mouraria neighbourhood.",
      },
      {
        name: "Caldo Verde",
        description: "A simple national soup: potato puréed with chicken stock, kale cut in hair-thin ribbons, a round of linguiça sausage. Looks plain, tastes like home everywhere in Portugal.",
        where_to_find: "Any traditional restaurant. The version at a roadside café in the Alentejo where the kale grows outside is the definitive one.",
      },
      {
        name: "Ginjinha",
        description: "Sour cherry liqueur served in a small chocolate cup — sweet, boozy, slightly tart. Sold from tiny stand-up bars in Lisbon's historic centre since the 19th century.",
        where_to_find: "A Ginjinha on Largo de São Domingos — a one-room bar selling nothing else since 1840. Standing room only.",
      },
    ],
    hidden_gems: [
      {
        name: "Mouraria Neighbourhood",
        story: "The oldest neighbourhood in Lisbon, below the castle — the birthplace of fado, traditionally the Moorish quarter, now a working-class community of Cape Verdean, Chinese, and Bangladeshi immigrants alongside old Lisbon families. The most authentic and least tourist-facing neighbourhood in the city.",
      },
      {
        name: "Monsaraz",
        story: "A walled medieval village in the Alentejo plains — storks nest on the battlements, the main street ends in a bullring, and the population is under 200. The plains stretch to the horizon. Almost no tourists.",
      },
      {
        name: "Peneda-Gerês National Park",
        story: "Portugal's only national park in the far north — granite mountains, ancient oak forests, wild Garrano ponies, Roman roads as hiking paths, and wolves in the deep valleys. Almost no international visitors.",
      },
    ],
    cultural_etiquette: [
      "Portuguese are warm but formally reserved at first meeting — do not mistake quietness for coldness.",
      "Saudade is a real and operative emotional concept — a melancholy longing for things absent or never possessed. It explains fado and much else.",
      "Always say bom dia / boa tarde before any interaction — launching straight into a request without greeting is considered rude.",
      "Tipping 10% is appreciated but not automatic. Leaving coins on the table is fine.",
      "Do not ask for a 'Spanish omelette' — it is a tortilla española, it is Spanish, and the distinction matters deeply.",
    ],
    survival_phrases: [
      { phrase: "Olá / Bom dia", pronunciation: "oh-lah / bom jee-ah", meaning: "Hello / Good morning" },
      { phrase: "Obrigado / Obrigada", pronunciation: "oh-bree-gah-doo / oh-bree-gah-dah", meaning: "Thank you — male / female speaker" },
      { phrase: "Faz favor", pronunciation: "fash fah-vor", meaning: "Excuse me / Please — to get attention" },
      { phrase: "Quanto custa?", pronunciation: "kwan-too koos-tah", meaning: "How much is it?" },
      { phrase: "A conta, por favor", pronunciation: "ah kon-tah por fah-vor", meaning: "The bill, please" },
      { phrase: "Saúde!", pronunciation: "sah-oo-deh", meaning: "Cheers! — the toast" },
    ],
    vibe_score: { adventure: 5, relaxation: 7, culture: 8, food: 9 },
    one_paragraph_sensory_description: "Lisbon smells of salt wind off the Tagus and roasting coffee and hot custard tarts from a pastelaria at 8am and the low tide on the Belém waterfront. It sounds like fado — which sounds like someone made music from missing things. The light here arrives sideways off the estuary and makes the azulejo tile facades glow blue and white even on cloudy days. You ride Tram 28 up a hill that shouldn't be climbable and eat a pastel de nata that is better than any custard tart you've had before. Portugal does not rush. It has outlasted empires by simply continuing, and it will continue long after the tourists have found somewhere louder.",
  },

  paris: {
    country_name: "France",
    capital: "Paris",
    best_season: "May–June or September — golden light, uncrowded, the city at its best",
    top_5_experiences: [
      {
        title: "Champ de Mars Picnic",
        emoji: "🥖",
        description: "Spread a blanket on the grass facing the Eiffel Tower in the late afternoon with a baguette, a wedge of aged comté, and a bottle of Burgundy from the corner cave à vins. Watch the tower sparkle every hour after dark. This is not a cliché — it is exactly as good as it sounds.",
        local_tip: "Buy everything from a fromagerie and boulangerie, not a supermarket. Arrive by 7pm in summer to claim a good spot. The sparkling starts on the hour and lasts 5 minutes.",
      },
      {
        title: "The Louvre on Friday Evening",
        emoji: "🏛️",
        description: "Visit the Louvre on a Friday when it stays open until 9:45pm — the day-trippers have gone, the rooms are quieter, and the Winged Victory of Samothrace at the top of the Daru staircase with no crowd around it is one of the great art experiences.",
        local_tip: "Book tickets online. Go straight to whatever you most want to see — crowds thin dramatically after 7pm. The Denon wing (Mona Lisa, Italian painting) empties first.",
      },
      {
        title: "Montmartre at Dawn",
        emoji: "⛪",
        description: "Walk up to the Sacré-Cœur basilica before 7am — the dome above Montmartre, the city spread below, the streets of the artists' village still empty. The basilica has been in continuous prayer since 1885.",
        local_tip: "Stay in a Montmartre hotel for the experience of the neighbourhood after dark and before dawn. The Place du Tertre artist square is only tolerable before 9am.",
      },
      {
        title: "Le Marais Food Walk",
        emoji: "🥐",
        description: "Spend a morning eating through Le Marais — Breizh Café for galettes, L'As du Fallafel for the best falafel outside Tel Aviv, a glass of natural wine at a wine bar, ice cream from Berthillon. The neighbourhood is medieval streets with the finest food concentration in Paris.",
        local_tip: "The Jewish Quarter on Rue des Rosiers is best on Sunday morning. Le Marais is one of the few Paris neighbourhoods where shops open on Sunday.",
      },
      {
        title: "Versailles by Bicycle",
        emoji: "🚴",
        description: "Take the RER C to Versailles and rent a bicycle to explore the gardens and the Grand Canal — 800 hectares of formal French garden, fountains running on Saturdays and Sundays, and the Trianons (Marie Antoinette's private retreat) at the far end.",
        local_tip: "Bicycle hire is at the Grand Canal. The fountains run on weekends only from April to October. The gardens are free; the palace interior requires a ticket and advance booking.",
      },
    ],
    must_try_foods: [
      {
        name: "Croissant au Beurre",
        description: "Shatteringly flaky outside, yielding and buttery within, with a faint tang from the slow-fermented dough. The real thing bears almost no resemblance to the straight croissants sold elsewhere. Eaten standing on the pavement at 8am.",
        where_to_find: "Du Pain et des Idées in the 10th arrondissement. Or any boulangerie in a residential neighbourhood with a queue at 8am.",
      },
      {
        name: "Steak Tartare",
        description: "Raw minced beef mixed tableside with egg yolk, capers, shallots, cornichons, Worcestershire, Tabasco, and Dijon — seasoned and shaped into a patty, eaten with thin frites. One of the great French bistro dishes, done properly only in Paris.",
        where_to_find: "Bistrot Paul Bert in the 11th — the definitive version. Or Le Relais de l'Entrecôte (steak frites only, no reservations, worth the queue).",
      },
      {
        name: "Soupe à l'Oignon",
        description: "Slow-caramelised onions in beef broth, topped with a crouton and a thick, browned layer of Gruyère. The Parisian version has been eaten at Les Halles market since the 18th century to sustain market workers through the night.",
        where_to_find: "Au Pied de Cochon near the old Les Halles — open 24 hours since 1947, the onion soup is their signature.",
      },
      {
        name: "Falafel from L'As du Fallafel",
        description: "Paris has one of the world's great falafel restaurants in the Marais — crispy balls of chickpea and herb inside a pitta with aubergine, cabbage, tahini, and harissa. The queue wraps around the block on weekends and moves quickly.",
        where_to_find: "L'As du Fallafel, 34 Rue des Rosiers, Le Marais. Queue at the takeaway window. Open daily except Friday evenings and Saturdays (Shabbat).",
      },
      {
        name: "Île Flottante",
        description: "A cloud of poached meringue floating on a pool of crème anglaise, scattered with caramelised almonds and spun toffee. A great French dessert, simultaneously ethereal and rich.",
        where_to_find: "Any traditional Parisian brasserie. Brasserie Lipp on Boulevard Saint-Germain or Café de Flore.",
      },
    ],
    hidden_gems: [
      {
        name: "Promenade Plantée",
        story: "A 4.5km elevated garden walkway built on a disused 1850s railway viaduct in the 12th arrondissement — predating the New York High Line by 20 years and far less crowded. Rose gardens, bamboo groves, and city views from 10 metres above the streets.",
      },
      {
        name: "Palais Royal Gardens",
        story: "A secret garden enclosed by colonnaded arcades in the centre of Paris — the Comédie Française on one side, antique shops and restaurants under the arches, and Daniel Buren's striped columns in the courtyard. Parisians eat lunch here; tourists walk past without looking in.",
      },
      {
        name: "Belleville and Ménilmontant",
        story: "The eastern Paris neighbourhoods where the city's working-class, immigrant, and artistic communities overlap — North African bakeries, Chinese supermarkets, wine bars run by natural wine producers, and street art visible from the Parc de Belleville viewpoint. The Paris that exists outside the postcard.",
      },
    ],
    cultural_etiquette: [
      "Always say 'Bonjour' before any interaction in a shop, café, or to a stranger. Launching into a request without greeting is considered extremely rude.",
      "Dress with intention — not expensively, but with visible care. Tourist-casual is noticed and judged.",
      "Do not ask for substitutions or modifications in a restaurant — the chef has composed a dish and requests imply they got it wrong.",
      "Lunch runs 12–2pm and is sacred. In smaller towns and traditional restaurants, the kitchen closes at 2pm exactly.",
      "Tipping is not obligatory — a service charge is included by law. A few euros left for genuinely good service is appreciated.",
    ],
    survival_phrases: [
      { phrase: "Bonjour / Bonsoir", pronunciation: "bon-zhoor / bon-swahr", meaning: "Hello (daytime) / Good evening — always first" },
      { phrase: "S'il vous plaît", pronunciation: "seel voo play", meaning: "Please — use constantly" },
      { phrase: "L'addition, s'il vous plaît", pronunciation: "lah-dee-syohn seel voo play", meaning: "The bill, please" },
      { phrase: "Parlez-vous anglais?", pronunciation: "par-lay voo on-glay", meaning: "Do you speak English? — ask with a Bonjour first" },
      { phrase: "Je voudrais...", pronunciation: "zhuh voo-dray", meaning: "I would like..." },
      { phrase: "Excusez-moi", pronunciation: "ex-koo-zay mwah", meaning: "Excuse me" },
    ],
    vibe_score: { adventure: 5, relaxation: 7, culture: 10, food: 9 },
    one_paragraph_sensory_description: "Paris smells of warm bread at 7am and Gauloises and the particular mineral scent of the Métro and diesel on a cobblestone market square. It sounds like rapid French conversation, the clatter of a zinc bar at aperitif hour, and a radio playing something vaguely jazzy from a window you can't locate. The light at 6pm in September turns every limestone facade the colour of old honey. You eat standing at a counter eating a croissant that is better than any croissant you've had before and you understand immediately what all the fuss has always been about. Paris is not trying to impress you. It simply is what it is, and it is extraordinary.",
  },

  rome: {
    country_name: "Italy",
    capital: "Rome",
    best_season: "April–May or September–October — perfect weather, fewer tourists than summer",
    top_5_experiences: [
      {
        title: "The Pantheon at Opening Time",
        emoji: "🏛️",
        description: "Arrive when the doors open and stand beneath the 43-metre oculus — a perfect circle open to the sky, 1,900 years old, still the world's largest unreinforced concrete dome. When it rains, the water falls straight through and drains through ancient Roman channels below.",
        local_tip: "Small entry fee now applies — book online. Go at 9am on a weekday. The bar directly opposite does the neighbourhood's best espresso for under €2.",
      },
      {
        title: "Trastevere at Night",
        emoji: "🌙",
        description: "Wander the medieval lanes of Trastevere after 9pm — cobblestones, ivy-covered walls, outdoor tables spilling into squares, the sound of Roman dialect and scooters. Eat at a red-checked tablecloth trattoria that has been in the same family for 40 years.",
        local_tip: "Da Enzo al 29 on Via dei Vascellari for cacio e pepe and carciofi alla romana. Avoid any restaurant on Piazza di Santa Maria in Trastevere — pay for the view, not the food.",
      },
      {
        title: "Vatican Museums Before the Crowds",
        emoji: "🎨",
        description: "Book the first entry slot (8am) and walk through the galleries at your own pace — the Gallery of Maps, the Raphael Rooms — arriving at the Sistine Chapel before the tour groups at 9:30am. The ceiling looks different when you can hear yourself think.",
        local_tip: "Book online months in advance for peak season. The skip-the-line tickets are mandatory. Modest dress required.",
      },
      {
        title: "Borghese Gallery",
        emoji: "🖼️",
        description: "The finest collection of Bernini sculpture in the world — Apollo and Daphne transforming mid-flight, Pluto's fingers sinking into marble flesh in the Rape of Persephone — in a villa surrounded by Rome's largest park. Entry is strictly limited to 2 hours per time slot.",
        local_tip: "Book exactly 3 weeks before your visit when time slots release — they go within hours. Take the 9am slot and arrive 20 minutes early.",
      },
      {
        title: "Roman Forum at Dusk",
        emoji: "🏺",
        description: "Enter the Roman Forum in the late afternoon as the light goes golden — 2,500 years of history in a single valley, the columns of the Temple of Saturn, the arch of Titus, the Senate house still standing. Combined ticket includes the Colosseum.",
        local_tip: "The combined Forum/Colosseum/Palatine ticket lasts 24 hours — use it across two days to avoid Roman Forum rush hour. The Forum is best entered from the Via Sacra entrance, not the main tourist gate.",
      },
    ],
    must_try_foods: [
      {
        name: "Cacio e Pepe",
        description: "Rome's greatest pasta: tonnarelli or spaghetti with aged pecorino romano and coarsely cracked black pepper. No cream, no butter — the sauce forms through technique, emulsifying into something silky and intense. Three ingredients, centuries of technique.",
        where_to_find: "Da Enzo al 29 in Trastevere or Roscioli near Campo de' Fiori. Any place adding cream is not making cacio e pepe.",
      },
      {
        name: "Supplì",
        description: "Roman fried risotto balls with tomato-sauced rice and a hidden cube of mozzarella — the cheese stretches into telephone-wire threads when pulled apart (supplì al telefono). Street food, eaten hot in one hand.",
        where_to_find: "Supplì Roma near Trastevere tram stop — Rome's best. Eaten on the pavement.",
      },
      {
        name: "Carciofi alla Romana",
        description: "Whole artichokes braised in olive oil, white wine, garlic, mint, and parsley until completely tender — the leaves pulling away at a touch. A Roman spring dish available only when artichokes are in season (February–May).",
        where_to_find: "Any traditional trattoria in spring. Flavio al Velavevodetto in Testaccio.",
      },
      {
        name: "Gelato from a Proper Gelateria",
        description: "Roman gelato made fresh daily with seasonal fruit — denser, creamier, and less airy than industrial gelato. The pistachio should be brownish-green (from real Bronte nuts), not radioactively bright.",
        where_to_find: "Fatamorgana in Prati for creative flavours. Gelateria del Teatro near Castel Sant'Angelo for traditional. Never from a place with fluorescent-coloured mountains of gelato.",
      },
      {
        name: "Trippa alla Romana",
        description: "Tripe slow-cooked in tomato, mint, and pecorino — a Roman working-class dish that has been eaten in the same neighbourhood restaurants for 200 years. Earthy, rich, and completely polarising.",
        where_to_find: "Flavio al Velavevodetto in Testaccio — the neighbourhood where Rome's slaughterhouses were, giving rise to quinto quarto (offal) cuisine.",
      },
    ],
    hidden_gems: [
      {
        name: "Aventine Keyhole",
        story: "A keyhole in the Knights of Malta priory gate on the Aventine Hill — look through and you see a perfectly framed view of St. Peter's dome, centred in an avenue of cypress trees, deliberately designed in the 18th century. The queue is never more than 10 people and the view is extraordinary.",
      },
      {
        name: "Testaccio Market and Neighbourhood",
        story: "Rome's most authentic working-class neighbourhood, built around a former slaughterhouse. The indoor market has the city's best food vendors — Jewish Roman bakeries, cheese and cured meat stalls, cooked food to eat standing up. Almost no tourists.",
      },
      {
        name: "Palazzo Doria Pamphilj",
        story: "A private palace still owned by the same family since 1647, open to the public, with one of the finest private art collections in Rome — Velázquez's portrait of Pope Innocent X, Caravaggio's Flight into Egypt — and audio guides recorded by the current Prince Doria Pamphilj himself.",
      },
    ],
    cultural_etiquette: [
      "Cappuccino is a morning drink only — ordering one after noon is a tourist tell and will be served with quiet judgement.",
      "Dress modestly for churches — covered shoulders and knees, always. Many major churches will turn you away otherwise.",
      "The coperto (cover charge) on restaurant bills is legal and expected — it is not a service charge.",
      "Never eat at a table immediately outside a major monument — prices triple and quality halves. Walk two streets away.",
      "Greet with Buongiorno before noon, Buonasera after — always greet before anything else.",
    ],
    survival_phrases: [
      { phrase: "Buongiorno / Buonasera", pronunciation: "bwon-jor-no / bwon-seh-rah", meaning: "Good morning / Good evening — always greet first" },
      { phrase: "Grazie mille", pronunciation: "grat-syeh meel-leh", meaning: "A thousand thanks" },
      { phrase: "Il conto, per favore", pronunciation: "eel kon-toh pehr fah-voh-reh", meaning: "The bill, please — you must ask; it won't come automatically" },
      { phrase: "Dov'è il bagno?", pronunciation: "doh-veh eel bahn-yoh", meaning: "Where is the bathroom?" },
      { phrase: "Non parlo italiano", pronunciation: "non par-loh ee-tal-yah-no", meaning: "I don't speak Italian" },
      { phrase: "Quanto costa?", pronunciation: "kwan-toh kos-tah", meaning: "How much does it cost?" },
    ],
    vibe_score: { adventure: 5, relaxation: 6, culture: 10, food: 10 },
    one_paragraph_sensory_description: "Rome smells of espresso and hot stone and the chlorine tang of an ancient fountain and exhaust fumes that somehow don't ruin anything. It sounds like a Vespa ricocheting off a narrow street and a waiter arguing with a delivery driver and the coo of pigeons in a courtyard where a senator was murdered in 44 BC. The afternoon light turns every facade ochre and amber. You eat cacio e pepe at a marble counter and it tastes like it has been made in this room continuously since before your country existed. Rome does not explain itself to you. It simply continues, as it has for 2,500 years, and invites you to keep up.",
  },

  barcelona: {
    country_name: "Spain",
    capital: "Barcelona (regional capital of Catalonia)",
    best_season: "May or September–October — warm, uncrowded, Barça season in full swing",
    top_5_experiences: [
      {
        title: "Sagrada Família at Opening",
        emoji: "⛪",
        description: "Gaudí's unfinished basilica — begun in 1882, still under construction — at 9am when the stained glass throws coloured light across the forest of stone columns inside. The towers are now the tallest church spires in the world. Nothing in architecture looks like this.",
        local_tip: "Book tickets 2+ months in advance for peak season — they are timed and sell out. The early morning slot has the best interior light on the Nativity façade side. Tower access requires a separate ticket.",
      },
      {
        title: "Barceloneta Beach at Noon",
        emoji: "🏖️",
        description: "Walk from the Gothic Quarter to Barceloneta beach and spend three hours doing nothing — swimming, eating a pan con tomate at a chiringuito bar, watching Barcelona be Barcelona. A city with a beach this good should not also have this much architecture.",
        local_tip: "The northern end of Barceloneta beach (near the Hotel Arts) is quieter than the main stretch. La Cova Fumada in Barceloneta invented the bombas (potato and meat ball) and still serves them without a menu.",
      },
      {
        title: "La Boqueria and El Born",
        emoji: "🍊",
        description: "Browse La Boqueria market — Iberian ham hanging in rows, boxes of saffron, the best fruit in Europe — then walk five minutes to the El Born neighbourhood for natural wine bars, ancient Roman ruins under a glass floor, and the best pincho bars in Barcelona.",
        local_tip: "La Boqueria is touristy at its entrance — the deeper stalls and back section have real food at honest prices. Bar Pinotxo inside the market is legendary for breakfast.",
      },
      {
        title: "Park Güell at Dusk",
        emoji: "🌇",
        description: "Gaudí's mosaic park on a hill above the city — the dragon staircase, the hypostyle colonnade of crooked columns, and the terrace of coloured tile bench with the whole city below turning golden at sunset.",
        local_tip: "The monumental zone requires a timed ticket (book online). The free surrounding park is large and has excellent views. Go 30 minutes before your ticket time to walk up through the free section.",
      },
      {
        title: "FC Barcelona Match",
        emoji: "⚽",
        description: "Watch Barça play at the Spotify Camp Nou (or its replacement, Estadi Olímpic during renovation) — the world's second-largest football stadium, the tactical sophistication of the crowd, and the weight of Catalan identity that fills every match.",
        local_tip: "Buy tickets directly from FC Barcelona's website only — resellers charge multiples of face value. Champions League nights are the most atmospheric.",
      },
    ],
    must_try_foods: [
      {
        name: "Pan con Tomate",
        description: "Toasted bread rubbed with a cut tomato and drizzled with olive oil and salt. Nothing else. The foundational Catalan breakfast — so simple it should not be this good, and yet it is.",
        where_to_find: "Every café and bar in Barcelona from 7am. The version at Bar Marsella or any neighbourhood café is correct.",
      },
      {
        name: "Jamón Ibérico de Bellota",
        description: "Acorn-fed black-footed Iberian pig, cured 36–48 months. Sliced paper-thin. The fat melts at body temperature. The finest cured meat on earth.",
        where_to_find: "Bar Cañete in the Gothic Quarter or any quality charcutería. Avoid the sliced vacuum packs — it must be cut to order.",
      },
      {
        name: "Crema Catalana",
        description: "Baked custard with a caramelised sugar crust — lighter than crème brûlée, flavoured with lemon zest and cinnamon. The original; the French version came later. The crack of the caramel is the defining moment.",
        where_to_find: "Any traditional restaurant in Barcelona or Catalunya. The version at Els Quatre Gats (Gaudí's former haunt) is historically significant.",
      },
      {
        name: "Bombas de Barceloneta",
        description: "A fried potato and minced meat ball, invented at La Cova Fumada in Barceloneta in the 1950s — served with two sauces (alioli and a spicy tomato). One of Barcelona's few genuine culinary inventions.",
        where_to_find: "La Cova Fumada, Carrer del Baluard 56, Barceloneta. Cash only, closes early, no reservations, worth all of it.",
      },
      {
        name: "Fideuà",
        description: "A Valencian pasta dish cooked in a paella pan — short fideu noodles toasted in seafood broth with prawns, cuttlefish, and alioli on the side. The Catalan coast's alternative to paella and frequently better.",
        where_to_find: "La Mar Salada on the Barceloneta waterfront — one of the finest versions in the city.",
      },
    ],
    hidden_gems: [
      {
        name: "El Poblenou Neighbourhood",
        story: "Barcelona's former industrial district, east of the old city — the Rambla del Poblenou is a local version of Las Ramblas without the tourists, lined with neighbourhood cafés and old textile factories converted into studios. The street art is excellent.",
      },
      {
        name: "Montjuïc at Dusk",
        story: "The hill above the port with Gaudí's Pavelló Mies van der Rohe, the Olympic Stadium from 1992, the Joan Miró Foundation, and a castle with views over the entire city and sea. Cable car access from Barceloneta. Almost no one goes in the late afternoon.",
      },
      {
        name: "Palau de la Música Catalana",
        story: "Lluís Domènech i Montaner's UNESCO-listed concert hall — Art Nouveau stained glass ceiling that fills the auditorium with coloured light during daytime concerts. More extraordinary inside than outside. Attend a morning concert (not just the tour) for the full experience.",
      },
    ],
    cultural_etiquette: [
      "Barcelona is in Catalonia — Catalan identity is distinct from Spanish identity. Acknowledge this and don't refer to Catalan culture as simply 'Spanish.'",
      "Meal times are fixed: lunch 2–4pm, dinner after 9pm. Kitchens are genuinely closed outside these hours at traditional restaurants.",
      "Siesta is observed — shops close 2–5pm in many neighbourhoods. The city genuinely quiets.",
      "Tipping is small: round up the bill, leave a euro or two. Not 15–20%.",
      "The Stradun — Barcelona's Las Ramblas — is a tourist trap and a pickpocket ground. Walk parallel streets instead.",
    ],
    survival_phrases: [
      { phrase: "Hola / Bon dia", pronunciation: "oh-lah / bon dee-ah", meaning: "Hello / Good morning (bon dia is Catalan)" },
      { phrase: "Gràcies / Gracias", pronunciation: "gra-see-ehs / gra-thee-as", meaning: "Thank you in Catalan / Spanish" },
      { phrase: "La cuenta, por favor", pronunciation: "lah kwen-tah por fah-vor", meaning: "The bill, please (Spanish)" },
      { phrase: "On és el bany?", pronunciation: "on es el bahn-y", meaning: "Where is the bathroom? (Catalan)" },
      { phrase: "Parla anglès?", pronunciation: "par-lah an-glehs", meaning: "Do you speak English? (Catalan)" },
      { phrase: "Salut!", pronunciation: "sah-loot", meaning: "Cheers! (Catalan)" },
    ],
    vibe_score: { adventure: 6, relaxation: 7, culture: 9, food: 9 },
    one_paragraph_sensory_description: "Barcelona smells of the Mediterranean and fresh orange juice from a street vendor and the interior of a Gaudí building — cool stone, beeswax, something ancient. It sounds like Catalan spoken rapidly in a café and the roar of 90,000 people when Barça scores and the quiet of a back lane in Gràcia on a Sunday morning. The city is beautiful in a way that is almost unfair — the architecture alone would be enough, and then there is the beach, and then the food, and then the nightlife that doesn't start until midnight. Barcelona operates on a frequency of pure pleasure, and it has been doing so for a very long time.",
  },

  amsterdam: {
    country_name: "Netherlands",
    capital: "Amsterdam",
    best_season: "April–May for tulips and mild weather; June–August for canal life",
    top_5_experiences: [
      {
        title: "Canal Ring by Bicycle at Dawn",
        emoji: "🚲",
        description: "Rent a bicycle and ride the Grachtengordel (canal ring) before 8am — the 17th-century merchant houses reflected in still water, the bridges empty, the city belonging to you and the occasional delivery cyclist. Amsterdam is entirely navigable by bicycle and entirely different at dawn.",
        local_tip: "Rent from MacBike or Yellow Bike on arrival day. The ring takes 45 minutes to cycle fully at a slow pace. The Jordaan neighbourhood west of the main canals is the most beautiful section.",
      },
      {
        title: "Rijksmuseum at Opening",
        emoji: "🎨",
        description: "Enter the Rijksmuseum at 9am and walk directly to Rembrandt's Night Watch — a painting 3.6 metres tall depicting a militia company in motion, painted in 1642, still the most technically astonishing painting in the museum. Currently being restored in public view.",
        local_tip: "Book tickets online. The Rijksmuseum's collection is so large that one visit is a selection, not a survey. Decide before you go what you want to see — Delft pottery, Golden Age paintings, or the Asiatic art galleries.",
      },
      {
        title: "Keukenhof in April",
        emoji: "🌷",
        description: "The world's largest spring garden — 7 million tulips, daffodils, and hyacinths in 32 hectares, open only 8 weeks per year (mid-March to mid-May). The fields surrounding Keukenhof are equally extraordinary and free.",
        local_tip: "Book tickets online — entry is timed and sells out weeks in advance. Arrive at opening (8am). The tulip fields around Lisse are visible from the road cycling from the bus stop — worth an hour of cycling before or after.",
      },
      {
        title: "Anne Frank House",
        emoji: "📖",
        description: "The Prinsengracht canal house where Anne Frank and seven others hid for 761 days, now a museum — the revolving bookcase hiding the entrance to the Secret Annexe, the rooms where the diary was written, the view of the chestnut tree Anne wrote about.",
        local_tip: "Tickets must be booked weeks in advance — they release 2 months ahead at 9am Amsterdam time and sell out within minutes. The evening slots are quieter than morning.",
      },
      {
        title: "Heineken Experience and Jordaan Pub Crawl",
        emoji: "🍺",
        description: "Tour the original 1867 Heineken brewery, then walk north through the Jordaan neighbourhood stopping at brown cafés (bruine kroegen) — dark wood, sand on the floors, genever (Dutch gin) served in small glasses. The original Dutch pub experience.",
        local_tip: "The Heineken Experience is tourist-facing and fun. The real experience is the brown cafés: Café 't Smalle, De Tuin, and Café Chris in the Jordaan are the most authentic.",
      },
    ],
    must_try_foods: [
      {
        name: "Stroopwafel",
        description: "Two thin waffles sandwiching a layer of caramel syrup — eaten by placing the waffle over a hot cup of coffee or tea for 30 seconds to soften the caramel. A Dutch invention from Gouda, now eaten everywhere. The freshly made market version is revelatory.",
        where_to_find: "Albert Cuyp Market (Amsterdam's largest street market) has a stroopwafel stall with fresh ones made on the spot.",
      },
      {
        name: "Herring (Nieuwe Haring)",
        description: "Raw Dutch herring — lightly salt-cured, extremely fresh, eaten by holding the tail and lowering it into your mouth, or in pieces with raw onion and gherkin in a bread roll. Available only from May when the new season catch arrives. The Dutch eat millions.",
        where_to_find: "Herring carts at Dam Square or near the Amstel. Stubbe's Haring near the Haarlemmerdijk for the city's best.",
      },
      {
        name: "Bitterballen",
        description: "Fried balls of beef ragù — a thick, slow-cooked filling of meat and broth breaded and deep-fried, served with mustard. The Dutch beer snack, eaten at every brown café with a cold Heineken or a glass of genever.",
        where_to_find: "Any bruine kroeg (brown café). Café de Karpershoek near Centraal Station has been serving them since 1629.",
      },
      {
        name: "Poffertjes",
        description: "Small, silver-dollar-sized fluffy pancakes made with buckwheat flour and yeast, cooked in a special cast-iron pan and served in a pile with butter and powdered sugar. Light, slightly sour from the buckwheat, eaten by the dozen.",
        where_to_find: "Poffertjeskraam stalls at street markets throughout Amsterdam. The Albert Cuyp Market has a reliable one.",
      },
      {
        name: "Jenever (Dutch Gin)",
        description: "The Dutch ancestor of English gin — malt wine base rather than neutral spirit, lower juniper, more grain character. Jonge (young) is lighter and cleaner; oude (old) is richer and more complex. Drunk from a tulip glass, neat, at room temperature.",
        where_to_find: "Wynand Fockink — a proeflokaal (tasting house) dating to 1679, hidden behind the Krasnapolsky hotel. Standing room only, genever only.",
      },
    ],
    hidden_gems: [
      {
        name: "NDSM Wharf",
        story: "A former shipyard north of the IJ river — reached by free ferry from behind Centraal Station — now home to artists' studios, a flea market on weekends, street art murals covering the entire shed walls, and a view of Amsterdam from the water that tourists never see.",
      },
      {
        name: "Begijnhof",
        story: "A hidden courtyard of medieval and 17th-century houses around a garden and two churches — entered through an unmarked door off a busy shopping street. The last Beguine died in 1971; the houses are now occupied by single women. Completely silent in the centre of the city.",
      },
      {
        name: "Haarlem by Train",
        story: "Twenty minutes from Amsterdam by train — a smaller, quieter version of Amsterdam with the Grote Markt square, the Teylers Museum (Europe's oldest public museum, unchanged since 1784), and the Frans Hals Museum. Day-trippers go to Amsterdam; Haarlem is what they're looking for.",
      },
    ],
    cultural_etiquette: [
      "Dutch directness is not rudeness — it is the cultural default. Expect honest, unvarnished opinions and give them in return.",
      "Cycling rules are real: do not walk in cycle lanes (marked in red), do not stop suddenly, look before crossing any path.",
      "Tipping is appreciated but modest — round up the bill or leave 5–10%. Not the American 20%.",
      "Coffee shops (cannabis) and sex work are legal and regulated — approach both with the same discretion you'd apply to a bar.",
      "Bicycles have absolute right of way in Amsterdam. As a pedestrian, this is the most important thing to know.",
    ],
    survival_phrases: [
      { phrase: "Hallo / Goedemorgen", pronunciation: "hah-loh / hoo-deh-mor-hen", meaning: "Hello / Good morning" },
      { phrase: "Dank je wel / Dank u wel", pronunciation: "dank yeh vel / dank oo vel", meaning: "Thank you (informal / formal)" },
      { phrase: "Alsjeblieft / Alstublieft", pronunciation: "als-yeh-bleeft / als-too-bleeft", meaning: "Please / You're welcome (informal / formal)" },
      { phrase: "Hoeveel kost dit?", pronunciation: "hoo-veel kost dit", meaning: "How much does this cost?" },
      { phrase: "De rekening, alsjeblieft", pronunciation: "deh ray-keh-ning als-yeh-bleeft", meaning: "The bill, please" },
      { phrase: "Proost!", pronunciation: "prohst", meaning: "Cheers!" },
    ],
    vibe_score: { adventure: 5, relaxation: 7, culture: 9, food: 7 },
    one_paragraph_sensory_description: "Amsterdam smells of canal water and bicycle oil and fresh stroopwafels from a market stall and the yeast of a brown café at noon. It sounds like bicycle bells, the creak of a houseboat, and rapid Dutch conversation that sounds aggressive but is not. The light in April is northern European at its most beautiful — low, golden, reflecting off water in every direction. You eat herring from a cart by holding the tail and feel immediately Dutch. The city is smaller than its reputation and more beautiful than its photographs. Amsterdam rewards slowness — the canals, the buildings, the cafés all look better when you're not rushing past them.",
  },

  reykjavik: {
    country_name: "Iceland",
    capital: "Reykjavik",
    best_season: "June–August for midnight sun; November–February for Northern Lights",
    top_5_experiences: [
      {
        title: "Northern Lights at Þingvellir",
        emoji: "🌌",
        description: "Stand at Þingvellir National Park on a clear winter night as the aurora ripples across the sky in green and violet curtains — the lake below reflecting them, the silence absolute before they appear. The site is also where the American and Eurasian tectonic plates meet and where Iceland's parliament has sat since 930 AD.",
        local_tip: "Check vedur.is for aurora forecast and cloud cover. Drive 45 minutes from Reykjavik. KP index above 3 and clear sky are both required. Dress for -10°C or colder.",
      },
      {
        title: "Golden Circle in a Day",
        emoji: "🌋",
        description: "Drive the 300km Golden Circle route — Þingvellir National Park, the Geysir geothermal area (Strokkur erupts every 6 minutes), and Gullfoss waterfall with its two-tier drop. Iceland's three great accessible natural features, achievable in one long day.",
        local_tip: "Rent a car from Reykjavik — the route is easy and well-signed. Go clockwise (Þingvellir first). Add the Kerid volcanic crater on the return loop. Start at 8am to beat bus tours to Geysir.",
      },
      {
        title: "Blue Lagoon at Midnight",
        emoji: "♨️",
        description: "Soak in the geothermal seawater — milky blue, 39°C — in darkness in winter, steam rising into the arctic air, snow on the surrounding lava field. The silica mud face masks are free. The heat and cold contrast is genuinely restorative.",
        local_tip: "Book the latest entry slot. The premium package includes a spa restaurant and is worth the upgrade. Arrive with old swimwear — silica minerals stain fabric.",
      },
      {
        title: "Skógafoss and the Fimmvörðuháls Trail",
        emoji: "💧",
        description: "Walk to the base of the 60m Skógafoss waterfall, climb the steps beside it, then continue up into the highlands on the Fimmvörðuháls trail — past 25 more waterfalls and over a volcanic plateau between two glaciers. One of the world's great day hikes.",
        local_tip: "The full Fimmvörðuháls to Þórsmörk requires transport or a night in the highlands. The first two hours above Skógafoss are extraordinary and accessible. Always check weather before going above the waterfall.",
      },
      {
        title: "Reykjavik Food and Design Walk",
        emoji: "🎨",
        description: "Walk the compact centre of the world's northernmost capital — Hallgrímskirkja church, the Harpa concert hall on the harbour, independent design shops selling wool and lava-bead jewellery, and the best hot dog stand in Europe.",
        local_tip: "The Bæjarins Beztu Pylsur hot dog stand by the old harbour — order 'ein með öllu' (one with everything). Kolaportið flea market on weekends for Icelandic wool and second-hand books.",
      },
    ],
    must_try_foods: [
      {
        name: "Skyr with Bilberries",
        description: "Thick Icelandic dairy — not quite yoghurt, not quite cheese — tangy, protein-rich, extraordinarily creamy. Eaten with wild Arctic bilberries in summer. Made the same way for a thousand years.",
        where_to_find: "Any supermarket or café. Kaffivagninn near the old harbour does the best skyr breakfast bowl in the city.",
      },
      {
        name: "Langoustine Soup",
        description: "Iceland's langoustines — small, intensely sweet lobsters — made into a cream bisque at harbour shacks where the catch arrives the same morning. The finest expression of Iceland's extraordinary seafood.",
        where_to_find: "Pakkhus restaurant in Höfn on the southeast coast — a 5-hour drive, worth the detour.",
      },
      {
        name: "Kjötsúpa (Lamb Stew)",
        description: "Highland lamb slow-cooked with root vegetables and barley — simple, medieval in spirit, completely satisfying. The lamb grazes on wild Arctic thyme; the flavour is unlike domestic lamb anywhere else.",
        where_to_find: "Any traditional café or petrol station restaurant in the countryside. Guesthouse breakfasts in the Westfjords often include it.",
      },
      {
        name: "Bæjarins Beztu Hot Dog",
        description: "Lamb, pork, and beef sausage — sweeter and more complex than a standard hot dog. Served with remoulade, raw and crispy onions, and mustard. The stand has been open since 1937. Bill Clinton ate here.",
        where_to_find: "The red kiosk by the old harbour in central Reykjavik. Order 'ein með öllu.'",
      },
      {
        name: "Hákarl (Fermented Shark)",
        description: "Greenlandic shark fermented underground for 6–12 months, then dried. Smells strongly of ammonia, tastes of very strong blue cheese and the sea. Eaten in one cube with a shot of Brennivín schnapps. Try it once — not because it's good, but because it's real.",
        where_to_find: "Bjarnarhöfn Shark Museum on the Snæfellsnes Peninsula — watch the process, eat the product.",
      },
    ],
    hidden_gems: [
      {
        name: "The Westfjords",
        story: "Iceland's least-visited region — deep fjords cut into a remote peninsula in the northwest, accessible by small plane or a long drive. Látrabjarg bird cliffs are the westernmost point of Europe and home to millions of puffins in summer. The hot spring at Dýnjandi falls into the sea below a seven-tiered waterfall.",
      },
      {
        name: "Kerlingarfjöll Highland Mountains",
        story: "Neon-coloured rhyolite mountains accessible only by 4WD on the summer Kjölur highland road — yellow, orange, and red volcanic rock scarred by steaming geothermal vents, surrounded by glaciers. The colours look artificially saturated in photographs. They are real.",
      },
      {
        name: "Fjaðrárgljúfur Canyon",
        story: "A 2km serpentine canyon near Kirkjubæjarklaustur with 100m-high walls of basalt and a vivid blue river at the bottom — carved by glacial flooding 9,000 years ago. So dramatic it was temporarily closed after a Justin Bieber music video caused an overrun of visitors.",
      },
    ],
    cultural_etiquette: [
      "Icelanders use first names universally — no titles, no surnames in daily interaction. The phone book is alphabetised by first name.",
      "Remove shoes when entering any Icelandic home.",
      "Tipping is not expected and not customary — prices include service.",
      "Tap water is glacier-fed and among the purest on earth. Never buy bottled water — it is considered slightly absurd.",
      "Do not disturb cairns, moss, or geothermal formations — the fragile environment is taken seriously and restoration takes centuries.",
    ],
    survival_phrases: [
      { phrase: "Hæ", pronunciation: "hye", meaning: "Hi — the most common greeting" },
      { phrase: "Takk / Takk fyrir", pronunciation: "tahk / tahk fir-ir", meaning: "Thanks / Thank you for something" },
      { phrase: "Fyrirgefðu", pronunciation: "fir-ir-gev-thoo", meaning: "Excuse me / Sorry" },
      { phrase: "Hvað kostar þetta?", pronunciation: "kvath kos-tar theh-tah", meaning: "How much does this cost?" },
      { phrase: "Talaðu þú ensku?", pronunciation: "tah-lah-thoo thoo en-skoo", meaning: "Do you speak English? — almost everyone does" },
      { phrase: "Skál!", pronunciation: "skowl", meaning: "Cheers!" },
    ],
    vibe_score: { adventure: 10, relaxation: 6, culture: 7, food: 6 },
    one_paragraph_sensory_description: "Iceland sounds like wind — always wind, even on still days, a low-frequency presence from the lava fields. It smells of sulphur near any geothermal vent, of wet moss, of clean cold air that hasn't touched a city in a thousand miles. In summer the light never fully leaves — at 2am the sky is a bruised blue-purple that isn't night and isn't day. In winter the darkness is absolute until the aurora breaks it open, green fire moving like something alive. You taste mineral water straight from a glacier stream and hot lamb soup in a roadside petrol station and both are perfect. Iceland makes you feel small in the way only very old, very powerful things can.",
  },

  istanbul: {
    country_name: "Turkey",
    capital: "Ankara (Istanbul is the cultural and historic capital)",
    best_season: "April–May or September–October — mild, uncrowded, perfect for walking",
    top_5_experiences: [
      {
        title: "Hagia Sophia at Dawn",
        emoji: "🕌",
        description: "Enter Hagia Sophia as it opens — 1,500 years old, the largest cathedral in the world for nearly a millennium, now a mosque. The dome 55 metres above, the gold mosaics, the weight of every empire that has prayed here. Nothing else in Istanbul prepares you for the scale of its history.",
        local_tip: "Entry is now free (it's a mosque). Cover head and shoulders, remove shoes. Go at 9am on a weekday — by 11am the tour groups arrive. The Sultanahmet neighbourhood is walkable to the Topkapi Palace and Blue Mosque.",
      },
      {
        title: "Bosphorus at Dusk by Ferry",
        emoji: "⛴️",
        description: "Take the public ferry from Eminönü to Üsküdar across the Bosphorus — the city on both banks, the minarets above, the Asian side coming into view as the European side recedes. The Bosphorus at sunset, with the traffic of container ships and fishing boats, is one of the great urban waterways.",
        local_tip: "The public ferry costs a few lira — take it instead of a tourist cruise. The Üsküdar Asian side neighbourhood has some of the best food in Istanbul. Return by the same ferry at blue hour.",
      },
      {
        title: "Grand Bazaar and Spice Market",
        emoji: "🏪",
        description: "Walk the 61 covered streets and 4,000 shops of the Grand Bazaar — the world's oldest and largest covered market, established 1461. Then walk down to the Spice Market (Egyptian Bazaar) for saffron, dried fruit, and Turkish coffee ground to order.",
        local_tip: "The Grand Bazaar is touristy — prices are for negotiation. The surrounding streets (Küçükpazar, Tahtakale) have the same goods at one-third the price for locals. The Spice Market is more authentic at its outer edges.",
      },
      {
        title: "Karaköy and Beyoğlu Food Walk",
        emoji: "🍽️",
        description: "Walk from the Galata Bridge through Karaköy's fish restaurants and meze bars, up the hill to Beyoğlu's İstiklal Caddesi, then through the side streets of Cihangir and Çukurcuma for antique shops and neighbourhood meyhane (taverns).",
        local_tip: "Karaköy Güllüoğlu for baklava in the morning. Antiochia for southeastern Turkish meze at lunch. Yakup 2 in Asmalımescit for a meyhane dinner with raki.",
      },
      {
        title: "Hammam at Çemberlitaş",
        emoji: "♨️",
        description: "The Çemberlitaş Hammam was designed by Mimar Sinan in 1584 and still operating — a domed marble hot room, a cool room, and an attendant who scrubs you with a kese mitt and soaps you on a raised marble platform. The hammam predates every tourist in the building.",
        local_tip: "Çemberlitaş is tourist-facing but historic and excellent. For a more local experience, Tarihi Galatasaray Hamamı in Beyoğlu is older and equally fine. Tip the attendant directly — it is their main income.",
      },
    ],
    must_try_foods: [
      {
        name: "Balık Ekmek (Fish Sandwich)",
        description: "Grilled mackerel in a bread roll with onion, lettuce, and lemon — sold from boats rocking beside the Galata Bridge, the fish grilled on the boat itself. One of the world's great street foods, eaten standing on the waterfront.",
        where_to_find: "The boats moored at the Eminönü waterfront below the Galata Bridge. Order at the boat, eat on the wall looking at the Bosphorus.",
      },
      {
        name: "Mezze Spread at a Meyhane",
        description: "A Turkish tavern meal — raki (aniseed spirit) with water turning it milky white, followed by cold mezze (haydari yoghurt, sigara böreği pastry rolls, patlıcan ezme smoked aubergine) then hot dishes of grilled seafood or lamb.",
        where_to_find: "Asmalımescit neighbourhood in Beyoğlu — Yakup 2 or Refik, both operating since the 1950s.",
      },
      {
        name: "Simit",
        description: "A circular bread ring encrusted with sesame seeds, crispy outside and chewy within — Turkey's most universal street food, eaten for breakfast with tea and white cheese, or just as a snack throughout the day.",
        where_to_find: "Street carts at every corner of Istanbul from 7am. The simit alongside a glass of çay (tea) is the Turkish breakfast.",
      },
      {
        name: "Baklava from Karaköy Güllüoğlu",
        description: "Istanbul's finest baklava — paper-thin filo pastry layered with pistachio or walnut, soaked in clarified butter and sugar syrup. The Güllüoğlu family has made it in Gaziantep since 1871. The filo is transparent; the pistachio filling is bright green.",
        where_to_find: "Karaköy Güllüoğlu on the waterfront in Karaköy — morning is best when the trays are freshest.",
      },
      {
        name: "Menemen",
        description: "Eggs scrambled with tomatoes, green peppers, and onion in a copper pan — the Turkish breakfast standard, eaten with crusty bread and tea. The debate between scrambled and unscrambled eggs in menemen is the Turkish equivalent of the Oxford comma argument.",
        where_to_find: "Any neighbourhood kahvaltı (breakfast) salon. Van Kahvaltı Evi in Cihangir for a full eastern Turkish breakfast spread.",
      },
    ],
    hidden_gems: [
      {
        name: "Balat and Fener Neighbourhoods",
        story: "The Greek Orthodox and Jewish quarters of the old city on the Golden Horn — faded Byzantine churches, colourful wooden houses on steep lanes, a Greek Orthodox patriarchate still functioning, and a neighbourhood that has survived every empire. The most beautiful and least touristed part of historic Istanbul.",
      },
      {
        name: "Princes' Islands (Adalar)",
        story: "A archipelago of nine islands in the Sea of Marmara, reachable by 1–2 hour ferry from Kabataş — no cars, only horse-drawn carriages and bicycles. The Ottoman wooden villas are extraordinary. Büyükada (the largest island) has a hilltop monastery and beaches.",
      },
      {
        name: "Çukurcuma Antiques Quarter",
        story: "A hilly Beyoğlu neighbourhood of antique shops, second-hand bookshops, and small galleries housed in 19th-century apartment buildings — the setting for Orhan Pamuk's novel The Museum of Innocence, which has a real museum nearby at Çukurcuma Caddesi 2.",
      },
    ],
    cultural_etiquette: [
      "Remove shoes when entering any mosque and many homes. Dress modestly for mosques: covered head for women, no shorts for anyone.",
      "The çay (tea) glass will be refilled continuously unless you place it upside-down on the saucer — this signals you're finished.",
      "Bargaining is expected in the Grand Bazaar and with informal transport. Agree on a price before getting in any unmarked taxi.",
      "Turks are extremely hospitable — refusing food or tea offered in a shop is mildly impolite. Accepting creates no obligation.",
      "Political conversation is navigated carefully — Turkey's recent political history is complex and local opinions are varied and deeply held.",
    ],
    survival_phrases: [
      { phrase: "Merhaba", pronunciation: "mer-hah-bah", meaning: "Hello" },
      { phrase: "Teşekkür ederim", pronunciation: "teh-shek-kur eh-deh-reem", meaning: "Thank you" },
      { phrase: "Ne kadar?", pronunciation: "neh kah-dar", meaning: "How much?" },
      { phrase: "Hesap lütfen", pronunciation: "heh-sap lut-fen", meaning: "The bill, please" },
      { phrase: "Çok güzel", pronunciation: "chok goo-zel", meaning: "Very beautiful / Very good" },
      { phrase: "Şerefe!", pronunciation: "sheh-reh-feh", meaning: "Cheers! — the raki toast" },
    ],
    vibe_score: { adventure: 7, relaxation: 6, culture: 10, food: 9 },
    one_paragraph_sensory_description: "Istanbul smells of simit fresh from a cart and the Bosphorus and raki and fish grilling on a boat beside the Galata Bridge. It sounds like the call to prayer from six minarets at once, layered and slightly out of sync, and the horn of a container ship navigating the strait, and rapid Turkish from a meyhane table at midnight. The city is built on seven hills between two continents; from every high point you see water. You eat a fish sandwich standing on the waterfront and look at Asia. Istanbul is the only city in the world on two continents, and it carries that weight with the ease of 2,500 years of practice.",
  },

  petra: {
    country_name: "Jordan",
    capital: "Amman",
    best_season: "March–May or September–November — before summer heat, after winter rains",
    top_5_experiences: [
      {
        title: "The Siq at Dawn",
        emoji: "🏛️",
        description: "Walk the 1.2km Siq — a narrow canyon of 80m sandstone walls — as the sun rises and the first light touches the top of the walls, the Treasury appearing suddenly at the canyon's end. The Nabataeans carved this entrance road 2,000 years ago. Nothing prepares you for the moment the Treasury appears.",
        local_tip: "Petra opens at 6am. Be at the gate at 5:50am to walk the Siq as the sun rises. The light on the Treasury façade changes dramatically in the first 2 hours. Buy a 2-day ticket — one day is never enough.",
      },
      {
        title: "The Monastery at Sunset",
        emoji: "🏺",
        description: "Climb the 850 steps to Ad Deir — the Monastery, larger than the Treasury and entirely free of crowds compared to the main site. From the viewpoint above, you see the Wadi Arabah desert to the horizon, Jordan and Israel in the distance.",
        local_tip: "The climb takes 45 minutes and is best done in the late afternoon to arrive at sunset. The tea house at the top sells cold Bedouin tea. Start no later than 3pm.",
      },
      {
        title: "High Place of Sacrifice",
        emoji: "⛰️",
        description: "A 45-minute climb to the altar where the Nabataeans performed their rituals — two obelisks, a drainage channel for blood, and a view over the entire city of Petra. Descend via the Wadi Farasa route past carved lion fountains and garden tombs.",
        local_tip: "Do the circuit: ascend via the steps near the Street of Facades, descend via the Wadi Farasa garden route. Takes about 3 hours. Bring water — there is none on the route.",
      },
      {
        title: "Petra by Night",
        emoji: "🌙",
        description: "Walk the candlelit Siq to the Treasury on Monday, Wednesday, and Thursday evenings — 1,500 candles lighting the canyon, Bedouin music at the Treasury, the sandstone walls glowing. The experience is slow and atmospheric.",
        local_tip: "Book at the Petra Visitor Centre on arrival. The walk takes 2 hours and involves sitting on sand for 45 minutes of music. Bring a warm layer in winter.",
      },
      {
        title: "Little Petra (Siq al-Barid)",
        emoji: "🏜️",
        description: "A smaller, free-entry Nabataean site 8km north of Petra — carved facades, painted dining rooms, and a narrow siq ending in an open cave. Almost never crowded. The painted Biclinium inside has 2,000-year-old frescoes of grape vines.",
        local_tip: "Take a taxi from Wadi Musa (the town near Petra) — 10 minutes. Combine with a hike back to Petra on the Wadi Muthlim trail through the desert for the full day.",
      },
    ],
    must_try_foods: [
      {
        name: "Mansaf",
        description: "Jordan's national dish: lamb cooked in dried fermented yoghurt (jameed), served over rice and flatbread with the jameed poured over everything. Eaten communally with the right hand. Rich, tangy, and entirely specific to Jordan.",
        where_to_find: "Petra Kitchen in Wadi Musa town for a cooking class version. Or any traditional Jordanian restaurant on a Friday.",
      },
      {
        name: "Zarb (Bedouin Underground BBQ)",
        description: "Meat and vegetables slow-cooked underground in a sealed pit over burning wood — lamb, chicken, and root vegetables steamed in their own juices for hours. The Bedouin equivalent of a hāngī. Incredibly tender.",
        where_to_find: "Desert camps in Wadi Rum — it is the standard dinner at any reputable overnight camp.",
      },
      {
        name: "Falafel and Hummus Breakfast",
        description: "Fresh-fried falafel, hummus drizzled with olive oil, fuul medames, fresh tomato, and flatbread — the Levantine breakfast that has been eaten in this form for centuries. Simple and completely satisfying.",
        where_to_find: "Any local restaurant in Wadi Musa town at 7am. Al-Wadi restaurant on the main street is consistent.",
      },
      {
        name: "Maqluba",
        description: "A 'upside-down' dish: rice, vegetables, and meat layered in a pot and cooked together, then inverted onto a platter to reveal a tower. The name means 'upside down' in Arabic. A Palestinian and Jordanian household staple.",
        where_to_find: "Petra Kitchen offers a class. Traditional Jordanian home-style restaurants in Wadi Musa.",
      },
      {
        name: "Bedouin Tea",
        description: "Strong black tea infused with sage, za'atar, and sometimes cardamom — served in small glasses, very sweet. Offered everywhere in Petra by Bedouin vendors. Accept it; it is hospitality.",
        where_to_find: "Everywhere in Petra, freely given. The tea house at the top of the Monastery trail makes a particularly welcome version after the climb.",
      },
    ],
    hidden_gems: [
      {
        name: "Wadi Rum Desert Camp",
        story: "An hour south of Petra — a valley of red sandstone formations and ancient Nabataean inscriptions that Lawrence of Arabia crossed in WWI. Spend a night in a Bedouin camp: zarb dinner cooked underground, a sky of stars that is genuinely different from anywhere near a city, silence that has weight.",
      },
      {
        name: "Dana Biosphere Reserve",
        story: "Jordan's largest nature reserve — a canyon descending from highland to the Wadi Arabah below, with four climatic zones and 700 plant species. The Dana Guesthouse on the canyon rim is run by the Royal Society for the Conservation of Nature. Wolves, ibex, and Syrian serin birds. Almost no international visitors.",
      },
      {
        name: "Umm Qais (Ancient Gadara)",
        story: "A Roman city in the far north of Jordan overlooking the Sea of Galilee, the Golan Heights, and Syria simultaneously — the same view the Romans had 2,000 years ago. Black basalt theatre, colonnaded street, and the village of Umm Qais built into the ruins. Completely uncrowded.",
      },
    ],
    cultural_etiquette: [
      "Jordan is an overwhelmingly hospitable culture — accepting tea, coffee, and food offered is expected and appreciated.",
      "Dress conservatively outside Petra's main tourist site: covered shoulders and knees for all genders.",
      "The right hand is used for eating, giving, and greeting — the left is considered unclean.",
      "Bargaining is expected with taxis and souvenir vendors; prices in shops are usually fixed.",
      "Photography of people requires permission — ask before photographing Bedouin women especially.",
    ],
    survival_phrases: [
      { phrase: "Marhaba / As-salamu alaykum", pronunciation: "mar-hah-bah / as-sah-lah-moo ah-lay-koom", meaning: "Hello / Islamic greeting" },
      { phrase: "Shukran", pronunciation: "shoo-kran", meaning: "Thank you" },
      { phrase: "Bikam?", pronunciation: "bee-kam", meaning: "How much?" },
      { phrase: "La, shukran", pronunciation: "lah shoo-kran", meaning: "No, thank you" },
      { phrase: "Wayn il-hammam?", pronunciation: "wain il-ham-mam", meaning: "Where is the bathroom?" },
      { phrase: "Ahlan wa sahlan", pronunciation: "ah-lan wah sah-lan", meaning: "Welcome — said to guests; respond with ahlan bik" },
    ],
    vibe_score: { adventure: 8, relaxation: 4, culture: 10, food: 6 },
    one_paragraph_sensory_description: "Petra smells of dust and warm sandstone and cardamom tea offered by a Bedouin vendor at the base of a 2,000-year-old facade. It sounds like silence, broken by the hoof-beats of horses and the distant sound of the wind channelling through the Siq. The sandstone shifts colour through the day: rose in the morning, amber at noon, violet at dusk. You walk through a canyon carved by ancient hands and emerge in front of a Treasury that appears in a single step, like a sentence with no preamble. Jordan's heat is real and the beauty is real and the hospitality is extraordinary.",
  },

  dubai: {
    country_name: "United Arab Emirates",
    capital: "Abu Dhabi (Dubai is the largest city)",
    best_season: "October–April — desert cool, outdoor dining, all events in season",
    top_5_experiences: [
      {
        title: "Burj Khalifa at Sunrise",
        emoji: "🏙️",
        description: "Take the express lift to Level 124 (452m) or the At the Top Sky at Level 148 as the sun rises over the desert — the city below, the sea on one side, the Empty Quarter extending to the horizon on the other. The world's tallest building at dawn before the heat arrives.",
        local_tip: "Book At the Top tickets online weeks in advance — walk-up prices are nearly double. The 8am slot has sunrise light on the desert side. The lower observation deck (Level 124) has the same view at half the price.",
      },
      {
        title: "Old Dubai and the Gold Souk",
        emoji: "⚜️",
        description: "Cross the Dubai Creek by abra (traditional wooden water taxi) from Bur Dubai to Deira — the old trading quarter, the gold souk's 10 tonnes of displayed gold, the spice souk smelling of frankincense and saffron. The Dubai that existed before the skyscrapers.",
        local_tip: "The abra costs 1 dirham and is the best value in Dubai. Arrive at the gold souk at 10am — it closes for Friday prayers and afternoon break. The spice souk is on the Deira side of the creek.",
      },
      {
        title: "Desert Safari and Camp Dinner",
        emoji: "🐪",
        description: "Drive into the Hatta or Al Marmoom desert for dune bashing in 4WD, sandboarding, a camel ride at sunset, then a Bedouin camp dinner of grilled meats, mezze, and shisha under the stars.",
        local_tip: "Book with Platinum Heritage for the most sustainable and historically accurate experience. The overnight desert camp is meaningfully better than the day return. Avoid the cheapest operators — quality varies enormously.",
      },
      {
        title: "Alserkal Avenue Arts District",
        emoji: "🎨",
        description: "A converted warehouse district in Al Quoz with independent galleries, design studios, a cinema, and the UAE's most interesting restaurants and cafés. The art scene here is genuinely international and the neighbourhood is what Dubai's creative community looks like when left to itself.",
        local_tip: "Open Tuesday–Saturday. The galleries have free entry. The Leila restaurant and the Third Line gallery are both excellent.",
      },
      {
        title: "Dubai Frame at Dusk",
        emoji: "🖼️",
        description: "A 150m picture frame connecting Old Dubai (south) and New Dubai (north) — walk across the glass-floor sky bridge connecting the two towers at 100m and see both the historic city and the modern skyline simultaneously. One building making the entire city legible.",
        local_tip: "Go at 5pm — the golden hour light on both the old and new city is extraordinary. The Frame is less crowded than Burj Khalifa and the view is equally instructive.",
      },
    ],
    must_try_foods: [
      {
        name: "Al Harees",
        description: "Wheat and meat slow-cooked until they collapse into a porridge — one of the world's oldest dishes, unchanged for millennia. Bland-sounding, deeply comforting, tasting of long cooking and simple ingredients. Eaten during Ramadan and at celebrations.",
        where_to_find: "Arabian Tea House in Al Fahidi historic district. Or during Ramadan at any Emirati restaurant.",
      },
      {
        name: "Shawarma from a Hole-in-the-Wall",
        description: "Chicken or lamb shaved from a vertical rotisserie into flatbread with garlic sauce, pickles, and tomato — the UAE's street food. The version in Dubai's older neighbourhoods (Deira, Al Karama) costs a fraction of the mall version and is dramatically better.",
        where_to_find: "Al Karama neighbourhood — dozens of Pakistani and Levantine restaurants serving shawarma for 5–10 dirhams.",
      },
      {
        name: "Luqaimat",
        description: "Small fried dough balls drizzled with date syrup and sesame — Dubai's traditional sweet, eaten at the start of Ramadan iftar meals and available year-round at heritage restaurants.",
        where_to_find: "Arabian Tea House or Local House Restaurant in the Al Fahidi historic district.",
      },
      {
        name: "Mezze Spread at a Lebanese Restaurant",
        description: "Dubai has one of the world's finest Lebanese restaurant scenes — hummus, fattoush, grilled halloumi, kibbeh, and lamb kofta at white tablecloth restaurants staffed by Beirut chefs.",
        where_to_find: "Logma for Emirati food. Zahr el-Laymoun in Jumeirah for Lebanese. Al Fanar in Festival City for a heritage dining experience.",
      },
      {
        name: "Fresh Dates and Arabic Coffee",
        description: "Qahwa (Arabic coffee flavoured with cardamom and saffron) poured from a long-spouted dallah into small handleless cups, served with fresh or stuffed dates. The traditional Emirati welcome. The coffee is light gold, not dark.",
        where_to_find: "Any heritage restaurant or hotel lobby. The Dubai Mall has a Bateel date shop with the finest varieties.",
      },
    ],
    hidden_gems: [
      {
        name: "Al Fahidi Historic District",
        story: "The only surviving part of original Dubai — wind-tower architecture, narrow lanes, courtyard museums, and the Dubai Museum in a 1787 fort. The neighbourhood was scheduled for demolition in the 1970s and saved by a single activist. Walking through it and then looking up at the Burj Khalifa 3km away is the definitive Dubai experience.",
      },
      {
        name: "Hatta Mountain Oasis",
        story: "A heritage village and mountain resort 90 minutes east of Dubai in the Hajar Mountains — kayaking on a turquoise reservoir, heritage cottages at the Hatta Fort Hotel, a mountain bike trail network, and a historic village of stone houses built into the hillside. Completely different from coastal Dubai.",
      },
      {
        name: "Fish Market at Deira Fish Souk",
        story: "Dubai's working wholesale fish market at the Deira waterfront — open from 5am, the largest fish market in the UAE, where the dhow catches arrive from the Gulf and Indian Ocean. Buy a fish, take it to a restaurant next door to be cooked. The most honest transaction in Dubai.",
      },
    ],
    cultural_etiquette: [
      "UAE is a Muslim country — dress modestly outside hotels and tourist areas. Swimwear is for beaches and pools only.",
      "Public displays of affection are illegal. Hold hands if married; kissing in public can result in a fine.",
      "Ramadan significantly changes public life — eating, drinking, and smoking in public during daylight hours is illegal.",
      "Friday is the Islamic day of rest — government offices and many businesses closed; malls open late afternoon.",
      "Photography of government buildings, palaces, military sites, and people without permission is restricted.",
    ],
    survival_phrases: [
      { phrase: "As-salamu alaykum", pronunciation: "as-sah-lah-moo ah-lay-koom", meaning: "Peace be upon you — standard greeting" },
      { phrase: "Shukran", pronunciation: "shoo-kran", meaning: "Thank you" },
      { phrase: "Bikam?", pronunciation: "bee-kam", meaning: "How much?" },
      { phrase: "Wayn…?", pronunciation: "wain", meaning: "Where is…?" },
      { phrase: "Afwan", pronunciation: "af-wan", meaning: "You're welcome / Excuse me" },
      { phrase: "Yalla", pronunciation: "yah-lah", meaning: "Let's go / Come on — used constantly" },
    ],
    vibe_score: { adventure: 7, relaxation: 8, culture: 7, food: 8 },
    one_paragraph_sensory_description: "Dubai smells of frankincense from a gold souk doorway and air conditioning from every door and the sea from the Deira waterfront and oud perfume in a hotel lobby. It sounds like the call to prayer at dawn when the city is briefly still, and the construction that resumes at 6am, and the multilingual conversation of 200 nationalities sharing a city. The light here is brutal and transformative — bleaching everything at noon, turning the glass towers golden at dusk. You cross the creek by abra for 1 dirham and arrive in a world that predates everything around it. Dubai is the future and a 1,000-year-old trading post simultaneously, and it has decided not to choose between them.",
  },

  "buenos-aires": {
    country_name: "Argentina",
    capital: "Buenos Aires",
    best_season: "September–November or March–May — spring and autumn, perfect for eating outdoors",
    top_5_experiences: [
      {
        title: "Tango at a San Telmo Milonga",
        emoji: "💃",
        description: "Watch — then attempt — tango at a real milonga in San Telmo. Not a tourist show but an evening where Buenos Aires residents dance in close embrace, communicating through pressure and weight. The music is bandoneon-driven, the atmosphere serious and sensual, the skill of the dancers extraordinary.",
        local_tip: "La Catedral on Sarmiento has a lesson at 9pm followed by social dancing at midnight. El Beso in Almagro is more traditional. Dress smartly — this is Buenos Aires.",
      },
      {
        title: "Sunday Asado",
        emoji: "🥩",
        description: "The Argentine asado is not a barbecue — it is a ritual. The asador lights the fire two hours before eating, manages the coals with obsessive attention, and serves the cuts in sequence over three hours. You eat slowly, with wine, in a garden. It is the best meal Argentina offers.",
        local_tip: "Don Julio in Palermo for the serious restaurant experience. La Brigada in San Telmo for the old-school version. But if anyone invites you to a family asado, accept immediately.",
      },
      {
        title: "Recoleta Cemetery",
        emoji: "🏛️",
        description: "A city of mausoleums in the Recoleta neighbourhood — the resting place of Argentina's presidents, generals, and Eva Perón. The architecture ranges from neoclassical to art nouveau to baroque, the scale is that of a small town, and the cats that live inside are entirely indifferent.",
        local_tip: "Entry is free. Take the free guided tour that departs from the entrance on weekends at 11am. Evita's tomb (Duarte family vault) has fresh flowers placed by visitors daily.",
      },
      {
        title: "Palermo Soho Neighbourhood",
        emoji: "🌳",
        description: "Buenos Aires' most liveable neighbourhood — tree-lined streets of sycamores, independent restaurants, wine bars, design shops, and parks. Walk from the MALBA contemporary art museum through the Japanese Gardens to the weekend Palermo market.",
        local_tip: "El Federal in San Telmo for traditional Argentine food. The MALBA has a superb Latin American art collection and a good café.",
      },
      {
        title: "Tigre Delta Day Trip",
        emoji: "🚤",
        description: "Take the train 35km north of Buenos Aires to Tigre, then hire a wooden launch to explore the Paraná Delta — a maze of rivers, rowing clubs, weekend houses on stilts, and rowing regattas. The city disappears completely.",
        local_tip: "Trains run every 30 minutes from Retiro station (about 1 hour). Hire a private lancha (launch) from the Puerto de Frutos market for 2 hours — cheaper than tourist boats.",
      },
    ],
    must_try_foods: [
      {
        name: "Asado",
        description: "Grass-fed beef over wood coals — the cuts: vacío (flank), tira de asado (short ribs), picanha (rump cap). The Argentine relationship with beef is philosophical. The flavour of Pampas-raised cattle has no equivalent.",
        where_to_find: "Don Julio in Palermo (book weeks in advance). Or accept any Sunday invitation.",
      },
      {
        name: "Empanadas Tucumanas",
        description: "Hand-crimped pastry pockets filled with spiced beef, hard-boiled egg, and olive — the Tucumán northern version is the most revered. Each region's version is taken seriously. Eaten as a starter before asado or as street food.",
        where_to_find: "El Sanjuanino in Palermo. Or the empanada vendors near Retiro bus station for the authentic cheap version.",
      },
      {
        name: "Dulce de Leche on Everything",
        description: "Sweetened condensed milk slow-cooked until caramelised — spread on toast, medialunas, ice cream, alfajores. Argentina's national flavouring, consumed at a per-capita rate that is difficult to comprehend.",
        where_to_find: "Everywhere, always. La Martina brand from any supermarket. Eat it from the jar with a spoon — Argentines will approve.",
      },
      {
        name: "Medialunas",
        description: "Argentine croissants — smaller, sweeter, and brushed with a honey glaze. Eaten at breakfast with a cortado coffee. Not as flaky as the French version; more brioche in character. The Buenos Aires breakfast.",
        where_to_find: "Any confitería. La Biela in Recoleta for the classic setting. El Gato Negro on Corrientes for the most traditional version.",
      },
      {
        name: "Mendoza Malbec",
        description: "Argentine Malbec grown at altitude in Mendoza — dark fruit, violets, fine tannins. The high-altitude UV produces thicker grape skins and more complex phenolics. The great wine stays in Argentina.",
        where_to_find: "Any wine bar in Palermo. Vico Vino on Thames Street. Or take the overnight bus to Mendoza.",
      },
    ],
    hidden_gems: [
      {
        name: "El Ateneo Grand Splendid Bookshop",
        story: "A 1919 theatre converted into a bookshop — the stage is now a café, the theatre boxes are reading rooms, the ceiling frescoes are intact, and the whole space smells of paper. National Geographic named it the world's most beautiful bookshop. It is.",
      },
      {
        name: "San Telmo Sunday Market",
        story: "The Plaza Dorrego market in San Telmo on Sundays — antiques, tango performances in the square, street food, and the surrounding neighbourhood of 19th-century buildings. The market extends through the surrounding streets as the day goes on.",
      },
      {
        name: "Iberá Wetlands",
        story: "A 13,000 km² wetland in northeastern Argentina accessible by small plane from Buenos Aires — marsh deer, capybaras, giant anteaters, and rewilded jaguars in a landscape that looks like the Pantanal without the crowds. The Esteros del Iberá is Argentina's most biodiverse ecosystem.",
      },
    ],
    cultural_etiquette: [
      "Porteños greet with one kiss on the right cheek — with strangers at first introduction, with friends, with everyone.",
      "Dinner starts at 9pm minimum; 10–11pm is normal on weekends. Arriving at 8pm is considered very early.",
      "Mate (bitter herbal drink) has strict preparation rituals — never add sugar or change anything about the preparation without being invited to.",
      "Argentines engage intensely with culture, football, and politics — match their intensity or disengage entirely. There is no middle ground.",
      "Tip 10–15% in restaurants — service workers depend on it.",
    ],
    survival_phrases: [
      { phrase: "Hola / Buen día", pronunciation: "oh-lah / bwen dee-ah", meaning: "Hello / Good day" },
      { phrase: "Che", pronunciation: "cheh", meaning: "Hey / Mate — Argentine universal address" },
      { phrase: "¿Cuánto sale?", pronunciation: "kwan-toh sah-leh", meaning: "How much is it? (Argentine phrasing)" },
      { phrase: "Bárbaro", pronunciation: "bar-bah-roh", meaning: "Brilliant / Fantastic" },
      { phrase: "La cuenta, por favor", pronunciation: "lah kwen-tah por fah-vor", meaning: "The bill, please" },
      { phrase: "¡Salud!", pronunciation: "sah-lood", meaning: "Cheers!" },
    ],
    vibe_score: { adventure: 6, relaxation: 6, culture: 9, food: 9 },
    one_paragraph_sensory_description: "Buenos Aires smells of grilling meat and diesel and coffee and the leather of a tango shoe. It sounds like a city that believes urgently in itself: fast speech, strong opinions, football from a bar, a bus accelerating through a red light at 2am. The sycamore trees on the Palermo streets turn gold in autumn. The steak arrives and is everything they said it would be. The Malbec is cheap and serious. The people are beautiful in the way of people who know they live somewhere extraordinary. Argentina is broke and magnificent and infuriating and impossible not to love.",
  },

  havana: {
    country_name: "Cuba",
    capital: "Havana",
    best_season: "November–April — dry season, manageable humidity, festival season",
    top_5_experiences: [
      {
        title: "Malecón at Sunset",
        emoji: "🌅",
        description: "Walk the 8km Malecón seawall as the sun sets over the Straits of Florida — Havanans sitting on the wall, fishing, drinking rum from the bottle, playing guitar. The ocean crashes over the wall in storms. At dusk, the city behind glows with the particular light of a place that has been beautiful for 500 years.",
        local_tip: "The Malecón is free and belongs to everyone — join the locals on the wall at 6pm. Buy a bottle of Havana Club from a shop and drink it there. This is Havana at its most itself.",
      },
      {
        title: "Classic Car Tour of Old Havana",
        emoji: "🚗",
        description: "Hire a 1950s Chevrolet, Buick, or Cadillac — still running on engines rebuilt by ingenuity — and tour the UNESCO-listed Old Havana at golden hour. The cars are real; the drivers are knowledgeable; the city looks exactly as extraordinary as you hoped.",
        local_tip: "Negotiate a price per hour directly with drivers at Parque Central — around $35–50 for a convertible. Avoid agencies and book directly. Ask the driver to take you through Vedado as well as Old Havana.",
      },
      {
        title: "Live Salsa at Casa de la Música",
        emoji: "🎵",
        description: "Attend a live son, salsa, or timba performance at the Casa de la Música in Centro Habana — the original, not the tourist version in Miramar. The Cuban musicians play for three hours without stopping. The dancing begins immediately.",
        local_tip: "The Centro Habana location (Galiano Street) is less touristy than the Miramar venue. Shows start at 10pm and run until 2am. Dress to dance.",
      },
      {
        title: "Bodeguita del Medio and Floridita",
        emoji: "🍹",
        description: "Ernest Hemingway's two Havana bars — La Bodeguita del Medio for mojitos (he drank 7 a session at the bar), El Floridita for daiquiris (his favourite was the Papa Doble — double rum, no sugar). Both are genuinely historic; both are now tourist attractions that work.",
        local_tip: "Go to both but don't stay — the drinks are expensive by Cuban standards. The real Havana bar experience is any neighbourhood bar where Cubans drink, not tourists.",
      },
      {
        title: "Fusterlandia",
        emoji: "🎨",
        description: "José Fuster's neighbourhood — a single artist who spent 30 years tiling his house in the Jaimanitas neighbourhood in Picasso-influenced mosaic, then his neighbours' houses, then the entire street. The entire neighbourhood is now a public artwork of extraordinary colour.",
        local_tip: "Take a taxi to Jaimanitas (15 minutes from Miramar). Fuster himself sometimes meets visitors. Entry to his studio is free; tips appreciated.",
      },
    ],
    must_try_foods: [
      {
        name: "Ropa Vieja",
        description: "Shredded slow-cooked beef in tomato and pepper sauce — the name means 'old clothes' from the appearance of the torn meat. Cuba's national dish. Served with black beans, white rice, fried plantain, and yuca. The combination is the Cuban plate.",
        where_to_find: "La Guarida (the finest paladar in Havana, in a crumbling mansion). Or any state restaurant — this dish is consistent.",
      },
      {
        name: "Mojito",
        description: "White rum, fresh lime juice, sugar, fresh spearmint, and sparkling water over ice — invented in Havana in the 1860s, still best here where the mint is abundant and the rum is made down the road.",
        where_to_find: "La Bodeguita del Medio for the historic version. Or any street bar for the honest cheap version.",
      },
      {
        name: "Tostones",
        description: "Twice-fried green plantain — the plantain sliced, fried once, flattened with a tostonera press, then fried again until golden and crispy. Eaten with garlic mojo sauce. Present at every Cuban meal in some form.",
        where_to_find: "Everywhere. Any paladar (private restaurant) includes them as a side dish.",
      },
      {
        name: "Cuban Sandwich",
        description: "Roast pork, ham, Swiss cheese, pickles, and mustard pressed in a Cuban bread roll — invented in Tampa and Key West by Cuban emigres, but eaten in Cuba as a street food. The bread matters: Cuban bread has a crisp crust from a palm frond placed on top during baking.",
        where_to_find: "Street food vendors in Old Havana. Any peso café (priced in Cuban pesos, not CUC).",
      },
      {
        name: "Daiquiri at El Floridita",
        description: "Rum, lime juice, and sugar blended with ice until smooth — Hemingway drank his without sugar (double rum, half lime, zero sugar). The bar claims Constantino Ribalaigua Vert perfected the drink here in the 1920s.",
        where_to_find: "El Floridita, corner of Obispo and Monserrate, Old Havana. The bar counter runs the length of one wall.",
      },
    ],
    hidden_gems: [
      {
        name: "Callejón de Hamel",
        story: "An alley in Centro Habana that artist Salvador González Escalona covered in Afro-Cuban murals, sculptures, and paintings — and which hosts a rumba performance every Sunday at noon. The rumba is genuine religious ceremony as much as performance. No tourists should be surprised by this.",
      },
      {
        name: "Necrópolis Cristóbal Colón",
        story: "Havana's city of the dead — 800,000 people buried across 57 hectares of neoclassical marble and granite mausoleums. The tombs of Cuban revolutionary heroes, early 20th-century wealthy families, and ordinary Havanans buried in remarkable structures. Free to wander. Cats, again.",
      },
      {
        name: "Viñales Valley",
        story: "Three hours west of Havana — a UNESCO valley of extraordinary limestone formations (mogotes) rising from tobacco fields, where farmers still cure tobacco in wooden bohíos exactly as they have for centuries. Ride a horse between farms. Sleep at a casa particular (family homestay). Cuba's most beautiful landscape.",
      },
    ],
    cultural_etiquette: [
      "Cubans are extraordinarily warm and hospitable — accept invitations to homes, share meals, participate in conversation.",
      "Political conversation is complex — many Cubans hold nuanced views on the revolution. Listen more than you speak.",
      "Tip in CUC or USD — service workers have low state wages and tips are essential income.",
      "Paladares (private restaurants) are generally better than state restaurants and more expensive — both are worth trying.",
      "Internet access is limited and slow — a Cuban SIM for data, or WiFi in hotel lobbies. Disconnect and be present; this is not a disadvantage.",
    ],
    survival_phrases: [
      { phrase: "Hola / Buenos días", pronunciation: "oh-lah / bweh-nos dee-as", meaning: "Hello / Good morning" },
      { phrase: "¿Qué bola?", pronunciation: "keh boh-lah", meaning: "What's up? — Cuban greeting" },
      { phrase: "¿Cuánto cuesta?", pronunciation: "kwan-toh kwes-tah", meaning: "How much does it cost?" },
      { phrase: "La cuenta, por favor", pronunciation: "lah kwen-tah por fah-vor", meaning: "The bill, please" },
      { phrase: "Asere", pronunciation: "ah-seh-reh", meaning: "Friend / Buddy — Cuban slang" },
      { phrase: "¡Salud!", pronunciation: "sah-lood", meaning: "Cheers!" },
    ],
    vibe_score: { adventure: 6, relaxation: 6, culture: 10, food: 7 },
    one_paragraph_sensory_description: "Havana smells of rum and tobacco and diesel from a 1952 Buick and the salt of the Malecón and something floral from a courtyard behind a colonial door that you can't open. It sounds like salsa at all hours — from a radio, from a bar, from a window, from the street itself. The city is crumbling and magnificent simultaneously: the plaster falling from a rococo facade onto a perfectly maintained 1957 Chevrolet. You drink a mojito at La Bodeguita del Medio at 4pm and understand why Hemingway stayed for years. Havana is suspended in a particular moment and entirely alive within it.",
  },

  "new-york": {
    country_name: "United States",
    capital: "Washington D.C. (New York is the cultural capital)",
    best_season: "April–June or September–November — mild, vibrant, all five boroughs operational",
    top_5_experiences: [
      {
        title: "Manhattan from the Brooklyn Bridge",
        emoji: "🌉",
        description: "Walk the Brooklyn Bridge at dawn from the Brooklyn side — the Manhattan skyline emerging from morning mist, the East River below, the cables in geometric convergence above. One of the great urban walks on earth, takes 45 minutes, and is entirely free.",
        local_tip: "Start at the High Street/Brooklyn Bridge station at 6am when the pedestrian path is empty. Walk to Manhattan and turn immediately left through the Financial District to the Staten Island Ferry for a free view of the Statue of Liberty.",
      },
      {
        title: "The Metropolitan Museum",
        emoji: "🏛️",
        description: "The Met occupies four blocks of Fifth Avenue and contains 5,000 years of human art — Egyptian temples, European paintings, Islamic textiles, armour from five continents, and the rooftop garden with views over Central Park. One visit is a selection from an inexhaustible collection.",
        local_tip: "Pay what you wish (they suggest $30 but any amount is accepted). Go on a weekday evening — open late on Fridays. The Islamic Art galleries and the Arms and Armour collection are almost always uncrowded.",
      },
      {
        title: "Smorgasburg Brooklyn Food Market",
        emoji: "🌮",
        description: "A weekly outdoor food market in Williamsburg and Prospect Park — 100 vendors selling the most ambitious street food in the US. The Ramen Burger was invented here. The fish tacos, the açaí bowls, the lobster rolls. New York's food diversity in one open-air space.",
        local_tip: "Saturdays in Williamsburg (spring–fall), Sundays in Prospect Park. Arrive at 11am when it opens — by 1pm the best items are sold out. Follow Instagram accounts of your favourite vendors to track weekly specials.",
      },
      {
        title: "High Line and Chelsea Galleries",
        emoji: "🌿",
        description: "Walk the 2.3km elevated park built on a disused 1930s freight railway — native planting, public art, and views of the Hudson River and the Meatpacking District below. Descend at 23rd Street and spend the afternoon in Chelsea's art galleries.",
        local_tip: "The galleries in Chelsea are free and open Tuesday–Saturday. The David Zwirner and Pace galleries have the most significant shows. The High Line is crowded at weekends — go on a Tuesday morning.",
      },
      {
        title: "Jazz in the Village Vanguard",
        emoji: "🎷",
        description: "The Village Vanguard in Greenwich Village has been presenting jazz continuously since 1935 — Miles Davis, John Coltrane, and Bill Evans all recorded live albums here. The room holds 123 people, the acoustics are perfect, and the musicians treat every set as a recording.",
        local_tip: "No reservations — show up 45 minutes before the set starts. Two shows nightly (8pm and 10pm). Cover charge plus a mandatory drink minimum. Monday nights are the Village Vanguard Orchestra.",
      },
    ],
    must_try_foods: [
      {
        name: "New York Slice",
        description: "A single large triangle of pizza sold by the slice from a counter — thin crust, crispy underneath, floppy enough to fold lengthwise for eating while walking. Nothing in Italy or Naples tastes like a New York slice. It is a distinct food category.",
        where_to_find: "Di Fara in Midwood, Brooklyn — the gold standard, worth the wait. Prince Street Pizza for the pepperoni squares. Joe's Pizza in the West Village for the reliable classic.",
      },
      {
        name: "Bagel with Lox and Cream Cheese",
        description: "A hand-rolled, boiled-then-baked New York bagel (denser, chewier than any other bagel) split and spread with cream cheese, then layered with smoked salmon, red onion, capers, and tomato. The definitive New York breakfast.",
        where_to_find: "Russ & Daughters on Houston Street — the original appetising shop, open since 1914. Absolute Bagels on the Upper West Side for the bagel itself.",
      },
      {
        name: "Pastrami on Rye at Katz's",
        description: "Navel beef cured in spices, smoked, then steamed until tender — piled high on rye bread with yellow mustard. Katz's Delicatessen has served it since 1888. The pastrami is sliced to order and the portion is larger than your head.",
        where_to_find: "Katz's Delicatessen, 205 E Houston Street, Lower East Side. The iconic 'I'll have what she's having' scene from When Harry Met Sally was filmed at table 11.",
      },
      {
        name: "Chopped Cheese from a Bodega",
        description: "Ground beef chopped with onions and peppers on a griddle, melted with American cheese, placed in a hero roll with lettuce and tomatoes — a Harlem bodega invention that is one of New York's greatest unsung sandwiches.",
        where_to_find: "Blue Sky Deli at 116th Street in Harlem — the original. Any Harlem or Bronx bodega. Cost: under $6.",
      },
      {
        name: "Oysters at Grand Central",
        description: "Grand Central Oyster Bar has been in the lower level of Grand Central Terminal since 1913 — pan roasts, chowders, and 30 varieties of oyster from the Atlantic and Pacific coasts. One of New York's great dining experiences, hiding in a commuter hub.",
        where_to_find: "Grand Central Terminal, lower level. Open Monday–Saturday. The counter seats are more fun than the tables.",
      },
    ],
    hidden_gems: [
      {
        name: "The Cloisters",
        story: "A branch of the Metropolitan Museum in Fort Tryon Park at the northern tip of Manhattan — a reconstructed medieval monastery housing the finest collection of medieval European art in the US, including the Unicorn Tapestries. The park around it has views of the Hudson River and the Palisades of New Jersey.",
      },
      {
        name: "Flushing, Queens",
        story: "The largest Chinatown in the US and one of the most diverse neighbourhoods in the world — Sichuanese, Cantonese, Korean, Taiwanese, and Fujianese food in underground malls and restaurants on every block. The food in Flushing is better than in Manhattan Chinatown and costs a fraction of the price.",
      },
      {
        name: "Governors Island",
        story: "A 172-acre island in New York Harbour, reached by ferry from Lower Manhattan, closed to the public until 2003. Victorian military buildings, hammock groves, a miniature golf course designed by artists, and a view of the Manhattan skyline from the water that tourists almost never see.",
      },
    ],
    cultural_etiquette: [
      "New Yorkers walk fast — keep to the right on sidewalks, don't stop suddenly in the middle of the pavement, and don't block the subway doors.",
      "Tipping is non-negotiable: 18–20% at restaurants, $1–2 per drink at bars, $1–2 per bag for bellhops.",
      "The subway is 24 hours and safe — use it. Get an unlimited MetroCard for 7 days if staying a week.",
      "New Yorkers are not unfriendly — they are efficient. Ask for directions and they will give them specifically and quickly.",
      "Volume is normal in New York — conversations on the street, in restaurants, on the subway are at a higher decibel level than most cities. This is not conflict.",
    ],
    survival_phrases: [
      { phrase: "How ya doin'?", pronunciation: "how yah DOO-in", meaning: "How are you? — rhetorical; answer is 'Good, you?'" },
      { phrase: "To go", pronunciation: "tuh GOH", meaning: "Takeaway — add to any food order" },
      { phrase: "Regular coffee", pronunciation: "REG-yuh-ler KAW-fee", meaning: "Coffee with milk and sugar in New York diner language" },
      { phrase: "The L/A/C/E train", pronunciation: "the EL / AY / SEE / EE", meaning: "Subway lines — learn the map, it's the only way" },
      { phrase: "Bodega", pronunciation: "boh-DAY-gah", meaning: "Corner shop / convenience store — open 24 hours, sells everything" },
      { phrase: "Fuggedaboutit", pronunciation: "fuh-GED-ah-bou-dit", meaning: "Forget about it — means many things depending on emphasis" },
    ],
    vibe_score: { adventure: 7, relaxation: 4, culture: 9, food: 10 },
    one_paragraph_sensory_description: "New York smells of hot garbage in August and roasting nuts from a cart in October and coffee and exhaust and the particular underground smell of a subway platform that is specific to this city and no other. It sounds like the city never stopping — horns, sirens, construction, seven languages on one block, the screech of an express train not stopping at your station. The light on the Manhattan skyline from the Brooklyn Bridge in the morning is genuinely beautiful in a way that makes you understand why people spend their whole lives here. You eat a bagel on a stoop and a slice of pizza on the street and a chopped cheese from a bodega and spend $30 and have eaten better than in most restaurants that cost ten times that. New York works because eight million people have agreed to make it work, daily, impossibly, and it does.",
  },
};


