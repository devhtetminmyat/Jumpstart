#!/usr/bin/env python
"""
Run this after migrations to create the demo vendor account.
Usage: python seed.py
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'jumpstart_backend.settings')
django.setup()

from vendors.models import Vendor

email = 'htetminmyat@gmail.com'
password = '123456789'

if not Vendor.objects.filter(email=email).exists():
    Vendor.objects.create_user(
        email=email,
        password=password,
        name='Htet Min Myat',
        store_name='Htet\'s Store'
    )
    print(f'✅ Demo vendor created: {email}')
else:
    print(f'ℹ️  Vendor already exists: {email}')
