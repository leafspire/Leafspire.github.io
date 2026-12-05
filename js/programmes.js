/* Leafspire programme data: single source of truth for programme.html (via js/programme-page.js).
   Architecture: 2 causes -> 8 programmes -> projects.
   Each programme carries its own content structure; js/programme-page.js has one renderer per programme.
   All activities described under `examples` are POSSIBLE directions, not confirmed delivery. Do not present them as completed work.
   To add a confirmed project, push { title, summary, image, alt, link } into that programme's `projects` array
   (an empty array hides the section). Campaigns are not projects and do not belong here. */
(function () {
  var SITE_URL = "https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY-NAME/";

  var CAUSES = {
    "environmental-action": { name: "Environmental Action" },
    "youth-leadership": { name: "Youth Leadership" }
  };

  var take = {
    contact: { label: "Talk to us", href: "contact.html" },
    involved: { label: "See how to get involved", href: "get-involved.html" }
  };

  var PROGRAMMES = [
    /* ---------------------------------------------------------------- 01 */
    {
      slug: "green-schooled", number: "01", name: "Green Schooled", cause: "environmental-action",
      teaser: "Turning schools, colleges and universities into places where sustainability is learned and practised.",
      intro: "A lesson about waste means more when students can look at the bins outside the classroom door. Green Schooled brings environmental learning into the grounds, routines and student life of schools, colleges, universities, TVET institutions and other places of learning.",
      image: "img/en50.png", imageAlt: "Young people taking part in environmental action in a school setting", imagePos: "50% 40%",
      idea: [
        "Most students are taught about climate change, biodiversity and waste at some point. Fewer get to see that learning reflected in the place where they spend their days. Green Schooled connects the two: what is taught about the environment meets what students can observe, improve and take responsibility for in the institution around them.",
        "That is why the programme looks beyond a single awareness talk or a one-day tree-planting event. It is concerned with whether environmental thinking becomes part of how an institution learns, operates and involves its students, and whether it is still there once the event is over."
      ],
      pathwayTitle: "From a lesson to a lasting habit",
      pathwayIntro: "Green Schooled work tends to follow a simple loop. The steps below describe how learning can turn into action inside an institution.",
      pathway: [
        { t: "Learn", d: "Students explore an environmental topic such as waste, water, biodiversity or climate, linked to the place they live and study." },
        { t: "Notice", d: "They look at their own institution through that lens: what is wasted, what is thriving, what is neglected." },
        { t: "Plan", d: "Students propose a practical response and agree who does what, with teachers and institutional leaders behind it." },
        { t: "Act", d: "They carry it out: growing, sorting, repairing, organising peers, or running a campaign." },
        { t: "Care", d: "They look after the result and review it, so the practice carries on after the first burst of energy." }
      ],
      campusTitle: "An institution is a lot to learn from",
      campusIntro: "Schools and campuses are working environments that students use every day. Each part of one can be an environmental lesson.",
      campus: [
        { t: "Grounds and gardens", d: "Planting, caring for existing trees, school gardens and outdoor learning spaces." },
        { t: "Waste and resources", d: "Looking at what is thrown away, what is reused and how water and materials are used." },
        { t: "Daily routines", d: "Habits that repeat every day, such as how waste is separated where facilities allow." },
        { t: "Shared spaces and facilities", d: "Dining areas, corridors, laboratories and sports fields that students share." }
      ],
      areasTitle: "What the programme covers",
      areas: [
        { t: "Environmental learning", d: "Connecting climate change, biodiversity, waste, water and sustainable living to learners' own surroundings, choices and responsibilities, so the subject feels close rather than abstract." },
        { t: "Greener learning environments", d: "Encouraging institutions to treat their grounds and everyday operations as places where sustainability is practised, through appropriate planting, school gardens, care for existing trees and responsible use of resources." },
        { t: "Student-led action", d: "Creating routes for students to identify an issue, propose an activity, organise their peers and take part in carrying it out. The aim is active participants, not an audience." },
        { t: "Habits and institutional culture", d: "Supporting practices that outlast a special event, such as environmental clubs, recurring student activities and waste separation where it is feasible." },
        { t: "Learning beyond the classroom", d: "Taking environmental topics outdoors through observation, practical demonstrations and community-based learning where it suits the institution." }
      ],
      who: [
        { t: "Students", d: "Students contribute ideas, organise activities and take on responsibility. What they are asked to lead depends on their age, experience and the institution's safeguarding requirements, but the intention is that the work belongs to them." },
        { t: "Teachers and institutional leaders", d: "Teachers, administrators and institutional leaders open the door, link activities to learning and help practices continue as cohorts change. Without them, good student ideas tend to stall." }
      ],
      examples: ["A student-led school greening plan", "Tree growing and aftercare on institutional grounds", "A school waste audit followed by a practical improvement", "An environmental club", "A learning series linked to local environmental issues", "A campus sustainability challenge"],
      change: "Learning institutions where environmental responsibility is visible in teaching, in student participation and in everyday practice, and students who leave having worked with others to notice a problem and respond to it.",
      boundary: "Green Schooled applies when the institution itself, its learners, grounds, culture or operations, is central to the work and not just the venue. A neighbourhood project that students volunteer for belongs with SusComm. Restoring a habitat belongs with Evergreen. A student team building an environmental product belongs with EcoVoice.",
      join: [
        { who: "Schools, colleges and other institutions", text: "If you lead or teach in a learning institution and want to explore this, start a conversation with us about what could suit your setting.", cta: take.contact },
        { who: "Volunteers and supporters", text: "See the ways individuals and organisations can help create these opportunities.", cta: take.involved }
      ],
      projects: [],
      seo: {
        title: "Green Schooled: Student-Led Environmental Action in Schools | Leafspire",
        description: "Green Schooled helps schools, colleges and universities in Kenya turn environmental learning into student-led action on their own grounds, from school gardens and tree care to waste practices."
      }
    },
    /* ---------------------------------------------------------------- 02 */
    {
      slug: "suscomm", number: "02", name: "SusComm", cause: "environmental-action",
      teaser: "Helping neighbourhoods build sustainable communities by acting together on the places and resources they share.",
      intro: "A sustainable community is one whose people can shape their surroundings, share the work of caring for them and keep that care going. SusComm supports neighbourhoods to do this on environmental issues, starting from what residents already know about the place they live in.",
      image: "img/en52.png", imageAlt: "Community members gathered together in a neighbourhood", imagePos: "50% 45%",
      idea: [
        "A community is more than a point on a map. It is the people who share streets, public spaces, services and resources, along with the problems that come with them. Environmental problems are often felt most locally: waste that is not collected, public spaces that are neglected, trees that disappear, drains that block, pressure on local resources, or a lack of preparation for climate-related risks.",
        "Responses fit better when the people who live with a problem help to name it and shape what is done. That is the premise of SusComm. Leafspire does not arrive with a ready-made answer; the work begins by listening to local priorities and recognising what residents know."
      ],
      meansTitle: "What sustainable communities means here",
      means: "In SusComm, a sustainable community is one where environmental quality and everyday life are connected. People look after shared spaces and local resources, reduce avoidable environmental harm, build resilience to change, and have room to take part in decisions and action. Not every piece of community development fits; the question is whether the environment people share, and their ability to care for it together, is at the centre.",
      conditionsTitle: "Everyday conditions the work can start from",
      conditions: ["Waste that piles up or is poorly handled", "Public spaces that people have stopped using", "Loss of trees and shade", "Drainage that fails when it rains", "Pressure on local resources", "Limited preparedness for climate-related risks"],
      conditionsNote: "These are examples of the kinds of issues communities raise. Which ones matter in a given place is for its residents to say.",
      stepsTitle: "How a community priority becomes action",
      steps: [
        { t: "Listen", d: "Start with residents and local groups, and what they identify as the problem." },
        { t: "Agree the priority", d: "Settle together on what matters most and what is realistic." },
        { t: "Share the roles", d: "Residents, young people and local organisations each take part according to what they can offer." },
        { t: "Act", d: "Carry out a practical activity that people can see and join." },
        { t: "Plan the aftercare", d: "Decide who looks after the result, so it is more than a good day." }
      ],
      areasTitle: "Where the programme works",
      areas: [
        { t: "Community greening and shared spaces", d: "Improving and caring for spaces people use together, including appropriate planting, neighbourhood greening, tree care and communal areas." },
        { t: "Waste and cleaner neighbourhoods", d: "Reducing litter, improving how waste is handled, encouraging sorting or recovery where systems allow, and strengthening responsibility for shared spaces." },
        { t: "Local climate resilience", d: "Community awareness and practical steps around local climate risks, helping people and places cope with change." },
        { t: "Food growing and community food security", d: "Where locally relevant: community growing, food gardens, composting and cutting avoidable food waste. This is not a general food-aid programme." },
        { t: "Community participation", d: "Bringing residents together to set priorities, agree roles, coordinate activity and keep improvements going after an event ends." }
      ],
      whoTitle: "Young people and residents, together",
      who: [
        { t: "Young people", d: "Visible as organisers, volunteers, communicators and project leaders. They can connect neighbours, bring energy and mobilise participation." },
        { t: "Residents and local groups", d: "People of different ages and backgrounds who bring local knowledge and continuity. SusComm is not a youth-only programme; it depends on them." }
      ],
      examples: ["A neighbourhood greening effort with an aftercare plan", "A community clean-up linked to better waste practices", "Residents mapping environmental concerns", "A shared-space improvement project", "Local composting or food growing", "Preparedness activities around a locally relevant climate risk"],
      change: "Communities that are better able to identify their environmental priorities, organise collective action and care for the places and resources they share. The goal is stronger local ownership and improvements people can maintain, not a cleaner street for a single day.",
      boundary: "SusComm applies when the community and the sustainability of its shared local environment are central. A creative community event belongs with Afterhours. Habitat recovery belongs with Evergreen. A new circular product belongs with EcoVoice. A school-based initiative belongs with Green Schooled.",
      join: [
        { who: "Community groups and resident associations", text: "Tell us about an environmental challenge in your area and how people there would like to approach it.", cta: take.contact },
        { who: "Volunteers and supporters", text: "See how you can contribute skills, time or support to community-led work.", cta: take.involved }
      ],
      projects: [],
      seo: {
        title: "SusComm: Building Sustainable Communities in Kenya | Leafspire",
        description: "SusComm supports sustainable communities in Kenya: residents and young people acting together on local waste, shared spaces, greening and climate resilience, with lasting local ownership."
      }
    },
    /* ---------------------------------------------------------------- 03 */
    {
      slug: "ecovoice", number: "03", name: "EcoVoice", cause: "environmental-action",
      teaser: "Helping young people turn environmental ideas into tested solutions, circular products and green enterprises.",
      intro: "Concern about the environment is a start. EcoVoice is where young people take an environmental problem, test an answer to it and see whether it can become a product, a service, a process or a green enterprise that is useful in real conditions.",
      image: "img/en13.png", imageAlt: "Reused materials being turned into useful products", imagePos: "50% 50%",
      idea: [
        "Environmental challenges need imagination and experimentation as well as concern. EcoVoice encourages young people to look at how things are made, used, discarded and organised, then ask what could be done differently. It makes room for environmental ideas to be explored and developed rather than staying as suggestions in a discussion.",
        "Innovation here does not have to mean advanced technology. It might be a better way to reuse a material, a product made from a recovered resource, a service that reduces waste, a repair or refill model, or an enterprise that makes a sustainable option easier to get. What matters is that the idea answers a real environmental need and has a plausible route to practical use."
      ],
      stagesTitle: "From problem to working solution",
      stagesIntro: "A typical route, which participants may follow in whole or in part:",
      stages: [
        { t: "Notice a problem", d: "Choose a specific environmental challenge and find out who experiences it." },
        { t: "Understand it", d: "Look at its causes, its users and why existing responses fall short." },
        { t: "Explore what exists", d: "See what others have already tried, so effort goes into something new or better." },
        { t: "Generate and choose ideas", d: "Come up with options and select a promising direction." },
        { t: "Build a prototype or small test", d: "Make something rough that can be tried out in real conditions." },
        { t: "Gather feedback", d: "Ask the people it is meant for what works and what does not." },
        { t: "Improve", d: "Change the idea in response, and repeat the test where needed." },
        { t: "Consider the next step", d: "Ask whether it could become a sustained initiative or an enterprise." }
      ],
      stagesNote: "Not every idea becomes a business. A useful non-commercial solution still creates environmental value.",
      circularTitle: "Circular economy, in plain terms",
      circular: "A circular approach keeps materials and products in use for longer instead of using them once and throwing them away. In practice that can mean the following.",
      loop: [
        { t: "Reuse", d: "Using an item again for the same or a new purpose." },
        { t: "Repair", d: "Fixing things so they last, rather than replacing them." },
        { t: "Refurbish", d: "Restoring used products so they can go back into use." },
        { t: "Recycle", d: "Turning waste materials into raw material for something new." },
        { t: "Redesign", d: "Changing a product or process so less is wasted from the start." },
        { t: "Recover resources", d: "Finding value in material that would otherwise be discarded." }
      ],
      enterpriseTitle: "Green entrepreneurship",
      enterprise: [
        "Some environmental ideas can sustain themselves as enterprises. EcoVoice includes that dimension: young people exploring business models that create value while reducing environmental harm, using resources more thoughtfully, or helping communities reach sustainable products and services.",
        "That means working through questions such as who the users are, whether there is demand, what it costs, how the product could be refined and whether the idea could last. The programme does not promise business funding, guaranteed customers or commercial success. It is a place to test an idea honestly before anyone stakes much on it."
      ],
      testingTitle: "Testing, and learning from what fails",
      testing: [
        "A prototype that does not work is useful information. EcoVoice treats small-scale trials, feedback and failure as part of development, and values the habit of testing an idea before claiming it works.",
        "Young innovators can also be given chances to present their thinking, learn from others and connect with relevant expertise where it is available."
      ],
      examples: ["A youth innovation challenge around local waste", "A prototype made from recovered materials", "A repair, reuse or refill concept", "A small green-enterprise development series", "A demonstration of an alternative material or product", "A youth team testing a practical solution with a community or institution"],
      change: "Young people who approach environmental problems creatively and critically, and who have the chance to develop ideas into practical solutions, so that more tested, useful ideas and more capable young innovators are coming through.",
      boundary: "EcoVoice is about developing the solution itself: the product, service, process, model or enterprise. A clean-up is not EcoVoice just because waste is involved. A school awareness activity is not EcoVoice unless developing and testing an innovation is central.",
      join: [
        { who: "Young people with an idea", text: "If you have noticed an environmental problem and have an idea for tackling it, tell us about it.", cta: take.contact },
        { who: "Technical and enterprise supporters", text: "If your skills in design, making, business or environmental science could help young innovators, see how to get involved.", cta: take.involved }
      ],
      projects: [],
      seo: {
        title: "EcoVoice: Green Innovation & Entrepreneurship for Young People | Leafspire",
        description: "EcoVoice helps young people in Kenya develop environmental ideas into tested solutions: circular economy products, practical innovations and green enterprises."
      }
    },
    /* ---------------------------------------------------------------- 04 */
    {
      slug: "evergreen", number: "04", name: "Evergreen", cause: "environmental-action",
      teaser: "Protecting biodiversity, caring for habitats and supporting the recovery of damaged ecosystems.",
      intro: "Forests, wetlands, rivers, grasslands and soils are living systems with their own insects, birds, plants and animals, all connected. Evergreen is Leafspire's biodiversity and conservation programme: protecting that variety of life and helping damaged environments recover.",
      image: "img/en15.png", imageAlt: "Young people exploring the outdoors together", imagePos: "50% 50%",
      idea: [
        "People depend on healthy ecosystems even when the link is not obvious. When a habitat is damaged or a species declines, the effects can reach well beyond the place where it began. Evergreen is concerned with the living systems themselves: what they contain, what threatens them, and what practical care and restoration can look like.",
        "Young people take part by learning to recognise local biodiversity, helping with habitat care and restoration activity, observing and recording, raising public attention and building community stewardship. Technical restoration work should be guided by people with the relevant ecological knowledge."
      ],
      threeTitle: "Three ideas that belong together",
      three: [
        { t: "Biodiversity", d: "The variety of life, from genes to species to whole ecosystems. Evergreen helps young people and communities understand why it matters and how species depend on each other." },
        { t: "Habitat protection", d: "Caring for forests, wetlands, river environments, grasslands and other locally relevant ecosystems. Sometimes the right action is to protect what is already there rather than to plant." },
        { t: "Restoration", d: "Helping degraded places recover through approaches that fit the site, understanding what has been lost and what conditions recovery needs, followed by informed aftercare." }
      ],
      contrastTitle: "Conservation is not the same as greening",
      contrastIntro: "Planting trees can be useful. But the ecological picture is wider than a planting count.",
      contrast: {
        left: { t: "Counting trees planted", items: ["Success measured by how many seedlings go in", "Any tree, anywhere", "The event is the end point"] },
        right: { t: "Caring for an ecosystem", items: ["Success judged in ecological terms over time", "The right species, in the right place, for the site", "Survival, aftercare and monitoring are part of the work"] }
      },
      threatsTitle: "What puts living systems under pressure",
      threats: ["Land-use change", "Pollution", "Invasive species", "Climate pressures", "Habitat loss and degradation"],
      areasTitle: "Where the programme works",
      areas: [
        { t: "Biodiversity conservation", d: "Understanding and supporting the protection of plants, animals and the habitats they depend on." },
        { t: "Ecosystem restoration", d: "Contributing to the recovery of degraded natural areas through context-appropriate approaches and informed aftercare." },
        { t: "Nature awareness and ecological learning", d: "Helping young people recognise local biodiversity and understand ecological relationships." },
        { t: "Community participation", d: "Involving people who live near or depend on natural environments, and recognising their local knowledge." },
        { t: "Responsible nature-based action", d: "Making sure activities suit the ecosystem and are informed by relevant expertise." }
      ],
      careTitle: "Long-term care and the right expertise",
      care: [
        "Restoration is not finished when the planting day ends. Plants need to survive, habitats need time, and success has to be understood over years. Evergreen's approach is built on local knowledge, technical guidance and a plan for follow-up, rather than on counting participants or seedlings.",
        "Leafspire does not claim to manage a protected area or to carry out specialist ecological work itself. Where technical expertise is needed, the aim is to work alongside people who have it."
      ],
      examples: ["A locally informed habitat restoration effort", "Biodiversity learning and observation", "A community conservation project linked to a specific ecosystem", "Native vegetation recovery where it is ecologically appropriate", "A youth-led stewardship activity with an environmental partner"],
      change: "Natural environments that are better understood, protected and, where appropriate, restored, and young people and communities who see themselves as having a part in caring for the living world.",
      boundary: "Evergreen applies when the main purpose is biodiversity, habitat protection, ecosystem health or ecological restoration. Residential greening may fit SusComm. Tree growing as institutional learning may fit Green Schooled. A product made from recovered materials belongs with EcoVoice.",
      join: [
        { who: "Volunteers", text: "If you want to learn about and help care for local ecosystems, find out how to get involved.", cta: take.involved },
        { who: "Conservation and environmental partners", text: "If you have ecological expertise or manage a site, talk to us about how young people could take part responsibly.", cta: take.contact }
      ],
      projects: [],
      seo: {
        title: "Evergreen: Biodiversity Conservation & Ecosystem Restoration | Leafspire",
        description: "Evergreen is Leafspire's conservation programme: protecting biodiversity, caring for habitats and supporting ecosystem restoration in Kenya, with young people and communities."
      }
    },
    /* ---------------------------------------------------------------- 05 */
    {
      slug: "leadership-launchpad", number: "05", name: "Leadership Launchpad", cause: "youth-leadership",
      teaser: "Giving young people real responsibility, and the support to carry it, so ideas become initiatives they lead.",
      intro: "Many young people can already see what needs to change in their school or neighbourhood. What is often missing is a supported route from the idea to the action. Leadership Launchpad builds that route, through practice rather than speeches.",
      image: "img/en53.png", imageAlt: "A young community changemaker being recognised", imagePos: "50% 35%",
      idea: [
        "Leadership is not only a position, a title or the ability to speak well in front of a room. It is also recognising a need, taking initiative, making decisions, working with others, managing responsibilities and learning from the result. Leadership Launchpad is built around learning by doing: practical chances to grow into leadership by taking responsibility for work that matters.",
        "The programme avoids reducing leadership to motivational talks, confidence slogans or certificates. Communication and confidence matter, but they are not the whole of it."
      ],
      journeyTitle: "From idea to responsible action",
      journey: [
        { t: "An idea", d: "A young person spots something that could be better and wants to do something about it." },
        { t: "A plan", d: "They clarify the problem, who is affected, a realistic objective, the activities, the timeline and the resources needed." },
        { t: "A team", d: "They bring others in, share tasks and work out how to decide things together." },
        { t: "Responsible action", d: "They carry the work out with appropriate oversight, manage risks and keep their commitments." },
        { t: "Reflection", d: "They review what worked, what did not and what they would do differently next time." }
      ],
      contrastTitle: "Leadership as responsibility, not performance",
      contrast: {
        left: { t: "What leadership is not reduced to", items: ["Motivational speeches", "Confidence slogans", "A certificate or a title"] },
        right: { t: "What participants meet instead", items: ["Listening and planning", "Coordinating people and making decisions", "Following through and being accountable", "Handling disagreement and adapting when things change"] }
      },
      areasTitle: "Skills practised along the way",
      areas: [
        { t: "Personal and practical leadership", d: "Self-awareness, responsibility, initiative, ethical judgement and working with others." },
        { t: "Communication and collaboration", d: "Listening, explaining ideas, facilitating discussion, teamwork and constructive problem-solving." },
        { t: "Initiative development", d: "Turning an idea into a defined initiative with a purpose, participants, activities, timeline and realistic resource needs." },
        { t: "Planning and delivery", d: "Organising tasks, coordinating people, managing time, anticipating risks and following through." },
        { t: "Decision-making and accountability", d: "Understanding consequences, taking responsibility for commitments and learning from outcomes." },
        { t: "Reflection and growth", d: "Reviewing what happened and carrying the lessons into the next piece of work." }
      ],
      pathwayTitle: "A possible pathway",
      pathway: [
        { t: "Exposure and learning", d: "Workshops, peer learning and leadership challenges that introduce what leading involves." },
        { t: "Guided practice", d: "Collaborative planning, with support for designing a project." },
        { t: "Leading with oversight", d: "Supervised implementation of an initiative, followed by reflection." }
      ],
      pathwayNote: "Not every participant needs to become a project lead. There should be many ways to practise leadership.",
      eligibilityTitle: "Leadership development and project leadership are not the same thing",
      eligibility: "Leadership Launchpad is the programme most closely connected to developing young people who may go on to lead Leafspire projects. But taking part in the programme does not automatically make someone eligible to lead a project. Requirements such as membership, training, verified volunteering, approval or supervision are set out in Leafspire's membership and project policies, not on this page.",
      examples: ["A practical leadership development series", "A youth-led challenge to identify and respond to a local issue", "Project design sessions", "Peer-led learning", "Team coordination exercises", "A supported pathway for young people to plan and lead an initiative"],
      change: "Young people with the judgement, practical skills and experience to take initiative and carry responsibility. The aim is not just that they know more about leadership, but that they have had a real chance to practise it.",
      boundary: "Leadership Launchpad is where leadership practice is the main purpose. Her Turn addresses barriers and opportunities for girls and young women. IncluVision focuses on inclusive access. Afterhours works through creativity and culture. Leadership may grow in all of them; here it is the point.",
      join: [
        { who: "Young people ready to take initiative", text: "If you have an idea and want to learn how to lead it, start by finding out what is open to you.", cta: take.involved },
        { who: "Supporters and partners", text: "If you can help create real leadership opportunities for young people, talk to us.", cta: take.contact }
      ],
      projects: [],
      seo: {
        title: "Leadership Launchpad: Practical Youth Leadership Programme | Leafspire",
        description: "Leadership Launchpad gives young people in Kenya real responsibility and support to plan, lead and reflect on initiatives, building leadership through practice, not slogans."
      }
    },
    /* ---------------------------------------------------------------- 06 */
    {
      slug: "afterhours", number: "06", name: "Afterhours", cause: "youth-leadership",
      teaser: "A creative space for young people to express themselves, explore culture and open up conversations that matter.",
      intro: "Not every important conversation begins in a meeting. Some begin with a song, a photograph, a poem, a film or a chat after an event. Afterhours is Leafspire's creative and cultural programme: room for young people to make things, say things and share how they see the world.",
      image: "img/en54.png", imageAlt: "Young people taking part in a Leafspire activity", imagePos: "50% 30%",
      forms: ["Spoken word", "Photography", "Short film", "Music", "Mural and design", "Storytelling", "Performance", "Open mic", "Curating"],
      formsTitle: "Ways to make and share",
      formsNote: "Examples of forms the programme can make room for. It is not limited to professional artists or to people who already call themselves creative.",
      idea: [
        "Creativity is not simply entertainment added to serious work. It can be how young people interpret the world, say what matters to them, question assumptions and find others who see things the way they do. A participant might perform, make something, tell a story, curate an event, learn a skill, or join a conversation that a piece of creative work opens up.",
        "The name signals a space beyond the usual classroom or institution, but activities need not literally happen after working hours. Think gatherings, creative sessions, showcases, conversations and collaborative projects, open, energetic and contemporary, playful without being childish and thoughtful without turning into a conference."
      ],
      cultureTitle: "Culture and identity",
      culture: [
        "Young people bring different cultural experiences, languages, interests, identities and ways of communicating. Afterhours is meant to make room for that variety: local creative traditions alongside contemporary youth culture, and exchange between them.",
        "It is also a place for stories that do not usually make it into public conversation, told in the storyteller's own voice and format."
      ],
      issuesTitle: "Creativity that can take on real issues",
      issues: [
        "Creative work can be a way into themes that affect young people and their communities, such as belonging, identity, social change, relationships, fairness, the future, or the environment. Afterhours does not require every creative activity to carry a message or become an environmental lesson. Its value is that young people approach issues in their own voices.",
        "Sometimes Afterhours works with the Environmental Action programmes. Young people might use photography, design, spoken word, music, film or visual art to explore biodiversity, waste, climate or sustainable living. In those cases Afterhours brings the creative approach and the platform, and the environmental programme brings the subject or the practical action."
      ],
      areasTitle: "What the programme can hold",
      areas: [
        { t: "Creative expression", d: "Communicating ideas, experiences and perspectives through different art forms." },
        { t: "Culture and identity", d: "Cultural exchange, local creative traditions and contemporary youth culture." },
        { t: "Storytelling and public voice", d: "Bringing overlooked experiences into public conversation." },
        { t: "Creative engagement", d: "Using creative processes to explore questions that matter to young people." },
        { t: "Connection and collaboration", d: "Bringing together young people across interests and disciplines." },
        { t: "Creative platforms", d: "Places to present, exhibit, perform, screen or share work where appropriate." }
      ],
      examples: ["A youth creative showcase", "An open-mic or spoken-word session", "A photography or short-film project", "A collaborative mural or design activity", "A creative conversation around a community theme", "A youth culture gathering", "A storytelling series", "A creative campaign developed by young people"],
      change: "Young people with more room to express themselves, explore culture, be heard and connect with others, through creative experiences they help to shape.",
      boundary: "Afterhours applies when creative expression, culture or a youth-shaped conversation is the main way people take part, and young people can influence its format and content. A structured leadership course belongs with Leadership Launchpad. An environmental prototype belongs with EcoVoice, even if design is involved.",
      join: [
        { who: "Young creatives and participants", text: "Poets, photographers, filmmakers, musicians, designers, storytellers and people who just have something to say: find out how to take part.", cta: take.involved },
        { who: "Artists, cultural partners and hosts", text: "If you could host, mentor or collaborate on creative sessions with young people, we would like to hear from you.", cta: take.contact }
      ],
      projects: [],
      seo: {
        title: "Afterhours: Youth Creativity, Culture & Expression | Leafspire",
        description: "Afterhours is Leafspire's creative space for young people in Kenya: spoken word, photography, film, music and storytelling to explore culture, identity and the issues that matter."
      }
    },
    /* ---------------------------------------------------------------- 07 */
    {
      slug: "her-turn", number: "07", name: "Her Turn", cause: "youth-leadership",
      teaser: "Working for girls and young women to lead, be heard and have real influence over decisions that shape their lives.",
      intro: "Girls and young women can be in the room without having any say in what happens there. Her Turn is about the conditions that let them lead, take part in decisions and influence outcomes, and about changing the spaces that make that difficult.",
      image: "img/en3.png", imageAlt: "Young people and community members with Leafspire", imagePos: "50% 30%",
      idea: [
        "Girls and young women may be present in schools, organisations, community groups and public life without having equal chances to lead or shape decisions. Being invited to attend is not the same as being heard, and a speaking slot is not the same as influence. Her Turn is concerned with the conditions that allow meaningful participation.",
        "Confidence matters, but individual confidence does not remove structural, social or institutional barriers. Opportunities are shaped by expectations, access to networks, safety, resources, social norms and representation, and by whether decision-makers are willing to listen and share influence. Her Turn supports individuals and also encourages spaces and institutions to become more open to girls' and young women's leadership."
      ],
      ladderTitle: "Attending, speaking and shaping are different",
      ladder: [
        { t: "Attendance", d: "She is invited and present. Nothing about the decisions has changed." },
        { t: "Voice", d: "She can express views safely and be listened to, in a space where that is taken seriously." },
        { t: "Influence", d: "Her contribution affects what is decided, and she is told how it was used." }
      ],
      participationTitle: "What meaningful participation looks like",
      participation: [
        "Girls and young women should be able to contribute to setting the agenda, planning, decision-making, carrying things out and reviewing them. They should understand how decisions are made and get feedback on what happened to their input.",
        "It should not be tokenistic or limited to symbolic representation. Activities have to pay attention to age, context, safeguarding and the range of participants' experiences."
      ],
      barriersTitle: "Barriers that get in the way",
      barriersIntro: "Her Turn looks at what stands between capable young women and leadership, without defining anyone only by disadvantage.",
      barriers: [
        { t: "Expectations and social norms", d: "Ideas about who leads and who supports." },
        { t: "Access to networks", d: "Who knows whom, and who hears about opportunities." },
        { t: "Safety and resources", d: "Whether it is safe, affordable and practical to take part." },
        { t: "Representation", d: "Whether girls and young women are in committees, forums and youth structures." },
        { t: "Willingness to share influence", d: "Whether decision-makers will listen and act." }
      ],
      sidesTitle: "Two sides of the same work",
      sides: [
        { t: "Supporting participants", d: "Leadership practice, space to express priorities, peer connection and chances to lead initiatives, building confidence that comes from doing." },
        { t: "Changing the conditions around them", d: "Working with relevant stakeholders to identify and address barriers, and widening access to committees, youth structures, community forums and other decision-making spaces." }
      ],
      areasTitle: "Areas of work",
      areas: [
        { t: "Leadership development and practice", d: "Taking responsibility and leading initiatives." },
        { t: "Voice and expression", d: "Articulating priorities in spaces where they are heard." },
        { t: "Representation and decision-making", d: "Wider participation in places where decisions are made." },
        { t: "Removing barriers", d: "Working with stakeholders on practical, social or institutional obstacles." },
        { t: "Peer connection", d: "Learning from one another and sharing experiences, without assuming everyone has the same needs." },
        { t: "Future-shaping opportunities", d: "Influence over decisions about education, community life and aspirations." }
      ],
      alliesTitle: "The role of allies and institutions",
      allies: "Schools, families, community organisations and local leaders can influence whether girls and young women are able to take part and lead. Her Turn can involve them as allies and partners, but they support the purpose rather than take it over. The voices and priorities of girls and young women stay central.",
      examples: ["A girls' leadership and decision-making series", "A youth-led consultation on barriers to participation", "A platform for young women to present proposals to decision-makers", "Peer leadership circles", "Support for girls to lead community initiatives", "Work with institutions to improve representation"],
      change: "Girls and young women with real chances to lead, influence decisions and shape their futures, and institutions and communities more willing and able to recognise their leadership.",
      boundary: "Her Turn focuses specifically on girls' and young women's leadership and the barriers affecting their influence. IncluVision covers access and participation across different groups. Leadership Launchpad is broader leadership development. Her Turn is not a general inclusion programme.",
      join: [
        { who: "Girls and young women", text: "If you want to lead, speak up or shape decisions, find out how you can take part.", cta: take.involved },
        { who: "Allies and partners", text: "If you can help schools, groups or institutions open up to girls' and young women's leadership, talk to us.", cta: take.contact }
      ],
      projects: [],
      seo: {
        title: "Her Turn: Girls' & Young Women's Leadership and Influence | Leafspire",
        description: "Her Turn works for girls and young women in Kenya to lead, be heard and influence decisions, while helping schools and institutions remove barriers to their leadership."
      }
    },
    /* ---------------------------------------------------------------- 08 */
    {
      slug: "incluvision", number: "08", name: "IncluVision", cause: "youth-leadership",
      teaser: "Identifying and removing the barriers that keep some young people out of youth spaces, decisions and leadership.",
      intro: "A youth space is not inclusive just because everyone is welcome. People have to be able to reach it, use it and help shape it. IncluVision asks who is missing, what is in the way, and what needs to change so different young people can take part on fair terms.",
      image: "img/en8.jpg", imageAlt: "Young people taking part in community action", imagePos: "50% 35%",
      idea: [
        "Young people are not one uniform group, and an invitation does not guarantee that everyone can take part. A venue may be physically inaccessible. Information may not be in a format someone can use. Cost, transport, language, stigma, discrimination, social expectations or inaccessible digital tools may keep people away. Some young people are present but are not listened to, represented or trusted with responsibility.",
        "IncluVision looks at those barriers and at the changes needed to make participation meaningful. It does not treat inclusion as charity or ask people to adapt to spaces that were not designed with them in mind. It recognises young people as people with rights, knowledge and agency, and aims to change environments, communication, activities, decision-making and organisational practice. People who experience exclusion should help design the response."
      ],
      termsTitle: "Welcome, access, representation and participation are different things",
      terms: [
        { t: "Welcome", d: "Someone is invited. That alone says nothing about whether they can come or take part." },
        { t: "Access", d: "Whether people can reach, understand and use a space, service, activity or channel of communication." },
        { t: "Representation", d: "Whose experiences and perspectives are visible in groups and in decisions." },
        { t: "Meaningful participation", d: "Whether people can contribute, influence decisions and take on leadership roles." }
      ],
      termsNote: "A programme can be physically accessible and still fail to share power. It can have a diverse audience and still keep people out of decisions.",
      barrierTitle: "From barrier to change",
      barrierIntro: "Barriers are specific, and so are the adjustments. These pairs illustrate the kind of thinking involved; what is needed in any case depends on asking the people affected.",
      barrierCols: ["Barrier", "A practical change"],
      barrierRows: [
        ["A venue that is hard to reach or enter", "Choose or adapt venues with access in mind, and plan transport and timing around it"],
        ["Information only in one format", "Offer clear language and accessible formats, and check digital tools for accessibility"],
        ["Costs that exclude some people", "Plan with affordability in mind from the start"],
        ["Feedback channels that few can use", "Create accessible ways to say what is and is not working, and show how feedback led to change"],
        ["Decisions made without those affected", "Co-design with young people who face the barrier, and share decisions with them"]
      ],
      areasTitle: "Areas of work",
      areas: [
        { t: "Disability inclusion and accessibility", d: "Addressing physical, communication, digital, attitudinal and procedural barriers affecting young persons with disabilities, informed by them and their representative organisations." },
        { t: "Participation of underserved groups", d: "Recognising young people who may be excluded because of economic, geographic, social, educational or other barriers, without assuming identical experiences." },
        { t: "Accessible communication", d: "Clear language, accessible formats, communication support and digital accessibility where relevant." },
        { t: "Inclusive programme and event design", d: "Planning with access needs, safety, affordability, transport, venue suitability, timing and different ways to contribute in mind." },
        { t: "Representation and shared decisions", d: "Opportunities for underrepresented young people to shape priorities, design, delivery and review." },
        { t: "Listening and accountability", d: "Ways for participants to explain what is working, and visible action on what they say." }
      ],
      approachTitle: "A practical, rights-based approach",
      approach: [
        "IncluVision does not reduce disability inclusion to donations, assistance or inspirational stories. It emphasises removing barriers and respecting agency. One adjustment will not solve every access issue, because people have different requirements. Good practice means asking, listening, planning and adapting, and not promising full accessibility before a venue, activity, communication and support arrangements have been assessed.",
        "Inclusion is also a responsibility across all of Leafspire, not only this programme. IncluVision can work with the other programmes to make their activities more accessible."
      ],
      whoTitle: "Who it is for",
      who: [
        { t: "Young people who face barriers", d: "Including young persons with disabilities and young people from underserved or underrepresented communities." },
        { t: "Organisations and programme teams", d: "Institutions, community groups and youth organisations that want their spaces and activities to be more inclusive." }
      ],
      examples: ["An accessibility review of a youth activity or venue", "Co-design sessions with young persons with disabilities", "Accessible communication improvements", "A practical inclusion checklist for youth-led events", "A programme to widen participation among underserved groups", "Work with organisations to strengthen representation and feedback"],
      change: "Youth spaces and activities where more young people can reach, take part, contribute and lead, and where organisations take responsibility for finding and reducing barriers. Inclusion should show in how activities are planned, how people are treated, whose views are heard and who has influence.",
      boundary: "IncluVision applies when removing barriers and strengthening accessibility, representation and inclusion is the main purpose. Her Turn focuses on girls' and young women's leadership. Leadership Launchpad focuses on leadership practice.",
      join: [
        { who: "Young people", text: "Tell us what would make it easier for you to take part, and what is currently in the way.", cta: take.contact },
        { who: "Organisations and community groups", text: "If you want to make your youth spaces and events more accessible and representative, talk to us about working on it.", cta: take.contact }
      ],
      projects: [],
      seo: {
        title: "IncluVision: Inclusive Youth Participation & Accessibility | Leafspire",
        description: "IncluVision works to remove barriers to youth participation in Kenya, improving accessibility, representation and shared decision-making for young people often left out."
      }
    }
  ];

  window.LEAFSPIRE_SITE = { url: SITE_URL, name: "Leafspire" };
  window.LEAFSPIRE_CAUSES = CAUSES;
  window.LEAFSPIRE_PROGRAMMES = PROGRAMMES;
})();
