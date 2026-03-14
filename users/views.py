from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from .models import User
from django.contrib.auth import authenticate
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

@csrf_exempt
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def all_users(req):
    print(req.user, req.user.is_authenticated)
    users = User.objects.all().values("fullname","email","role")
    return Response(list(users))
    

@csrf_exempt
@api_view(['POST'])
def login(request):
    data = json.loads(request.body)
    email = data["email"]
    password = data["password"]

    try:
        user = User.objects.get(email=email)
    except User.DoesNotExist:
        return Response({"error": "Invalid credentials"}, status=status.HTTP_400_BAD_REQUEST)

    if user.check_password(password):
        refresh = RefreshToken.for_user(user)
        return Response({
            "access": str(refresh.access_token),
            "refresh": str(refresh),
            "role": user.role,
        })
    return Response({"error": "Invalid credentials"}, status=status.HTTP_400_BAD_REQUEST)