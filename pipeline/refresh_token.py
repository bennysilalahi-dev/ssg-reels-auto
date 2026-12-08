"""Keep a long-lived token alive (it lasts 60 days; refreshing resets the clock).
Prints the new token on stdout. Works for Instagram-login tokens (graph.instagram.com)
and Facebook-login user tokens (needs FB_APP_ID + FB_APP_SECRET)."""
import os, sys, requests
tok = os.environ['IG_TOKEN']; host = os.environ.get('IG_API_HOST', 'graph.facebook.com')
if host == 'graph.instagram.com':
    r = requests.get('https://graph.instagram.com/refresh_access_token', params={'grant_type': 'ig_refresh_token', 'access_token': tok}, timeout=60)
else:
    if not os.environ.get('FB_APP_ID'): sys.exit('FB_APP_ID / FB_APP_SECRET not set - skip refresh')
    r = requests.get('https://graph.facebook.com/v21.0/oauth/access_token', params={'grant_type': 'fb_exchange_token', 'client_id': os.environ['FB_APP_ID'],
                     'client_secret': os.environ['FB_APP_SECRET'], 'fb_exchange_token': tok}, timeout=60)
j = r.json()
if 'access_token' not in j: sys.exit(f'refresh failed: {j}')
print(j['access_token'])
