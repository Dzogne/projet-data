from rest_framework import serializers
from . models import *

class ClientSerializer(serializers.ModelSerializer):
    class Meta:
            model = Client
            fields = ['id','Gender','Married','Dependents','Education','Self_Employed','ApplicantIncome','CoapplicantIncome','LoanAmount','Loan_Amount_Term','Credit_History','created_at']
            read_only_fields = ['id','created_at']
            
            

