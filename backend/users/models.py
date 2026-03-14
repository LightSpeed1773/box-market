from django.db import models
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.utils.translation import gettext_lazy as _
from phonenumber_field.modelfields import PhoneNumberField

class UserManager(BaseUserManager):
    def create_user(self, email, phone, fullname, password=None, **moreFields):
        if not email:
            raise ValueError("Email required")
        if not phone:
            raise ValueError("Phone Number is required")
        email = self.normalize_email(email)
        user = self.model(phone=phone, email=email, fullname=fullname, **moreFields)
        user.set_password(password)
        user.save(using=self._db)
        return user
    
    def create_superuser(self, email, phone, fullname, password=None, **moreFields):
        moreFields.setdefault('is_staff', True)
        moreFields.setdefault('is_superuser', True)
        return self.create_user(email,phone,fullname,password, **moreFields)

class User(AbstractBaseUser, PermissionsMixin):
    ROLE_CHOICES = (("admin","Admin"), ("seller","Seller"), ("customer","Customer"))

    fullname = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = PhoneNumberField("phone number", unique=True)
    role = models.CharField(max_length=10, choices=ROLE_CHOICES)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)

    objects = UserManager()

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['phone', 'fullname']

    def __str__(self):
        return f"{self.fullname} ({self.role})"
    



from phonenumber_field.modelfields import PhoneNumberField

class Province(models.Model):
    name = models.CharField(max_length=255)

    def __str__(self):
        return self.name

class City(models.Model):
    province = models.ForeignKey(Province, on_delete=models.CASCADE,related_name="cities")
    name = models.CharField(max_length=255)

    def __str__(self):
        return f"{self.province.name} - {self.name}"

class Address(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
    )
    province = models.ForeignKey(Province, on_delete=models.PROTECT)
    city = models.CharField(City)
    street_address = models.CharField(max_length=255)
    postal_code = models.CharField(max_length=10, blank=True, null=True)
    receiver_name = models.CharField(max_length=50)
    receiver_phone = PhoneNumberField("phone number")
    is_default = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user"],
                condition=models.Q(is_default=True),
                name="unique_default_address_per_user"
            )
        ]