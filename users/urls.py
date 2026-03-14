from django.urls import path
from . import views

urlpatterns = [
    path("login/", views.login),
    path("all_users/", views.all_users)
]