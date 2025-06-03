import requests

def NewFunc():
    url = "https://www.google.com"  # Added https://
    try:
        response = requests.get(url)
        response.raise_for_status()  # Raise an error for bad responses
        print("Request successful:", response.status_code)
    except requests.exceptions.RequestException as e:
        print("An error occurred:", e)

NewFunc()
