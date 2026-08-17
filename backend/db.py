# Highly simplified, use SQLALchemy or PyMongo in practice
entries_db = []
alerts_db = []
chats_db = []
calls_db = []
media_db = []

def save_entries(entries):
    entries_db.extend(entries)

def get_all_entries():
    return entries_db

def get_chats():
    return chats_db

def get_calls():
    return calls_db

def get_media():
    return media_db

def get_geolocations():
    # Extracted from UFDR, e.g., EXIF, call logs, etc.
    return []

def get_alerts():
    return alerts_db

def get_case_reports():
    # Generate summaries/Audit logs.
    return []
