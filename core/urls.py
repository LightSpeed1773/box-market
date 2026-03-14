from django.urls import path, include, re_path
from django.contrib import admin
from .views import FrontendAppView
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path('admin/', admin.site.urls),
    path("users/", include("users.urls")),
    path('api/token/', TokenObtainPairView.as_view()),
    path('api/token/refresh/', TokenRefreshView.as_view()),
    re_path(r'^.*$', FrontendAppView.as_view(), name='frontend'),   
]