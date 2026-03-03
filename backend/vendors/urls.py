from django.urls import path
from .views import SignupView, LoginView, ProfileView

urlpatterns = [
    path('signup/', SignupView.as_view(), name='vendor-signup'),
    path('login/', LoginView.as_view(), name='vendor-login'),
    path('profile/', ProfileView.as_view(), name='vendor-profile'),
]
