import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import "../DistrictPage.css";

export default function DistrictPage() {
  const { name } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const budget = queryParams.get("budget");
  const days = queryParams.get("days");
  const nights = queryParams.get("nights");
  const adults = queryParams.get("adults");
  const kids = queryParams.get("kids");
  const startDate = queryParams.get("startDate");

  const districtName = name || "Kasaragod";
  const [selectedActivities, setSelectedActivities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [expandedActivity, setExpandedActivity] = useState(null);

  const districtData = {
    Kasaragod: {
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200",
      activities: [
        { id: "bekal", name: "BEKAL FORT VISIT", icon: "🏰", desc: "Explore the massive 17th-century keyhole-shaped fort bordering the Arabian Sea. Great for photography and history walks." },
        { id: "ranipuram", name: "TREK AT RANIPURAM", icon: "🥾", desc: "Trek through the lush green 'Ooty of Kerala' with cool breezes and misty peaks." },
        { id: "valiyaparamba", name: "VALIYAPARAMBA BACKWATERS", icon: "🛶", desc: "Enjoy a tranquil houseboat ride through scenic backwaters and pristine islands." },
        { id: "ananthapura", name: "ANANTHAPURA LAKE TEMPLE", icon: "🛕", desc: "Visit the only lake temple in Kerala, famous for its legend of the vegetarian crocodile." },
        { id: "malik", name: "MALIK DEENAR MOSQUE", icon: "🕌", desc: "Experience the rich heritage of one of the oldest mosques in India with classic Kerala architecture." },
        { id: "posadigumpe", name: "POSADIGUMPE", icon: "⛰️", desc: "A hidden hill station offering panoramic views of the Western Ghats and the Arabian Sea." },
      ],
    },
    Kannur: {
      image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=1200",
      activities: [
        { id: "theyyam", name: "THEYYAM EXPERIENCE", icon: "🎭", desc: "Witness the spectacular ritualistic dance of gods, a vibrant cultural phenomenon unique to North Malabar." },
        { id: "muzhappilangad", name: "MUZHAPPILANGAD BEACH", icon: "🚙", desc: "Drive along India's longest drive-in beach and enjoy the sunset." },
        { id: "stangelo", name: "ST ANGELO FORT", icon: "🏰", desc: "Walk through this well-preserved 15th-century Portuguese coastal fort." },
        { id: "aralam", name: "ARALAM SANCTUARY", icon: "🐘", desc: "A wildlife sanctuary offering trekking and sightings of elephants, deer, and diverse flora." },
        { id: "muthappan", name: "PARASSINIKADAVU TEMPLE", icon: "🛕", desc: "A uniquely welcoming temple on the banks of the Valapattanam river." },
        { id: "dharmadam", name: "DHARMADAN ISLAND", icon: "🏝️", desc: "Walk to this uninhabited island during low tide for a secluded nature escape." },
      ],
    },
    Wayanad: {
      image: "https://images.unsplash.com/photo-1582142306909-195724d339c4?w=1200",
      activities: [
        { id: "edakkal", name: "EDAKKAL CAVES TREK", icon: "🧗", desc: "Hike up to see ancient petroglyphs and stunning valley views." },
        { id: "banasura", name: "BANASURA DAM BOATING", icon: "🚤", desc: "Boat in the serene reservoir of India's largest earth dam." },
        { id: "soochipara", name: "SOOCHIPARA FALLS", icon: "🌊", desc: "A majestic three-tiered waterfall perfect for a refreshing dip." },
        { id: "muthanga", name: "MUTHANGA SAFARI", icon: "🐅", desc: "Wildlife safari offering glimpses of elephants, bison, and tigers." },
        { id: "pookode", name: "POOKODE LAKE CANOEING", icon: "🛶", desc: "Peaceful freshwater lake surrounded by evergreen forests." },
        { id: "chembra", name: "CHEMBRA PEAK HIKE", icon: "⛰️", desc: "Challenging trek leading to a heart-shaped lake at the top." },
      ]
    },
    Kozhikode: {
      image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=1200",
      activities: [
        { id: "kappad", name: "KAPPAD BEACH VISIT", icon: "🏖️", desc: "Historic beach where Vasco da Gama landed in 1498." },
        { id: "smstreet", name: "SM STREET FOOD TOUR", icon: "🍲", desc: "Taste authentic Malabar cuisine and the famous Kozhikode Halwa." },
        { id: "beypore", name: "BEYPORE URU MAKING", icon: "⛴️", desc: "Watch artisans craft traditional wooden dhows (Urus) by hand." },
        { id: "kadalundi", name: "KADALUNDI BIRD SANCTUARY", icon: "🦅", desc: "Haven for migratory birds amidst scenic backwaters." },
        { id: "thusharagiri", name: "THUSHARAGIRI FALLS", icon: "🌊", desc: "Trek through plantations to reach these beautiful cascading waterfalls." },
        { id: "mananchira", name: "MANANCHIRA SQUARE", icon: "⛲", desc: "A peaceful park in the heart of the city built around a historic tank." },
      ]
    },
    Malappuram: {
      image: "https://images.unsplash.com/photo-1634300310635-6aa090499001?w=1200",
      activities: [
        { id: "kottakkunnu", name: "KOTTAKKUNNU PARK", icon: "🌳", desc: "Scenic hilltop park featuring an open-air theater and great sunset views." },
        { id: "kodikuthimala", name: "KODIKUTHIMALA TREK", icon: "🥾", desc: "Known as the 'Ooty of Malappuram', offering a breezy hilltop trek." },
        { id: "teak", name: "TEAK MUSEUM NILAMBUR", icon: "🌲", desc: "World's first teak museum, showcasing history and uses of the timber." },
        { id: "thirumandhamkunnu", name: "THIRUMANDHAMKUNNU TEMPLE", icon: "🛕", desc: "An important pilgrimage center known for its annual Pooram festival." },
        { id: "beyporeriver", name: "BEYPORE RIVER BOATING", icon: "🚤", desc: "Relaxing boat rides along the scenic river leading to the sea." },
        { id: "nedumkayam", name: "NEDUMKAYAM RAINFOREST", icon: "🌿", desc: "Dense tropical rainforests with rich biodiversity and wooden rest houses." },
      ]
    },
    Palakkad: {
      image: "https://images.unsplash.com/photo-1623944889288-cd147dbb517c?w=1200",
      activities: [
        { id: "palakkadfort", name: "PALAKKAD FORT VISIT", icon: "🏰", desc: "A beautifully preserved 18th-century fort built by Hyder Ali." },
        { id: "malampuzha", name: "MALAMPUZHA DAM & GARDENS", icon: "🏞️", desc: "Features a ropeway, rock garden, and boating in the reservoir." },
        { id: "silentvalley", name: "SILENT VALLEY PARK", icon: "🐒", desc: "Pristine rainforest home to the endangered lion-tailed macaque." },
        { id: "nelliyampathy", name: "NELLIYAMPATHY HILLS", icon: "⛰️", desc: "Scenic drive through tea and coffee plantations to misty viewpoints." },
        { id: "parambikulam", name: "PARAMBIKULAM TIGER RESERVE", icon: "🐅", desc: "Eco-tourism spot offering jungle safaris and bamboo rafting." },
        { id: "dhoni", name: "DHONI WATERFALLS TREK", icon: "🌊", desc: "A refreshing 3-hour trek through dense forests to a scenic waterfall." },
      ]
    },
    Thrissur: {
      image: "https://images.unsplash.com/photo-1635345647000-099009900990?w=1200",
      activities: [
        { id: "athirappilly", name: "ATHIRAPPILLY FALLS", icon: "🌊", desc: "The 'Niagara of India', an awe-inspiring 80-foot waterfall." },
        { id: "vadakkumnathan", name: "VADAKKUMNATHAN TEMPLE", icon: "🛕", desc: "Ancient Shiva temple known for its classic Kerala architecture." },
        { id: "pooram", name: "THRISSUR POORAM GROUND", icon: "🐘", desc: "The cultural heart of the city, famous for the grand Pooram festival." },
        { id: "guruvayur", name: "GURUVAYUR TEMPLE", icon: "🛕", desc: "One of the most sacred and important Krishna temples in India." },
        { id: "chavakkad", name: "CHAVAKKAD BEACH SUNSET", icon: "🌅", desc: "A pristine, uncrowded beach perfect for evening strolls." },
        { id: "punnathur", name: "PUNNATHUR ELEPHANT CAMP", icon: "🐘", desc: "Sanctuary housing over 50 captive elephants belonging to the temple." },
      ]
    },
    Ernakulam: {
      image: "https://images.unsplash.com/photo-1589982847851-d8f637aa66ec?w=1200",
      activities: [
        { id: "fortkochi", name: "FORT KOCHI HERITAGE WALK", icon: "🚶", desc: "Explore colonial architecture and iconic Chinese fishing nets." },
        { id: "marinedrive", name: "MARINE DRIVE BOATING", icon: "🚤", desc: "Scenic promenade and boat rides offering city skyline views." },
        { id: "jewtown", name: "JEW TOWN SHOPPING", icon: "🛍️", desc: "Browse antiques, spices, and visit the historic Paradesi Synagogue." },
        { id: "kathakali", name: "KERALA KATHAKALI CENTRE", icon: "🎭", desc: "Watch traditional, elaborate Kathakali dance performances." },
        { id: "hillpalace", name: "HILL PALACE MUSEUM", icon: "👑", desc: "Kerala's largest archaeological museum, once the Maharaja's residence." },
        { id: "willingdon", name: "WILLINGDON ISLAND TOUR", icon: "🏝️", desc: "A man-made island serving as a bustling commercial and tourist hub." },
      ]
    },
    Idukki: {
      image: "https://images.unsplash.com/photo-1593693397690-362ae9666ec2?w=1200",
      activities: [
        { id: "munnartea", name: "MUNNAR TEA GARDEN TOUR", icon: "🍃", desc: "Stroll through endless, rolling hills of manicured tea plantations." },
        { id: "eravikulam", name: "ERAVIKULAM NATIONAL PARK", icon: "🐐", desc: "Home to the endangered Nilgiri Tahr and stunning valley views." },
        { id: "idukkidam", name: "IDUKKI ARCH DAM VISIT", icon: "🌉", desc: "Marvel at one of Asia's highest arch dams built across a gorge." },
        { id: "thekkady", name: "THEKKADY WILDLIFE BOATING", icon: "🐘", desc: "Boat safari in Periyar Lake to spot wildlife coming to drink." },
        { id: "vagamon", name: "VAGAMON PINE FORESTS", icon: "🌲", desc: "Relaxing walks through misty, enchanting pine forest trails." },
        { id: "anayirangal", name: "ANAYIRANGAL DAM VIEW", icon: "🏞️", desc: "A scenic reservoir surrounded by lush tea estates and evergreen forests." },
      ]
    },
    Kottayam: {
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200",
      activities: [
        { id: "kumarakom", name: "KUMARAKOM HOUSEBOAT", icon: "🛥️", desc: "Cruise the serene backwaters on a traditional Kettuvallam." },
        { id: "vembanad", name: "VEMBANAD BIRD WATCHING", icon: "🦅", desc: "Spot rare migratory birds at the Kumarakom Bird Sanctuary." },
        { id: "illikkal", name: "ILLIKKAL KALLU TREK", icon: "⛰️", desc: "Trek to a dramatic rocky peak offering sweeping valley views." },
        { id: "marmal", name: "MARMAL WATERFALLS", icon: "🌊", desc: "A hidden, cascading waterfall nestled inside a private rubber estate." },
        { id: "vaikom", name: "VAIKOM TEMPLE VISIT", icon: "🛕", desc: "A historic Shiva temple renowned for its annual Vaikathashtami festival." },
        { id: "areekkal", name: "AREEKKAL FALLS", icon: "🌊", desc: "A beautiful, lesser-known waterfall surrounded by natural greenery." },
      ]
    },
    Alappuzha: {
      image: "https://images.unsplash.com/photo-1593693411515-c202e9742836?w=1200",
      activities: [
        { id: "shikara", name: "SHIKARA RIDE AT KUTTANAD", icon: "🛶", desc: "Navigate the narrow, picturesque canals of the 'Rice Bowl of Kerala'." },
        { id: "alappuzhabeach", name: "ALAPPUZHA BEACH SUNSET", icon: "🌅", desc: "Enjoy the evening breeze near the historic, ruined sea pier." },
        { id: "marari", name: "MARARI BEACH RELAXATION", icon: "🏖️", desc: "Unwind at a pristine, tranquil beach lined with coconut palms." },
        { id: "lighthouse", name: "LIGHTHOUSE VISIT", icon: "🗼", desc: "Climb the historic 19th-century lighthouse for panoramic coastal views." },
        { id: "mullakkal", name: "MULLAKKAL STREET WALK", icon: "🛍️", desc: "A vibrant market street perfect for local shopping and snacks." },
        { id: "ambalappuzha", name: "AMBALAPPUZHA TEMPLE", icon: "🛕", desc: "Famous for its unique 'Palpayasam' sweet offering and Kerala architecture." },
      ]
    },
    Pathanamthitta: {
      image: "https://images.unsplash.com/photo-1635345647000-099009900990?w=1200",
      activities: [
        { id: "gavi", name: "GAVI JUNGLE SAFARI", icon: "🚙", desc: "An eco-tourism haven for trekking, boating, and wildlife spotting." },
        { id: "konni", name: "KONNI ELEPHANT CAMP", icon: "🐘", desc: "Historic elephant training center offering rides and interactions." },
        { id: "adavi", name: "ADAVI CORACLE RIDING", icon: "🛶", desc: "Exciting bowl-boat rides on the serene Kallar River." },
        { id: "perunthenaruvi", name: "PERUNTHENARUVI FALLS", icon: "🌊", desc: "A wide, powerful waterfall flowing over a rocky bed." },
        { id: "sabarimala", name: "SABARIMALA PILGRIMAGE", icon: "🛕", desc: "One of the largest annual pilgrimage centers in the world." },
        { id: "aranmula", name: "ARANMULA MIRROR MAKING", icon: "🪞", desc: "Witness the creation of unique, hand-crafted metal mirrors." },
      ]
    },
    Kollam: {
      image: "https://images.unsplash.com/photo-1616509091215-5743da7e369c?w=1200",
      activities: [
        { id: "jatayu", name: "JATAYU EARTHS CENTER", icon: "🦅", desc: "Visit the world's largest bird sculpture and adventure park." },
        { id: "ashtamudi", name: "ASHTAMUDI LAKE BOATING", icon: "🛥️", desc: "Cruise through the multi-branched backwaters of Kollam." },
        { id: "thangassery", name: "THANGASSERY LIGHTHOUSE", icon: "🗼", desc: "A towering 144-foot lighthouse offering sweeping ocean views." },
        { id: "munroe", name: "MUNROE ISLAND CANOEING", icon: "🛶", desc: "Peaceful canoe rides through narrow, mangrove-fringed canals." },
        { id: "palaruvi", name: "PALARUVI WATERFALLS", icon: "💦", desc: "A breathtaking 'stream of milk' waterfall deep in the forest." },
        { id: "thenmala", name: "THENMALA ECO-TOURISM", icon: "🌿", desc: "India's first planned eco-tourism destination with trekking and boating." },
      ]
    },
    Thiruvananthapuram: {
      image: "https://images.unsplash.com/photo-1548013146-72479768bbf4?w=1200",
      activities: [
        { id: "padmanabhaswamy", name: "PADMANABHASWAMY TEMPLE", icon: "🛕", desc: "An opulent, historic temple renowned for its immense wealth and architecture." },
        { id: "kovalam", name: "KOVALAM BEACH SURFING", icon: "🏄", desc: "Enjoy the crescent-shaped beaches and vibrant coastal energy." },
        { id: "varkala", name: "VARKALA CLIFF DINING", icon: "🍽️", desc: "Dine on dramatic cliffs overlooking the majestic Arabian Sea." },
        { id: "napier", name: "NAPIER MUSEUM TOUR", icon: "🏛️", desc: "An architectural masterpiece housing ancient artifacts and bronze idols." },
        { id: "ponmudi", name: "PONMUDI HILL STATION", icon: "⛰️", desc: "A picturesque drive through winding roads to a misty, cool retreat." },
        { id: "poovar", name: "POOVAR ISLAND BACKWATERS", icon: "🚤", desc: "Where the lake, river, sea, and beach meet in a stunning confluence." },
      ]
    }
  };

  const currentDistrict = districtData[districtName] || districtData.Kasaragod;

  const toggleActivity = (activityId) => {
    setSelectedActivities((prev) =>
      prev.includes(activityId)
        ? prev.filter((a) => a !== activityId)
        : [...prev, activityId]
    );
  };

  const toggleInfo = (activityId, e) => {
    e.stopPropagation();
    setExpandedActivity(prev => prev === activityId ? null : activityId);
  };

  const submitToDatabase = async () => {
    if (selectedActivities.length === 0) {
      alert("Select at least one activity to add to your itinerary.");
      return;
    }

    // Pass the selected activities as query params to the HotelPage
    const activityParam = selectedActivities.join(',');

    try {
      setLoading(true);
      const res = await fetch("http://127.0.0.1:5000/saveTrip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ district: districtName, activities: selectedActivities }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Activities added to your package. Let's select your accommodation.");
        navigate(`/hotels/${districtName}?budget=${budget || ""}&days=${days || ""}&nights=${nights || ""}&adults=${adults || ""}&kids=${kids || ""}&startDate=${startDate || ""}&activities=${activityParam}`);
      } else {
        alert(data.message || data.error || "Unable to save trip details");
      }
    } catch {
      alert("Backend not running.");
    } finally {
      setLoading(false);
    }
  };

  const goToHotels = () => {
    const activityParam = selectedActivities.join(',');
    navigate(`/hotels/${districtName}?budget=${budget || ""}&days=${days || ""}&nights=${nights || ""}&adults=${adults || ""}&kids=${kids || ""}&startDate=${startDate || ""}&activities=${activityParam}`);
  };

  return (
    <div className="premium-container saas-entrance">
      <section
        className="premium-hero-bg"
        style={{ backgroundImage: `url(${currentDistrict.image})` }}
      >
        <div className="nav-bar">
          <button className="nav-link-btn" onClick={() => navigate("/")}>
            {"< Start Over"}
          </button>
        </div>

        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title">Step 1: Discover {districtName}</h1>
            <p className="hero-tagline">
              Curate the experiences for your personalized travel package.
              {budget && days && ` (Budget: ₹${budget} | ${days} Days)`}
            </p>
          </div>
        </div>
      </section>

      <section className="selection-content">
        <div className="text-center">
          <h2 className="selection-headline">Build Your Itinerary</h2>
          <p className="selection-subtext">
            {selectedActivities.length} activities selected for your custom route
          </p>
        </div>

        <div className="premium-grid">
          {currentDistrict.activities.map((act, index) => (
            <div
              key={act.id}
              className={`premium-card saas-card-hover ${selectedActivities.includes(act.id) ? "active" : ""}`}
              onClick={() => toggleActivity(act.id)}
              style={{ animation: `saas-stagger-in ${0.4 + index * 0.1}s var(--primary-ease) forwards` }}
            >
              <div className="card-main-content">
                <span className="card-icon">{act.icon}</span>
                <span className="card-label">{act.name}</span>
                <button 
                  className="info-btn" 
                  onClick={(e) => toggleInfo(act.id, e)}
                  title="What to expect"
                >
                  i
                </button>
              </div>
              {expandedActivity === act.id && (
                <div className="card-description">
                  {act.desc}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="button-center">
          <button
            className="premium-btn confirm-btn"
            onClick={submitToDatabase}
            disabled={loading}
          >
            {loading ? "Saving..." : "Confirm Trip"}
          </button>

          <button className="premium-btn view-btn" onClick={goToHotels}>
            Skip to Hotels
          </button>
        </div>
      </section>
    </div>
  );
}
