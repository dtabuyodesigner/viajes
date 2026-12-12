from http.server import SimpleHTTPRequestHandler,HTTPServer
from pathlib import Path
from preparar_preview import preparar
preparar()
class H(SimpleHTTPRequestHandler):
 def __init__(self,*a,**k):super().__init__(*a,directory=str(Path(__file__).parent/'preview'),**k)
 def end_headers(self):
  self.send_header('Content-Security-Policy',"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'self'; img-src 'self' data:; form-action 'none'; object-src 'none'; frame-src 'self'")
  self.send_header('Referrer-Policy','no-referrer')
  super().end_headers()
 def log_message(self,*a):pass
HTTPServer(('127.0.0.1',18772),H).serve_forever()
