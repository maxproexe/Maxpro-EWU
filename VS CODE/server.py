from http.server import HTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
import json
import os
from datetime import datetime
import sys

class LoginHandler(SimpleHTTPRequestHandler):
    DATA_FILE = 'login_data.json'
    
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory='.', **kwargs)
    
    def do_GET(self):
        if self.path == '/api/login-data':
            self.send_login_data()
        elif self.path == '/admin':
            self.send_file('admin.html')
        else:
            super().do_GET()
    
    def do_POST(self):
        content_length = int(self.headers.get('Content-Length', 0))
        body = self.rfile.read(content_length).decode('utf-8')
        
        try:
            data = json.loads(body)
        except:
            data = {}
        
        if self.path == '/api/login':
            self.handle_login(data)
        elif self.path == '/api/google-login':
            self.handle_google_login(data)
        elif self.path == '/api/clear-data':
            self.clear_data()
        else:
            self.send_error(404)
    
    def handle_login(self, data):
        email = data.get('email', '')
        password = data.get('password', '')
        
        if not email or not password:
            self.send_json_response({
                'success': False,
                'message': 'Email and password required'
            }, 400)
            return
        
        login_record = {
            'id': int(datetime.now().timestamp() * 1000),
            'email': email,
            'password': '*' * len(password),
            'loginType': 'email',
            'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'ipAddress': self.client_address[0],
            'userAgent': self.headers.get('User-Agent', 'Unknown')[:100]
        }
        
        self.append_login_data(login_record)
        self.send_json_response({
            'success': True,
            'message': 'Login recorded successfully',
            'data': login_record
        })
    
    def handle_google_login(self, data):
        email = data.get('email', '')
        name = data.get('name', '')
        google_id = data.get('googleId', '')
        
        if not email or not google_id:
            self.send_json_response({
                'success': False,
                'message': 'Email and Google ID required'
            }, 400)
            return
        
        login_record = {
            'id': int(datetime.now().timestamp() * 1000),
            'email': email,
            'name': name,
            'googleId': google_id,
            'loginType': 'google',
            'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'ipAddress': self.client_address[0],
            'userAgent': self.headers.get('User-Agent', 'Unknown')[:100]
        }
        
        self.append_login_data(login_record)
        self.send_json_response({
            'success': True,
            'message': 'Google login recorded',
            'data': login_record
        })
    
    def append_login_data(self, record):
        logins = self.read_login_data()
        logins.append(record)
        with open(self.DATA_FILE, 'w') as f:
            json.dump(logins, f, indent=2)
    
    def read_login_data(self):
        if not os.path.exists(self.DATA_FILE):
            return []
        try:
            with open(self.DATA_FILE, 'r') as f:
                return json.load(f)
        except:
            return []
    
    def send_login_data(self):
        logins = self.read_login_data()
        self.send_json_response({
            'success': True,
            'count': len(logins),
            'data': logins
        })
    
    def clear_data(self):
        with open(self.DATA_FILE, 'w') as f:
            json.dump([], f)
        self.send_json_response({
            'success': True,
            'message': 'All data cleared'
        })
    
    def send_file(self, filename):
        if not os.path.exists(filename):
            self.send_error(404)
            return
        
        with open(filename, 'rb') as f:
            content = f.read()
        
        self.send_response(200)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', len(content))
        self.end_headers()
        self.wfile.write(content)
    
    def send_json_response(self, data, status=200):
        response = json.dumps(data).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', len(response))
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        self.wfile.write(response)
    
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
    
    def log_message(self, format, *args):
        pass  # Suppress default logging

if __name__ == '__main__':
    PORT = 3000
    handler = LoginHandler
    httpd = HTTPServer(('', PORT), handler)
    
    print(f"""
    ╔════════════════════════════════════════╗
    ║   Modern Login System Started 🚀      ║
    ║   ────────────────────────────────────  ║
    ║   Server: http://localhost:{PORT}       ║
    ║   Login:  http://localhost:{PORT}       ║
    ║   Admin:  http://localhost:{PORT}/admin ║
    ║                                        ║
    ║   Press CTRL+C to stop server          ║
    ╚════════════════════════════════════════╝
    """)
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n\n✅ Server stopped gracefully")
        sys.exit(0)
