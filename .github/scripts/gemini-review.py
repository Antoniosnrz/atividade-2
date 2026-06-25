import os
import subprocess
import sys
import json
import urllib.request
import urllib.error

API_KEY = os.getenv('GEMINI_API_KEY')
REPO = os.getenv('GITHUB_REPOSITORY')
TOKEN = os.getenv('GITHUB_TOKEN')
EVENT_NAME = os.getenv('GITHUB_EVENT_NAME', '')
PR_NUMBER = os.getenv('GITHUB_PR_NUMBER', '')
BASE_REF = os.getenv('GITHUB_BASE_REF', '')
HEAD_REF = os.getenv('GITHUB_HEAD_REF', '')

if not API_KEY:
    print('GEMINI_API_KEY not configured')
    sys.exit(0)

try:
    if EVENT_NAME == 'pull_request':
        diff = subprocess.check_output(['git', 'diff', '--name-only', f'origin/{BASE_REF}...HEAD'], stderr=subprocess.STDOUT).decode()
    else:
        diff = subprocess.check_output(['git', 'diff', '--name-only', 'HEAD~1..HEAD'], stderr=subprocess.STDOUT).decode()
except Exception as e:
    diff = str(e)

prompt = f"Revise as mudanças do projeto web e dê feedback conciso.\n\nMudanças:\n{diff or 'Nenhuma mudança detectada.'}"

payload = {
    'contents': [{
        'parts': [{'text': prompt}]
    }]
}

req = urllib.request.Request(
    url='https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + API_KEY,
    data=json.dumps(payload).encode('utf-8'),
    headers={'Content-Type': 'application/json'},
    method='POST'
)

try:
    with urllib.request.urlopen(req, timeout=60) as response:
        body = json.loads(response.read().decode('utf-8'))
        text = body.get('candidates', [{}])[0].get('content', {}).get('parts', [{}])[0].get('text', 'Sem resposta do Gemini.')
except Exception as e:
    text = f'Falha ao chamar Gemini: {e}'

print(text)

if EVENT_NAME == 'pull_request' and PR_NUMBER and TOKEN and REPO:
    comment = text[:65000]
    url = f'https://api.github.com/repos/{REPO}/issues/{PR_NUMBER}/comments'
    data = json.dumps({'body': comment}).encode('utf-8')
    req2 = urllib.request.Request(url, data=data, headers={
        'Authorization': f'Bearer {TOKEN}',
        'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28'
    }, method='POST')
    try:
        urllib.request.urlopen(req2, timeout=60)
    except Exception as e:
        print(f'Falha ao comentar no PR: {e}')
