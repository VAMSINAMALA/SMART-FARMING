from flask import Blueprint, jsonify
import json

loan_bp = Blueprint('loan', __name__)

# Path to your JSON
LOAN_FILE = r"C:\Users\sanis\Downloads\CropRecommendation\backend\data\loan_details.json"

@loan_bp.route('/list', methods=['GET'])
def get_loan_details():
    try:
        with open(LOAN_FILE, 'r') as f:
            loan_data = json.load(f)

        formatted_loans = []

        # Personal Loans
        for loan in loan_data.get("personal_loan_providers", []):
            formatted_loans.append({
                "type": "personal",
                **loan
            })

        # Gold Loans
        for loan in loan_data.get("gold_loan_providers", []):
            formatted_loans.append({
                "type": "gold",
                **loan
            })

        # Agricultural Loans
        for agriloan in loan_data.get("agriculture_loan_providers", []):
            formatted_loans.append({
            "type": "agricultural",
            **agriloan
        }) 
        return jsonify({"loans": formatted_loans})
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500
