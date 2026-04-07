import random

otp_store = {}

def send_otp(contact):
    otp = str(random.randint(100000, 999999))
    otp_store[contact] = otp
    print(f"OTP for {contact}: {otp}")
    return otp

def verify_otp(contact, entered_otp):
    print(f"Verifying OTP for {contact}: entered {entered_otp}, expected {otp_store.get(contact)}")
    return otp_store.get(contact) == entered_otp

# No hashing at all
def hash_password(password):
    return password

def verify_password(password, stored_password):
    print(f"Verifying password: entered {password}, stored {stored_password}")
    return password == stored_password
