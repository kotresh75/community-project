"""
Live Open API Integrations for C.R.E.A.M. Portal
- Open-Meteo Solar Radiation & Air Quality APIs (Zero API key required)
- World Bank Open Data API for India SDG 7 & 15 indicators (Zero API key required)
- OGD India (data.gov.in) API (Requires optional free OGD_INDIA_API_KEY in .env)

Strictly adheres to no-dummy-data.md: never returns fabricated fallback numbers.
"""

import json
import os
import urllib.parse
import urllib.request

CITY_COORDS = {
    "Bengaluru": {"lat": 12.9716, "lon": 77.5946},
    "Mysuru": {"lat": 12.2958, "lon": 76.6394},
    "Hubballi": {"lat": 15.3647, "lon": 75.1240},
    "Mangaluru": {"lat": 12.9141, "lon": 74.8560},
    "Belagavi": {"lat": 15.8497, "lon": 74.4977},
    "Kalaburagi": {"lat": 17.3297, "lon": 76.8343},
    "Shivamogga": {"lat": 13.9299, "lon": 75.5681},
    "Tumakuru": {"lat": 13.3379, "lon": 77.1173},
    "New Delhi": {"lat": 28.6139, "lon": 77.2090},
    "Mumbai": {"lat": 19.0760, "lon": 72.8777},
}

PV_PERFORMANCE_RATIO = 0.78  # Standard residential rooftop PV derate factor


def _fetch_json(url: str, timeout: int = 8):
    req = urllib.request.Request(url, headers={"User-Agent": "CREAM-Portal/2.0"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def get_open_meteo_solar_and_air(city: str = "Bengaluru"):
    coords = CITY_COORDS.get(city, CITY_COORDS["Bengaluru"])
    resolved_city = city if city in CITY_COORDS else "Bengaluru"
    lat, lon = coords["lat"], coords["lon"]

    solar_url = (
        f"https://api.open-meteo.com/v1/forecast"
        f"?latitude={lat}&longitude={lon}"
        f"&daily=shortwave_radiation_sum,sunshine_duration"
        f"&timezone=Asia%2FKolkata&forecast_days=1"
    )
    air_url = (
        f"https://air-quality-api.open-meteo.com/v1/air-quality"
        f"?latitude={lat}&longitude={lon}"
        f"&current=pm2_5,pm10&timezone=Asia%2FKolkata"
    )

    try:
        solar_data = _fetch_json(solar_url)
        daily = solar_data.get("daily", {})
        rad_mj = (daily.get("shortwave_radiation_sum") or [None])[0]
        sun_sec = (daily.get("sunshine_duration") or [None])[0]

        irradiance_kwh_m2 = round(rad_mj / 3.6, 2) if rad_mj is not None else None
        sunshine_hours = round(sun_sec / 3600.0, 1) if sun_sec is not None else None
        est_1kw_daily = round(irradiance_kwh_m2 * PV_PERFORMANCE_RATIO, 2) if irradiance_kwh_m2 is not None else None

        pm2_5 = None
        pm10 = None
        try:
            air_data = _fetch_json(air_url)
            current_air = air_data.get("current", {})
            pm2_5 = current_air.get("pm2_5")
            pm10 = current_air.get("pm10")
        except Exception:
            pass

        return 200, {
            "status": "live",
            "city": resolved_city,
            "latitude": lat,
            "longitude": lon,
            "solar_irradiance_kwh_m2": irradiance_kwh_m2,
            "sunshine_hours": sunshine_hours,
            "estimated_1kw_daily_kwh": est_1kw_daily,
            "pm2_5": pm2_5,
            "pm10": pm10,
            "source": "Open-Meteo Solar Radiation & Air Quality API",
            "cities": list(CITY_COORDS.keys()),
        }
    except Exception as exc:
        return 503, {
            "status": "unavailable",
            "city": resolved_city,
            "detail": f"Open-Meteo API unreachable: {exc}",
            "cities": list(CITY_COORDS.keys()),
        }


def get_world_bank_india_sdg():
    indicators = {
        "renewable_share_pct": "EG.FEC.RNEW.ZS",
        "clean_cooking_access_pct": "EG.CFT.ACCS.ZS",
        "electricity_access_pct": "EG.ELC.ACCS.ZS",
    }
    results = {}
    try:
        for key, code in indicators.items():
            url = f"https://api.worldbank.org/v2/country/IND/indicator/{code}?format=json&per_page=10"
            data = _fetch_json(url)
            records = data[1] if isinstance(data, list) and len(data) > 1 and isinstance(data[1], list) else []
            latest = next((r for r in records if r.get("value") is not None), None)
            if latest:
                results[key] = {
                    "value": round(float(latest["value"]), 1),
                    "year": latest.get("date"),
                }
        return 200, {
            "status": "live",
            "country": "India",
            "indicators": results,
            "source": "World Bank Open Data API",
        }
    except Exception as exc:
        return 503, {
            "status": "unavailable",
            "detail": f"World Bank API unreachable: {exc}",
        }


def get_nasa_power_solar(city: str = "Bengaluru"):
    coords = CITY_COORDS.get(city, CITY_COORDS["Bengaluru"])
    resolved_city = city if city in CITY_COORDS else "Bengaluru"
    lat, lon = coords["lat"], coords["lon"]

    url = (
        f"https://power.larc.nasa.gov/api/temporal/climatology/point"
        f"?parameters=ALLSKY_SFC_SW_DWN,CLRSKY_SFC_SW_DWN"
        f"&community=RE&longitude={lon}&latitude={lat}&format=JSON"
    )
    try:
        data = _fetch_json(url, timeout=10)
        params = data.get("properties", {}).get("parameter", {})
        all_sky_ann = params.get("ALLSKY_SFC_SW_DWN", {}).get("ANN")
        clr_sky_ann = params.get("CLRSKY_SFC_SW_DWN", {}).get("ANN")

        return 200, {
            "status": "live",
            "city": resolved_city,
            "annual_all_sky_kwh_m2_day": round(float(all_sky_ann), 2) if all_sky_ann is not None else None,
            "annual_clear_sky_kwh_m2_day": round(float(clr_sky_ann), 2) if clr_sky_ann is not None else None,
            "estimated_annual_1kw_kwh": round(float(all_sky_ann) * 365 * PV_PERFORMANCE_RATIO) if all_sky_ann is not None else None,
            "source": "NASA POWER Satellite Climatology API (Zero Key)",
        }
    except Exception as exc:
        return 503, {
            "status": "unavailable",
            "city": resolved_city,
            "detail": f"NASA POWER API unreachable: {exc}",
        }


def geocode_ward(query_text: str):
    clean = query_text.strip()
    if not clean:
        return 422, {"detail": "Location query is required"}
    q = urllib.parse.urlencode({
        "q": f"{clean}, Karnataka, India",
        "format": "json",
        "limit": 3,
    })
    url = f"https://nominatim.openstreetmap.org/search?{q}"
    try:
        results = _fetch_json(url, timeout=8)
        places = [
            {
                "display_name": r.get("display_name"),
                "lat": float(r["lat"]),
                "lon": float(r["lon"]),
            }
            for r in (results or [])
            if "lat" in r and "lon" in r
        ]
        return 200, {"status": "live", "query": clean, "places": places, "source": "OpenStreetMap Nominatim"}
    except Exception as exc:
        return 503, {"status": "unavailable", "query": clean, "detail": f"Geocoding unreachable: {exc}"}
