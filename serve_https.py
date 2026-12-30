import http.server
import ssl

PORT = 8085
handler = http.server.SimpleHTTPRequestHandler
httpd = http.server.HTTPServer(("0.0.0.0", PORT), handler)

context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
context.load_cert_chain(certfile="certs/localhost.pem", keyfile="certs/localhost-key.pem")
httpd.socket = context.wrap_socket(httpd.socket, server_side=True)

print(f"Serving HTTPS cleanly on https://localhost:{PORT}")
httpd.serve_forever()
