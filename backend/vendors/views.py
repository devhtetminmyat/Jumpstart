from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from .models import Vendor
from .serializers import VendorSignupSerializer, VendorProfileSerializer


class SignupView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = VendorSignupSerializer(data=request.data)
        if serializer.is_valid():
            vendor = serializer.save()
            refresh = RefreshToken.for_user(vendor)
            return Response({
                'token': str(refresh.access_token),
                'refresh': str(refresh),
                'vendor': VendorProfileSerializer(vendor).data
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')

        vendor = authenticate(request, email=email, password=password)
        if vendor:
            refresh = RefreshToken.for_user(vendor)
            return Response({
                'token': str(refresh.access_token),
                'refresh': str(refresh),
                'vendor': VendorProfileSerializer(vendor).data
            })
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)


class ProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = VendorProfileSerializer(request.user)
        return Response(serializer.data)
