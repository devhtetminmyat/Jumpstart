from rest_framework import serializers
from .models import Vendor


class VendorSignupSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model = Vendor
        fields = ['id', 'name', 'email', 'password', 'store_name']

    def create(self, validated_data):
        return Vendor.objects.create_user(**validated_data)


class VendorProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vendor
        fields = ['id', 'name', 'email', 'store_name', 'created_at']
