from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User

@admin.register(User)
class UserAdmin(BaseUserAdmin):
    model = User

    # columns
    list_display = ("id", "fullname", "email", "phone", "role", "is_staff", "is_active")
    list_filter = ("role", "is_staff", "is_active")

    # search
    search_fields = ("fullname", "email", "phone")
    ordering = ("id",)

    # fields when editing
    fieldsets = (
        ("Credentials", {
            "fields": ("phone", "email", "password")
        }),
        ("Role & Status", {
            "fields": ("fullname", "role", "is_staff", "is_active", "is_superuser")
        }),
        ("Permissions", {
            "fields": ("groups", "user_permissions")
        }),
    )

    # fields when creating
    add_fieldsets = (
        (None, {
            "classes": ("wide",),
            "fields": ("fullname", "email", "phone", "role", "password1", "password2"),
        }),
    )