// Each path pairs a visitor's goal with a real choice in that demo's scheduler.
// The restaurant has two seating areas instead of appointment types.
export const editorial = {
  spa: {
    story: "A quieter hour in Old Town.",
    origin:
      "The idea for Solenne started with the few minutes after a facial, when you’re comfortable, the room is quiet and you’re in no hurry to leave. We wanted the whole visit to feel like that.",
    team: "One guest, one esthetician",
    people:
      "Mira welcomes you, listens to what you want from the visit and stays with you through the last warm towel. Leave room for conversation or choose a quiet appointment. We’ll follow your lead.",
    finder: "Which treatment suits your day?",
    paths: [
      [
        "New to facials",
        0,
        "Set aside 25 minutes to get to know the space and ask questions before choosing a treatment.",
      ],
      [
        "An hour to myself",
        1,
        "Leave an hour for the massage and mask, plus a few quiet minutes in the courtyard after.",
      ],
      [
        "A regular ritual",
        4,
        "Two signature appointments cost $230 together, saving $20 over booking them separately. Pick your first date now.",
      ],
      [
        "Short visits",
        5,
        "Three 35-minute resets come to $70 per visit. Choose the first day now and arrange the next two in person.",
      ],
    ],
    journal: "Making a facial feel like your time",
    notes: [
      [
        "Tell us about your day",
        "If you’re coming from work, say whether you need to be out the door at a certain time. We can point you toward a short reset or leave a little room to slow down.",
      ],
      [
        "Pick the soundtrack",
        "Instrumental music, nature sounds or silence all work. Choose a room preference when you book, then change your mind when you get here if you like.",
      ],
      [
        "Choose when to talk",
        "Ask questions during your opening check-in or save them until the end. We’ll always pause to explain the next step and make sure you’re comfortable.",
      ],
    ],
    arrival: [
      "Come in through the courtyard and meet your esthetician.",
      "Choose the lighting and music. Talk through what you’d like from your visit.",
      "Take a moment to settle after your service. We can arrange any remaining package dates before you leave.",
    ],
  },
  barber: {
    story: "An Old Town chair with time to listen.",
    origin:
      "Our first chair faced the front window. Neighbors would stop to talk on their way down the street. Now there are three chairs, and a few of those neighbors still come in every other Saturday.",
    team: "Meet the barbers",
    people:
      "Alex likes a clean taper and a natural part. Sam takes care of close fades and straight-razor shaves. Jordan’s favorite work is shaping longer, textured hair. Pick a barber or take the first open chair.",
    finder: "What would you like to keep?",
    paths: [
      [
        "Length on top",
        0,
        "Keep enough to style your usual part. We’ll take the weight out of the sides and tidy the neckline.",
      ],
      [
        "Skin-close sides",
        1,
        "Start with a close blend at the ears. Show your barber where you’d like it to fade into the longer hair.",
      ],
      [
        "Long layers",
        5,
        "A longer scissor appointment gives us time to shape the ends and check the fall of your hair as it dries.",
      ],
      [
        "Just the beard",
        4,
        "Keep the length you like and let us sharpen up the edges. Pairing it with a haircut? Select a cut and add the shorter trim.",
      ],
    ],
    journal: "How to ask for a cut that grows out well",
    notes: [
      [
        "Bring two pictures",
        "A photo of your favorite cut is helpful. A photo from a few weeks later is even better. Point to the places that got bulky first.",
      ],
      [
        "Start with the sides",
        "Name the shortest length you feel comfortable with or show us on the comb. We can start longer and go shorter after a look in the mirror.",
      ],
      [
        "Talk through the morning",
        "If you leave home with damp hair and no product, your barber should know. Ask for a quick demonstration using the tools you already have.",
      ],
    ],
    arrival: [
      "Arrive with dry hair, worn your usual way.",
      "Talk through length and shape with your barber before the first cut.",
      "Check the back in a hand mirror and try the styling technique yourself.",
    ],
  },
  nails: {
    story: "The little details are the whole point.",
    origin:
      "Blush began with friends gathered at a kitchen table, comparing shades of almost-pink. We kept that ritual when we opened downtown. The color wheel still lives beside the window.",
    team: "At the manicure table",
    people:
      "Lena shapes natural nails and mixes sheer shades. Noa translates tiny details from photographs and fabric into line work. Share a reference or ask to spend your appointment in quiet.",
    finder: "Choose your finish.",
    paths: [
      [
        "Barely there",
        0,
        "Choose a clean buff or classic polish. Allow a little extra drying time for lacquer.",
      ],
      [
        "One color",
        1,
        "Choose a single soft gel shade. Add 15 minutes for removal if you’re wearing soft gel already.",
      ],
      [
        "Tiny accents",
        3,
        "An accent on up to four nails leaves room for fine outlines, dots or a pattern from a favorite photo.",
      ],
      [
        "Art on every nail",
        4,
        "Reserve the longest art session for ten tiny compositions. Bring a reference and we’ll plan the colors together.",
      ],
    ],
    journal: "From a saved photo to a wearable design",
    notes: [
      [
        "Choose a single detail",
        "Look for one thing you love in the photo. It might be a cobalt line along a sleeve or the curve of a petal. We’ll start with that shape.",
      ],
      [
        "Try it at natural length",
        "Hold a sample tip over your nail. If the design feels busy, we can simplify the line work or move it onto a single accent nail.",
      ],
      [
        "Take it to the window",
        "Warm interior light changes how colors read. Look at the swatch beside the window before we settle on a base and top coat.",
      ],
    ],
    arrival: [
      "Bring a photo or choose a shade at the window.",
      "Confirm shape, finish and any removal time before we start.",
      "Take a final look in daylight and save the shade name for your next visit.",
    ],
  },
  dog: {
    story: "One dog at a time.",
    origin:
      "Our first regular was a terrier who needed to sniff every towel before he’d step onto the mat. We learned how much easier a visit can be when the schedule leaves space for a little curiosity.",
    team: "Meet the groomers",
    people:
      "Jo handles first visits and tidy trims. Eli loves working through a thick undercoat. Both start at floor level and check in with you about handling, coat condition and the length to leave behind.",
    finder: "What does your pup need?",
    paths: [
      [
        "A first hello",
        4,
        "A short puppy introduction keeps the first visit simple. We’ll introduce the brush, bath sounds and paw handling.",
      ],
      ["A quick tidy", 1, "Choose a light trim around the face and feet without taking length off the body."],
      [
        "A shorter coat",
        2,
        "Bring a photo of the length you like. Select weight and coat type for a closer estimate.",
      ],
      [
        "Extra shedding",
        3,
        "Choose the conditioning bath with extra time for undercoat brushing. Add the long or double coat option if it fits.",
      ],
    ],
    journal: "A calmer first trip to the groomer",
    notes: [
      [
        "Share the small stuff",
        "Does your dog dislike paw handling or love the sound of a squeaky toy? A few details from home give the groomer a starting point.",
      ],
      [
        "Leave time for a sniff",
        "Arrive a few minutes early and let your pup look around on a leash. We’ll say hello on the floor before showing them the table.",
      ],
      [
        "Agree on the essentials",
        "Pick the part of the groom that matters most. If your pup needs a break, we’ll know where to focus and when to call you.",
      ],
    ],
    arrival: [
      "Bring a leash and current rabies vaccination documentation.",
      "We’ll look at the coat together and confirm the estimate before you leave.",
      "We’ll let you know when your pup is ready and show you the finished trim at pickup.",
    ],
  },
  clinic: {
    story: "One place for a family’s everyday care.",
    origin:
      "Cove was designed around a familiar problem. A parent needs a school form, a grandparent has a follow-up and everyone wants to know what the visit will cost. Our front desk helps each person find the right appointment.",
    team: "How the team works",
    people:
      "The front desk helps with scheduling and coverage questions. A medical assistant prepares the visit. Your clinician reviews your questions and discusses next steps with you.",
    finder: "Which visit are you planning?",
    paths: [
      [
        "First appointment",
        0,
        "Allow extra time to get familiar with the office. The self-pay estimate is for the visit only.",
      ],
      ["Routine follow-up", 1, "For established patients returning to discuss a plan with their clinician."],
      [
        "Virtual follow-up",
        2,
        "For established patients. A clinician would confirm whether video is appropriate.",
      ],
      [
        "School sports form",
        5,
        "Bring the school’s required paperwork and check the deadline before you choose a date.",
      ],
    ],
    journal: "A simpler check-in for your first visit",
    notes: [
      [
        "Confirm the appointment",
        "Save your appointment time, the office location and any arrival instructions together. Check whether the appointment is in person or by video.",
      ],
      [
        "Check the cost",
        "Ask your insurer about the provider, network and expected cost. For self-pay visits, ask the office what the estimate covers and what may be billed separately.",
      ],
      [
        "Prepare your paperwork",
        "Check whether the office needs a referral or forms from your school. Use the real clinic’s secure channels for sensitive details. This example cannot collect them.",
      ],
    ],
    arrival: [
      "In a real office, you’d check in with your ID and insurance information.",
      "A team member would confirm the visit type and explain any forms.",
      "You’d discuss follow-up with the clinician and check any future appointments at reception.",
    ],
  },
  restaurant: {
    story: "Dinner begins at the wood fire.",
    origin:
      "We built the dining room around an open hearth so you can watch the first flatbread go in and the last embers settle. The menu changes with the produce our neighbors bring up the valley.",
    team: "From kitchen to table",
    people:
      "Chef Ana writes the dinner menu around what’s in season. Jules looks after the dining room, from the first bread order to choosing a glass of local red with the main course.",
    finder: "Where would you like to sit?",
    paths: [
      [
        "Near the hearth",
        0,
        "The dining room has a view of the open kitchen. Share a flatbread while the oak-grilled strip cooks.",
      ],
      [
        "Sunset outside",
        1,
        "Choose a terrace table for the last light over the valley. Seating outside depends on the weather.",
      ],
    ],
    journal: "A dinner for two, from the first bite to the last",
    notes: [
      [
        "Begin with something to share",
        "The whipped ricotta comes with rosemary focaccia. Order a little gems salad alongside for a cold, crisp start.",
      ],
      [
        "Let the kitchen set the pace",
        "Tell your server if you’d like a little space between courses. The pesto fusilli comes together quickly while the strip needs time over the fire and a rest.",
      ],
      [
        "Leave room for citrus",
        "We finish the olive oil cake with blood orange and sea salt. One slice and two spoons make a slow ending to dinner.",
      ],
    ],
    arrival: [
      "Choose the terrace or the dining room for up to six guests.",
      "Check in at the host stand. Let your server know about any allergies before ordering.",
      "Allow around 90 minutes for dinner. Contact us for a larger gathering.",
    ],
  },
  homecare: {
    story: "A cleaning day that fits your week.",
    origin:
      "Our earliest customers were families on the same block, all trying to get a little more out of Saturday. Their priorities varied. A clear kitchen counter mattered to one neighbor and a spotless guest bath to another.",
    team: "Who comes to your home",
    people:
      "Nina organizes routes across Temecula and Murrieta. Your lead cleaner confirms the room list and priorities at the door, then walks through the results with you before leaving.",
    finder: "What’s on your list?",
    paths: [
      [
        "Regular upkeep",
        0,
        "Select your home size and how often you’d like us to visit. Weekly service saves 15% on the base cleaning price.",
      ],
      [
        "A deeper clean",
        1,
        "Set aside more time for baseboards, door frames and cabinet fronts. Add an oven clean if needed.",
      ],
      [
        "An empty home",
        2,
        "Choose the moving service for inside cupboards and appliances. Plan the visit for after the boxes are out.",
      ],
      [
        "Kitchen only",
        3,
        "Choose the kitchen refresh for one room. The inside of the oven is available as a separate add-on.",
      ],
    ],
    journal: "Getting ready for your first cleaning day",
    notes: [
      [
        "Make a short priority list",
        "Pick the two spaces you’ll notice first. A note about the stove or the guest shower gives the crew a clear place to start.",
      ],
      [
        "Plan access",
        "If you’re taking calls, let the crew know which rooms need to stay quiet and when. Arrange a comfortable place for pets away from open doors.",
      ],
      [
        "Do one last walk-through",
        "Check the original room list with your lead cleaner before the crew packs up. Save any special instructions for the next visit.",
      ],
    ],
    arrival: [
      "Choose your service, home size and any extras for an estimate.",
      "We’ll confirm access, priorities and the final quote before cleaning begins.",
      "Walk through the rooms with your lead cleaner and discuss any recurring visits.",
    ],
  },
};
