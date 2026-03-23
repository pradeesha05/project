from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
import sys

app = Flask(__name__)
CORS(app)

# ---------------- DATABASE FUNCTION ----------------
def get_db_connection(db_name=None):
    try:
        config = {
            "host": "localhost",
            "user": "root",
            "password": "project",
            "charset": "utf8mb4",
            "collation": "utf8mb4_general_ci"
        }
        if db_name:
            config["database"] = db_name
        conn = mysql.connector.connect(**config)
        return conn
    except Exception as e:
        print(f"Error connecting to database {db_name if db_name else ''}: {e}")
        return None

def get_connection():
    return get_db_connection("personalisedtravel")

def init_db():
    print("Initializing Database...")
    # First, connect without DB to ensure database exists
    conn = get_db_connection()
    if conn:
        cursor = conn.cursor()
        cursor.execute("CREATE DATABASE IF NOT EXISTS personalisedtravel CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci")
        cursor.close()
        conn.close()
    
    # Now connect to the specific database
    conn = get_connection()
    if conn:
        cursor = conn.cursor()
        # Ensure destination table exists
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS destination (
                DID INT PRIMARY KEY,
                Name VARCHAR(100)
            )
        """)
        # Ensure hotel table exists
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS hotel (
                HID INT PRIMARY KEY,
                DID INT,
                Name VARCHAR(200),
                FOREIGN KEY (DID) REFERENCES destination(DID)
            )
        """)
        # Ensure facility table exists
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS facility (
                FID INT PRIMARY KEY,
                HID INT,
                Name VARCHAR(100),
                Price FLOAT
            )
        """)
        # Ensure user table exists
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS user (
                UID INT AUTO_INCREMENT PRIMARY KEY,
                Name VARCHAR(100),
                Date_of_birth DATE,
                Mob VARCHAR(15),
                Address TEXT,
                Email VARCHAR(100),
                Username VARCHAR(50) UNIQUE,
                Password VARCHAR(50)
            )
        """)
        # Ensure Admin table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS Admin (
                AID INT PRIMARY KEY,
                Username VARCHAR(50),
                Password VARCHAR(50)
            )
        """)
        # Ensure other tables
        cursor.execute("CREATE TABLE IF NOT EXISTS payment (PID INT PRIMARY KEY, HID INT, Price FLOAT, Status VARCHAR(40))")
        cursor.execute("CREATE TABLE IF NOT EXISTS room (RID INT PRIMARY KEY, HID INT, Type VARCHAR(100), Price FLOAT)")
        cursor.execute("CREATE TABLE IF NOT EXISTS activity (AID INT AUTO_INCREMENT PRIMARY KEY, DID INT, Name VARCHAR(100))")
        
        # Seed Admin if empty
        cursor.execute("SELECT COUNT(*) FROM Admin")
        if cursor.fetchone()[0] == 0:
            cursor.execute("INSERT INTO Admin (AID, Username, Password) VALUES (1, 'admin', 'admin123')")

        # Force Seed if counts are low (indicates missing data)
        cursor.execute("SELECT COUNT(*) FROM destination")
        d_count = cursor.fetchone()[0]
        cursor.execute("SELECT COUNT(*) FROM hotel")
        h_count = cursor.fetchone()[0]
        cursor.execute("SELECT COUNT(*) FROM room")
        r_count = cursor.fetchone()[0]

        if d_count < 14 or h_count < 100 or r_count < 200:
            print(f"Refreshing data (D:{d_count}, H:{h_count}, R:{r_count})...")
            cursor.execute("SET FOREIGN_KEY_CHECKS = 0")
            cursor.execute("TRUNCATE TABLE room")
            cursor.execute("TRUNCATE TABLE hotel")
            cursor.execute("TRUNCATE TABLE destination")
            cursor.execute("SET FOREIGN_KEY_CHECKS = 1")
            
            destinations = [
                (1, "Kasaragod"), (2, "Kannur"), (3, "Kozhikode"), (4, "Wayanad"),
                (5, "Malappuram"), (6, "Palakkad"), (7, "Thrissur"), (8, "Ernakulam"),
                (9, "Idukki"), (10, "Kottayam"), (11, "Alappuzha"), (12, "Pathanamthitta"),
                (13, "Kollam"), (14, "Thiruvananthapuram"), (99, "Other")
            ]
            cursor.executemany("INSERT INTO destination (DID, Name) VALUES (%s, %s)", destinations)
            
            # Map activities to specific hotel IDs to ensure diversity
            # Kasaragod activities: bekal, ranipuram, valiyaparamba, ananthapura, malik, posadigumpe
            hotels_to_seed = [
                # Kasaragod
                (85, 1, "Halifax INN"), (86, 1, "Chandralayam Heritage Homestay"), (87, 1, "Hotel Bekal International"),
                (88, 1, "Bekal Fort Inn"), (89, 1, "Shrigo Resorts and Spa"), (90, 1, "Oaks Residency"),
                (91, 1, "Hotel Bekal Palace"), (92, 1, "Bekal Village Homestay"), (93, 1, "Bekal Fort Resorts"),
                (101, 1, "Ranipuram Hill View"), (102, 1, "Misty Heights Resort"), (103, 1, "Valiyaparamba Houseboats"),
                (104, 1, "Island Breeze Homestay"), (105, 1, "Serene Woods Stay"), (106, 1, "Lake Temple Guest House"),
                (107, 1, "City Plaza Kasaragod"), (108, 1, "Kasaragod Heritage Inn"), (109, 1, "Hilltop Retreat"),
                # Kannur
                (201, 2, "Theyyam Heritage Home"), (202, 2, "North Malabar Stay"), (203, 2, "Muzhappilangad Beach Resort"),
                (204, 2, "Drive-In Beach Inn"), (205, 2, "Fort View Residency"), (206, 2, "Oceanic Stay Kannur"),
                (207, 2, "Aralam Wildlife Resort"), (208, 2, "Forest Edge Homestay"), (209, 2, "Temple View Guest House"),
                # Wayanad
                (13, 4, "Grand Wayanad Resort"), (14, 4, "Premium Wayanad Stay"), (15, 4, "Authentic Wayanad Homestay"),
                (16, 4, "Wayanad City Inn"), (17, 4, "Wayanad Budget Lodge"), (18, 4, "Nature Retreat Wayanad")
            ]
            cursor.executemany("INSERT INTO hotel (HID, DID, Name) VALUES (%s, %s, %s)", hotels_to_seed)
            
            # Seed unique rooms for each hotel
            rooms_to_seed = []
            rid_counter = 1
            for hid, did, name in hotels_to_seed:
                # Give each hotel 3 unique room types
                base = 1000 + (hid % 10) * 500
                rooms_to_seed.append((rid_counter, hid, f"{name} Standard Room", base))
                rid_counter += 1
                rooms_to_seed.append((rid_counter, hid, f"{name} Deluxe Room", base * 1.5))
                rid_counter += 1
                rooms_to_seed.append((rid_counter, hid, f"{name} Luxury Suite", base * 2.5))
                rid_counter += 1
            
            cursor.executemany("INSERT INTO room (RID, HID, Type, Price) VALUES (%s, %s, %s, %s)", rooms_to_seed)
            print("Database re-seeded with diverse hotels and unique rooms.")

        conn.commit()
        cursor.close()
        conn.close()
        print("Database initialized successfully.")

init_db()

# ================= REGISTER =================
@app.route("/register", methods=["POST"])
def register():
    data = request.json
    try:
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO user
            (Name, Date_of_birth, Mob, Address, Email, Username, Password)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """, (
            data.get("username"),  # Mapping username to Name in DB for simplicity
            data.get("dob"),
            data.get("phone"),
            data.get("address"),
            data.get("email"),
            data.get("username"),
            data.get("password")
        ))
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({"message": "Registration successful"}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 400

# ================= LOGIN =================
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM user WHERE Username = %s", (data["username"],))
        user = cursor.fetchone()
        cursor.close()
        conn.close()
        if not user:
            return jsonify({"message": "User not found"}), 404
        if user["Password"] != data["password"]:
            return jsonify({"message": "Invalid password"}), 401
        return jsonify({"message": "Login successful", "user": user["Name"]}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ================= SAVE TRIP =================
@app.route("/saveTrip", methods=["POST"])
def save_trip():
    data = request.json
    district_name = data.get("district")
    activities = data.get("activities")
    if not district_name or not activities:
        return jsonify({"message": "Invalid data"}), 400
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT DID FROM destination WHERE TRIM(LOWER(Name)) = TRIM(LOWER(%s))", (district_name,))
        dest = cursor.fetchone()
        if not dest:
            cursor.close()
            conn.close()
            return jsonify({"message": "Destination not found"}), 404
        did = dest["DID"]
        for act in activities:
            cursor.execute("INSERT INTO activity (DID, Name) VALUES (%s, %s)", (did, act))
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({"message": "Trip saved successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ================= BOOK HOTEL =================
@app.route("/bookHotel", methods=["POST"])
def book_hotel():
    data = request.json
    hid = data.get("hid")
    district_name = data.get("district")
    hotel_name = data.get("hotelName")
    print(f"Booking Hotel Request: HID={hid}, District={district_name}, Hotel={hotel_name}")

    if not hid or not district_name or not hotel_name:
        return jsonify({"message": "Incomplete booking data (missing HID, District, or Hotel Name)"}), 400

    try:
        conn = get_connection()
        if not conn: return jsonify({"error": "DB Connection Failed"}), 500
        cursor = conn.cursor(dictionary=True)

        # 1. Get DID - use a flexible search
        cursor.execute("SELECT DID FROM destination WHERE Name LIKE %s", (f"%{district_name}%",))
        dest = cursor.fetchone()
        
        if not dest:
            # Fallback: if district not found, try to use a default or first destination to satisfy FK
            cursor.execute("SELECT DID FROM destination LIMIT 1")
            dest = cursor.fetchone()
            if not dest:
                return jsonify({"message": "No destinations found in database to link hotel to."}), 404
        
        did = dest["DID"]
        print(f"Linking Hotel {hid} to DID {did}")

        # 2. Insert into hotel table
        cursor.execute(
            "INSERT IGNORE INTO hotel (HID, DID, Name) VALUES (%s, %s, %s)",
            (int(hid), did, hotel_name)
        )
        conn.commit()
        
        cursor.close()
        conn.close()
        return jsonify({"message": "Hotel registered successfully", "HID": hid}), 201
    except Exception as e:
        print(f"Error in book_hotel: {e}")
        return jsonify({"message": f"Server Error registering hotel: {str(e)}"}), 500

# ================= RESERVE ROOM =================
@app.route("/reserveRoom", methods=["POST"])
def reserve_room():
    data = request.json
    hid = data.get("hid")
    room_type = data.get("roomType")
    price = data.get("price")
    print(f"Reserving Room: HID={hid}, Type={room_type}, Price={price}")

    if not hid or not room_type or price is None:
        return jsonify({"message": "Incomplete reservation data"}), 400

    try:
        conn = get_connection()
        if not conn: return jsonify({"error": "DB Connection Failed"}), 500
        cursor = conn.cursor(dictionary=True)

        # Robust RID generation for empty tables
        cursor.execute("SELECT MAX(RID) as max_rid FROM room")
        result = cursor.fetchone()
        max_id = result['max_rid'] if result and result['max_rid'] is not None else 0
        new_rid = max_id + 1

        # Insert into 'room' table using RID, HID, Type, and Price
        cursor.execute(
            "INSERT INTO room (RID, HID, Type, Price) VALUES (%s, %s, %s, %s)",
            (new_rid, int(hid), room_type[:100], float(price))
        )
        conn.commit()
        print(f"Inserted into room table: RID={new_rid}, HID={hid}")

        cursor.close()
        conn.close()
        return jsonify({
            "message": f"Reservation for {room_type} saved successfully!",
            "rid": new_rid
        }), 201
    except Exception as e:
        print(f"Error in reserve_room: {e}")
        return jsonify({"error": str(e)}), 500

# ================= SAVE FACILITIES =================
@app.route("/saveFacilities", methods=["POST"])
def save_facilities():
    data = request.json
    hid = data.get("hid")
    facilities = data.get("facilities") # List of {name, price}

    if not hid or not facilities:
        return jsonify({"message": "Incomplete facilities data (missing hid or facilities)"}), 400

    try:
        conn = get_connection()
        if not conn:
            return jsonify({"message": "Database connection failed"}), 500
        cursor = conn.cursor(dictionary=True)
        
        for fac in facilities:
            # Robust FID generation
            cursor.execute("SELECT MAX(FID) as max_fid FROM facility")
            res = cursor.fetchone()
            max_id = res['max_fid'] if res and res['max_fid'] is not None else 0
            new_fid = max_id + 1

            name = fac.get('name', '')[:100] # Truncate to 100 chars for VARCHAR(100)
            price = fac.get('price', 0)
            
            print(f"Inserting Facility: FID={new_fid}, HID={hid}, Name={name}, Price={price}")
            
            cursor.execute(
                "INSERT INTO facility (FID, HID, Name, Price) VALUES (%s, %s, %s, %s)",
                (new_fid, int(hid), name, float(price))
            )
        
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({"message": "Facilities saved successfully"}), 201
    except Exception as e:
        print(f"Error in save_facilities: {e}")
        return jsonify({"message": f"Database Error: {str(e)}"}), 500

# ================= SAVE PAYMENT =================
@app.route("/savePayment", methods=["POST"])
def save_payment():
    data = request.json
    hid = data.get("hid")
    price = data.get("price")
    status = data.get("status", "successful")

    if not hid:
        return jsonify({"message": "Incomplete payment data: Missing HID"}), 400
    if price is None:
        return jsonify({"message": "Incomplete payment data: Missing Price"}), 400

    try:
        conn = get_connection()
        if not conn:
            return jsonify({"message": "Database connection failed"}), 500
        cursor = conn.cursor(dictionary=True)
        
        # Generate PID manually
        cursor.execute("SELECT MAX(PID) as max_pid FROM payment")
        res = cursor.fetchone()
        max_id = res['max_pid'] if res and res['max_pid'] is not None else 0
        new_pid = max_id + 1

        print(f"Inserting Payment: PID={new_pid}, HID={hid}, Price={price}, Status={status}")
        
        cursor.execute(
            "INSERT INTO payment (PID, HID, Price, Status) VALUES (%s, %s, %s, %s)",
            (new_pid, int(hid), float(price), status)
        )
        
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({"message": "Payment details saved successfully"}), 201
    except Exception as e:
        print(f"Error in save_payment: {e}")
        return jsonify({"message": f"Database Error: {str(e)}"}), 500

# ================= TEST DB =================
@app.route("/test_db", methods=["GET"])
def test_db():
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT COUNT(*) as count FROM destination")
        d_count = cursor.fetchone()['count']
        cursor.execute("SELECT COUNT(*) as count FROM hotel")
        h_count = cursor.fetchone()['count']
        cursor.execute("SELECT * FROM destination LIMIT 5")
        d_sample = cursor.fetchall()
        cursor.execute("SELECT * FROM hotel LIMIT 5")
        h_sample = cursor.fetchall()
        cursor.close()
        conn.close()
        return jsonify({
            "destinations_count": d_count,
            "hotels_count": h_count,
            "destinations_sample": d_sample,
            "hotels_sample": h_sample
        }), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ================= SEARCH =================
@app.route("/search", methods=["GET"])
def search():
    query = request.args.get("q", "").strip()
    if not query:
        return jsonify({"destinations": [], "hotels": []}), 200
    
    search_pattern = f"%{query}%"
    print(f"DEBUG: Searching for '{query}' with pattern '{search_pattern}'")
    
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)
        
        # Search Destinations - Case-insensitive using LOWER
        cursor.execute("SELECT * FROM destination WHERE LOWER(Name) LIKE LOWER(%s)", (search_pattern,))
        destinations = cursor.fetchall()
        print(f"DEBUG: Found {len(destinations)} destinations")
        
        # Search Hotels - Case-insensitive using LOWER on both Name and Destination Name
        cursor.execute("""
            SELECT h.*, COALESCE(d.Name, 'Other') as DestinationName 
            FROM hotel h 
            LEFT JOIN destination d ON h.DID = d.DID 
            WHERE LOWER(h.Name) LIKE LOWER(%s) OR LOWER(d.Name) LIKE LOWER(%s)
        """, (search_pattern, search_pattern))
        hotels = cursor.fetchall()
        print(f"DEBUG: Found {len(hotels)} hotels")
        
        cursor.close()
        conn.close()
        
        return jsonify({
            "destinations": destinations,
            "hotels": hotels
        }), 200
    except Exception as e:
        print(f"SEARCH ERROR: {e}")
        return jsonify({"error": str(e)}), 500

@app.route("/hotel/<int:hid>/rooms", methods=["GET"])
def get_hotel_rooms(hid):
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM room WHERE HID = %s", (hid,))
        rooms = cursor.fetchall()
        cursor.close()
        conn.close()
        return jsonify(rooms), 200
    except Exception as e:
        print(f"ROOMS ERROR: {e}")
        return jsonify({"error": str(e)}), 500

# ================= ADMIN LOGIN =================
@app.route("/adminLogin", methods=["POST"])
def admin_login():
    data = request.json
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM Admin WHERE Username = %s", (data["username"],))
        admin = cursor.fetchone()
        cursor.close()
        conn.close()
        if not admin:
            return jsonify({"message": "Admin account not found"}), 404
        if admin["Password"] != data["password"]:
            return jsonify({"message": "Invalid admin password"}), 401
        return jsonify({"message": "Admin login successful"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True)
