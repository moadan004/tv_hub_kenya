"""
Database seed script to populate initial data
Run: python seed_db.py
"""
from app.db.database import SessionLocal, engine
from app.db.base import Base
from app.models import Category, TV, User
from datetime import datetime

def seed_database():
    """Seed database with sample data"""
    db = SessionLocal()
    
    try:
        # Create all tables
        Base.metadata.create_all(bind=engine)
        print("✓ Database tables created")
        
        # Check if data already exists
        existing_categories = db.query(Category).count()
        if existing_categories > 0:
            print("ℹ Database already seeded. Skipping...")
            return
        
        # Create categories
        categories_data = [
            {"name": "4K Smart TVs", "description": "Ultra HD 4K resolution televisions with smart features"},
            {"name": "OLED TVs", "description": "Premium OLED display technology for superior contrast"},
            {"name": "Budget TVs", "description": "Affordable TV options for basic viewing"},
            {"name": "Gaming TVs", "description": "High refresh rate TVs optimized for gaming"},
            {"name": "Mini LED TVs", "description": "Advanced backlight technology for better contrast"},
        ]
        
        categories = []
        for cat_data in categories_data:
            category = Category(**cat_data)
            db.add(category)
            categories.append(category)
        
        db.commit()
        print(f"✓ Created {len(categories)} categories")
        
        # Create sample TVs
        tvs_data = [
            {
                "name": "Samsung QN85QN90C 85\" 4K Smart TV",
                "description": "Premium 85-inch 4K Smart TV with Mini LED technology",
                "brand": "Samsung",
                "model": "QN85QN90C",
                "price": 2499.99,
                "screen_size": "85 inches",
                "resolution": "4K (3840x2160)",
                "refresh_rate": 120,
                "category_id": categories[0].id,
                "stock": 5,
            },
            {
                "name": "LG OLED65C3PUA 65\" 4K OLED TV",
                "description": "Stunning OLED display with perfect blacks and infinite contrast",
                "brand": "LG",
                "model": "OLED65C3PUA",
                "price": 1699.99,
                "screen_size": "65 inches",
                "resolution": "4K (3840x2160)",
                "refresh_rate": 120,
                "category_id": categories[1].id,
                "stock": 8,
            },
            {
                "name": "TCL 55\" 4K Smart TV",
                "description": "Budget-friendly 4K TV with smart features",
                "brand": "TCL",
                "model": "55S546",
                "price": 399.99,
                "screen_size": "55 inches",
                "resolution": "4K (3840x2160)",
                "refresh_rate": 60,
                "category_id": categories[2].id,
                "stock": 15,
            },
            {
                "name": "Sony KD-75XR80 75\" 4K Gaming TV",
                "description": "Optimized for gaming with HDMI 2.1 and 144Hz support",
                "brand": "Sony",
                "model": "KD-75XR80",
                "price": 1999.99,
                "screen_size": "75 inches",
                "resolution": "4K (3840x2160)",
                "refresh_rate": 144,
                "category_id": categories[3].id,
                "stock": 3,
            },
            {
                "name": "Hisense 65\" 4K Smart TV",
                "description": "Affordable 4K TV with HDR support",
                "brand": "Hisense",
                "model": "65H8G",
                "price": 549.99,
                "screen_size": "65 inches",
                "resolution": "4K (3840x2160)",
                "refresh_rate": 60,
                "category_id": categories[2].id,
                "stock": 12,
            },
            {
                "name": "LG OLED77G3PUA 77\" 4K OLED TV",
                "description": "77-inch OLED with AI upscaling and stunning picture quality",
                "brand": "LG",
                "model": "OLED77G3PUA",
                "price": 2999.99,
                "screen_size": "77 inches",
                "resolution": "4K (3840x2160)",
                "refresh_rate": 120,
                "category_id": categories[1].id,
                "stock": 4,
            },
            {
                "name": "Samsung QN55S90D 55\" OLED Gaming TV",
                "description": "Compact OLED with 144Hz refresh rate for gaming",
                "brand": "Samsung",
                "model": "QN55S90D",
                "price": 1299.99,
                "screen_size": "55 inches",
                "resolution": "4K (3840x2160)",
                "refresh_rate": 144,
                "category_id": categories[3].id,
                "stock": 6,
            },
            {
                "name": "Vizio M658-G 65\" Mini LED TV",
                "description": "Great picture quality with Mini LED backlight",
                "brand": "Vizio",
                "model": "M658-G",
                "price": 899.99,
                "screen_size": "65 inches",
                "resolution": "4K (3840x2160)",
                "refresh_rate": 120,
                "category_id": categories[4].id,
                "stock": 7,
            },
            {
                "name": "Insignia 43\" 4K Smart TV",
                "description": "Budget 4K TV for smaller spaces",
                "brand": "Insignia",
                "model": "NS-43DF710NA21",
                "price": 249.99,
                "screen_size": "43 inches",
                "resolution": "4K (3840x2160)",
                "refresh_rate": 60,
                "category_id": categories[2].id,
                "stock": 20,
            },
            {
                "name": "ASUS PA148CTC 15.6\" Portable Display",
                "description": "Portable USB-C display for professionals",
                "brand": "ASUS",
                "model": "PA148CTC",
                "price": 449.99,
                "screen_size": "15.6 inches",
                "resolution": "1080p (1920x1080)",
                "refresh_rate": 60,
                "category_id": categories[2].id,
                "stock": 10,
            },
        ]
        
        tvs = []
        for tv_data in tvs_data:
            tv = TV(**tv_data)
            db.add(tv)
            tvs.append(tv)
        
        db.commit()
        print(f"✓ Created {len(tvs)} products")
        
        # Create sample users
        users_data = [
            {
                "email": "john@example.com",
                "full_name": "John Doe",
                "phone": "+1 (555) 123-4567",
                "address": "123 Main St",
                "city": "New York",
                "postal_code": "10001",
            },
            {
                "email": "jane@example.com",
                "full_name": "Jane Smith",
                "phone": "+1 (555) 234-5678",
                "address": "456 Oak Ave",
                "city": "Los Angeles",
                "postal_code": "90001",
            },
            {
                "email": "bob@example.com",
                "full_name": "Bob Johnson",
                "phone": "+1 (555) 345-6789",
                "address": "789 Pine Rd",
                "city": "Chicago",
                "postal_code": "60601",
            },
        ]
        
        users = []
        for user_data in users_data:
            user = User(**user_data)
            db.add(user)
            users.append(user)
        
        db.commit()
        print(f"✓ Created {len(users)} sample users")
        
        print("\n✅ Database seeded successfully!")
        print(f"   - {len(categories)} categories")
        print(f"   - {len(tvs)} products")
        print(f"   - {len(users)} users")
        
    except Exception as e:
        db.rollback()
        print(f"❌ Error seeding database: {e}")
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed_database()
