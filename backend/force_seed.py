import mysql.connector

def get_db_connection(db_name=None):
    try:
        config = {
            "host": "localhost",
            "user": "root",
            "password": "project"
        }
        if db_name:
            config["database"] = db_name
        conn = mysql.connector.connect(**config)
        return conn
    except Exception as e:
        print(f"Error connecting: {e}")
        return None

conn = get_db_connection("personalisedtravel")
if conn:
    cursor = conn.cursor()
    
    # Disable foreign key checks to drop
    cursor.execute("SET FOREIGN_KEY_CHECKS = 0")
    cursor.execute("DROP TABLE IF EXISTS hotel")
    cursor.execute("DROP TABLE IF EXISTS destination")
    cursor.execute("SET FOREIGN_KEY_CHECKS = 1")
    
    # Recreate destination
    cursor.execute("""
        CREATE TABLE destination (
            DID INT PRIMARY KEY,
            Name VARCHAR(100)
        )
    """)
    
    # Recreate hotel
    cursor.execute("""
        CREATE TABLE hotel (
            HID INT PRIMARY KEY,
            DID INT,
            Name VARCHAR(200),
            FOREIGN KEY (DID) REFERENCES destination(DID)
        )
    """)
    
    destinations = [
        (1, "Kasaragod"), (2, "Kannur"), (3, "Kozhikode"), (4, "Wayanad"),
        (5, "Malappuram"), (6, "Palakkad"), (7, "Thrissur"), (8, "Ernakulam"),
        (9, "Idukki"), (10, "Kottayam"), (11, "Alappuzha"), (12, "Pathanamthitta"),
        (13, "Kollam"), (14, "Thiruvananthapuram"), (99, "Other")
    ]
    cursor.executemany("INSERT INTO destination (DID, Name) VALUES (%s, %s)", destinations)
    
    hotels_to_seed = [
        (85, 1, "Halifax INN"), (86, 1, "Chandralayam Heritage Homestay"), (87, 1, "Hotel Bekal International"),
        (88, 1, "Bekal Fort Inn"), (89, 1, "Shrigo Resorts and Spa"), (90, 1, "Oaks Residency"),
        (91, 1, "Hotel Bekal Palace"), (92, 1, "Bekal Village Homestay"), (93, 1, "Bekal Fort Resorts"),
        (94, 1, "Bekal HomeStay and Resorts"), (95, 1, "Malabar Ocean Front Resort and Spa, Bekal"),
        (96, 1, "Gateway Bekal"), (97, 1, "Taj Bekal Resort and Spa"), (98, 1, "Lalit Resort"),
        (101, 1, "Ranipuram Hill View"), (102, 1, "Misty Heights Resort"), (103, 1, "Valiyaparamba Houseboats"),
        (104, 1, "Island Breeze Homestay"), (105, 1, "Serene Woods Stay"), (106, 1, "Lake Temple Guest House"),
        (107, 1, "City Plaza Kasaragod"), (108, 1, "Kasaragod Heritage Inn"), (109, 1, "Hilltop Retreat"), (110, 1, "Sky View Lodge"),
        (201, 2, "Theyyam Heritage Home"), (202, 2, "North Malabar Stay"), (203, 2, "Muzhappilangad Beach Resort"),
        (204, 2, "Drive-In Beach Inn"), (205, 2, "Fort View Residency"), (206, 2, "Oceanic Stay Kannur"),
        (207, 2, "Aralam Wildlife Resort"), (208, 2, "Forest Edge Homestay"), (209, 2, "Temple View Guest House"),
        (210, 2, "Riverside Residency"), (211, 2, "Island Retreat Kannur"), (212, 2, "Dharmadam Backwater Stay"),
        (13, 4, "Grand Wayanad Resort"), (14, 4, "Premium Wayanad Stay"), (15, 4, "Authentic Wayanad Homestay"),
        (16, 4, "Wayanad City Inn"), (17, 4, "Wayanad Budget Lodge"), (18, 4, "Nature Retreat Wayanad"),
        (19, 3, "Grand Kozhikode Resort"), (20, 3, "Premium Kozhikode Stay"), (21, 3, "Authentic Kozhikode Homestay"),
        (22, 3, "Kozhikode City Inn"), (23, 3, "Kozhikode Budget Lodge"), (24, 3, "Nature Retreat Kozhikode"),
        (25, 5, "Grand Malappuram Resort"), (26, 5, "Premium Malappuram Stay"), (27, 5, "Authentic Malappuram Homestay"),
        (28, 5, "Malappuram City Inn"), (29, 5, "Malappuram Budget Lodge"), (30, 5, "Nature Retreat Malappuram"),
        (31, 6, "Grand Palakkad Resort"), (32, 6, "Premium Palakkad Stay"), (33, 6, "Authentic Palakkad Homestay"),
        (34, 6, "Palakkad City Inn"), (35, 6, "Palakkad Budget Lodge"), (36, 6, "Nature Retreat Palakkad"),
        (37, 7, "Grand Thrissur Resort"), (38, 7, "Premium Thrissur Stay"), (39, 7, "Authentic Thrissur Homestay"),
        (40, 7, "Thrissur City Inn"), (41, 7, "Thrissur Budget Lodge"), (42, 7, "Nature Retreat Thrissur"),
        (43, 8, "Grand Ernakulam Resort"), (44, 8, "Premium Ernakulam Stay"), (45, 8, "Authentic Ernakulam Homestay"),
        (46, 8, "Ernakulam City Inn"), (47, 8, "Ernakulam Budget Lodge"), (48, 8, "Nature Retreat Ernakulam"),
        (49, 9, "Grand Idukki Resort"), (50, 9, "Premium Idukki Stay"), (51, 9, "Authentic Idukki Homestay"),
        (52, 9, "Idukki City Inn"), (53, 9, "Idukki Budget Lodge"), (54, 9, "Nature Retreat Idukki"),
        (55, 10, "Grand Kottayam Resort"), (56, 10, "Premium Kottayam Stay"), (57, 10, "Authentic Kottayam Homestay"),
        (58, 10, "Kottayam City Inn"), (59, 10, "Kottayam Budget Lodge"), (60, 10, "Nature Retreat Kottayam"),
        (61, 11, "Grand Alappuzha Resort"), (62, 11, "Premium Alappuzha Stay"), (63, 11, "Authentic Alappuzha Homestay"),
        (64, 11, "Alappuzha City Inn"), (65, 11, "Alappuzha Budget Lodge"), (66, 11, "Nature Retreat Alappuzha"),
        (79, 14, "Grand Thiruvananthapuram Resort"), (80, 14, "Premium Thiruvananthapuram Stay"),
        (81, 14, "Authentic Thiruvananthapuram Homestay"), (82, 14, "Thiruvananthapuram City Inn"),
        (83, 14, "Thiruvananthapuram Budget Lodge"), (84, 14, "Nature Retreat Thiruvananthapuram"),
        (999, 99, "Classic Tourist Home"), (998, 99, "Premium Heritage Stay")
    ]
    cursor.executemany("INSERT INTO hotel (HID, DID, Name) VALUES (%s, %s, %s)", hotels_to_seed)
    
    conn.commit()
    print("Force seeding completed successfully.")
    cursor.close()
    conn.close()
else:
    print("Could not connect to database.")
