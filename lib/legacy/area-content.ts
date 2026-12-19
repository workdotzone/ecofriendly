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
};
