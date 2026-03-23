import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "../HotelPage.css";

export default function HotelPage() {
  const navigate = useNavigate();
  const { name } = useParams();
  const location = useLocation();
  const [hotelStatuses, setHotelStatuses] = useState({});
  const [showNoBudgetModal, setShowNoBudgetModal] = useState(false);

  useEffect(() => {
    const savedStatuses = JSON.parse(localStorage.getItem("hotelStatuses") || "{}");
    setHotelStatuses(savedStatuses);
  }, []);

  const queryParams = new URLSearchParams(location.search);
  const budget = queryParams.get("budget");
  const days = queryParams.get("days");
  const nights = queryParams.get("nights");
  const adults = queryParams.get("adults");
  const kids = queryParams.get("kids");
  const startDate = queryParams.get("startDate");
  const activitiesParam = queryParams.get("activities");
  const highlightHotel = queryParams.get("highlight");
  const selectedActivityIds = activitiesParam ? activitiesParam.split(',') : [];

  const districtName = name ? decodeURIComponent(name) : "Kasaragod";
  const formattedDistrict =
    districtName.charAt(0).toUpperCase() + districtName.slice(1).toLowerCase();

  const districtHotels = {
    Kasaragod: [
      { hid: 85, name: "Halifax INN", description: "Comfortable budget stay near Bekal.", rating: "4.2", tags: ["Budget"], activities: ["bekal"], basePrice: 1200, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 86, name: "Chandralayam Heritage Homestay", description: "Traditional heritage experience.", rating: "4.5", tags: ["Heritage"], activities: ["bekal"], basePrice: 1800, image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800" },
      { hid: 87, name: "Hotel Bekal International", description: "Quality stay near Bekal Fort.", rating: "4.3", tags: ["Hotel"], activities: ["bekal"], basePrice: 1500, image: "https://www.joonsquare.com/usermanage/image/business/hotel-bekal-international-kasaragod-19687/hotel-bekal-international-kasaragod-hotel-bekal-04.jpg" },
      { hid: 88, name: "Oaks Residency Bekal", description: "Quality stay near Bekal Fort.", rating: "4.3", tags: ["Hotel"], activities: ["bekal"], basePrice: 1800, image: "https://www.joonsquare.com/usermanage/image/business/hotel-bekal-international-kasaragod-19687/hotel-bekal-international-kasaragod-hotel-bekal-04.jpg" },
      { hid: 89, name: "Bekal Village Homestay", description: "Quality stay near Bekal Fort.", rating: "4.3", tags: ["Hotel"], activities: ["bekal"], basePrice: 3500, image: "https://www.joonsquare.com/usermanage/image/business/hotel-bekal-international-kasaragod-19687/hotel-bekal-international-kasaragod-hotel-bekal-04.jpg" },
      { hid: 90, name: "Malabar Ocean Front Resort & Spa", description: "Quality stay near Bekal Fort.", rating: "4.3", tags: ["Hotel"], activities: ["bekal"], basePrice: 4500, image: "https://www.joonsquare.com/usermanage/image/business/hotel-bekal-international-kasaragod-19687/hotel-bekal-international-kasaragod-hotel-bekal-04.jpg" },

      { hid: 101, name: "Ranipuram Hill View", description: "Stunning mountain vistas.", rating: "4.3", tags: ["Mountain"], activities: ["ranipuram"], basePrice: 2500, image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800" },
      { hid: 102, name: "Misty Heights Resort", description: "Stay above the clouds.", rating: "4.5", tags: ["Resort"], activities: ["ranipuram"], basePrice: 4500, image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800" },
      { hid: 103, name: "Valiyaparamba Houseboats", description: "Luxury floating experience.", rating: "4.7", tags: ["Houseboat"], activities: ["valiyaparamba"], basePrice: 8500, image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800" },
      { hid: 104, name: "Island Breeze Homestay", description: "Quiet island life.", rating: "4.4", tags: ["Homestay"], activities: ["valiyaparamba"], basePrice: 2000, image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800" },
      { hid: 105, name: "Serene Woods Stay", description: "Peaceful forest retreat.", rating: "4.2", tags: ["Nature"], activities: ["ananthapura"], basePrice: 3000, image: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=800" },
      { hid: 106, name: "Lake Temple Guest House", description: "Close to the sacred temple.", rating: "4.0", tags: ["Budget"], activities: ["ananthapura"], basePrice: 1200, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 107, name: "City Plaza Kasaragod", description: "Convenient urban stay.", rating: "4.1", tags: ["City"], activities: ["malik"], basePrice: 2200, image: "https://images.unsplash.com/photo-1551882547-ff43c63ebe5e?w=800" },
      { hid: 108, name: "Kasaragod Heritage Inn", description: "Classic hospitality.", rating: "4.3", tags: ["Inn"], activities: ["malik"], basePrice: 1600, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 109, name: "Hilltop Retreat", description: "Panoramic valley views.", rating: "4.4", tags: ["View"], activities: ["posadigumpe"], basePrice: 3500, image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800" }
    ],
    Kannur: [
      { hid: 201, name: "Theyyam Heritage Home", description: "Experience the culture of Malabar.", rating: "4.4", tags: ["Heritage"], activities: ["theyyam"], basePrice: 1500, image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800" },
      { hid: 202, name: "North Malabar Stay", description: "Authentic local hospitality.", rating: "4.2", tags: ["Homestay"], activities: ["theyyam"], basePrice: 2800, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 203, name: "Muzhappilangad Beach Resort", description: "Stay right by the drive-in beach.", rating: "4.6", tags: ["Beach Front"], activities: ["muzhappilangad"], basePrice: 4500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 204, name: "Drive-In Beach Inn", description: "Affordable beachside stay.", rating: "4.0", tags: ["Budget"], activities: ["muzhappilangad"], basePrice: 1800, image: "https://images.unsplash.com/photo-1551882547-ff43c63ebe5e?w=800" },
      { hid: 205, name: "Fort View Residency", description: "Overlooking the historic fort.", rating: "4.3", tags: ["City View"], activities: ["stangelo"], basePrice: 2200, image: "https://images.unsplash.com/photo-1582719478250-c89cae4df85b?w=800" },
      { hid: 206, name: "Oceanic Stay Kannur", description: "Modern comfort near the coast.", rating: "4.1", tags: ["Comfort"], activities: ["stangelo"], basePrice: 3200, image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800" },
      { hid: 207, name: "Aralam Wildlife Resort", description: "Deep in the heart of nature.", rating: "4.5", tags: ["Nature"], activities: ["aralam"], basePrice: 5500, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" },
      { hid: 208, name: "Forest Edge Homestay", description: "Quiet stay near the sanctuary.", rating: "4.4", tags: ["Eco-friendly"], activities: ["aralam"], basePrice: 2500, image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800" },
      { hid: 209, name: "Temple View Guest House", description: "Walkable to the sacred temple.", rating: "4.1", tags: ["Pilgrimage"], activities: ["muthappan"], basePrice: 1200, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" }
    ],
    Wayanad: [
      { hid: 13, name: "Grand Wayanad Resort", description: "A wonderful stay in Wayanad.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["edakkal"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 14, name: "Premium Wayanad Stay", description: "A wonderful stay in Wayanad.", rating: "4.5", tags: ["Premium", "Views"], activities: ["banasura"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 15, name: "Authentic Wayanad Homestay", description: "A wonderful stay in Wayanad.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["soochipara"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 16, name: "Wayanad City Inn", description: "A wonderful stay in Wayanad.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["muthanga"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 17, name: "Wayanad Budget Lodge", description: "A wonderful stay in Wayanad.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["pookode"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 18, name: "Nature Retreat Wayanad", description: "A wonderful stay in Wayanad.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["chembra"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Kozhikode: [
      { hid: 19, name: "Grand Kozhikode Resort", description: "A wonderful stay in Kozhikode.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["kappad", "smstreet", "beypore"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 20, name: "Premium Kozhikode Stay", description: "A wonderful stay in Kozhikode.", rating: "4.5", tags: ["Premium", "Views"], activities: ["kadalundi", "thusharagiri", "mananchira"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 21, name: "Authentic Kozhikode Homestay", description: "A wonderful stay in Kozhikode.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["kappad", "kadalundi", "thusharagiri"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 22, name: "Kozhikode City Inn", description: "A wonderful stay in Kozhikode.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["smstreet", "beypore", "mananchira"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 23, name: "Kozhikode Budget Lodge", description: "A wonderful stay in Kozhikode.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["kappad", "beypore", "thusharagiri"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 24, name: "Nature Retreat Kozhikode", description: "A wonderful stay in Kozhikode.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["smstreet", "kadalundi", "mananchira"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Malappuram: [
      { hid: 25, name: "Grand Malappuram Resort", description: "A wonderful stay in Malappuram.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["kottakkunnu", "kodikuthimala", "teak"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 26, name: "Premium Malappuram Stay", description: "A wonderful stay in Malappuram.", rating: "4.5", tags: ["Premium", "Views"], activities: ["thirumandhamkunnu", "beyporeriver", "nedumkayam"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 27, name: "Authentic Malappuram Homestay", description: "A wonderful stay in Malappuram.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["kottakkunnu", "thirumandhamkunnu", "beyporeriver"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 28, name: "Malappuram City Inn", description: "A wonderful stay in Malappuram.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["kodikuthimala", "teak", "nedumkayam"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 29, name: "Malappuram Budget Lodge", description: "A wonderful stay in Malappuram.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["kottakkunnu", "teak", "beyporeriver"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 30, name: "Nature Retreat Malappuram", description: "A wonderful stay in Malappuram.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["kodikuthimala", "thirumandhamkunnu", "nedumkayam"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Palakkad: [
      { hid: 31, name: "Grand Palakkad Resort", description: "A wonderful stay in Palakkad.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["palakkadfort", "malampuzha", "silentvalley"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 32, name: "Premium Palakkad Stay", description: "A wonderful stay in Palakkad.", rating: "4.5", tags: ["Premium", "Views"], activities: ["nelliyampathy", "parambikulam", "dhoni"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 33, name: "Authentic Palakkad Homestay", description: "A wonderful stay in Palakkad.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["palakkadfort", "nelliyampathy", "parambikulam"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 34, name: "Palakkad City Inn", description: "A wonderful stay in Palakkad.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["malampuzha", "silentvalley", "dhoni"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 35, name: "Palakkad Budget Lodge", description: "A wonderful stay in Palakkad.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["palakkadfort", "silentvalley", "parambikulam"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 36, name: "Nature Retreat Palakkad", description: "A wonderful stay in Palakkad.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["malampuzha", "nelliyampathy", "dhoni"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Thrissur: [
      { hid: 37, name: "Grand Thrissur Resort", description: "A wonderful stay in Thrissur.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["athirappilly", "vadakkumnathan", "pooram"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 38, name: "Premium Thrissur Stay", description: "A wonderful stay in Thrissur.", rating: "4.5", tags: ["Premium", "Views"], activities: ["guruvayur", "chavakkad", "punnathur"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 39, name: "Authentic Thrissur Homestay", description: "A wonderful stay in Thrissur.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["athirappilly", "guruvayur", "chavakkad"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 40, name: "Thrissur City Inn", description: "A wonderful stay in Thrissur.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["vadakkumnathan", "pooram", "punnathur"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 41, name: "Thrissur Budget Lodge", description: "A wonderful stay in Thrissur.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["athirappilly", "pooram", "chavakkad"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 42, name: "Nature Retreat Thrissur", description: "A wonderful stay in Thrissur.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["vadakkumnathan", "guruvayur", "punnathur"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Ernakulam: [
      { hid: 43, name: "Grand Ernakulam Resort", description: "A wonderful stay in Ernakulam.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["fortkochi", "marinedrive", "jewtown"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 44, name: "Premium Ernakulam Stay", description: "A wonderful stay in Ernakulam.", rating: "4.5", tags: ["Premium", "Views"], activities: ["kathakali", "hillpalace", "willingdon"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 45, name: "Authentic Ernakulam Homestay", description: "A wonderful stay in Ernakulam.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["fortkochi", "kathakali", "hillpalace"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 46, name: "Ernakulam City Inn", description: "A wonderful stay in Ernakulam.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["marinedrive", "jewtown", "willingdon"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 47, name: "Ernakulam Budget Lodge", description: "A wonderful stay in Ernakulam.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["fortkochi", "jewtown", "hillpalace"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 48, name: "Nature Retreat Ernakulam", description: "A wonderful stay in Ernakulam.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["marinedrive", "kathakali", "willingdon"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Idukki: [
      { hid: 49, name: "Grand Idukki Resort", description: "A wonderful stay in Idukki.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["munnartea", "eravikulam", "idukkidam"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 50, name: "Premium Idukki Stay", description: "A wonderful stay in Idukki.", rating: "4.5", tags: ["Premium", "Views"], activities: ["thekkady", "vagamon", "anayirangal"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 51, name: "Authentic Idukki Homestay", description: "A wonderful stay in Idukki.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["munnartea", "thekkady", "vagamon"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 52, name: "Idukki City Inn", description: "A wonderful stay in Idukki.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["eravikulam", "idukkidam", "anayirangal"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 53, name: "Idukki Budget Lodge", description: "A wonderful stay in Idukki.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["munnartea", "idukkidam", "vagamon"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 54, name: "Nature Retreat Idukki", description: "A wonderful stay in Idukki.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["eravikulam", "thekkady", "anayirangal"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Kottayam: [
      { hid: 55, name: "Grand Kottayam Resort", description: "A wonderful stay in Kottayam.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["kumarakom", "vembanad", "illikkal"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 56, name: "Premium Kottayam Stay", description: "A wonderful stay in Kottayam.", rating: "4.5", tags: ["Premium", "Views"], activities: ["marmal", "vaikom", "areekkal"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 57, name: "Authentic Kottayam Homestay", description: "A wonderful stay in Kottayam.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["kumarakom", "marmal", "vaikom"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 58, name: "Kottayam City Inn", description: "A wonderful stay in Kottayam.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["vembanad", "illikkal", "areekkal"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 59, name: "Kottayam Budget Lodge", description: "A wonderful stay in Kottayam.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["kumarakom", "illikkal", "vaikom"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 60, name: "Nature Retreat Kottayam", description: "A wonderful stay in Kottayam.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["vembanad", "marmal", "areekkal"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Thrissur: [
      { hid: 37, name: "Grand Thrissur Resort", description: "A wonderful stay in Thrissur.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["athirappilly", "vadakkumnathan", "pooram"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 38, name: "Premium Thrissur Stay", description: "A wonderful stay in Thrissur.", rating: "4.5", tags: ["Premium", "Views"], activities: ["guruvayur", "chavakkad", "punnathur"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 39, name: "Authentic Thrissur Homestay", description: "A wonderful stay in Thrissur.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["athirappilly", "guruvayur", "chavakkad"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 40, name: "Thrissur City Inn", description: "A wonderful stay in Thrissur.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["vadakkumnathan", "pooram", "punnathur"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 41, name: "Thrissur Budget Lodge", description: "A wonderful stay in Thrissur.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["athirappilly", "pooram", "chavakkad"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 42, name: "Nature Retreat Thrissur", description: "A wonderful stay in Thrissur.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["vadakkumnathan", "guruvayur", "punnathur"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Ernakulam: [
      { hid: 43, name: "Grand Ernakulam Resort", description: "A wonderful stay in Ernakulam.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["fortkochi", "marinedrive", "jewtown"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 44, name: "Premium Ernakulam Stay", description: "A wonderful stay in Ernakulam.", rating: "4.5", tags: ["Premium", "Views"], activities: ["kathakali", "hillpalace", "willingdon"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 45, name: "Authentic Ernakulam Homestay", description: "A wonderful stay in Ernakulam.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["fortkochi", "kathakali", "hillpalace"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 46, name: "Ernakulam City Inn", description: "A wonderful stay in Ernakulam.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["marinedrive", "jewtown", "willingdon"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 47, name: "Ernakulam Budget Lodge", description: "A wonderful stay in Ernakulam.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["fortkochi", "jewtown", "hillpalace"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 48, name: "Nature Retreat Ernakulam", description: "A wonderful stay in Ernakulam.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["marinedrive", "kathakali", "willingdon"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Idukki: [
      { hid: 49, name: "Grand Idukki Resort", description: "A wonderful stay in Idukki.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["munnartea", "eravikulam", "idukkidam"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 50, name: "Premium Idukki Stay", description: "A wonderful stay in Idukki.", rating: "4.5", tags: ["Premium", "Views"], activities: ["thekkady", "vagamon", "anayirangal"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 51, name: "Authentic Idukki Homestay", description: "A wonderful stay in Idukki.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["munnartea", "thekkady", "vagamon"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 52, name: "Idukki City Inn", description: "A wonderful stay in Idukki.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["eravikulam", "idukkidam", "anayirangal"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 53, name: "Idukki Budget Lodge", description: "A wonderful stay in Idukki.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["munnartea", "idukkidam", "vagamon"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 54, name: "Nature Retreat Idukki", description: "A wonderful stay in Idukki.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["eravikulam", "thekkady", "anayirangal"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Kottayam: [
      { hid: 55, name: "Grand Kottayam Resort", description: "A wonderful stay in Kottayam.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["kumarakom", "vembanad", "illikkal"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 56, name: "Premium Kottayam Stay", description: "A wonderful stay in Kottayam.", rating: "4.5", tags: ["Premium", "Views"], activities: ["marmal", "vaikom", "areekkal"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 57, name: "Authentic Kottayam Homestay", description: "A wonderful stay in Kottayam.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["kumarakom", "marmal", "vaikom"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 58, name: "Kottayam City Inn", description: "A wonderful stay in Kottayam.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["vembanad", "illikkal", "areekkal"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 59, name: "Kottayam Budget Lodge", description: "A wonderful stay in Kottayam.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["kumarakom", "illikkal", "vaikom"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 60, name: "Nature Retreat Kottayam", description: "A wonderful stay in Kottayam.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["vembanad", "marmal", "areekkal"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Alappuzha: [
      { hid: 61, name: "Grand Alappuzha Resort", description: "A wonderful stay in Alappuzha.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["shikara", "alappuzhabeach", "marari"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 62, name: "Premium Alappuzha Stay", description: "A wonderful stay in Alappuzha.", rating: "4.5", tags: ["Premium", "Views"], activities: ["lighthouse", "mullakkal", "ambalappuzha"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 63, name: "Authentic Alappuzha Homestay", description: "A wonderful stay in Alappuzha.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["shikara", "lighthouse", "mullakkal"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 64, name: "Alappuzha City Inn", description: "A wonderful stay in Alappuzha.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["alappuzhabeach", "marari", "ambalappuzha"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 65, name: "Alappuzha Budget Lodge", description: "A wonderful stay in Alappuzha.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["shikara", "marari", "mullakkal"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 66, name: "Nature Retreat Alappuzha", description: "A wonderful stay in Alappuzha.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["alappuzhabeach", "lighthouse", "ambalappuzha"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Pathanamthitta: [
      { hid: 67, name: "Grand Pathanamthitta Resort", description: "A wonderful stay in Pathanamthitta.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["gavi", "konni", "adavi"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 68, name: "Premium Pathanamthitta Stay", description: "A wonderful stay in Pathanamthitta.", rating: "4.5", tags: ["Premium", "Views"], activities: ["perunthenaruvi", "sabarimala", "aranmula"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 69, name: "Authentic Pathanamthitta Homestay", description: "A wonderful stay in Pathanamthitta.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["gavi", "perunthenaruvi", "sabarimala"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 70, name: "Pathanamthitta City Inn", description: "A wonderful stay in Pathanamthitta.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["konni", "adavi", "aranmula"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 71, name: "Pathanamthitta Budget Lodge", description: "A wonderful stay in Pathanamthitta.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["gavi", "adavi", "sabarimala"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 72, name: "Nature Retreat Pathanamthitta", description: "A wonderful stay in Pathanamthitta.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["konni", "perunthenaruvi", "aranmula"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Kollam: [
      { hid: 73, name: "Grand Kollam Resort", description: "A wonderful stay in Kollam.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["jatayu", "ashtamudi", "thangassery"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 74, name: "Premium Kollam Stay", description: "A wonderful stay in Kollam.", rating: "4.5", tags: ["Premium", "Views"], activities: ["munroe", "palaruvi", "thenmala"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 75, name: "Authentic Kollam Homestay", description: "A wonderful stay in Kollam.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["jatayu", "munroe", "palaruvi"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 76, name: "Kollam City Inn", description: "A wonderful stay in Kollam.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["ashtamudi", "thangassery", "thenmala"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 77, name: "Kollam Budget Lodge", description: "A wonderful stay in Kollam.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["jatayu", "thangassery", "palaruvi"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 78, name: "Nature Retreat Kollam", description: "A wonderful stay in Kollam.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["ashtamudi", "munroe", "thenmala"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Thiruvananthapuram: [
      { hid: 79, name: "Grand Thiruvananthapuram Resort", description: "A wonderful stay in Thiruvananthapuram.", rating: "4.8", tags: ["Luxury", "Spa"], activities: ["padmanabhaswamy", "kovalam", "varkala"], basePrice: 15000, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800" },
      { hid: 80, name: "Premium Thiruvananthapuram Stay", description: "A wonderful stay in Thiruvananthapuram.", rating: "4.5", tags: ["Premium", "Views"], activities: ["napier", "ponmudi", "poovar"], basePrice: 8500, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
      { hid: 81, name: "Authentic Thiruvananthapuram Homestay", description: "A wonderful stay in Thiruvananthapuram.", rating: "4.7", tags: ["Homestay", "Authentic"], activities: ["padmanabhaswamy", "napier", "ponmudi"], basePrice: 3500, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { hid: 82, name: "Thiruvananthapuram City Inn", description: "A wonderful stay in Thiruvananthapuram.", rating: "4.2", tags: ["Mid-range", "Comfort"], activities: ["kovalam", "varkala", "poovar"], basePrice: 4500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
      { hid: 83, name: "Thiruvananthapuram Budget Lodge", description: "A wonderful stay in Thiruvananthapuram.", rating: "3.6", tags: ["Lodge", "Budget"], activities: ["padmanabhaswamy", "varkala", "ponmudi"], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },
      { hid: 84, name: "Nature Retreat Thiruvananthapuram", description: "A wonderful stay in Thiruvananthapuram.", rating: "4.6", tags: ["Resort", "Nature"], activities: ["kovalam", "napier", "poovar"], basePrice: 6000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800" }
    ],
    Other: [
      { hid: 999, name: "Classic Tourist Home", description: "Budget stay.", rating: "3.5", tags: ["Budget"], activities: [], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" }
    ]
  };

  const activityNames = {
    bekal: "Bekal Fort Visit", ranipuram: "Trek at Ranipuram", valiyaparamba: "Valiyaparamba Backwaters",
    ananthapura: "Ananthapura Lake Temple", malik: "Malik Deenar Mosque", posadigumpe: "Posadigumpe",
    theyyam: "Theyyam Experience", muzhappilangad: "Muzhappilangad Beach", stangelo: "St Angelo Fort",
    aralam: "Aralam Sanctuary", muthappan: "Parassinikadavu Temple", dharmadam: "Dharmadan Island",
    edakkal: "Edakkal Caves Trek", banasura: "Banasura Dam Boating", soochipara: "Soochipara Falls",
    muthanga: "Muthanga Safari", pookode: "Pookode Lake Canoeing", chembra: "Chembra Peak Hike",
    kappad: "Kappad Beach", smstreet: "SM Street Food", beypore: "Beypore Uru Making",
    kadalundi: "Kadalundi Bird Sanctuary", thusharagiri: "Thusharagiri Falls", mananchira: "Mananchira Square",
    kottakkunnu: "Kottakkunnu Park", kodikuthimala: "Kodikuthimala Trek", teak: "Teak Museum",
    thirumandhamkunnu: "Thirumandhamkunnu Temple", beyporeriver: "Beypore River Boating", nedumkayam: "Nedumkayam Rainforest",
    palakkadfort: "Palakkad Fort", malampuzha: "Malampuzha Dam", silentvalley: "Silent Valley",
    nelliyampathy: "Nelliyampathy Hills", parambikulam: "Parambikulam Tiger Reserve", dhoni: "Dhoni Waterfalls",
    athirappilly: "Athirappilly Falls", vadakkumnathan: "Vadakkumnathan Temple", pooram: "Thrissur Pooram Ground",
    guruvayur: "Guruvayur Temple", chavakkad: "Chavakkad Beach", punnathur: "Punnathur Elephant Camp",
    fortkochi: "Fort Kochi Heritage", marinedrive: "Marine Drive Boating", jewtown: "Jew Town Shopping",
    kathakali: "Kathakali Centre", hillpalace: "Hill Palace Museum", willingdon: "Willingdon Island",
    munnartea: "Munnar Tea Garden", eravikulam: "Eravikulam Park", idukkidam: "Idukki Arch Dam",
    thekkady: "Thekkady Wildlife", vagamon: "Vagamon Pine Forests", anayirangal: "Anayirangal Dam View",
    kumarakom: "Kumarakom Houseboat", vembanad: "Vembanad Bird Watching", illikkal: "Illikkal Kallu Trek",
    marmal: "Marmal Waterfalls", vaikom: "Vaikom Temple Visit", areekkal: "Areekkal Falls",
    shikara: "Shikara Ride", alappuzhabeach: "Alappuzha Beach", marari: "Marari Beach",
    lighthouse: "Lighthouse Visit", mullakkal: "Mullakkal Street", ambalappuzha: "Ambalappuzha Temple",
    gavi: "Gavi Jungle Safari", konni: "Konni Elephant Camp", adavi: "Adavi Coracle Riding",
    perunthenaruvi: "Perunthenaruvi Falls", sabarimala: "Sabarimala Pilgrimage", aranmula: "Aranmula Mirror Making",
    jatayu: "Jatayu Earths Center", ashtamudi: "Ashtamudi Lake Boating", thangassery: "Thangassery Lighthouse",
    munroe: "Munroe Island Canoeing", palaruvi: "Palaruvi Waterfalls", thenmala: "Thenmala Eco-Tourism",
    padmanabhaswamy: "Padmanabhaswamy Temple", kovalam: "Kovalam Beach", varkala: "Varkala Cliff Dining",
    napier: "Napier Museum Tour", ponmudi: "Ponmudi Hill Station", poovar: "Poovar Island Backwaters"
  };

  const hotelDistances = {
    85: { bekal: 2.0, malik: 3.0 },
    86: { valiyaparamba: 4.0, ananthapura: 5.0 },
    87: { bekal: 1.0, ranipuram: 6.0 },
    88: { bekal: 0.5 },
    201: { theyyam: 1.2 },
    203: { muzhappilangad: 0.8 },
    205: { stangelo: 0.5 },
    13: { edakkal: 1.5, banasura: 3.5, soochipara: 5.5 },
    14: { muthanga: 2.7, pookode: 4.7, chembra: 6.7 },
    19: { kappad: 1.5, smstreet: 3.5, beypore: 5.5 },
    25: { kottakkunnu: 1.5, kodikuthimala: 3.5, teak: 5.5 },
    31: { palakkadfort: 1.5, malampuzha: 3.5, silentvalley: 5.5 },
    37: { athirappilly: 1.5, vadakkumnathan: 3.5, pooram: 5.5 },
    43: { fortkochi: 1.5, marinedrive: 3.5, jewtown: 5.5 },
    49: { munnartea: 1.5, eravikulam: 3.5, idukkidam: 5.5 },
    55: { kumarakom: 1.5, vembanad: 3.5, illikkal: 5.5 },
    61: { shikara: 1.5, alappuzhabeach: 3.5, marari: 5.5 },
    67: { gavi: 1.5, konni: 3.5, adavi: 5.5 },
    73: { jatayu: 1.5, ashtamudi: 3.5, thangassery: 5.5 },
    79: { padmanabhaswamy: 1.5, kovalam: 3.5, varkala: 5.5 }
  };

  const hotelsInDistrict = districtHotels[formattedDistrict] || districtHotels["Other"];
  const tripDays = parseInt(days || "1");
  const tripBudget = parseInt(budget || "999999");
  const tripNights = parseInt(nights || (tripDays > 1 ? tripDays - 1 : 1));

  const hotelsWithBudgetSuggestions = hotelsInDistrict.map(hotel => {
    const totalRoomCost = hotel.basePrice * tripNights;
    return {
      ...hotel,
      isWithinBudget: totalRoomCost <= tripBudget,
      estimatedCost: totalRoomCost
    };
  });

  const getRoomsForHotel = (hotel) => {
    const basePrice = hotel.basePrice;
    return [
      { type: "Standard Room", price: basePrice },
      { type: "Deluxe Room", price: Math.round(basePrice * 1.5) },
      { type: "Premium Room", price: Math.round(basePrice * 2.2) }
    ].filter(room => (room.price * tripNights) <= tripBudget).slice(0, 3);
  };

  const getCommuteDescription = (hotelId, currentActId = null) => {
    const distances = hotelDistances[hotelId] || {};
    let items = [];
    let totalKm = 0;

    if (currentActId) {
      // Use explicit distance if available, otherwise fallback to a deterministic value
      const km = distances[currentActId] || ((hotelId % 5) + 1.2);
      totalKm = km;
      items.push(`${activityNames[currentActId] || currentActId} (${km.toFixed(1)}km)`);
    } else if (selectedActivityIds.length > 0) {
      selectedActivityIds.forEach(id => {
        const km = distances[id] || ((hotelId % 5) + 1.5);
        totalKm += km;
        items.push(`${activityNames[id] || id} (${km.toFixed(1)}km)`);
      });
    }

    // Default fallback for top list view if no activities or items yet
    if (items.length === 0) {
        totalKm = (hotelId % 8) + 2.5;
        items.push(`Nearby Destination (${totalKm.toFixed(1)}km)`);
    }

    const times = { car: Math.round(totalKm * 2.5), bike: Math.round(totalKm * 2) };

    return (
      <div className="commute-info-box">
        <p className="commute-calc">{items.join(" + ")}</p>
        <span className="total-km-badge">{totalKm.toFixed(1)} km | 🚗 {times.car}m | 🏍️ {times.bike}m</span>
      </div>
    );
  };

  const handleBooking = async (hotel) => {
    console.log("Preparing to view rooms for hotel HID:", hotel.hid);
    
    // 1. Save HID to session for backup
    const finalHid = hotel.hid || hotel.HID;
    if (finalHid) {
      sessionStorage.setItem("currentHid", finalHid);
    }

    // 2. IMPORTANT: Silently ensure hotel is in database to prevent Foreign Key errors in Room table
    try {
      await fetch("http://127.0.0.1:5000/bookHotel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hid: finalHid, district: formattedDistrict, hotelName: hotel.name }),
      });
    } catch (e) {
      console.warn("Silent hotel registration failed, but proceeding to rooms:", e);
    }

    // 3. Navigate to rooms
    navigate(`/rooms/${encodeURIComponent(formattedDistrict)}/${encodeURIComponent(hotel.name)}?hid=${finalHid}&basePrice=${hotel.basePrice}&budget=${budget || ""}&days=${days || ""}&nights=${tripNights || ""}&adults=${adults || ""}&kids=${kids || ""}&startDate=${startDate || ""}&activities=${activitiesParam}`);
  };

  const handleBookHotel = async (hotel) => {
    try {
      const response = await fetch("http://127.0.0.1:5000/bookHotel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hid: hotel.hid, district: formattedDistrict, hotelName: hotel.name }),
      });
      if (response.ok) {
        const data = await response.json();
        alert(data.message || "Hotel details saved successfully!");
      } else {
        const errorData = await response.json();
        alert("Error: " + (errorData.message || "Failed to save hotel details."));
      }
    } catch (error) {
      alert("Error: Could not connect to server.");
    }
  };

  useEffect(() => {
    if (highlightHotel) {
      const element = document.getElementById(`hotel-${highlightHotel}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.classList.add('highlighted-hotel');
      }
    }
    
    // Check if any hotel is within budget
    const anyWithinBudget = hotelsWithBudgetSuggestions.some(h => h.isWithinBudget);
    if (!anyWithinBudget && budget && !showNoBudgetModal) {
      setShowNoBudgetModal(true);
    }
  }, [highlightHotel, hotelsInDistrict, budget]);

  return (
    <div className="hotel-container saas-entrance">
      {showNoBudgetModal && (
        <div className="nearby-modal-overlay" onClick={() => setShowNoBudgetModal(false)}>
          <div className="nearby-modal exceed-modal" onClick={e => e.stopPropagation()} style={{maxWidth: '480px', borderTop: '6px solid #ef4444', overflow: 'hidden', maxHeight: 'fit-content', padding: '2rem'}}>
            <div className="modal-header" style={{marginBottom: '1.5rem'}}>
                <p className="modal-kicker" style={{color: '#ef4444', marginBottom: '0.2rem'}}>Budget Alert</p>
                <h2 className="modal-title" style={{fontSize: '1.75rem', marginBottom: '0'}}>No Stays Found</h2>
            </div>
            <div className="exceed-content">
                <p style={{color: '#475569', lineHeight: '1.5', marginBottom: '1.25rem', fontSize: '0.95rem'}}>
                    Unfortunately, there are no hotels in <strong>{formattedDistrict}</strong> that fit within your budget of <strong>₹{budget}</strong> for <strong>{tripNights} night(s)</strong>.
                </p>
                <p className="ai-suggestion-note" style={{fontSize: '0.8rem', color: '#0d9488', fontStyle: 'italic', marginTop: '1.25rem', background: '#f0fdfa', padding: '0.8rem', borderRadius: '10px', borderLeft: '3px solid #0d9488'}}>
                    Tip: Consider increasing your budget or reducing the number of nights in the planner.
                </p>
            </div>
            <button className="reserve-btn" style={{marginTop: '1.5rem', width: '100%', padding: '0.8rem'}} onClick={() => {setShowNoBudgetModal(false); navigate(-1);}}>Adjust Planner</button>
          </div>
        </div>
      )}
      <div className="hotel-header">
        <button className="back-btn" onClick={() => navigate(-1)}>{"< Back"}</button>
        <div>
          <p className="hotel-kicker">Step 2: Activity-Based Stays</p>
          <h2>Accommodations Near Your Activities</h2>
          {budget && budget !== "999999" && <p className="budget-tag">Total Budget: ₹{budget} | {days} Days</p>}
        </div>
      </div>

      <div className="activity-groups">
          {selectedActivityIds.length > 0 ? (
            selectedActivityIds.map(actId => {
              let nearbyHotels = hotelsWithBudgetSuggestions
                  .filter(h => h.activities.includes(actId))
                  .sort((a, b) => {
                      if (a.isWithinBudget && !b.isWithinBudget) return -1;
                      if (!a.isWithinBudget && b.isWithinBudget) return 1;
                      return (hotelDistances[a.hid]?.[actId] || 99) - (hotelDistances[b.hid]?.[actId] || 99);
                  });

              if (nearbyHotels.length < 4) {
                  const filledHotels = hotelsWithBudgetSuggestions
                      .filter(h => !nearbyHotels.find(nh => nh.hid === h.hid))
                      .sort((a, b) => {
                          if (a.isWithinBudget && !b.isWithinBudget) return -1;
                          return 0;
                      });
                  
                  const needed = 4 - nearbyHotels.length;
                  const extra = filledHotels.slice(0, needed).map(h => ({ ...h, isAISuggestion: true }));
                  nearbyHotels = [...nearbyHotels, ...extra];
              } else {
                  nearbyHotels = nearbyHotels.slice(0, 4);
              }

              if (nearbyHotels.length === 0) return null;
              return (
                <section key={actId} className="activity-group">
                  <h3 className="activity-group-title"> Recommended Hotels Near {activityNames[actId] || actId}</h3>
                  <div className="hotel-grid mini">
                    {nearbyHotels.map((hotel, index) => {
                      const isDisabled = hotelStatuses[hotel.hid] === true;
                      return (
                        <article key={`${actId}-${hotel.hid}`} id={`hotel-${hotel.hid}`} className={`hotel-card saas-card-hover small ${!hotel.isWithinBudget ? 'over-budget' : 'recommended'} ${isDisabled ? 'fully-booked' : ''}`}>
                          <img src={hotel.image} alt={hotel.name} />
                          <div className="hotel-info">
                            <div className="hotel-title-row">
                              <h4>{hotel.name}</h4>
                              <span className="rating">{hotel.rating} ★</span>
                            </div>
                            <div className="status-badges">
                                {isDisabled ? (
                                  <span className="budget-badge warning">Unavailable</span>
                                ) : (
                                  <>
                                    <span className="budget-badge ai-badge">
                                        {hotel.isAISuggestion ? "Suggested" : "Verified"}
                                    </span>
                                    {hotel.isWithinBudget ? (
                                    <span className="budget-badge success">Best Match</span>
                                    ) : (
                                    <span className="budget-badge warning">Premium</span>
                                    )}
                                  </>
                                )}
                            </div>
                            <div className="hotel-actions-wrapper">
                              <div className="hotel-actions dual-actions">
                                <button className="action-btn book-btn" onClick={() => !isDisabled && handleBookHotel(hotel)} disabled={isDisabled}>Book Hotel</button>
                                <button className="action-btn view-rooms-btn" onClick={() => !isDisabled && handleBooking(hotel)} disabled={isDisabled}>View Rooms</button>
                              </div>
                              {getCommuteDescription(hotel.hid, actId)}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })
          ) : (
          <div className="all-hotels-view">
            <h3 className="activity-group-title">✨ Recommended Accommodations in {formattedDistrict}</h3>
            <div className="hotel-grid mini">
                {hotelsWithBudgetSuggestions.slice(0, 4).map((hotel, index) => {
                    const isDisabled = hotelStatuses[hotel.hid] === true;
                    return (
                      <article key={hotel.hid} id={`hotel-${hotel.hid}`} className="hotel-card saas-card-hover small">
                        <img src={hotel.image} alt={hotel.name} />
                        <div className="hotel-info">
                          <div className="hotel-title-row"><h4>{hotel.name}</h4><span className="rating">{hotel.rating} ★</span></div>
                          <div className="hotel-actions-wrapper">
                            <div className="hotel-actions dual-actions">
                              <button className="action-btn book-btn" onClick={() => !isDisabled && handleBookHotel(hotel)}>Book Hotel</button>
                              <button className="action-btn view-rooms-btn" onClick={() => !isDisabled && handleBooking(hotel)}>View Rooms</button>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
