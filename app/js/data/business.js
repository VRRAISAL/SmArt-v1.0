/* Business types for shop and company boards: id | name | category | icon | colours | tagline | services */
(function (S) {
  const T = `
kirana|Kirana and General Store|Food shops|basket|grocer|Fresh, fair and near you|Groceries;Rice and Dals;Oils;Household Needs;Free Home Delivery
supermarket|Supermarket|Food shops|shopping-cart|grocer|Everything under one roof|Groceries;Fresh Produce;Dairy;Home Care;Card and UPI Accepted
vegetables|Fruits and Vegetables|Food shops|carrot|leaf|Farm fresh every morning|Fresh Vegetables;Seasonal Fruits;Wholesale and Retail
dairy|Dairy and Milk Centre|Food shops|cow|sky|Pure milk, pure taste|Milk;Curd;Paneer;Ghee;Butter
meat|Chicken and Mutton Centre|Food shops|bird|chilli|Fresh, clean and hygienic|Chicken;Mutton;Eggs;Home Delivery
fish|Fish and Seafood|Food shops|fish|sea|From the sea to your kitchen|Fresh Fish;Prawns;Crab;Cleaning Free
sweets|Sweets and Namkeen|Food shops|cookie|mithai|Made with pure ghee|Sweets;Namkeen;Bakery;Bulk Orders
bakery|Bakery and Cakes|Food shops|cake|bake|Baked with love, daily|Birthday Cakes;Pastries;Bread;Puffs;Custom Orders
restaurant|Restaurant|Food and drink|fork-knife|spice|Taste that brings you back|Veg and Non-Veg;Dine In;Takeaway;Party Orders
veghotel|Pure Veg Restaurant|Food and drink|leaf|leaf|Pure veg, pure joy|Tiffins;Meals;Thali;Chaat;Parcel Available
tiffin|Tiffin Centre|Food and drink|bowl-steam|spice|Hot tiffins from 6 am|Idli;Dosa;Vada;Puri;Upma
biryani|Biryani House|Food and drink|cooking-pot|spice|Every grain tells a story|Chicken Dum Biryani;Mutton Biryani;Kebabs;Family Packs
fastfood|Fast Food|Food and drink|hamburger|pop|Hot, quick and tasty|Burgers;Noodles;Fried Rice;Rolls;Momos
pizza|Pizza Corner|Food and drink|pizza|pop|Hot from the oven|Pizzas;Garlic Bread;Pasta;Shakes
tea|Tea Stall and Snacks|Food and drink|tea-bag|bake|A cup of happiness|Tea;Coffee;Boost;Biscuits;Snacks
cafe|Café|Food and drink|coffee|cafe|Good coffee, good company|Coffee;Sandwiches;Desserts;Free Wi-Fi
juice|Juice and Ice Cream|Food and drink|ice-cream|fruit|Fresh, chilled, natural|Fresh Juices;Milkshakes;Ice Creams;Falooda
catering|Catering Services|Food and drink|chef-hat|spice|Great food for great moments|Weddings;Birthdays;Corporate;Pure Veg Available
pharmacy|Medical and General Store|Health|pill|medic|Care you can count on|Medicines;Surgical Items;Baby Care;Open Till 11 pm
clinic|Clinic|Health|stethoscope|medic|Your health, our priority|General Medicine;Fever Clinic;ECG;BP and Sugar Tests
hospital|Hospital|Health|hospital|medic|Healing with a human touch|24 Hours Emergency;ICU;Surgery;Pharmacy;Lab
dental|Dental Clinic|Health|tooth|sky|Healthy teeth, happy smiles|Root Canal;Braces;Implants;Teeth Cleaning
eye|Eye Hospital and Opticals|Health|eyeglasses|sky|See the world clearly|Eye Tests;Spectacles;Contact Lenses;Sunglasses
lab|Diagnostic Centre|Health|flask|medic|Accurate reports, on time|Blood Tests;X-Ray;Scanning;Home Sample Collection
ayurveda|Ayurvedic Centre|Health|plant|leaf|Nature heals|Consultation;Panchakarma;Herbal Medicines
physio|Physiotherapy Clinic|Health|person-simple-run|sky|Move without pain|Back Pain;Sports Injury;Post-Surgery Care
vet|Pet Clinic and Shop|Health|paw-print|leaf|Because pets are family|Treatment;Vaccination;Pet Food;Grooming
textiles|Textiles and Sarees|Fashion|dress|silk|Threads of tradition|Silk Sarees;Dress Materials;Kids Wear;Men's Wear
garments|Readymade Garments|Fashion|t-shirt|pop|Style for every size|Shirts;Jeans;Kids Wear;Ladies Wear
boutique|Boutique|Fashion|handbag|rose|Designed for you|Blouse Design;Maggam Work;Lehengas;Alterations
tailor|Tailors|Fashion|needle|ink|Perfect fit, every time|Suits;Shirts;Uniforms;Alterations
jewellery|Jewellers|Fashion|diamond|royal|Trusted for generations|916 Gold;Diamonds;Silver;Old Gold Exchange
footwear|Footwear|Fashion|sneaker|pop|Comfort in every step|Men;Women;Kids;Sports Shoes
fancy|Fancy and Cosmetics|Fashion|flower|rose|Little things, big sparkle|Bangles;Cosmetics;Hair Accessories;Gifts
watch|Watch Shop|Fashion|watch|ink|Time, well kept|Watches;Straps;Battery;Repairs
salon|Hair Salon|Beauty and fitness|scissors|ink|Look good, feel good|Haircut;Shaving;Facial;Hair Colour
parlour|Beauty Parlour|Beauty and fitness|flower-lotus|rose|Your glow begins here|Bridal Makeup;Facial;Threading;Hair Spa;Mehendi
spa|Spa and Wellness|Beauty and fitness|flower-tulip|leaf|Relax. Refresh. Renew.|Body Massage;Steam;Foot Spa;Aroma Therapy
gym|Gym and Fitness|Beauty and fitness|barbell|power|Stronger every day|Weights;Cardio;Personal Training;Diet Plans
yoga|Yoga Centre|Beauty and fitness|person-simple-tai-chi|leaf|Breathe. Bend. Balance.|Morning Batches;Evening Batches;Meditation
mobile|Mobile Shop|Electronics|device-mobile|tech|Your connection to the world|New Mobiles;Repairs;Accessories;Recharge
electronics|Electronics and Appliances|Electronics|television|tech|Brands you trust, prices you love|TV;Fridge;Washing Machine;AC;EMI Available
computers|Computers and Laptops|Electronics|laptop|tech|Sales, service and solutions|Laptops;Repairs;CCTV;Networking
electrical|Electricals|Electronics|lightning|power|Powering homes and shops|Wires;Switches;Fans;LED Lights;Motor Winding
cctv|CCTV and Security|Electronics|security-camera|ink|We watch so you can rest|CCTV;Biometric;Video Door Phone;Annual Service
hardware|Hardware and Paints|Home and building|hammer|build|Build it right|Paints;Plumbing;Tools;Cement;Sanitary
furniture|Furniture|Home and building|armchair|wood|Comfort for every home|Sofas;Beds;Dining Sets;Modular Kitchen
interiors|Interior Designers|Home and building|couch|wood|Spaces that feel like you|Modular Kitchens;False Ceiling;Wardrobes
construction|Builders and Construction|Home and building|crane-tower|build|We build your dreams|Houses;Apartments;Renovation;Vastu Plans
realestate|Real Estate|Home and building|house-line|corporate|Find your place|Plots;Flats;Villas;Loans Assistance
plumbing|Plumbing Works|Home and building|pipe-wrench|sea|Quick fix, no leaks|Pipe Fitting;Bathroom Work;Motor Repair
steel|Steel and Cement|Home and building|warehouse|build|Strength you can build on|TMT Bars;Cement;Bricks;Sand
tiles|Tiles and Granite|Home and building|squares-four|ink|Floors that shine|Floor Tiles;Wall Tiles;Granite;Marble
garage|Auto Garage|Vehicles|wrench|power|Back on the road, fast|Servicing;Denting;Painting;AC Repair
bikes|Bike Service|Vehicles|motorcycle|power|Ride like new|General Service;Engine Work;Water Wash
carwash|Car Wash|Vehicles|car-profile|sea|Shine in minutes|Foam Wash;Interior Cleaning;Polishing
tyres|Tyres and Alignment|Vehicles|tire|ink|Grip you can trust|New Tyres;Puncture;Wheel Alignment;Balancing
travels|Tours and Travels|Vehicles|bus|sky|Journeys made easy|Cars;Buses;Airport Drop;Tour Packages
driving|Driving School|Vehicles|car|power|Learn from experts|Car Driving;Licence Assistance;Ladies Batches
petrol|Fuel Station|Vehicles|gas-pump|chilli|Pure fuel, honest measure|Petrol;Diesel;Free Air;Oil Change
school|School|Education|graduation-cap|scholar|Where learning is joy|Nursery to Class 10;Smart Classes;Transport
playschool|Play School|Education|puzzle-piece|toy|Little steps, big dreams|Play Group;Nursery;LKG;UKG;Day Care
coaching|Coaching Centre|Education|chalkboard-teacher|scholar|Rank begins here|Maths;Science;Entrance;Spoken English
college|College|Education|student|scholar|Knowledge is power|Courses;Hostel;Placement;Scholarships
library|Library and Study Hall|Education|books|scholar|Quiet space, bright future|AC Hall;Wi-Fi;Newspapers;24 Hours
stationery|Stationery and Xerox|Education|pencil|toy|All you need to write your story|Xerox;Printing;Books;Lamination;Online Services
music|Music and Dance School|Education|music-notes|rose|Feel the rhythm|Classical;Western;Guitar;Keyboard;Dance
printing|Printing Press and Flex|Services|printer|cmyk|Print that speaks|Flex Banners;Visiting Cards;Wedding Cards;Stickers
photo|Photo Studio|Services|camera|ink|Moments, made forever|Wedding Photography;Passport Photos;Video;Albums
events|Event Management|Services|confetti|pop|We plan, you celebrate|Weddings;Birthdays;Decoration;Sound and Light
decor|Flower Decoration|Services|flower|rose|Blooms for every occasion|Stage Decor;Garlands;Bouquets;Car Decor
hall|Function Hall|Services|buildings|royal|Celebrate in style|AC Hall;Dining;Parking;Rooms
hotel|Hotel and Lodge|Services|bed|royal|Stay like home|AC Rooms;Restaurant;Free Wi-Fi;Parking
laundry|Laundry and Dry Cleaners|Services|washing-machine|sea|Fresh, folded, on time|Wash and Iron;Dry Cleaning;Free Pickup
courier|Courier and Cargo|Services|package|chilli|Delivered with care|Domestic;International;Packing;Tracking
packers|Packers and Movers|Services|truck|power|Move without worry|House Shifting;Office Shifting;Storage
online|Online and e-Seva Centre|Services|globe|corporate|One stop for every form|Aadhaar;PAN;Tickets;Bill Payments
security|Security Services|Services|shield-check|ink|Safe hands, day and night|Guards;Bouncers;Housekeeping
cleaning|Cleaning Services|Services|broom|sky|Spotless spaces|Home Cleaning;Office Cleaning;Pest Control
bank|Bank or Finance|Professional|bank|corporate|Your money, our responsibility|Loans;Deposits;Gold Loan;Insurance
insurance|Insurance Advisor|Professional|umbrella|corporate|Protection for every stage|Life;Health;Vehicle;Child Plans
accountant|Accountant and Tax|Professional|calculator|corporate|Numbers done right|GST;Income Tax;Audit;Registration
lawyer|Advocate|Professional|scales|royal|Justice with integrity|Civil;Criminal;Family;Property
architect|Architect|Professional|compass|ink|Design that lasts|Plans;Elevation;3D Views;Approvals
software|Software Company|Professional|code|tech|Ideas into software|Web;Mobile Apps;Cloud;Support
startup|Company or Startup|Professional|rocket-launch|tech|Building what comes next|Products;Services;Solutions
factory|Factory or Manufacturer|Professional|factory|build|Made with precision|Manufacturing;Wholesale;Exports
export|Import and Export|Professional|boat|sea|Trading across borders|Sourcing;Shipping;Documentation
digital|Digital Marketing|Professional|megaphone|pop|Get seen. Get chosen.|Social Media;Ads;Websites;Branding
agri|Fertilisers and Seeds|Farm|grains|leaf|Better seeds, better yield|Seeds;Fertilisers;Pesticides;Farm Advice
nursery|Plant Nursery|Farm|potted-plant|leaf|Grow something beautiful|Indoor Plants;Fruit Trees;Pots;Landscaping
tractor|Tractors and Farm Tools|Farm|tractor|build|Power for every field|Tractors;Spares;Rental;Service
poultry|Poultry and Feeds|Farm|egg|mithai|Healthy birds, healthy business|Chicks;Feed;Medicine
water|Water Plant|Everyday|drop|sea|Pure water, healthy life|20 Litre Cans;Cool Water;Function Orders
gas|Gas Agency|Everyday|fire|chilli|Safe flame, happy kitchen|New Connections;Refills;Stove Service
pooja|Pooja Store|Everyday|flower-lotus|mithai|Everything for your prayers|Pooja Items;Idols;Camphor;Garlands
gifts|Gifts and Toys|Everyday|gift|toy|Gifts that make them smile|Toys;Photo Gifts;Greeting Cards;Party Items
sports|Sports Shop|Everyday|cricket|power|Play to win|Cricket;Badminton;Jerseys;Trophies
flowers|Flower Shop|Everyday|flower-tulip|rose|Say it with flowers|Bouquets;Garlands;Event Flowers
temple|Temple|Community|flower-lotus|temple|Om Shanti|Daily Pooja;Annadanam;Special Darshan
church|Church|Community|cross|royal|All are welcome|Sunday Service;Prayer Meetings;Sunday School
mosque|Mosque|Community|mosque|leaf|In the name of Allah|Daily Prayers;Madrasa;Community Hall
ngo|NGO or Trust|Community|hand-heart|leaf|Together we care|Education;Health;Food;Volunteering
association|Association or Club|Community|users-three|corporate|Stronger together|Membership;Events;Welfare
party|Party or Campaign Office|Community|megaphone|power|With the people, for the people|Public Meetings;Membership;Helpline`;
  const B = {}, LIST = T.trim().split('\n').map(l => {
    const [id, name, cat, glyph, pal, tagline, services] = l.split('|');
    return (B[id] = { id, name, cat, glyph, pal, tagline, services: services.split(';') });
  });
  S.BIZ = B; S.BIZ_LIST = LIST; S.BIZ_CATS = [...new Set(LIST.map(b => b.cat))];

  /* What the trade is called on local boards: id | hi | te | ta | kn | ml | mr | gu | bn */
  const L = `
kirana|किराना एवं जनरल स्टोर|కిరాణా & జనరల్ స్టోర్స్|மளிகைக் கடை|ಕಿರಾಣಿ ಮತ್ತು ಜನರಲ್ ಸ್ಟೋರ್ಸ್|പലചരക്ക് കട|किराणा व जनरल स्टोअर्स|કરિયાણા અને જનરલ સ્ટોર|মুদি ও জেনারেল স্টোর
supermarket|सुपरमार्केट|సూపర్ మార్కెట్|சூப்பர் மார்க்கெட்|ಸೂಪರ್ ಮಾರ್ಕೆಟ್|സൂപ്പർ മാർക്കറ്റ്|सुपर मार्केट|સુપરમાર્કેટ|সুপার মার্কেট
vegetables|फल एवं सब्ज़ी भंडार|పండ్లు & కూరగాయలు|பழங்கள் & காய்கறிகள்|ಹಣ್ಣು ಮತ್ತು ತರಕಾರಿ|പഴം പച്ചക്കറി കട|फळे व भाजीपाला|ફળ અને શાકભાજી|ফল ও সবজি
dairy|डेयरी एवं दूध केंद्र|పాల డైరీ|பால் பண்ணை|ಹಾಲಿನ ಡೈರಿ|പാൽ വിതരണ കേന്ദ്രം|दूध डेअरी|દૂધ ડેરી|ডেয়ারি ও দুধ কেন্দ্র
meat|चिकन एवं मटन शॉप|చికెన్ & మటన్ సెంటర్|சிக்கன் & மட்டன் கடை|ಚಿಕನ್ ಮತ್ತು ಮಟನ್ ಸೆಂಟರ್|ചിക്കൻ & മട്ടൻ സ്റ്റാൾ|चिकन व मटण सेंटर|ચિકન અને મટન શોપ|চিকেন ও মাটন সেন্টার
sweets|मिठाई एवं नमकीन|స్వీట్స్ & నమ్కీన్|இனிப்பு & காரம்|ಸಿಹಿ ತಿಂಡಿಗಳು|മധുരപലഹാരങ്ങൾ|मिठाई व नमकीन|મીઠાઈ અને નમકીન|মিষ্টি ও নোনতা
bakery|बेकरी एवं केक|బేకరీ & కేక్స్|பேக்கரி & கேக்|ಬೇಕರಿ ಮತ್ತು ಕೇಕ್|ബേക്കറി & കേക്ക്|बेकरी व केक|બેકરી અને કેક|বেকারি ও কেক
restaurant|रेस्टोरेंट|రెస్టారెంట్|உணவகம்|ರೆಸ್ಟೋರೆಂಟ್|റെസ്റ്റോറന്റ്|रेस्टॉरंट|રેસ્ટોરન્ટ|রেস্তোরাঁ
veghotel|शुद्ध शाकाहारी भोजनालय|శుద్ధ శాకాహార భోజనశాల|சைவ உணவகம்|ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ ಹೋಟೆಲ್|വെജിറ്റേറിയൻ ഹോട്ടൽ|शुद्ध शाकाहारी भोजनालय|શુદ્ધ શાકાહારી ભોજનાલય|বিশুদ্ধ নিরামিষ ভোজনালয়
tiffin|टिफ़िन सेंटर|టిఫిన్ సెంటర్|டிபன் சென்டர்|ಟಿಫಿನ್ ಸೆಂಟರ್|ടിഫിൻ സെന്റർ|टिफिन सेंटर|ટિફિન સેન્ટર|টিফিন সেন্টার
biryani|बिरयानी हाउस|బిర్యానీ హౌస్|பிரியாணி ஹவுஸ்|ಬಿರಿಯಾನಿ ಹೌಸ್|ബിരിയാണി ഹൗസ്|बिर्याणी हाऊस|બિરયાની હાઉસ|বিরিয়ানি হাউস
tea|चाय और नाश्ता|టీ స్టాల్ & స్నాక్స్|தேநீர் கடை|ಚಹಾ ಅಂಗಡಿ|ചായക്കട|चहा व नाश्ता|ચા અને નાસ્તો|চা ও জলখাবার
juice|जूस एवं आइसक्रीम|జ్యూస్ & ఐస్ క్రీమ్|ஜூஸ் & ஐஸ்கிரீம்|ಜ್ಯೂಸ್ ಮತ್ತು ಐಸ್ ಕ್ರೀಮ್|ജ്യൂസ് & ഐസ്ക്രീം|ज्यूस व आइस्क्रीम|જ્યુસ અને આઈસ્ક્રીમ|জুস ও আইসক্রিম
catering|कैटरिंग सर्विस|కేటరింగ్ సర్వీసెస్|கேட்டரிங் சர்வீஸ்|ಕೇಟರಿಂಗ್ ಸೇವೆ|കാറ്ററിംഗ് സർവീസ്|केटरिंग सेवा|કેટરિંગ સર્વિસ|ক্যাটারিং সার্ভিস
pharmacy|मेडिकल स्टोर|మెడికల్ & జనరల్ స్టోర్స్|மருந்தகம்|ಔಷಧಿ ಅಂಗಡಿ|മെഡിക്കൽ സ്റ്റോർ|औषधी दुकान|દવાની દુકાન|ঔষধের দোকান
clinic|क्लिनिक|క్లినిక్|மருத்துவமனை|ಚಿಕಿತ್ಸಾಲಯ|ക്ലിനിക്|दवाखाना|દવાખાનું|চিকিৎসালয়
hospital|अस्पताल|ఆసుపత్రి|மருத்துவமனை|ಆಸ್ಪತ್ರೆ|ആശുപത്രി|रुग्णालय|હોસ્પિટલ|হাসপাতাল
dental|दंत चिकित्सालय|దంత వైద్యశాల|பல் மருத்துவமனை|ದಂತ ಚಿಕಿತ್ಸಾಲಯ|ദന്താശുപത്രി|दंत चिकित्सालय|દાંતનું દવાખાનું|দন্ত চিকিৎসালয়
textiles|वस्त्रालय एवं साड़ी|వస్త్రాలయం & శారీస్|ஜவுளி & சேலைகள்|ಬಟ್ಟೆ ಮತ್ತು ಸೀರೆ ಅಂಗಡಿ|ടെക്സ്റ്റൈൽസ് & സാരീസ്|कापड व साडी दालन|કાપડ અને સાડી|বস্ত্রালয় ও শাড়ি
tailor|टेलर्स|టైలర్స్|தையல் கடை|ಟೈಲರ್ಸ್|ടൈലേഴ്സ്|टेलर्स|દરજી|দর্জি
jewellery|ज्वैलर्स|జ్యువెలర్స్|நகைக் கடை|ಆಭರಣ ಮಳಿಗೆ|ജ്വല്ലറി|ज्वेलर्स|જ્વેલર્સ|জুয়েলার্স
footwear|फुटवियर|ఫుట్‌వేర్|காலணி கடை|ಪಾದರಕ್ಷೆ ಅಂಗಡಿ|ചെരുപ്പ് കട|पादत्राणे|ફૂટવેર|জুতার দোকান
salon|हेयर सैलून|హెయిర్ సెలూన్|முடி திருத்தகம்|ಹೇರ್ ಸಲೂನ್|ഹെയർ സലൂൺ|केश कर्तनालय|હેર સલૂન|হেয়ার সেলুন
parlour|ब्यूटी पार्लर|బ్యూటీ పార్లర్|அழகு நிலையம்|ಬ್ಯೂಟಿ ಪಾರ್ಲರ್|ബ്യൂട്ടി പാർലർ|ब्युटी पार्लर|બ્યુટી પાર્લર|বিউটি পার্লার
mobile|मोबाइल शॉप|మొబైల్ షాప్|மொபைல் கடை|ಮೊಬೈಲ್ ಅಂಗಡಿ|മൊബൈൽ ഷോപ്പ്|मोबाईल शॉप|મોબાઇલ શોપ|মোবাইল শপ
electronics|इलेक्ट्रॉनिक्स|ఎలక్ట్రానిక్స్|எலக்ட்ரானிக்ஸ்|ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್|ഇലക്ട്രോണിക്സ്|इलेक्ट्रॉनिक्स|ઇલેક્ટ્રોનિક્સ|ইলেকট্রনিক্স
electrical|इलेक्ट्रिकल्स|ఎలక్ట్రికల్స్|மின்சாதன கடை|ಎಲೆಕ್ಟ್ರಿಕಲ್ಸ್|ഇലക്ട്രിക്കൽസ്|इलेक्ट्रिकल्स|ઇલેક્ટ્રિકલ્સ|ইলেকট্রিক্যালস
hardware|हार्डवेयर एवं पेंट्स|హార్డ్‌వేర్ & పెయింట్స్|ஹார்டுவேர் & பெயிண்ட்ஸ்|ಹಾರ್ಡ್‌ವೇರ್ ಮತ್ತು ಪೇಂಟ್ಸ್|ഹാർഡ്‌വെയർ & പെയിന്റ്സ്|हार्डवेअर व पेंट्स|હાર્ડવેર અને પેઇન્ટ્સ|হার্ডওয়্যার ও পেইন্টস
furniture|फर्नीचर|ఫర్నిచర్|மரச்சாமான்கள்|ಪೀಠೋಪಕರಣಗಳು|ഫർണിച്ചർ|फर्निचर|ફર્નિચર|আসবাবপত্র
garage|ऑटो गैराज|ఆటో గ్యారేజ్|வாகன பழுதுபார்ப்பு|ಆಟೋ ಗ್ಯಾರೇಜ್|ഓട്ടോ ഗാരേജ്|ऑटो गॅरेज|ઓટો ગેરેજ|অটো গ্যারেজ
school|विद्यालय|పాఠశాల|பள்ளி|ಶಾಲೆ|വിദ്യാലയം|शाळा|શાળા|বিদ্যালয়
coaching|कोचिंग सेंटर|కోచింగ్ సెంటర్|பயிற்சி மையம்|ತರಬೇತಿ ಕೇಂದ್ರ|കോച്ചിംഗ് സെന്റർ|कोचिंग क्लासेस|કોચિંગ સેન્ટર|কোচিং সেন্টার
stationery|स्टेशनरी एवं ज़ेरॉक्स|స్టేషనరీ & జిరాక్స్|ஸ்டேஷனரி & ஜெராக்ஸ்|ಸ್ಟೇಷನರಿ ಮತ್ತು ಜೆರಾಕ್ಸ್|സ്റ്റേഷനറി & ഫോട്ടോസ്റ്റാറ്റ്|स्टेशनरी व झेरॉक्स|સ્ટેશનરી અને ઝેરોક્ષ|স্টেশনারি ও জেরক্স
printing|प्रिंटिंग प्रेस|ప్రింటింగ్ ప్రెస్|அச்சகம்|ಮುದ್ರಣಾಲಯ|പ്രിന്റിംഗ് പ്രസ്|मुद्रणालय|પ્રિન્ટિંગ પ્રેસ|ছাপাখানা
photo|फोटो स्टूडियो|ఫోటో స్టూడియో|போட்டோ ஸ்டுடியோ|ಫೋಟೋ ಸ್ಟುಡಿಯೋ|ഫോട്ടോ സ്റ്റുഡിയോ|फोटो स्टुडिओ|ફોટો સ્ટુડિયો|ফটো স্টুডিও
hotel|होटल एवं लॉज|హోటల్ & లాడ్జ్|தங்கும் விடுதி|ಹೋಟೆಲ್ ಮತ್ತು ಲಾಡ್ಜ್|ഹോട്ടൽ & ലോഡ്ജ്|हॉटेल व लॉज|હોટેલ અને લોજ|হোটেল ও লজ
travels|टूर्स एंड ट्रैवल्स|టూర్స్ & ట్రావెల్స్|டூர்ஸ் & டிராவல்ஸ்|ಟೂರ್ಸ್ ಮತ್ತು ಟ್ರಾವೆಲ್ಸ್|ടൂർസ് & ട്രാവൽസ്|टूर्स अँड ट्रॅव्हल्स|ટૂર્સ એન્ડ ટ્રાવેલ્સ|ট্যুরস অ্যান্ড ট্রাভেলস
realestate|रियल एस्टेट|రియల్ ఎస్టేట్|ரியல் எஸ்டேட்|ರಿಯಲ್ ಎಸ್ಟೇಟ್|റിയൽ എസ്റ്റേറ്റ്|रिअल इस्टेट|રિયલ એસ્ટેટ|রিয়েল এস্টেট
agri|खाद एवं बीज भंडार|ఎరువులు & విత్తనాలు|உரம் & விதைகள்|ಗೊಬ್ಬರ ಮತ್ತು ಬೀಜಗಳು|വളം & വിത്തുകൾ|खते व बियाणे|ખાતર અને બિયારણ|সার ও বীজ ভাণ্ডার
water|वाटर प्लांट|వాటర్ ప్లాంట్|குடிநீர் நிலையம்|ನೀರಿನ ಘಟಕ|വാട്ടർ പ്ലാന്റ്|वॉटर प्लांट|વોટર પ્લાન્ટ|ওয়াটার প্ল্যান্ট
pooja|पूजा सामग्री भंडार|పూజా సామగ్రి|பூஜை பொருட்கள்|ಪೂಜಾ ಸಾಮಗ್ರಿ|പൂജാ സാധനങ്ങൾ|पूजा साहित्य|પૂજા સામગ્રી|পূজার সামগ্রী
gifts|गिफ्ट्स एवं खिलौने|గిఫ్ట్స్ & టాయ్స్|பரிசு & பொம்மைகள்|ಉಡುಗೊರೆ ಮತ್ತು ಆಟಿಕೆಗಳು|സമ്മാനങ്ങൾ & കളിപ്പാട്ടങ്ങൾ|भेटवस्तू व खेळणी|ગિફ્ટ્સ અને રમકડાં|উপহার ও খেলনা`;
  const langs = ['hi', 'te', 'ta', 'kn', 'ml', 'mr', 'gu', 'bn']; S.BIZ_LOCAL = {};
  for (const l of L.trim().split('\n')) { const c = l.split('|'); S.BIZ_LOCAL[c[0]] = Object.fromEntries(langs.map((g, i) => [g, c[i + 1]])); }
  S.bizName = (id, lang) => (S.BIZ_LOCAL[id] || {})[lang] || (B[id] ? B[id].name : '');

  /* Notices and safety signs: id | words | icon | kind (stop, warn, must, safe, info) */
  S.SIGNS = `
noparking|No Parking|car|stop
nosmoking|No Smoking|cigarette-slash|stop
noentry|No Entry|prohibit|stop
nophotos|No Photography|camera|stop
nophones|Phones on Silent|device-mobile|must
cctv|You Are Under CCTV Surveillance|security-camera|info
danger|Danger: High Voltage|lightning|warn
wetfloor|Caution: Wet Floor|drop|warn
hot|Caution: Hot Surface|fire|warn
dog|Beware of Dog|dog|warn
work|Work in Progress|hard-hat|warn
exit|Emergency Exit|door|safe
firstaid|First Aid|first-aid|safe
extinguisher|Fire Extinguisher|fire-extinguisher|stop
washhands|Please Wash Your Hands|hand-soap|must
shoes|Please Remove Your Footwear|sneaker|must
silence|Silence Please|speaker-simple-slash|must
queue|Please Stand in Queue|users-three|must
bin|Use the Dustbin|trash|must
savewater|Save Water|drop|must
helmet|Helmet Compulsory|hard-hat|must
open|We Are Open|storefront|safe
closed|Sorry, We Are Closed|moon|stop
push|Push|arrow-right|info
pull|Pull|arrow-left|info
toilets|Toilets|toilet|info
lift|Lift|elevator|info
stairs|Stairs|stairs|info
reception|Reception|bell|info
parking|Parking|car-profile|info
access|Accessible Entrance|wheelchair|info
wifi|Free Wi-Fi|wifi-high|info
water|Drinking Water|drop|info
tolet|To Let|house|info
forsale|For Sale|tag|info
staffonly|Staff Only|users|stop
visitors|Visitors Must Sign In|pencil|must
deliveries|Deliveries|package|info
nochange|Please Give Exact Change|coins|info
upi|UPI Accepted Here|qr-code|info`.trim().split('\n').map(l => { const [id, text, glyph, kind] = l.split('|'); return { id, text, glyph, kind }; });
})(window.SmArt = window.SmArt || {});
