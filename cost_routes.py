from flask import Blueprint, request, jsonify
import json
from database.user_models import get_user_land_info

cost_bp = Blueprint('cost', __name__)

PRICES_FILE = r"C:\Users\sanis\Downloads\CropRecommendation\backend\data\crop_prices.json"

@cost_bp.route('/estimate', methods=['POST'])
def estimate_earnings():
    try:
        print("==== /cost/estimate endpoint called ====")
        
        data = request.json
        print(f"Received data from frontend: {data}")

        username = data.get('username')
        crop_name = data.get('crop')

        if not username or not crop_name:
            print(f"Missing username or crop in request. Username: {username}, Crop: {crop_name}")
            return jsonify({"error": "Username or crop not provided"}), 400

        print(f"Fetching land info for user: {username}")
        land_info = get_user_land_info(username)
        print(f"Land info fetched: {land_info}")

        if not land_info:
            print(f"No land info found for user {username}")
            return jsonify({"error": "Land information not found for user"}), 404

        print(f"Loading crop price data from: {PRICES_FILE}")
        with open(PRICES_FILE, 'r') as f:
            price_data = json.load(f)
        print(f"Crop price data loaded successfully, states found: {list(price_data['states'].keys())}")

        # Navigate through states and districts to find the crop info
        state_data = price_data['states'].get(land_info['state'])
        if not state_data:
            print(f"No pricing info found for state {land_info['state']}")
            return jsonify({"error": f"No pricing data found for state {land_info['state']}"}), 404

        district_data = state_data['districts'].get(land_info['district'])
        if not district_data:
            print(f"No pricing info found for district {land_info['district']}")
            return jsonify({"error": f"No pricing data found for district {land_info['district']}"}), 404

        # Extract yield and price for the requested crop
        yield_per_acre_str = district_data['cropYieldsPerAcre'].get(crop_name)
        price_per_unit_str = district_data['marketPrice'].get(crop_name)

        if not yield_per_acre_str or not price_per_unit_str:
            print(f"No yield or price info for crop {crop_name} in {land_info['district']}, {land_info['state']}")
            return jsonify({"error": f"No yield/price info found for crop {crop_name}"}), 404

        # Clean and convert values
        yield_per_acre = float(yield_per_acre_str.split()[0])  # Remove 'tons' and convert to float
        price_per_unit = float(price_per_unit_str.replace('₹', '').replace(',', ''))  # Remove currency symbol and commas

        # Calculate earnings
        total_yield = yield_per_acre * land_info['area']
        total_income = total_yield * price_per_unit

        print(f"Total yield: {total_yield}, Estimated income: {total_income}")

        return jsonify({
            "estimated_income": round(total_income, 2),
            "yield_per_acre": yield_per_acre,
            "market_price": price_per_unit
        })

    except Exception as e:
        print(f"Exception occurred: {str(e)}")
        return jsonify({"error": str(e)}), 500
