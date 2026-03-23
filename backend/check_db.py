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
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT COUNT(*) as count FROM destination")
    print(f"Destinations: {cursor.fetchone()['count']}")
    cursor.execute("SELECT COUNT(*) as count FROM hotel")
    print(f"Hotels: {cursor.fetchone()['count']}")
    
    query = "Halifax"
    cursor.execute("SELECT * FROM hotel WHERE Name LIKE %s", (f"%{query}%",))
    print(f"Search '{query}' results:", cursor.fetchall())
    
    query = "Kasaragod"
    cursor.execute("SELECT * FROM destination WHERE Name LIKE %s", (f"%{query}%",))
    print(f"Search '{query}' destination results:", cursor.fetchall())
    
    cursor.execute("""
        SELECT h.*, COALESCE(d.Name, 'Other') as DestinationName 
        FROM hotel h 
        LEFT JOIN destination d ON h.DID = d.DID 
        WHERE h.Name LIKE %s OR d.Name LIKE %s
    """, (f"%{query}%", f"%{query}%"))
    print(f"Search '{query}' hotel results:", cursor.fetchall())
    
    cursor.close()
    conn.close()
else:
    print("Could not connect to database.")
