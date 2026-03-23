import json
import re

districts = {
    "Kasaragod": ["bekal", "ranipuram", "valiyaparamba", "ananthapura", "malik", "posadigumpe"],
    "Kannur": ["theyyam", "muzhappilangad", "stangelo", "aralam", "muthappan", "dharmadam"],
    "Wayanad": ["edakkal", "banasura", "soochipara", "muthanga", "pookode", "chembra"],
    "Kozhikode": ["kappad", "smstreet", "beypore", "kadalundi", "thusharagiri", "mananchira"],
    "Malappuram": ["kottakkunnu", "kodikuthimala", "teak", "thirumandhamkunnu", "beyporeriver", "nedumkayam"],
    "Palakkad": ["palakkadfort", "malampuzha", "silentvalley", "nelliyampathy", "parambikulam", "dhoni"],
    "Thrissur": ["athirappilly", "vadakkumnathan", "pooram", "guruvayur", "chavakkad", "punnathur"],
    "Ernakulam": ["fortkochi", "marinedrive", "jewtown", "kathakali", "hillpalace", "willingdon"],
    "Idukki": ["munnartea", "eravikulam", "idukkidam", "thekkady", "vagamon", "anayirangal"],
    "Kottayam": ["kumarakom", "vembanad", "illikkal", "marmal", "vaikom", "areekkal"],
    "Alappuzha": ["shikara", "alappuzhabeach", "marari", "lighthouse", "mullakkal", "ambalappuzha"],
    "Pathanamthitta": ["gavi", "konni", "adavi", "perunthenaruvi", "sabarimala", "aranmula"],
    "Kollam": ["jatayu", "ashtamudi", "thangassery", "munroe", "palaruvi", "thenmala"],
    "Thiruvananthapuram": ["padmanabhaswamy", "kovalam", "varkala", "napier", "ponmudi", "poovar"]
}

tags = [["Luxury", "Spa"], ["Premium", "Views"], ["Homestay", "Authentic"], ["Mid-range", "Comfort"], ["Lodge", "Budget"], ["Resort", "Nature"]]
prices = [15000, 8500, 3500, 4500, 900, 6000]
ratings = ["4.8", "4.5", "4.7", "4.2", "3.6", "4.6"]

images = [
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    "https://images.unsplash.com/photo-1555854811-82242721472c?w=800",
    "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800"
]

hotel_id = 1
district_hotels_str = "{\n"
hotel_distances_str = "{\n"
admin_hotels_str = "[\n"

for d_name, acts in districts.items():
    district_hotels_str += f'    {d_name}: [\n'
    
    act_assignments = [
        [acts[0], acts[1], acts[2]],
        [acts[3], acts[4], acts[5]],
        [acts[0], acts[3], acts[4]],
        [acts[1], acts[2], acts[5]],
        [acts[0], acts[2], acts[4]],
        [acts[1], acts[3], acts[5]]
    ]
    
    for i in range(6):
        h_name = f"{d_name} Hotel {i+1}"
        if i == 0: h_name = f"Grand {d_name} Resort"
        if i == 1: h_name = f"Premium {d_name} Stay"
        if i == 2: h_name = f"Authentic {d_name} Homestay"
        if i == 3: h_name = f"{d_name} City Inn"
        if i == 4: h_name = f"{d_name} Budget Lodge"
        if i == 5: h_name = f"Nature Retreat {d_name}"
        
        h_acts = act_assignments[i]
        
        acts_str = json.dumps(h_acts)
        tags_str = json.dumps(tags[i])
        
        district_hotels_str += f'      {{ hid: {hotel_id}, name: "{h_name}", description: "A wonderful stay in {d_name}.", rating: "{ratings[i]}", tags: {tags_str}, activities: {acts_str}, basePrice: {prices[i]}, image: "{images[i]}" }},\n'
        
        distances_inner = []
        for idx, act in enumerate(h_acts):
            dist = round(1.5 + (i * 1.2) + (idx * 2), 1)
            distances_inner.append(f'{act}: {dist}')
        
        hotel_distances_str += f'    {hotel_id}: {{ {", ".join(distances_inner)} }},\n'
        
        admin_hotels_str += f'    {{ hid: {hotel_id}, name: "{h_name}", district: "{d_name}" }},\n'
        
        hotel_id += 1
    
    district_hotels_str = district_hotels_str.rstrip(",\n") + "\n    ],\n"

district_hotels_str += '    Other: [\n'
district_hotels_str += '      { hid: 999, name: "Classic Tourist Home", description: "Budget stay.", rating: "3.5", tags: ["Budget"], activities: [], basePrice: 900, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800" },\n'
district_hotels_str += '      { hid: 998, name: "Premium Heritage Stay", description: "Mid-range hotel.", rating: "4.2", tags: ["Mid-range"], activities: [], basePrice: 3500, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" }\n'
district_hotels_str += '    ]\n  }'

hotel_distances_str = hotel_distances_str.rstrip(",\n") + "\n  };"

admin_hotels_str += '    { hid: 999, name: "Classic Tourist Home", district: "Other" },\n'
admin_hotels_str += '    { hid: 998, name: "Premium Heritage Stay", district: "Other" }\n  ];'

# Update HotelPage.jsx
hotel_page_path = r"C:\Users\Pradeesha Pradeep\Desktop\react cetkr\project\src\components\HotelPage.jsx"
with open(hotel_page_path, 'r', encoding='utf-8') as f:
    hp_content = f.read()

hp_content = re.sub(
    r'const districtHotels = \{.*?\n  };\n\n  const activityNames =',
    f'const districtHotels = {district_hotels_str}\n\n  const activityNames =',
    hp_content,
    flags=re.DOTALL
)

hp_content = re.sub(
    r'const hotelDistances = \{.*?\n  };\n\n  const hotelsInDistrict',
    f'const hotelDistances = {hotel_distances_str}\n\n  const hotelsInDistrict',
    hp_content,
    flags=re.DOTALL
)

with open(hotel_page_path, 'w', encoding='utf-8') as f:
    f.write(hp_content)

# Update AdminDashboard.jsx
admin_dash_path = r"C:\Users\Pradeesha Pradeep\Desktop\react cetkr\project\src\components\AdminDashboard.jsx"
with open(admin_dash_path, 'r', encoding='utf-8') as f:
    ad_content = f.read()

ad_content = re.sub(
    r'const allHotels = \[.*?\n  ];\n\n  const districts =',
    f'const allHotels = {admin_hotels_str}\n\n  const districts =',
    ad_content,
    flags=re.DOTALL
)

with open(admin_dash_path, 'w', encoding='utf-8') as f:
    f.write(ad_content)

print("Updated both files.")
