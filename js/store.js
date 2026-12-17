(function(){
/* InfyLink — shared data layer. Browser localStorage prototype (no backend yet). */
const STORE_KEY = "infylink_demo_v2";

const BADGE_CATALOG = [
  {id:"digi",      group:"Trust",  icon:"shield",     name:"DigiLocker Verified", desc:"Identity verified via DigiLocker (simulated)"},
  {id:"first-proof",group:"Solver", icon:"checkCircle",name:"First Proof of Work", desc:"Complete your first verified problem"},
  {id:"team-player",group:"Solver", icon:"users",      name:"Team Player",         desc:"Deliver a solution as part of a team"},
  {id:"five-solve",group:"Solver",  icon:"star",       name:"Five-Solve Finisher", desc:"Solve five verified problems"},
  {id:"week-streak",group:"Streak", icon:"flame",      name:"Week Warrior",        desc:"7-day participation streak"},
  {id:"month-streak",group:"Streak",icon:"clock",      name:"Month of Momentum",   desc:"30-day participation streak"},
  {id:"century",   group:"Streak",  icon:"target",     name:"Century Club",        desc:"100-day participation streak"},
  {id:"community", group:"Impact",  icon:"heart",      name:"Community Hero",      desc:"Solve a problem for an NGO or community"},
  {id:"sdg",       group:"Impact",  icon:"network",    name:"SDG Champion",        desc:"Deliver 3 outcomes mapped to SDGs"},
  {id:"first-donor",group:"Donor",  icon:"rupee",      name:"First ₹100",          desc:"Sponsor your first problem"},
  {id:"gold-donor",group:"Donor",   icon:"heartFill",  name:"Heart of Gold",       desc:"Donate ₹10,000 across problems"},
  {id:"mentor-bronze",group:"Mentor",icon:"medal",      name:"Mentor Trust · Bronze",desc:"Earn Mentor Trust Bronze (70+ score)"},
  {id:"mentor-silver",group:"Mentor",icon:"medal",      name:"Mentor Trust · Silver",desc:"Earn Mentor Trust Silver (85+ score)"},
  {id:"mentor-gold", group:"Mentor",icon:"medal",      name:"Mentor Trust · Gold",  desc:"Earn Mentor Trust Gold (95+ score)"},
  {id:"biz-verified",group:"Business",icon:"building",   name:"Verified Business",   desc:"GST / Udyam verified organisation"},
  {id:"ngo-verified",group:"NGO",   icon:"building",   name:"Verified NGO",        desc:"12A/80G or Darpan verified organisation"}
];

const SEED = {
  user: {
    name: "Harshal Walunj",
    profileType: "Student",
    roles: ["solver", "poster", "mentor"],
    headline: "Student • Technology enthusiast",
    location: "Pimpri, Pune",
    email: "harshal@example.com",
    phone: "+91 98XXX XX210",
    institution: "Pimpri Chinchwad College of Engineering",
    bio: "Interested in technology, entrepreneurship and building useful solutions. Open to meaningful collaborations, projects and learning opportunities.",
    skills: ["Web Development", "UI/UX", "Problem Solving"],
    streak: 12,
    solvedCount: 3,
    teamSolves: 1,
    ngoSolves: 1,
    avgRating: 4.8,
    donated: 250,
    mentoringSessions: 4,
    joined: "Nov 2025",
    badges: ["digi", "first-proof", "team-player", "week-streak", "community", "first-donor", "mentor-bronze"],
    verification: [
      {label: "DigiLocker (simulated)", detail: "Aadhaar-based identity · verified 12 Nov 2025", status: "verified"},
      {label: "Institution",            detail: "PCCoE · student ID cross-checked · verified 12 Nov 2025", status: "verified"},
      {label: "Email",                  detail: "harshal@example.com · verified", status: "verified"},
      {label: "Phone",                  detail: "+91 98XXX XX210 · OTP verified", status: "verified"},
      {label: "GST / Udyam",            detail: "Not applicable for a student account", status: "na"},
      {label: "12A / 80G or Darpan",    detail: "Not applicable for a student account", status: "na"}
    ],
    portfolio: [
      {id: "p1", title: "Technovate 2025 — college fest website", problem: "Problem · Event website delivery", org: "PCCoE Tech Society", date: "Jan 2026", rating: 4.9, verified: true},
      {id: "p2", title: "Digital menu & ordering page",           problem: "Gig · Website design and development", org: "Chai Villa, Pimpri", date: "Dec 2025", rating: 4.7, verified: true},
      {id: "p3", title: "Donation form redesign for NGO appeals", problem: "Problem · Conversion improvement",     org: "Asha Deep NGO",   date: "Dec 2025", rating: 5.0, verified: true},
      {id: "p4", title: "Portfolio template for design club",     problem: "Gig · Template design",                org: "PCCoE Design Club", date: "Nov 2025", rating: 0,   verified: false}
    ]
  },
  problems: [
    {id:200, type:"Problem", title:"Techfest 2026 — event website and schedule", org:"PCCoE Tech Society", orgType:"Institution", verified:true, postedBy:"Harshal Walunj", city:"Pimpri, Pune", skills:["Web Development","JavaScript"], budget:"Volunteer", fundingGoal:0, raised:0, deadline:"2026-01-30", posted:"3 hours ago", status:"open", applicants:4, sdg:["SDG 4"], impact:"Reach for 2,000+ students", description:"Design and build the event website for Technovate 2026: schedule, speakers, registration form and sponsor logos. Must handle ~2,000 visitors on launch day and be editable by the team after handover.", deliverables:["Responsive 4-page site","Registration form with CSV export","Handover doc for the team"]},

    {id:201, type:"Gig", title:"Responsive website for a neighbourhood bakery", org:"Sunrise Bakery", orgType:"Business", verified:true, postedBy:"sunrise.bakery@example.com", city:"Pune", skills:["HTML","CSS","JavaScript"], budget:"₹8,000", fundingGoal:0, raised:0, deadline:"2026-02-10", posted:"5 hours ago", status:"open", applicants:6, sdg:["SDG 8"], impact:"Local business digitisation", description:"A family bakery in Kothrud needs a simple, mobile-friendly website: menu with photos, location, WhatsApp ordering button and a gallery. Hosting will be on their existing domain.", deliverables:["3-page responsive site","WhatsApp order button","Basic SEO and Google Business link"]},

    {id:202, type:"Internship", title:"Frontend intern to digitise NGO donor reports", org:"Asha Deep NGO", orgType:"NGO", verified:true, postedBy:"ashadeep.ngo@example.org", city:"Remote", skills:["React","CSS","Dashboards"], budget:"₹6,000/month stipend", fundingGoal:30000, raised:18500, deadline:"2026-03-01", posted:"1 day ago", status:"open", applicants:9, sdg:["SDG 10","SDG 17"], impact:"Transparent reporting for 1,400 donors", description:"Build an internal dashboard that turns donation CSVs into readable donor reports and impact summaries. 3-month internship, remote, mentorship from our tech lead. Funding covers stipends for two interns.", deliverables:["Donor report generator","Impact summary templates","Documentation for NGO staff"]},

    {id:203, type:"Problem", title:"Solar micro-grid feasibility study for a village school", org:"Green Pune Collective", orgType:"NGO", verified:true, postedBy:"greenpune@example.org", city:"Pune", skills:["Solar","Research","Field Survey"], budget:"Volunteer", fundingGoal:150000, raised:97500, deadline:"2026-02-28", posted:"2 days ago", status:"in-progress", applicants:14, sdg:["SDG 7","SDG 13"], impact:"Reliable power for 340 students", description:"Site survey, load estimation and vendor comparison for a 10 kW rooftop micro-grid powering classrooms, fans and computers at Zilla Parishad School, Velhe. Sponsors fund components; volunteers do the study.", deliverables:["Feasibility report","Vendor shortlist with quotes","Implementation roadmap"]},

    {id:204, type:"Problem", title:"Inventory digitisation for a family grocery store", org:"Deshmukh Kirana", orgType:"Business", verified:true, postedBy:"deshmukhk@example.com", city:"Pimpri-Chinchwad", skills:["Excel","Inventory","Barcode"], budget:"₹3,000", fundingGoal:0, raised:0, deadline:"2026-01-25", posted:"2 days ago", status:"open", applicants:3, sdg:["SDG 8"], impact:"Save ~8 staff-hours per week", description:"1,800 SKUs in a notebook today. Need a simple barcode + Excel system to track stock, auto-flag low items and reduce month-end stock-taking from two days to half a day.", deliverables:["Barcode workflow setup","Excel tracker with low-stock flags","1-hour staff training"]},

    {id:205, type:"Campaign", title:"Air-quality monitors for 3 schools", org:"Learn Well Foundation", orgType:"NGO", verified:true, postedBy:"learnwell@example.org", city:"Bhosari, Pune", skills:["IoT","Electronics","Data"], budget:"Volunteer", fundingGoal:50000, raised:22500, deadline:"2026-03-15", posted:"3 days ago", status:"open", applicants:11, sdg:["SDG 3","SDG 4"], impact:"Health data for 1,900 schoolchildren", description:"Assemble and calibrate 12 low-cost PM2.5/PM10 monitors, install them in 3 partner schools, and set up a public dashboard. Donations buy components; volunteers build and maintain.", deliverables:["12 calibrated monitors","Public AQI dashboard","Teacher training session"]},

    {id:206, type:"Gig", title:"Logo and brand kit for a women-led thrift store", org:"Sakhi Thrift Co.", orgType:"Business", verified:false, postedBy:"sakhithrift@example.com", city:"Akurdi, Pune", skills:["Branding","Illustrator","Figma"], budget:"₹5,500", fundingGoal:0, raised:0, deadline:"2026-02-05", posted:"4 days ago", status:"open", applicants:8, sdg:["SDG 5","SDG 8"], impact:"Brand identity for 6 women entrepreneurs", description:"A thrift store run by six women in Akurdi needs a warm, trustworthy logo, colour palette, price-tag system and social media templates. They have a ₹5,500 budget.", deliverables:["Logo in 3 variants","Mini brand guide","10 social templates"]},

    {id:207, type:"Problem", title:"Resume and portfolio review for first-year students", org:"PCCoE Placement Cell", orgType:"Institution", verified:true, postedBy:"placement@pccoe.edu.in", city:"Pimpri, Pune", skills:["Mentoring","Career","Communication"], budget:"Volunteer", fundingGoal:0, raised:0, deadline:"2026-01-31", posted:"5 days ago", status:"open", applicants:17, sdg:["SDG 4"], impact:"Mentorship reach for 120 juniors", description:"Senior volunteers to review resumes and portfolios for first-year students before internship season. Two review rounds, 15 minutes each, in person or video call.", deliverables:["Reviewed resume for 10 students","Portfolio feedback notes","Office-hours session"]},

    {id:208, type:"Campaign", title:"Annual report & impact booklet for our donors", org:"Annadaan Trust", orgType:"NGO", verified:true, postedBy:"annadaan@example.org", city:"Pune", skills:["Design","Copywriting","Data Viz"], budget:"₹12,000", fundingGoal:40000, raised:40000, deadline:"2025-12-20", posted:"3 weeks ago", status:"solved", applicants:7, sdg:["SDG 2","SDG 17"], impact:"Transparency for 900 recurring donors", description:"Design and write the 2025 annual impact report: meals served, villages covered, financials. Sponsored fully by donors; delivered by a 3-person volunteer team in December.", deliverables:["24-page annual report","Print + web versions","Donor email sequence"], solver:"Ananya Iyer", rating:5},

    {id:209, type:"Internship", title:"Data analyst intern — last-mile delivery routes", org:"Vertex Logistics", orgType:"Business", verified:true, postedBy:"hr@vertexlogistics.in", city:"Bhosari, Pune", skills:["Python","SQL","Excel"], budget:"₹8,000/month stipend", fundingGoal:0, raised:0, deadline:"2026-03-10", posted:"6 days ago", status:"open", applicants:21, sdg:["SDG 8","SDG 9"], impact:"Route efficiency for 40 delivery partners", description:"Analyse 6 months of delivery data to find route inefficiencies for our Bhosari hub. 3-month internship, hybrid, potential PPO. Mentorship from our ops analytics lead.", deliverables:["Route efficiency analysis","Dashboard of KPIs","Final presentation"]},

    {id:210, type:"Gig", title:"WhatsApp-first ordering page for home kitchen", org:"Aunty's Dabba", orgType:"Business", verified:false, postedBy:"auntysdabba@example.com", city:"Pimpri-Chinchwad", skills:["HTML","CSS","Low-code"], budget:"₹4,500", fundingGoal:0, raised:0, deadline:"2025-12-30", posted:"1 month ago", status:"solved", applicants:5, sdg:["SDG 8"], impact:"Orders up 3× for a home kitchen", description:"Single-page menu with WhatsApp checkout for a home-food kitchen. Solved by Harshal Walunj; donation page and handover completed before the December rush.", deliverables:["One-page ordering site","WhatsApp flow","Owner handover"], solver:"Harshal Walunj", rating:4.8}
  ],
  applications: [
    {id:"a1", problemId:200, name:"Riya Deshmukh", role:"Student · Web Development", note:"I built the Sports Day site last year — happy to take this on.", status:"pending", date:"2 hours ago"},
    {id:"a2", problemId:200, name:"Aarav Kulkarni", role:"Freelance web developer", note:"Available evenings; can share similar work.", status:"pending", date:"1 hour ago"},
    {id:"a3", problemId:200, name:"Meera Shah", role:"Startup founder", note:"My team can help with the design system part.", status:"pending", date:"40 minutes ago"},
    {id:"a4", problemId:200, name:"Karan Mehta", role:"Second-year CSE", note:"Learning React, keen to contribute as team solver.", status:"pending", date:"15 minutes ago"}
  ],
  mentors: [
    {id:"m1", name:"Rhea Menon",   role:"Product Design Lead · ex-Swiggy",   trust:"Gold",   rating:4.9, sessions:128, domains:["Product","UX Research","Design Systems"], rate:800, bio:"12 years designing products; portfolio reviews and design critiques.", slots:["Today · 6:00 PM","Tomorrow · 7:30 AM","Tomorrow · 6:30 PM","Sat · 11:00 AM","Sun · 5:00 PM"]},
    {id:"m2", name:"Arjun Malhotra",role:"Senior Backend Engineer · Infra",  trust:"Gold",   rating:4.8, sessions:96,  domains:["Node.js","Databases","System Design"],     rate:750, bio:"Scales APIs for a living; mock interviews and architecture reviews.", slots:["Tomorrow · 8:00 AM","Tomorrow · 9:00 PM","Sat · 10:00 AM","Sun · 11:30 AM"]},
    {id:"m3", name:"Dr. Kavita Rao",role:"NGO Strategy Advisor",             trust:"Silver", rating:4.7, sessions:54,  domains:["Fundraising","M&E","Governance"],        rate:600, bio:"Helps NGOs write proposals, set up impact tracking and donor reports.", slots:["Today · 7:30 PM","Fri · 6:00 PM","Sat · 4:00 PM"]},
    {id:"m4", name:"Sanjay Patil", role:"MSME consultant · GST & Udyam",    trust:"Silver", rating:4.6, sessions:61,  domains:["Compliance","GST","Operations"],           rate:500, bio:"Helps small shops digitise billing, GST filing and inventory.", slots:["Tomorrow · 10:00 AM","Fri · 11:00 AM","Sat · 9:30 AM"]},
    {id:"m5", name:"Priya Nair",   role:"Career mentor · ex-HR at Infosys", trust:"Bronze", rating:4.5, sessions:23,  domains:["Resumes","Interviews","Campus Placements"], rate:350, bio:"Resume rewrites, mock interviews and placement strategy for students.", slots:["Today · 8:30 PM","Tomorrow · 6:00 PM","Sun · 10:00 AM"]},
    {id:"m6", name:"Vikram Sethi", role:"Full-stack freelancer · 6 yrs",    trust:"Bronze", rating:4.4, sessions:17,  domains:["JavaScript","Freelancing","Client Calls"],   rate:400, bio:"From first client to steady income — pricing, proposals and delivery.", slots:["Fri · 9:00 PM","Sat · 7:00 PM","Sun · 8:00 PM"]}
  ],
  bookings: [],
  donations: [
    {id:"d1", problemId:203, problem:"Solar micro-grid feasibility", donor:"Rohan G.",   amount:25000, date:"16 Dec 2026"},
    {id:"d2", problemId:205, problem:"Air-quality monitors for 3 schools", donor:"Meera S.", amount:10000, date:"15 Dec 2026"},
    {id:"d3", problemId:202, problem:"Frontend intern stipends (NGO)",  donor:"Aarav K.",  amount:7500,  date:"14 Dec 2026"},
    {id:"d4", problemId:208, problem:"Annadaan annual report (fully funded)", donor:"Sneha P.", amount:15000, date:"11 Dec 2026"},
    {id:"d5", problemId:205, problem:"Air-quality monitors for 3 schools", donor:"Harshal W.", amount:250,  date:"09 Dec 2026"},
    {id:"d6", problemId:203, problem:"Solar micro-grid feasibility",     donor:"Kiran T.",  amount:10000, date:"07 Dec 2026"}
  ],
  verifiedOrgs: [
    {name:"Asha Deep NGO",         type:"NGO",      doc:"12A / 80G", since:"2024"},
    {name:"Green Pune Collective", type:"NGO",      doc:"Darpan ID", since:"2023"},
    {name:"Learn Well Foundation", type:"NGO",      doc:"12A / 80G", since:"2025"},
    {name:"Annadaan Trust",        type:"NGO",      doc:"Darpan ID", since:"2022"},
    {name:"Sunrise Bakery",        type:"Business", doc:"GST",       since:"2024"},
    {name:"Deshmukh Kirana",       type:"Business", doc:"Udyam",     since:"2025"},
    {name:"Vertex Logistics",      type:"Business", doc:"GST",       since:"2023"}
  ],
  leaderboard: [
    {name:"Ananya Iyer",   type:"Student · IISER Pune", city:"Pune",      solved:14, streak:64, rating:4.9, donated:2400, mentoring:18},
    {name:"Kabir Bansal",  type:"Freelancer · Full-stack", city:"Mumbai", solved:11, streak:41, rating:4.8, donated:1200, mentoring:9},
    {name:"Divya Krishnan",type:"NGO Volunteer · Asha Deep", city:"Pune", solved:9,  streak:52, rating:4.9, donated:3000, mentoring:14},
    {name:"Rohan Gokhale", type:"Business owner · Rohan Traders", city:"Bhosari", solved:8, streak:33, rating:4.7, donated:25000, mentoring:6},
    {name:"Sneha Patil",   type:"Student · CoEP",        city:"Pune",     solved:7,  streak:29, rating:4.6, donated:800,  mentoring:11},
    {name:"Marcus D'Souza",type:"Retired professional",  city:"Pune",     solved:6,  streak:47, rating:5.0, donated:10000,mentoring:22},
    {name:"Pooja Nair",    type:"Homemaker turned baker",city:"Akurdi",   solved:5,  streak:21, rating:4.5, donated:500,  mentoring:3},
    {name:"Aditya Rao",    type:"Employee · Infosys",    city:"Pune",     solved:4,  streak:18, rating:4.4, donated:1500, mentoring:5}
  ],
  connections: [
    {id:101, name:"Aarav Kulkarni", role:"Freelance web developer", status:"accepted", note:"Interested in web development collaboration."},
    {id:102, name:"Meera Shah",     role:"Startup founder",         status:"accepted", note:"Co-building a productivity tool."}
  ],
  messages: [
    {id:1, from:"Aarav Kulkarni", to:"Harshal Walunj", text:"Hi! I saw your Technovate post — happy to help with the site.", mine:false, time:"10:42 AM"},
    {id:2, from:"Harshal Walunj", to:"Aarav Kulkarni", text:"That would be great. I'll add you to the reviewer list for the design mock.", mine:true, time:"10:51 AM"}
  ],
  saved: [203, 205],
  requests: []
};

const deepClone = o => JSON.parse(JSON.stringify(o));
function loadDB(){
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) { const parsed = JSON.parse(raw); if (parsed && parsed.user) return parsed; }
  } catch (e) { /* corrupted store — reseed */ }
  return deepClone(SEED);
}

const db = loadDB();
function saveDB(){ localStorage.setItem(STORE_KEY, JSON.stringify(db)); }
function resetDB(){ localStorage.removeItem(STORE_KEY); return structuredClone(SEED); }

const inr = n => "₹" + Number(n||0).toLocaleString("en-IN");
const impactScore = u => Math.round(
  (u.solvedCount||0)*120 + (u.streak||0)*8 + (u.avgRating||0)*15 +
  (u.donated||0)/100 + (u.mentoringSessions||0)*25 + (u.badges||[]).length*10
);
const mentorTrust = s => s >= 95 ? "Gold" : s >= 85 ? "Silver" : s >= 70 ? "Bronze" : "Unranked";
const escapeHTML = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

window.ILStore = { STORE_KEY, BADGE_CATALOG, SEED, db, saveDB, resetDB, inr, impactScore, mentorTrust, escapeHTML };
})();

