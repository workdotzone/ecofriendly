import type { FaqItem, ServiceSection } from "@/lib/content/types";

/**
 * Hand-written content for priority area pages, keyed by area slug (as in /pest-control-<slug>).
 * It replaces the shared template text on that page, so each page here is genuinely about its area.
 * Topics come from real Search Console queries (East/West searches, "price list", "bed bug … chembur").
 * Only write what is true: describe the area and how treatment is done. Never invent jobs, prices or reviews.
 */
export type AreaContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  quickAnswer: string;
  intro: string[];
  localHeading: string;
  localParagraphs: string[];
  signsHeading: string;
  signs: string[];
  sections: ServiceSection[];
  preventionHeading: string;
  prevention: string[];
  costHeading: string;
  cost: string[];
  /** Shown before the general FAQs. */
  faqs: FaqItem[];
};

export const AREA_CONTENT: Record<string, AreaContent> = {
  nalasopara: {
    metaTitle: "Pest Control in Nalasopara East & West | Free Inspection",
    metaDescription: "Pest control in Nalasopara East and West for flats, chawls, shops and societies. Cockroach, termite, rat and bed bug treatment with a written quote.",
    h1: "Pest Control in Nalasopara East & West",
    quickAnswer: "Eco-Friendly Pests treats homes, shops and housing societies in both Nalasopara East and Nalasopara West. A technician inspects first and gives you a fixed written quote. A general treatment for cockroaches, ants and spiders takes about 45–90 minutes in a 1–3 BHK flat.",
    intro: [
      "Nalasopara is really two different places for pest control. The East side is tightly packed, with chawls, low-rise buildings and shops sharing walls and drains. The West side opens out towards Sopara village and the coast, with more ground-floor homes, trees and open plots. The pests are similar, but they get in differently, so we plan the two sides differently.",
      "Tell us your building type, floor and which side of the station you are on when you book. It helps the technician arrive with the right products.",
    ],
    localHeading: "What drives pest problems in Nalasopara",
    localParagraphs: [
      "**Waterlogging** is the biggest factor. Low-lying parts of Nalasopara, including the area around the railway line, are known for flooding in heavy monsoon rain. Rising water pushes rats and cockroaches out of drains and into ground-floor rooms, shops and meter boxes, and the puddles left behind give mosquitoes somewhere to breed.",
      "**Shared construction** is the second. In chawls and older buildings, one drain line or wall gap can connect several homes. Treating a single room helps, but cockroaches and bed bugs can walk back in from next door.",
    ],
    signsHeading: "When to call us in Nalasopara",
    signs: [
      "Rats or fresh droppings in the first weeks of the monsoon, especially on the ground floor",
      "Cockroaches coming up through the bathroom or mori drain at night",
      "Mud lines on walls or door frames after the rains, a sign of termites",
      "Itchy bites in a row and dark spots on the mattress or cot joints",
    ],
    sections: [
      {
        heading: "Pest control in Nalasopara East: chawls, flats and shops",
        body: "In closely built homes, the job is to cut off the routes between rooms as well as treat the room you use.\n\n- **Cockroaches:** gel bait goes in hinges, platform gaps and behind the fridge, and the drain openings are treated. Gel has no smell, so a one-room home doesn’t have to be emptied. See [cockroach control](/services/cockroach-control).\n- **Bed bugs:** cots, mattresses, wall cracks and plug points are treated over planned visits, because eggs can survive a single round. If next door has them too, treat both homes together. See [bed bug treatment](/services/bed-bugs-control).\n- **Shops and food stalls:** ask for a visit before opening or after closing, with [rodent bait stations](/services/rodent-control) placed away from stock.",
      },
      {
        heading: "Pest control in Nalasopara West: ground-floor homes and open plots",
        body: "Homes near Sopara village and the greener western side have more contact with soil, which changes the priorities.\n\n- **Termites:** they travel from soil into door frames and wall units. We drill, fill and seal along the affected wall rather than only spraying the surface. See [termite control](/services/termite-control).\n- **Mosquitoes:** wells, open tanks, coconut shells and construction pits need checking, not just the bedroom. See [mosquito control](/services/mosquito-control).\n- **Ants and spiders:** a residual spray at door sills, window edges and outside walls keeps them from settling indoors.",
      },
      {
        heading: "When should you book before the monsoon?",
        body: "Late May or early June. Bait stations, drain treatment and sealed gaps work best when they are in place **before** the first flooding. If water has already entered your home, let the floor dry first, throw away wet cardboard, then book. Residual spray doesn’t hold well on a wet surface.",
      },
    ],
    preventionHeading: "Simple steps for Nalasopara homes",
    prevention: [
      "Fit a fine mesh or a one-way cover on bathroom and mori drains.",
      "Store grain and clothes off the floor before June.",
      "Cover water drums tightly and scrub the inside every week.",
      "Ask your society to clear the compound drain before the rains.",
    ],
    costHeading: "Pest control price in Nalasopara",
    cost: [
      "The price depends on the pest, the size of your home or shop, and how far the problem has spread. A gel treatment for a 1 RK is a much smaller job than termite drilling in a ground-floor house, so one rate can’t cover both. The inspection is free and the quote is given in writing before work starts.",
      "If several homes in the same chawl or wing want treatment together, mention it when you call so we can quote for them as one job.",
    ],
    faqs: [
      { question: "Do you cover both Nalasopara East and Nalasopara West?", answer: "Yes. We take bookings on both sides of the station, for homes, shops and housing societies. Mention your side and nearest landmark when you book." },
      { question: "Rats entered my house after flooding in Nalasopara. What should I do?", answer: "Don’t handle droppings or dead rats with bare hands. Throw away food the water or rats have touched, keep children away, and book rodent control. We place bait stations or traps and show you which gaps to seal so they don’t return." },
      { question: "Can you treat one room in a chawl, or does the whole chawl need it?", answer: "We can treat one room, and gel bait works well for that. For bed bugs or heavy cockroach activity, treating the neighbouring rooms on the same day gives a longer-lasting result." },
    ],
  },

  vasai: {
    metaTitle: "Pest Control in Vasai West & East | Free Inspection",
    metaDescription: "Pest control in Vasai West and East for flats, bungalows, shops and factories. See what decides the price, then get a free inspection and written quote.",
    h1: "Pest Control in Vasai West & East",
    quickAnswer: "Eco-Friendly Pests provides pest control across Vasai West and Vasai East, for flats, bungalows, shops and industrial units. The inspection is free and the price is fixed in writing before work starts. Termites, rodents, mosquitoes, cockroaches and bed bugs are each treated with their own method.",
    intro: [
      "Vasai has an unusual mix of buildings. The West has old family houses, wadis and bungalows towards the fort, beside newer apartment blocks. The East has large housing complexes and industrial estates. A spray that suits a second-floor flat does little for a tiled-roof house with wooden beams.",
      "So we start with the building, not the product: what it is made of, how close it sits to soil and water, and where the pests are coming from.",
    ],
    localHeading: "Why Vasai homes need a different plan",
    localParagraphs: [
      "Vasai has wells, ponds, salt pans and creeks on one side and the Tungareshwar hills on the other. Standing water supports mosquitoes, while gardens and farm plots bring ants, termites and rats right up to the walls. Parts of the town also flood in heavy rain, which drives rodents indoors.",
      "In older houses, the timber needs the most attention. Roof beams, door frames and antique furniture can be attacked by both termites and wood borers, and the two need different treatment.",
    ],
    signsHeading: "Warning signs in Vasai houses and flats",
    signs: [
      "Fine powder under old furniture or beams, which points to wood borers",
      "Thin mud tubes climbing from the plinth or garden wall, which point to termites",
      "Scratching above a false ceiling or under roof tiles at night",
      "More mosquitoes indoors at dusk when there is a well or pond nearby",
    ],
    sections: [
      {
        heading: "Pest control in Vasai West: bungalows, old houses and apartments",
        body: "**Is it termites or wood borers?** Look at the damage. Termites leave mud and hollow, layered wood. Borers leave small round holes and powder like fine flour.\n\n- **Termites** are stopped in the soil and walls, with drilling and injection around the affected area. See [termite control](/services/termite-control).\n- **Wood borers** are treated inside the timber, by injecting the holes and treating the surface. See [wood borer control](/services/wood-borer-control).\n- **Apartments** around the station and Ambadi Road more often need cockroach gel, ant treatment and drain work, which a [general pest control](/services/general-pest-control) plan covers.",
      },
      {
        heading: "Pest control in Vasai East: complexes, factories and warehouses",
        body: "The industrial belt around Waliv, Sativali and Gokhivare has different needs from a home. Goods move in and out all day, shutters stay open, and one nest behind a pallet can damage stock.\n\n- **Rodents:** bait stations along outer walls and traps indoors, checked on a schedule. See [rodent control](/services/rodent-control).\n- **Records:** you get a service report after the visit, which helps if a customer or auditor asks for pest control records.\n- **Timing:** tell us your shift hours so the visit can be planned around them. See [commercial pest control](/services/commercial-pest-control).\n\nIn residential complexes, the garbage room, pump room and ducts matter as much as the flats, so a society plan should include them.",
      },
      {
        heading: "How do you reduce mosquitoes near a well or pond?",
        body: "Spraying the house alone won’t do it, because new mosquitoes keep hatching. Start with the water: cover the well with a tight mesh, empty anything that holds rain, and keep garden drains flowing. Treatment then targets resting places such as dark corners, the backs of curtains and shaded outer walls. For water you can’t drain, ask the technician which larva control is suitable. See [mosquito control](/services/mosquito-control).",
      },
    ],
    preventionHeading: "Keeping pests out of a Vasai home",
    prevention: [
      "Keep firewood, coconut husk and timber away from the house wall.",
      "Cover wells and overhead tanks with fine mesh.",
      "Have old beams and furniture checked once a year.",
      "Trim branches that touch the roof, as rats use them to climb in.",
    ],
    costHeading: "Pest control price list for Vasai West and East",
    cost: [
      "Many people ask for a price list, but a single rate would mislead you. These are the things that set your quote:",
      "- **Cockroach and general pest control:** number of rooms, and one visit or a yearly contract.\n- **Termites:** the length of wall or number of points to be drilled.\n- **Wood borers:** the number of furniture pieces or beams.\n- **Bed bugs:** the number of rooms and visits.\n- **Factories and warehouses:** floor area and how often you need service.",
      "Call or WhatsApp us with your flat size and the pest to get started. The exact amount is confirmed in writing after the free inspection.",
    ],
    faqs: [
      { question: "What is the price of pest control in Vasai West?", answer: "It depends on the pest, the size of the property and the number of visits. Call or WhatsApp us with your flat size and the pest; the price is fixed in writing after a free inspection, before any work starts." },
      { question: "Do you serve Vasai East industrial areas?", answer: "Yes. We take bookings from factories, warehouses and offices in Vasai East, as a one-time treatment or a scheduled contract with service reports." },
      { question: "Can old wooden beams in a Vasai house be saved from borers?", answer: "Often, yes, if the beam is still sound. The holes are injected and the surface treated. If a beam sounds hollow or sags, have a carpenter or engineer check it first, because treatment can’t restore its strength." },
    ],
  },

  dombivli: {
    metaTitle: "Pest Control in Dombivli East & West | Free Inspection",
    metaDescription: "Pest control in Dombivli East, West and Palava. Odourless cockroach gel, termite, bed bug and rat treatment, with a free inspection and a fixed written quote.",
    h1: "Pest Control in Dombivli East & West",
    quickAnswer: "Eco-Friendly Pests offers pest control in Dombivli East, Dombivli West, Thakurli and the Palava side. Most flats need odourless gel for cockroaches plus a targeted spray for ants and spiders, which takes about 45–90 minutes. The inspection is free and the quote is fixed in writing.",
    intro: [
      "Dombivli has grown in layers. There are older low-rise buildings around the station, the MIDC belt and its residential zone in the East, homes closer to Ulhas creek in the West, and tall new townships along the Kalyan–Shil road. Each has its own weak points.",
      "Below is what usually matters on each side of town, so you can tell what your home needs before you call.",
    ],
    localHeading: "How Dombivli’s buildings affect pests",
    localParagraphs: [
      "Near the station, buildings stand close together with shops at street level and homes above. Food waste and old drain lines feed cockroaches and rats downstairs, and they climb through pipes and ducts to the flats. That is why a spotless third-floor kitchen can still have cockroaches.",
      "Older buildings across the town are also being redeveloped. When one is pulled down, its rats and cockroaches move next door, so nearby societies should check their drains, meter rooms and compound walls at that time.",
    ],
    signsHeading: "Do you need pest control? Check for these",
    signs: [
      "Small brown cockroaches near the gas stove or inside the mixer and microwave",
      "Gnawed wires or droppings in the society’s meter room or parking",
      "Swollen or hollow-sounding laminate in wall units and door frames",
      "Bites after a guest’s stay or after bringing home used furniture",
    ],
    sections: [
      {
        heading: "Pest control in Dombivli East",
        body: "**Around the station, Tilak Nagar and Manpada Road,** cockroaches and rodents are the ones to watch for in mixed shop-and-home buildings. The kitchen and bathrooms are treated first, then the pipe duct is checked, because the problem often starts there. See [cockroach control](/services/cockroach-control).\n\n**In the MIDC area,** homes sit near factories and open plots. Offices, canteens and units are better served by scheduled [commercial pest control](/services/commercial-pest-control) with reports, while ground-floor homes should watch for [termites](/services/termite-control).",
      },
      {
        heading: "Pest control in Dombivli West",
        body: "The western side runs down towards Ulhas creek, through areas such as Kopar and Mothagaon. Damp ground and slow drains make mosquitoes and rats more likely, especially from June to October.\n\n- Treat drains and the compound as well as the flat.\n- Put [rodent bait stations](/services/rodent-control) along the boundary wall before the rains.\n- Check lofts and ground-floor door frames for termite mud after the monsoon.",
      },
      {
        heading: "Pest control for Palava and other new townships",
        body: "New flats get pests too. Cockroaches arrive in cartons, second-hand appliances and grocery bags, and termites can come in with untreated plywood.\n\n- **Before the interiors start:** ask about anti-termite treatment of walls and plywood. It is far easier than drilling behind finished furniture later.\n- **Before you move in:** treating the empty flat lets the technician reach every corner.\n- **After you move in:** a [general pest control](/services/general-pest-control) contract covers routine visits.\n\nIn gated complexes, tell the security desk about the appointment in advance.",
      },
    ],
    preventionHeading: "Habits that help in Dombivli flats",
    prevention: [
      "Unpack cartons near the door and throw them out the same day.",
      "Close the gap where the kitchen pipe enters the wall.",
      "Keep the dry balcony drain covered at night.",
      "Ask the society to treat ducts and the garbage area in the same week as the flats.",
    ],
    costHeading: "Pest control price list in Dombivli: what decides your quote",
    cost: [
      "Your quote depends on four things: **which pest**, **how big the flat is** (1 RK, 1, 2 or 3 BHK), **how bad it is**, and **one visit or a yearly contract**. Cockroach gel in a 1 BHK is at the smaller end. Termite drilling and multi-visit bed bug treatment are bigger jobs because they take more time and product.",
      "When you compare companies, ask each one how many visits are included, what the warranty covers and whether the price can change on the day. Ours is written down before we start.",
    ],
    faqs: [
      { question: "Do you have a pest control price list for Dombivli?", answer: "We quote by job rather than from a fixed list, because the pest, flat size and number of visits change the cost. Call or WhatsApp us with your flat size and the pest. The price is fixed in writing after a free inspection, before any work starts." },
      { question: "How do I choose the best pest control in Dombivli?", answer: "Ask for an inspection before a price, the name of the product used, the number of visits, and a written warranty. Be careful with anyone who promises that one spray will remove every pest." },
      { question: "Do you cover both Dombivli East and Dombivli West?", answer: "Yes, both sides, along with Thakurli and the Palava side. Share your building name and nearest landmark when booking." },
    ],
  },

  powai: {
    metaTitle: "Pest Control in Powai & Chandivali | Free Inspection",
    metaDescription: "Pest control in Powai for high-rise flats, offices and restaurants, including Hiranandani Gardens and Chandivali. Low-odour treatment and a written quote.",
    h1: "Pest Control in Powai",
    quickAnswer: "Eco-Friendly Pests provides pest control in Powai, including Hiranandani Gardens and Chandivali, for apartments, offices and restaurants. Gel baits are used indoors, so you don’t need to vacate for a cockroach gel treatment. You get a free inspection and a fixed written quote first.",
    intro: [
      "Living on a high floor in Powai doesn’t keep pests away. Cockroaches travel through service ducts and garbage chutes, mosquitoes ride up in lifts, and the lake and hillside greenery keep insects active around the buildings.",
      "The good news is that tower flats are well suited to low-odour treatment. The work is mostly precise gel and crevice application, not spraying every room.",
    ],
    localHeading: "The lake, the hills and the towers",
    localParagraphs: [
      "Powai Lake and the wooded slopes around it set this area apart from most of the eastern suburbs. Mosquitoes breed in still, shallow water, so the likely sources near your home are often smaller than the lake itself: planter trays, fountains, terrace puddles and construction pits.",
      "The towers bring a second set of problems. Podium gardens hold damp soil against the structure, which suits ants and termites. Long vertical shafts link dozens of kitchens, so one untreated flat can keep supplying cockroaches to the same line.",
    ],
    signsHeading: "Early signs in Powai apartments",
    signs: [
      "Cockroaches in the utility area or near the duct door, but few in other rooms",
      "Ant trails starting from balcony planters or window tracks",
      "Bubbling veneer or soft skirting on lower floors and podium-level homes",
      "Mosquitoes indoors although the windows have nets",
    ],
    sections: [
      {
        heading: "How is a high-rise flat in Powai treated?",
        body: "1. **Find the line.** The kitchen, utility area, bathrooms and duct side are checked first, because that is where pests usually enter a tower flat.\n2. **Use gel where you live.** Small dots go in hinges, appliance gaps and cracks. There is no smell, and you can still cook. See [cockroach control](/services/cockroach-control).\n3. **Seal the route.** We point out pipe gaps and missing drain covers for your maintenance team to close.\n\nIf cockroaches return within weeks, the duct or a neighbouring flat may need treating too. Ask your society to plan the whole vertical line on one day.",
      },
      {
        heading: "Mosquito control near Powai Lake",
        body: "Window nets help, but they don’t remove the source. In a flat, the places to deal with are behind curtains, under beds and in the dry balcony, plus planters and AC trays where larvae grow. For a society, the plan should cover podium drains, fountains, basements and the terrace, with fogging as a short-term extra when numbers are high. See [mosquito control](/services/mosquito-control).",
      },
      {
        heading: "Offices, restaurants and rented flats in Powai",
        body: "- **Offices:** pantries, false ceilings and cable trays are the places to check. Visits can be planned outside working hours where possible.\n- **Restaurants and cloud kitchens:** these usually need monthly service with written reports. See [commercial pest control](/services/commercial-pest-control).\n- **Rented and shared flats:** bed bugs often arrive with luggage and second-hand mattresses. Inspect the cot joints before you move in, and see [bed bug treatment](/services/bed-bugs-control) if you find dark spots.",
      },
    ],
    preventionHeading: "Easy prevention for Powai flats",
    prevention: [
      "Empty planter trays and the AC drip tray twice a week.",
      "Keep the duct door shut and its edge sealed.",
      "Put kitchen waste out in a tied bag, not loose in the chute.",
      "On lower floors, have wooden flooring and wall panels checked yearly.",
    ],
    costHeading: "How much does pest control cost in Powai?",
    cost: [
      "For a flat, the quote depends on carpet area, the pest and whether you want one visit or a yearly plan. Larger homes with several bathrooms and a utility area have more entry points to treat. For offices and restaurants, floor area and visit frequency matter most.",
      "Societies can ask for one quote covering common areas and flats together. Every quote is written and fixed before work begins.",
    ],
    faqs: [
      { question: "Do I need to leave my Powai flat during pest control?", answer: "Not for gel treatment. If a spray is also used, keep people and pets out of the sprayed rooms for 2–3 hours and ventilate before you return." },
      { question: "Why do I get cockroaches on a high floor?", answer: "They climb through plumbing ducts, garbage chutes and cable shafts. Gel controls them inside the flat, while sealing the pipe gaps and treating the duct helps stop them coming back." },
      { question: "Do you cover Hiranandani Gardens and Chandivali?", answer: "Yes. We take bookings from both, as well as the rest of Powai. Please tell your security gate about the appointment so the technician can enter on time." },
    ],
  },

  chembur: {
    metaTitle: "Pest Control in Chembur, Mumbai | Free Inspection",
    metaDescription: "Pest control in Chembur for flats, bungalows and societies: bed bugs, cockroaches, termites and rats. See what decides the price and book a free inspection.",
    h1: "Pest Control in Chembur",
    quickAnswer: "Eco-Friendly Pests provides pest control in Chembur for flats, bungalows, societies and shops, including Tilak Nagar, Chembur Colony, Deonar and Trombay. We treat bed bugs, cockroaches, termites, rodents and mosquitoes. The inspection is free and the price is fixed in writing before we start.",
    intro: [
      "Chembur has leafy old lanes and busy building sites side by side. Bungalows and colony buildings with gardens stand next to towers under construction, and each change in the neighbourhood moves pests around.",
      "Bed bugs, termites and rats are the problems that need the most planning, so this page covers those first.",
    ],
    localHeading: "What makes Chembur different",
    localParagraphs: [
      "**Redevelopment** is the main one. When an old building comes down, the rats and cockroaches living in it look for a new home, often the society next door. If demolition is starting near you, arrange rodent control and a drain check beforehand.",
      "**Location** matters as well. Towards Deonar, being close to the dumping ground means more flies and rats. Around Mahul and Trombay, creek-side ground stays damp and mosquitoes are harder to escape. In the older garden plots, mature trees and soil close to the walls suit termites.",
    ],
    signsHeading: "Signs Chembur residents should not ignore",
    signs: [
      "Dark specks along mattress seams, or bites in a line on waking",
      "Rats in the compound soon after nearby demolition starts",
      "Mud tubes on a garden-facing wall or behind a wooden wardrobe",
      "Houseflies that keep returning even when the kitchen is clean",
    ],
    sections: [
      {
        heading: "Bed bug treatment in Chembur",
        body: "Bed bugs are not a sign of a dirty home. They arrive in luggage, used furniture and mattresses, then hide in cot joints, headboards, sofa seams and plug points.\n\n1. **Inspection:** every likely hiding place is checked, not only the bed.\n2. **First treatment:** joints, seams and cracks are treated. Wash bedding in hot water the same day.\n3. **Follow-up:** a second visit deals with insects that hatch from eggs after the first.\n\nDon’t move the mattress to another room, because that spreads them. Read more about [bed bug control](/services/bed-bugs-control).",
      },
      {
        heading: "Termite control for Chembur bungalows and older buildings",
        body: "Surface spray kills the termites you can see and leaves the colony alone. For a ground-floor home, small holes are drilled along the wall and floor joint, filled with termiticide and sealed, so there is a treated barrier between the soil and your woodwork.\n\nIf your building is being rebuilt, ask the developer about **pre-construction soil treatment**. It has to be done before the foundation and flooring are laid. See [termite control](/services/termite-control).",
      },
      {
        heading: "Rat and fly control near markets, Deonar and building sites",
        body: "- **Societies:** bait stations along the compound wall, with every drain cover and pipe gap checked. See [rodent control](/services/rodent-control).\n- **Shops and eateries:** traps and baits placed away from food, with written service reports.\n- **Flies:** treat the drain and garbage point where they breed, then use baits. See [fly control](/services/fly-control).",
      },
    ],
    preventionHeading: "What you can do at home in Chembur",
    prevention: [
      "Check used furniture in daylight before bringing it inside.",
      "Keep garden soil below the level of the plinth.",
      "Report open drains and debris piles near your society early.",
      "Use lidded bins and clear wet waste every evening.",
    ],
    costHeading: "Pest control price in Chembur",
    cost: [
      "The cost depends on the treatment:",
      "- **Bed bugs:** the number of rooms, beds and visits.\n- **Termites:** how much wall needs drilling.\n- **Cockroach and general treatment:** the size of the flat.\n- **Rodent control for a society:** the number of bait stations and visits.",
      "Call or WhatsApp us with the pest and your home size. The inspection is free, and the final price is given in writing.",
    ],
    faqs: [
      { question: "How much does pest control cost in Chembur?", answer: "It depends on the pest, your home size and the number of visits. Bed bug and termite treatments are bigger jobs than a cockroach gel treatment, because they take longer and may need follow-up. You get a fixed written price after a free inspection." },
      { question: "How many visits does bed bug treatment need?", answer: "Usually at least two. The first visit treats live insects and hiding places, and the follow-up catches those that hatch later. Heavy infestations may need more." },
      { question: "Can a Chembur society get rodent control before redevelopment starts next door?", answer: "Yes, and that is the best time. We can inspect the compound, place bait stations along the boundary and list the gaps to seal before demolition pushes rats out." },
    ],
  },

  kandivali: {
    metaTitle: "Pest Control in Kandivali West & East | Free Inspection",
    metaDescription: "Pest control in Kandivali West and East, from Charkop row houses to Thakur Village towers. Cockroach, termite, rat and bed bug treatment, quoted in writing.",
    h1: "Pest Control in Kandivali West & East",
    quickAnswer: "Eco-Friendly Pests takes pest control bookings in Kandivali West, including Charkop and Mahavir Nagar, and in Kandivali East, including Thakur Village and Samta Nagar. The technician inspects your home free of charge, tells you which pest you have, and gives a written price before treating anything.",
    intro: [
      "A Charkop row house and a twentieth-floor flat in Thakur Village are only a few kilometres apart, but they share almost none of the same pest problems. One sits on soil with its own drain outside the door. The other is joined to a hundred kitchens by the same set of pipes.",
      "Find your type of home below. It will tell you what to look for and which treatment makes sense, so you don’t pay for one you don’t need.",
    ],
    localHeading: "Two sides of Kandivali, two sets of pests",
    localParagraphs: [
      "**On the West side,** much of Charkop was laid out in sectors, with small plots, row houses and low buildings close together. Homes touch the ground and each other, so ants, termites and rats move easily between neighbours. The creek and mangroves beyond add mosquitoes in the evenings.",
      "**On the East side,** large complexes stand between the highway and the edge of Sanjay Gandhi National Park. Flats here deal mainly with cockroaches from ducts, while gardens, podiums and lower floors also get ants, spiders and termites from the green cover. The Poisar river and its feeder nallahs give rats a route through the suburb.",
    ],
    signsHeading: "What Kandivali residents should look for",
    signs: [
      "Soil pushed up between floor tiles or along the outer wall of a row house",
      "Winged insects around tube lights just after the first rains, with wings left on the sill",
      "Cockroaches appearing at the same time in flats above and below yours",
      "Burrow holes beside a nallah wall, garden bed or parking edge",
    ],
    sections: [
      {
        heading: "Pest control in Kandivali West: Charkop, Mahavir Nagar and nearby",
        body: "For a row house or ground-floor home, the outside matters as much as the inside. A useful visit covers the plinth, the drain chamber, the gap under the door and the loft, as well as the kitchen.\n\n- **Termites in the door frame?** Replacing the frame without treating the wall only feeds them again. Treat first, then repair. See [termite control](/services/termite-control).\n- **Ants every summer?** Wiping the trail removes the ants you see. Bait that they carry home deals with the nest. See [ant control](/services/ant-control).\n- **Buildings in Mahavir Nagar** with shops or eateries downstairs do better when the [rodent control](/services/rodent-control) covers the whole plot.",
      },
      {
        heading: "Pest control in Kandivali East: Thakur Village, Thakur Complex and Samta Nagar",
        body: "In a tower, ask one question first: is it only my flat? If the neighbours above and below see cockroaches too, the source is the shared duct.\n\n1. Treat the flats on that pipe line with gel, as close together as possible.\n2. Have the duct and the chamber at the bottom treated in the same week.\n3. Close the gaps around pipes under each sink.\n\nFor a single flat, [cockroach gel treatment](/services/cockroach-control) is quick and has no smell. Homes facing the park or a garden may want [spider control](/services/spider-control) around windows and balconies too.",
      },
      {
        heading: "Winged termites after the first rain: should you worry?",
        body: "Often, yes. Termites send out winged adults to start new colonies, usually on humid evenings early in the monsoon. A few that flew in from outside are harmless and die quickly. If they came **out of** a wall, skirting or wooden frame, there is a colony inside the building. Keep one in a small bag or take a photo, note the exact spot, and show the technician.",
      },
    ],
    preventionHeading: "Small jobs that make a difference in Kandivali",
    prevention: [
      "Fix a rubber strip under doors that open to a lane or garden.",
      "Keep flower beds and potted soil off the outer wall.",
      "Switch off balcony lights on swarming evenings in June.",
      "Check the loft twice a year, above all if it holds old paper or wood.",
    ],
    costHeading: "Pest control price in Kandivali West and East",
    cost: [
      "For a flat, the number of rooms and the pest decide the price. For a row house, the technician also has to count the outer walls, the drain chambers and any upper floor, which is why two homes with the same carpet area can get different quotes.",
      "Ask for both options when you call: a one-time visit, and a yearly contract with regular visits. If you only have one pest, the one-time visit may be all you need. Either way, the price is written down before work begins.",
    ],
    faqs: [
      { question: "What is the pest control price in Kandivali West?", answer: "It depends on the pest, the number of rooms and whether the home is a flat or a row house. The inspection is free, and you get a written price before any treatment starts." },
      { question: "Which parts of Kandivali East do you cover?", answer: "We take bookings across Kandivali East, including Thakur Village, Thakur Complex and Samta Nagar, as well as Kandivali West." },
      { question: "My neighbour has cockroaches. Will treating only my flat work?", answer: "It will reduce them in your flat, but they can return through shared pipes. Seal the gaps around your kitchen and bathroom pipes, and ask the society to treat the duct and the flats on the same line." },
    ],
  },

  borivali: {
    metaTitle: "Pest Control in Borivali West & East | Free Inspection",
    metaDescription: "Pest control services in Borivali West and East: IC Colony, Gorai, Shimpoli and homes near the National Park. Free inspection, then a fixed written quote.",
    h1: "Pest Control in Borivali West & East",
    quickAnswer: "Eco-Friendly Pests offers pest control services in Borivali West and Borivali East for flats, bungalows, shops and societies. We treat cockroaches, ants, termites, rats, mosquitoes, bed bugs and spiders. Book a free inspection and you’ll get the treatment plan and the price in writing.",
    intro: [
      "Borivali sits between a forest and a creek. To the east is Sanjay Gandhi National Park; to the west are the mangroves at Gorai. Few suburbs have that much nature on both sides, and it shows in the insects that turn up at home.",
      "Most of them are a nuisance, not a danger. The skill is in knowing which ones need treatment, which ones only need a closed window, and which ones are quietly eating your furniture.",
    ],
    localHeading: "Between the National Park and the creek",
    localParagraphs: [
      "Homes near the park boundary see more spiders, ants, beetles and other outdoor insects, especially when the weather changes. They come for light, water and shelter, so treatment works best at the edges of the home: windows, balconies, door sills and the garden side.",
      "Towards Gorai and the creek, humidity is the bigger issue. Damp walls and wardrobes suit silverfish and booklice, and tidal, marshy ground keeps mosquitoes around for longer than in drier parts of the suburb.",
    ],
    signsHeading: "Tell-tale signs in Borivali homes",
    signs: [
      "Tiny silver insects in bookshelves, files or a damp wardrobe",
      "Webs back within days on balcony grilles and ceiling corners",
      "Rustling in a false ceiling or storeroom after dark",
      "A bee or wasp nest starting under a chajja or window ledge",
    ],
    sections: [
      {
        heading: "Pest control services in Borivali West",
        body: "Borivali West ranges from the bungalows and smaller buildings of IC Colony to the closely packed societies around Shimpoli, Chikuwadi and Gorai.\n\n- **Bungalows:** have the garden, compound wall and servant or store rooms checked together with the house. [Termites](/services/termite-control) usually start from outside.\n- **Older societies:** kitchens and bathrooms stacked on one drain line let cockroaches travel. A [general pest control](/services/general-pest-control) plan on a fixed schedule keeps numbers low.\n- **Damp flats near the creek:** deal with the moisture as well as the insects. Our [silverfish control](/services/silverfish-control) page explains how.",
      },
      {
        heading: "Pest control in Borivali East, close to the National Park",
        body: "If your windows face the greenery, full-house spraying every month isn’t the answer, because new insects keep arriving from outside. A better plan has three parts:\n\n1. A residual treatment around window frames, balcony edges and entry doors.\n2. Net repairs and warm-coloured bulbs outside, which attract fewer insects.\n3. A check of wooden fittings once a year.\n\n**A note on wildlife:** snakes are protected and should never be handled or killed. Keep your distance and call the forest department. Removing rats does help, as rats are what draw snakes towards buildings.",
      },
      {
        heading: "Found a beehive on your building?",
        body: "Don’t throw water, smoke it out or let anyone burn it. Disturbed bees sting in large numbers, and people on other floors are at risk as well. Close the windows nearest to the hive, warn your neighbours and keep children indoors. Then arrange a planned removal, usually when most bees are inside and the compound is quiet. See [honey bee control](/honey-bee-control).",
      },
    ],
    preventionHeading: "Living near the green belt: what helps",
    prevention: [
      "Repair torn window nets before October, when many insects move indoors.",
      "Air out wardrobes and bookshelves on dry days.",
      "Keep pet food bowls inside and empty at night.",
      "Cut back creepers that touch the building.",
    ],
    costHeading: "How much does pest control cost in Borivali?",
    cost: [
      "There are three common jobs, and each is priced in its own way. A **flat** is priced by size and pest. A **bungalow** includes the compound and outbuildings, so it needs a visit before we can give a figure. A **society** is priced on the number of flats, the common areas and how many visits it wants in a year.",
      "The inspection costs nothing, and there is no charge added on the day beyond the written quote.",
    ],
    faqs: [
      { question: "Do you provide pest control services in both Borivali West and East?", answer: "Yes. We take bookings on both sides, including IC Colony, Shimpoli, Gorai and the areas near Sanjay Gandhi National Park." },
      { question: "How much is pest control for a flat in Borivali West?", answer: "The price depends on the size of the flat, the pest and whether you want one visit or a yearly plan. You get a fixed price in writing after the free inspection." },
      { question: "Why do I get so many spiders and insects near the National Park?", answer: "Lights attract flying insects at night, and spiders follow the insects. Treating window frames and balconies, repairing nets and using warm-coloured outdoor bulbs reduces both." },
    ],
  },

  panvel: {
    metaTitle: "Pest Control in Panvel & New Panvel | Free Inspection",
    metaDescription: "Pest control services in Panvel, New Panvel and Khandeshwar for flats, old houses, farmhouses and offices. Know what affects the price before you book.",
    h1: "Pest Control in Panvel & New Panvel",
    quickAnswer: "Eco-Friendly Pests provides pest control services in Panvel, New Panvel and Khandeshwar. We treat flats, independent houses, farmhouses, shops and offices for termites, cockroaches, rats, mosquitoes and bed bugs. Every job starts with a free inspection and a written price.",
    intro: [
      "Panvel is an old market town with a planned city built around it. In the old town you’ll find houses, shops and lanes that have been there for generations. In New Panvel and Khandeshwar you’ll find numbered sectors and apartment blocks. On the outskirts there are farmhouses and plots still being built on.",
      "That mix means there’s no standard Panvel treatment. Here is how the job differs for each kind of property.",
    ],
    localHeading: "What Panvel’s growth means for pests",
    localParagraphs: [
      "Panvel is one of the fastest-growing parts of the region, and fresh construction disturbs soil that was farmland until recently. Termites living in that soil don’t leave when a building goes up. They feed on whatever wood comes next, which is usually somebody’s new door frame or modular kitchen.",
      "Water is the other factor. The Gadhi river and the town’s old lakes are close to homes, and low areas can flood in a heavy monsoon. After high water, expect more mosquitoes within a week or two and rats looking for dry shelter.",
    ],
    signsHeading: "Problems worth checking in Panvel",
    signs: [
      "Mud trails on the wall of a flat that is only a year or two old",
      "Holes in grain sacks or chewed packaging in a shop or godown",
      "A farmhouse that smells musty or has powder under the cots when you open it up",
      "Mosquitoes in the daytime, which often means clean water standing nearby",
    ],
    sections: [
      {
        heading: "New flats and plots: stop termites before they start",
        body: "The cheapest time to deal with termites is before you can see them.\n\n- **Building a house?** Ask your contractor to include anti-termite soil treatment at the foundation and plinth stages, and keep the certificate.\n- **Buying a new flat?** Ask the builder if this was done. If nobody can show a record, have the flat inspected before you order furniture.\n- **Already have mud lines?** The wall can still be treated by drilling and sealing. See [termite control](/services/termite-control).",
      },
      {
        heading: "Old Panvel: houses, shops and godowns",
        body: "In the market area, food shops, stores and homes often share one building. Rats feed downstairs and nest upstairs, so treating one floor just moves them.\n\n- Shops should keep stock on racks, off the floor and away from the wall, so that bait points can be reached and checked.\n- Families living above a shop should book [rodent control](/services/rodent-control) together with the shopkeeper.\n- Old wooden beams, shutters and cupboards need a look for [wood borers](/services/wood-borer-control).",
      },
      {
        heading: "Farmhouses and weekend homes around Panvel",
        body: "A house that stays locked for weeks is ideal for pests: it’s dark, quiet and undisturbed. Before you visit with family, have it opened, aired and inspected.\n\nA sensible routine is one full treatment before the monsoon and one after it, with extra attention to the kitchen, mattresses, water tanks and garden. If you keep dogs on the property, ask about [tick and flea control](/services/tick-flea-control) for the kennel and lawn at the same time. Tell us in advance who will have the keys.",
      },
    ],
    preventionHeading: "Good habits for Panvel homes and shops",
    prevention: [
      "Don’t store leftover plywood or shuttering timber against the house.",
      "After heavy rain, tip out water from tyres, buckets and tarpaulins.",
      "Run the taps and flush drains when you reopen a locked home.",
      "Rotate shop stock so no carton sits in one place for months.",
    ],
    costHeading: "Pest control price in Panvel: flats, houses and farmhouses",
    cost: [
      "For a **flat in New Panvel or Khandeshwar**, the price follows the number of rooms and the pest. For an **independent house or farmhouse**, the built-up area, garden and distance from the main road all count. For **termite treatment**, what matters is the length of wall to be drilled, or the plot area if the building hasn’t been constructed yet.",
      "Tell us which of these you have when you call, along with the sector or nearest landmark. The free inspection gives you the exact written figure.",
    ],
    faqs: [
      { question: "What does pest control cost in Panvel?", answer: "It depends on the type of property, its size and the pest. A flat, a shop and a farmhouse are each quoted differently. You get the exact price in writing after a free inspection." },
      { question: "Do you cover New Panvel, Khandeshwar and Old Panvel?", answer: "Yes. We take bookings in the old town, the New Panvel sectors and Khandeshwar. For a farmhouse outside the town, share the location first so we can confirm the visit." },
      { question: "Can a brand-new flat have termites?", answer: "Yes. Termites can come up from untreated soil or arrive in plywood and packing wood. Check door frames and the backs of cupboards during the first two years." },
    ],
  },

  kalyan: {
    metaTitle: "Pest Control in Kalyan West & East | Free Inspection",
    metaDescription: "Pest control in Kalyan West and East for flats, shops and societies. Understand the price list, what each treatment includes, and book a free inspection.",
    h1: "Pest Control in Kalyan West & East",
    quickAnswer: "Eco-Friendly Pests serves Kalyan West and Kalyan East with treatment for cockroaches, bed bugs, termites, rats, mosquitoes and ants. You get a free inspection first, then a written quote that lists the treatment, the number of visits and the warranty period.",
    intro: [
      "Kalyan is a railway junction and a trading town, and people, parcels and goods pass through it day and night. Pests travel the same way. Bed bugs ride in luggage, cockroaches hide in cartons, and rats follow the grain and vegetables.",
      "If your home or shop has a problem that keeps coming back, the reason is usually a route that nobody has closed. Finding that route is the first job of the inspection.",
    ],
    localHeading: "Junction, market and riverside",
    localParagraphs: [
      "Around the station and the wholesale market, there is food waste at all hours and buildings are tightly packed. Rats and cockroaches have no reason to leave. Homes above or beside shops carry the heaviest load.",
      "Away from the centre, Kalyan West has spread towards Khadakpada and the river with newer complexes, while Kalyan East has denser, older housing around Kolsewadi. The Ulhas river has flooded low-lying parts of the area in past monsoons, so ground-floor homes should prepare for rats and mosquitoes every year.",
    ],
    signsHeading: "Clues that your Kalyan home needs treatment",
    signs: [
      "New bites after a train journey, a hostel stay or a visit from guests",
      "Live cockroaches in daylight, which means the hiding places are already full",
      "Grease marks along the base of a wall, left by rats using the same path",
      "Potatoes, onions or grain with fresh bite marks in the morning",
    ],
    sections: [
      {
        heading: "Pest control in Kalyan West",
        body: "**In the newer complexes,** most requests should be simple: gel for cockroaches, bait for ants and a check of the wooden fittings. A yearly [general pest control](/services/general-pest-control) plan is enough for many families.\n\n**Near the station and market,** plan for regular [rodent control](/services/rodent-control), not a one-off visit. Rats from the street will test the same gaps again, so bait points have to be checked and refilled. Restaurants, lodges and food shops should ask for a [commercial contract](/services/commercial-pest-control) with reports after each visit.",
      },
      {
        heading: "Pest control in Kalyan East",
        body: "In older buildings and chawls, rooms are small and families can’t always move out for the day. That makes the choice of method important.\n\n- **Cockroach gel** can be used while you stay at home, and utensils don’t have to be removed from every shelf.\n- **Bed bug treatment** needs the room to be empty for a few hours, so plan it for a working day. Share a date with the next room if both are affected.\n- **Mosquitoes** breed in stored water. Cover drums and tanks first, then treat the dark corners. See [mosquito control](/services/mosquito-control).",
      },
      {
        heading: "How to avoid bringing bed bugs home from a journey",
        body: "Keep your bag off the bed in a hotel or lodge, and look along the mattress seam before you lie down. When you get home, open the bag near the door or in the bathroom, not on your bed. Wash the clothes in hot water or leave them in strong sun, and vacuum the bag’s seams. If you still wake up with bites, act within days. A small [bed bug problem](/services/bed-bugs-control) in one cot is far easier to treat than one that has reached every room.",
      },
    ],
    preventionHeading: "Daily habits that keep pests away in Kalyan",
    prevention: [
      "Store onions, potatoes and grain in closed, hard containers.",
      "Pull the cot a few inches away from the wall.",
      "Cover the gap below a shop shutter at closing time.",
      "Move important items off the floor before the peak monsoon weeks.",
    ],
    costHeading: "Pest control in Kalyan West and East: price list explained",
    cost: [
      "A price list only helps if you know what each line includes. When you compare quotes in Kalyan, check these points:",
      "- **Cockroach gel:** does it cover the bathrooms, or only the kitchen?\n- **Bed bugs:** how many visits are included?\n- **Termites:** is drilling included, or just a spray?\n- **Rats:** who comes back to check the bait, and how often?\n- **Warranty:** is it written on the bill or report?",
      "Our quote answers all of these in writing. Call or WhatsApp us your flat size and the pest, and we’ll arrange the free inspection.",
    ],
    faqs: [
      { question: "Do you have a price list for pest control in Kalyan West?", answer: "The price is set for each job, based on the pest, the size of the home and the number of visits. After a free inspection you get a written quote that shows exactly what is included." },
      { question: "Do you come to Kalyan East as well?", answer: "Yes. We take bookings in Kalyan East and Kalyan West for homes, shops, lodges and housing societies." },
      { question: "Rats keep coming back to my shop in Kalyan. What am I missing?", answer: "Usually an open entry point. Check the shutter gap, the drain, the cable hole and the shared wall with the next shop. Bait lowers the numbers, but closing these gaps is what keeps new rats out." },
    ],
  },

  mulund: {
    metaTitle: "Pest Control in Mulund West & East | Free Inspection",
    metaDescription: "Pest control in Mulund West and East for societies, towers and older flats, with herbal and low-odour options. Free inspection and a fixed written quote.",
    h1: "Pest Control in Mulund West & East",
    quickAnswer: "Eco-Friendly Pests provides pest control in Mulund West, Mulund East and Nahur for flats, housing societies, shops and offices. Low-odour gel and herbal options are available for homes with children, older people or pets. The inspection is free and the price is confirmed in writing.",
    intro: [
      "Mulund is a suburb of housing societies, and that is an advantage. Pests don’t stop at your front door, so a building that plans its treatment together gets a better result than twenty flats each calling a different company.",
      "This page is for both readers: the resident with a problem today, and the committee member who has been asked to sort it out for the whole building.",
    ],
    localHeading: "Hills on one side, salt pans on the other",
    localParagraphs: [
      "Mulund West climbs towards the Yogi hills and the edge of Sanjay Gandhi National Park. Societies close to the slope get more ants, termites and spiders, and rainwater running off the hill keeps the soil around their foundations damp. Along LBS Marg, old factory plots have turned into tall towers and malls.",
      "Mulund East is flatter, quieter and closer to the salt pans and Thane creek. Many of its cooperative societies are older buildings with mature trees, and their original plumbing and woodwork need closer attention.",
    ],
    signsHeading: "Signs to report to your Mulund society",
    signs: [
      "Ant hills or mud tubes on the stilt parking pillars",
      "Cockroaches around the drain chamber covers after dark",
      "Damaged cable covers in the lift room, meter room or intercom box",
      "Mosquito larvae wriggling in the fire tank, a terrace puddle or a disused fountain",
    ],
    sections: [
      {
        heading: "A pest control plan for Mulund housing societies",
        body: "A good society plan covers the shared areas first, then the flats.\n\n1. **Walk round the building** with the technician: compound, chambers, garbage point, ducts, terrace, pump room and lift room.\n2. **Agree the schedule.** [Rodent bait stations](/services/rodent-control) and drains need regular visits. Termite checks can be yearly.\n3. **Offer the flats a common date,** so each pipe line is treated together.\n4. **Keep the service reports** in the society file. The next committee will need them.\n\nAsk for one written quote that separates common areas from individual flats. It makes approval at the meeting much easier.",
      },
      {
        heading: "Pest control in Mulund West and Nahur",
        body: "**Near the hill slope,** the priority is the soil line. Termites can reach ground and first-floor flats through the smallest crack, so damp skirting or a swollen door frame should be checked soon. See [termite control](/services/termite-control).\n\n**In the towers along LBS Marg,** the basement, garbage room and ducts drive most problems. If your flat is on a low floor above a garbage room, [cockroach control](/services/cockroach-control) inside the flat should go along with cleaning and treatment below.",
      },
      {
        heading: "Pest control in Mulund East, and is herbal treatment enough?",
        body: "Many families here ask for herbal treatment, often because older parents or small children are at home. It’s a fair request, and the honest answer depends on the pest.\n\n- **Light cockroach or ant activity:** herbal and gel-based options are a reasonable first choice. See [herbal pest control](/herbal-pest-control).\n- **Mosquitoes indoors:** herbal products may keep them away for a short time, but removing standing water does more.\n- **Termites, bed bugs or a heavy infestation:** these need specialised treatment. We’ll tell you so, and explain how long to stay out of the room.",
      },
    ],
    preventionHeading: "For residents and committees in Mulund",
    prevention: [
      "Level the spots on the terrace where water collects.",
      "Keep tree branches clear of windows and the terrace wall.",
      "Put tight covers on every drain chamber in the compound.",
      "Report a leaking pipe in the duct before it becomes a cockroach nest.",
    ],
    costHeading: "What does pest control cost in Mulund?",
    cost: [
      "**For one flat,** the pest and the number of rooms decide the price. **For a society,** the main items are the number of wings, the size of the compound, the number of bait stations and how many visits you want each year.",
      "Committees often need more than one quote for approval. Ours comes in writing, with the scope and the number of visits listed, so you can compare it fairly with others.",
    ],
    faqs: [
      { question: "Do you offer herbal pest control in Mulund?", answer: "Yes. Herbal and low-odour gel options suit light cockroach and ant problems. Termites, bed bugs and heavy infestations need specialised treatment, and the technician will tell you which applies after the inspection." },
      { question: "Can our Mulund society get one quote for all flats and common areas?", answer: "Yes. The technician inspects the building with a committee member and prepares one written quote, with common areas and flats shown separately if you ask for that." },
      { question: "Do you cover Mulund East, Mulund West and Nahur?", answer: "Yes, all three. Share your building name and nearest road when you book." },
    ],
  },
};
