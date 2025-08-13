from django.shortcuts import render
from rest_framework import generics
from .serialiser import ClientSerializer
from .models import Client
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from rest_framework.parsers import JSONParser
from django.http import JsonResponse
from django.core import serializers
import json
import numpy as np
import pandas as pd
from sklearn import preprocessing 
import joblib 
import pickle
from sklearn.preprocessing import LabelEncoder, MinMaxScaler
# Create your views here.

class clientListCreateView(generics.ListCreateAPIView):
    queryset = Client.objects.all()
    serializer_class = ClientSerializer


        