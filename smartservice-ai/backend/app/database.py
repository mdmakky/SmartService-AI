import sqlite3
import json
from datetime import datetime, timedelta
import random
import hashlib

DATABASE_PATH = "smartservice.db"

def hash_password(password: str) -> str:
    """Simple password hashing for demo (use bcrypt in production)"""
    return hashlib.sha256(password.encode()).hexdigest()

def get_db():
    """Get database connection"""
    conn = sqlite3.connect(DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    """Initialize database with tables"""
    conn = get_db()
    cursor = conn.cursor()
    
    # Users table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            phone TEXT,
            address TEXT,
            role TEXT DEFAULT 'user',
            banned INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Providers table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS providers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            business_name TEXT NOT NULL,
            category TEXT NOT NULL,
            bio TEXT,
            location TEXT,
            rating REAL DEFAULT 0.0,
            total_jobs INTEGER DEFAULT 0,
            experience_years INTEGER DEFAULT 0,
            hourly_rate REAL DEFAULT 0.0,
            reputation_score INTEGER DEFAULT 50,
            badge TEXT DEFAULT 'Standard',
            contact_phone TEXT,
            contact_email TEXT,
            banned INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Bookings table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            provider_id INTEGER,
            service_type TEXT NOT NULL,
            scheduled_date TEXT NOT NULL,
            scheduled_time TEXT NOT NULL,
            location TEXT NOT NULL,
            status TEXT DEFAULT 'pending',
            price REAL,
            description TEXT,
            rating INTEGER,
            review TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id),
            FOREIGN KEY (provider_id) REFERENCES providers (id)
        )
    ''')
    
    # Reviews table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS reviews (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            booking_id INTEGER,
            user_id INTEGER,
            provider_id INTEGER,
            rating INTEGER NOT NULL,
            comment TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (booking_id) REFERENCES bookings (id),
            FOREIGN KEY (user_id) REFERENCES users (id),
            FOREIGN KEY (provider_id) REFERENCES providers (id)
        )
    ''')
    
    # Fraud alerts table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS fraud_alerts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            provider_id INTEGER,
            booking_id INTEGER,
            alert_type TEXT NOT NULL,
            severity TEXT NOT NULL,
            description TEXT,
            status TEXT DEFAULT 'active',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (provider_id) REFERENCES providers (id),
            FOREIGN KEY (booking_id) REFERENCES bookings (id)
        )
    ''')
    
    conn.commit()
    conn.close()
    print("✅ Database initialized successfully")

def populate_fake_data():
    """Populate database with realistic fake data"""
    conn = get_db()
    cursor = conn.cursor()
    
    # Clear existing data
    cursor.execute("DELETE FROM fraud_alerts")
    cursor.execute("DELETE FROM reviews")
    cursor.execute("DELETE FROM bookings")
    cursor.execute("DELETE FROM providers")
    cursor.execute("DELETE FROM users")
    
    # Sample data
    categories = ['cleaning', 'plumbing', 'electrical', 'ac_repair', 'painting', 'carpentry', 'pest_control']
    locations = ['Dhaka', 'Chittagong', 'Sylhet', 'Rajshahi', 'Khulna', 'Barisal', 'Rangpur']
    
    # Create users (20 regular users + 1 admin)
    users_data = [
        # Admin account
        ('Admin User', 'admin@smartservice.ai', 'admin123', '+880 1711-111111', 'Gulshan, Dhaka', 'admin'),
        
        # Test accounts for easy access
        ('Test User', 'user@test.com', 'pass123', '+880 1700-000001', 'Dhanmondi, Dhaka', 'user'),
        ('Test Provider', 'provider@test.com', 'pass123', '+880 1700-000002', 'Banani, Dhaka', 'user'),
        
        # Regular users
        ('Fahim Ahmed', 'fahim@example.com', 'pass123', '+880 1712-345678', 'Dhanmondi, Dhaka', 'user'),
        ('Anika Tabassum', 'anika@example.com', 'pass123', '+880 1812-345678', 'Banani, Dhaka', 'user'),
        ('Mushfiqur Rahman', 'mushfiq@example.com', 'pass123', '+880 1912-345678', 'Uttara, Dhaka', 'user'),
        ('Arafatuzzaman', 'arafat@example.com', 'pass123', '+880 1712-987654', 'Mirpur, Dhaka', 'user'),
        ('Nusrat Jahan', 'nusrat@example.com', 'pass123', '+880 1812-987654', 'Mohakhali, Dhaka', 'user'),
        ('Raihan Islam', 'raihan@example.com', 'pass123', '+880 1912-987654', 'Bashundhara, Dhaka', 'user'),
        ('Sadia Rahman', 'sadia@example.com', 'pass123', '+880 1712-111222', 'Agrabad, Chittagong', 'user'),
        ('Tanvir Hossain', 'tanvir@example.com', 'pass123', '+880 1812-111222', 'Zindabazar, Sylhet', 'user'),
        ('Farzana Akter', 'farzana@example.com', 'pass123', '+880 1912-111222', 'Boalia, Rajshahi', 'user'),
        ('Imran Khan', 'imran@example.com', 'pass123', '+880 1712-333444', 'Sonadanga, Khulna', 'user'),
        ('Mehedi Hasan', 'mehedi@example.com', 'pass123', '+880 1713-555666', 'Wari, Dhaka', 'user'),
        ('Taslima Begum', 'taslima@example.com', 'pass123', '+880 1813-555666', 'Lalmatia, Dhaka', 'user'),
        ('Shakib Rahman', 'shakib@example.com', 'pass123', '+880 1913-555666', 'Tejgaon, Dhaka', 'user'),
        ('Rubaiya Sultana', 'rubaiya@example.com', 'pass123', '+880 1714-777888', 'Panchlaish, Chittagong', 'user'),
        ('Nafis Ahmed', 'nafis@example.com', 'pass123', '+880 1814-777888', 'Ambarkhana, Sylhet', 'user'),
        ('Sabrina Islam', 'sabrina@example.com', 'pass123', '+880 1914-777888', 'Shaheb Bazar, Rajshahi', 'user'),
        ('Jahid Hossain', 'jahid@example.com', 'pass123', '+880 1715-999000', 'Doulatpur, Khulna', 'user'),
        ('Lamia Khanom', 'lamia@example.com', 'pass123', '+880 1815-999000', 'Sadar Road, Barisal', 'user'),
        ('Rifat Ahmed', 'rifat@example.com', 'pass123', '+880 1915-999000', 'Lalbagh, Rangpur', 'user'),
    ]
    
    for name, email, password, phone, address, role in users_data:
        cursor.execute('''
            INSERT INTO users (name, email, password_hash, phone, address, role)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', (name, email, hash_password(password), phone, address, role))
    
    # Create 50 providers with realistic data
    provider_names = [
        'Clean Home BD', 'SparkleClean Services', 'Perfect Plumbing', 'ElectroFix Pro',
        'Cool Air AC Services', 'ColorMasters Painting', 'WoodWorks Carpentry', 'PestAway BD',
        'Dhaka Cleaning Co', 'QuickFix Plumbing', 'PowerLine Electrical', 'ChillZone AC',
        'Rainbow Painters', 'Carpenter King', 'BugBusters', 'Supreme Cleaners',
        'Pipe Pros', 'Circuit Masters', 'Arctic AC Service', 'Paint Perfect',
        'Custom Carpentry', 'Eco Pest Control', 'Shine Bright Cleaning', 'DrainMaster',
        'Voltage Experts', 'CoolBreeze AC', 'Artistic Painters', 'Furniture Fix',
        'Green Pest Solutions', 'Crystal Clean', 'Hydro Plumbing', 'Spark Electrical',
        'Climate Control AC', 'Premier Painting', 'Wood Artisans', 'Termite Terminators',
        'Elite Cleaning', 'Flow Plumbers', 'Current Electricians', 'Frost AC Services',
        'Brush & Roll Painters', 'Cabinet Makers BD', 'Insect Inspectors', 'Hygiene Heroes',
        'Pipe Fixers', 'Wiring Wizards', 'Cool Comfort AC', 'Color Splash',
        'Woodcraft Pro', 'Pest Patrol', 'Maid in Bangladesh'
    ]
    
    bios = [
        "Professional service with 100% customer satisfaction guarantee",
        "Experienced team providing quality service since 2015",
        "Certified professionals at your service 24/7",
        "Expert solutions for all your home needs",
        "Trusted by thousands of happy customers",
        "Fast, reliable, and affordable service",
        "Quality workmanship with warranty",
        "Your satisfaction is our priority",
        "Professional service at competitive prices",
        "Skilled technicians with modern equipment"
    ]
    
    provider_data = []
    for i, name in enumerate(provider_names):
        category = random.choice(categories)
        location = random.choice(locations)
        rating = round(random.uniform(3.5, 5.0), 1)
        total_jobs = random.randint(50, 500)
        experience = random.randint(2, 15)
        hourly_rate = random.randint(300, 1500)
        reputation = random.randint(70, 99)
        
        # Generate contact info
        phone = f"+880 {random.randint(1700, 1999)}-{random.randint(100000, 999999)}"
        email = name.lower().replace(' ', '').replace('&', '') + "@business.com"
        
        # Assign badges based on reputation
        if reputation >= 95:
            badge = 'Elite'
        elif reputation >= 85:
            badge = 'Premium'
        elif reputation >= 75:
            badge = 'Verified'
        else:
            badge = 'Standard'
        
        provider_data.append((
            name,
            category,
            location,
            rating,
            total_jobs,
            experience,
            hourly_rate,
            random.choice(bios),
            reputation,
            badge,
            phone,
            email
        ))
    
    for provider in provider_data:
        cursor.execute('''
            INSERT INTO providers (business_name, category, location, rating, 
                                 total_jobs, experience_years, hourly_rate,
                                 bio, reputation_score, badge, contact_phone, contact_email)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', provider)
    
    # Create 200 bookings
    statuses = ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled']
    service_descriptions = [
        "Need deep cleaning for 3-bedroom apartment",
        "Kitchen sink is leaking, need urgent fix",
        "Electrical wiring issue in living room",
        "AC not cooling properly, needs servicing",
        "Want to paint bedroom walls",
        "Need custom wardrobe installation",
        "Cockroach problem in kitchen area",
        "Full house cleaning required",
        "Bathroom pipe burst, emergency",
        "Install new ceiling fan",
        "AC making strange noise",
        "Paint exterior walls",
        "Repair wooden door",
        "Monthly pest control service",
        "Office cleaning service",
    ]
    
    for i in range(200):
        user_id = random.randint(2, 11)  # Regular users only
        provider_id = random.randint(1, 50)
        service_type = random.choice(categories)
        
        # Generate dates in the past and future
        days_offset = random.randint(-30, 30)
        scheduled_date = (datetime.now() + timedelta(days=days_offset)).strftime('%Y-%m-%d')
        scheduled_time = f"{random.randint(8, 18):02d}:{random.choice(['00', '30'])}"
        
        location = random.choice(locations)
        price = random.randint(500, 5000)
        
        # More completed bookings in the past
        if days_offset < 0:
            status = random.choice(['completed', 'completed', 'completed', 'cancelled'])
        else:
            status = random.choice(['pending', 'confirmed', 'in_progress'])
        
        cursor.execute('''
            INSERT INTO bookings (user_id, provider_id, service_type, scheduled_date,
                                scheduled_time, location, status, price, description)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (user_id, provider_id, service_type, scheduled_date, scheduled_time,
              location, status, price, random.choice(service_descriptions)))
        
        # Add reviews for completed bookings
        if status == 'completed' and random.random() > 0.3:
            booking_id = cursor.lastrowid
            rating = random.randint(3, 5)
            comments = [
                "Excellent service! Highly recommended",
                "Very professional and punctual",
                "Good work but a bit expensive",
                "Satisfied with the service",
                "Outstanding quality!",
                "Will hire again for sure",
                "Quick and efficient",
                "Great experience overall"
            ]
            
            cursor.execute('''
                INSERT INTO reviews (booking_id, user_id, provider_id, rating, comment)
                VALUES (?, ?, ?, ?, ?)
            ''', (booking_id, user_id, provider_id, rating, random.choice(comments)))
    
    # Create some fraud alerts
    fraud_types = ['suspicious_pricing', 'unusual_activity', 'fake_reviews', 'identity_verification']
    severities = ['low', 'medium', 'high']
    
    for i in range(10):
        provider_id = random.randint(1, 50)
        booking_id = random.randint(1, 200) if random.random() > 0.5 else None
        alert_type = random.choice(fraud_types)
        severity = random.choice(severities)
        
        descriptions = {
            'suspicious_pricing': 'Price significantly higher than market average',
            'unusual_activity': 'Multiple booking cancellations detected',
            'fake_reviews': 'Potential fake review pattern detected',
            'identity_verification': 'Provider identity needs verification'
        }
        
        cursor.execute('''
            INSERT INTO fraud_alerts (provider_id, booking_id, alert_type, severity, description, status)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', (provider_id, booking_id, alert_type, severity, descriptions[alert_type],
              random.choice(['active', 'resolved'])))
    
    conn.commit()
    conn.close()
    print("✅ Fake data populated successfully!")
    print(f"   - {len(users_data)} users created")
    print(f"   - {len(provider_data)} providers created")
    print(f"   - 200 bookings created")
    print(f"   - Reviews and fraud alerts added")

if __name__ == "__main__":
    init_db()
    populate_fake_data()
