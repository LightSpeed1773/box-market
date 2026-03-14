from django.db import models
import uuid
from django.utils import timezone

class Order(models.Model):
    order_number = models.CharField(max_length=21, unique=True, editable=False)
    user = models.ForeignKey("users.user", on_delete=models.CASCADE)
    address = models.ForeignKey("users.address", on_delete=models.PROTECT)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    shipping_cost = models.DecimalField(max_digits=10, decimal_places=2)
    discount_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    final_amount = models.DecimalField(max_digits=10, decimal_places=2)
    payment_method = models.CharField(max_length=50)
    payment_status = models.CharField(max_length=20, choices=[('pending','Pending'),('paid','Paid'),('failed','Failed')], default='pending')
    order_status = models.CharField(max_length=20, choices=[('pending','Pending'),('processing','Processing'),('shipped','Shipped'),('delivered','Delivered'),('cancelled','Cancelled')], default='pending')
    tracking_code = models.CharField(max_length=50, null=True, blank=True)
    notes = models.TextField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.fullname} - {self.total_amount} - {self.payment_status}"

    def save(self, *args, **kwargs):
        if not self.order_number:
            now = timezone.now().strftime("%Y%m%d%H%M%S")
            random_part = str(uuid.uuid4()).replace("-", "")[:4].upper()
            self.order_number = f"ORD{now}{random_part}"
        super().save(*args, **kwargs)

class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE)
    product = models.ForeignKey("products.product", on_delete=models.PROTECT)
    product_name = models.CharField(max_length=255)
    product_price = models.DecimalField(max_digits=10,decimal_places=2)
    quantity = models.IntegerField()
    subtotal = models.DecimalField(max_digits=10,decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.product.name} - {self.product.price} - {self.quantity}"

class Payment(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE)
    transaction_id = models.CharField(max_length=16,blank=True,null=True)
    amount = models.DecimalField(max_digits=10,decimal_places=2)
    payment_method = models.CharField(max_length=50)
    status = models.CharField(max_length=20, choices=[('pending','Pending'),('paid','Paid'),('failed','Failed')], default='pending')
    gateway_response = models.JSONField(blank=True,null=True)
    paid_at = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.transaction_id} - {self.status}"

class Cart(models.Model):
    user = models.ForeignKey("users.user", on_delete=models.CASCADE, null=True, blank=True)
    session_id = models.CharField(max_length=100, null=True, blank=True, db_index=True)
    updated_at = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.fullname}"

class CartItem(models.Model):
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE)
    product = models.ForeignKey("products.product", on_delete=models.CASCADE)
    quantity = models.IntegerField()
    price_at_time = models.DecimalField(max_digits=10,decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True,blank=True)

    def __str__(self):
        return f"{self.product.name} - {self.price_at_time} - {self.quantity}"