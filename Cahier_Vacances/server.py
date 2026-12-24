import http.server
import os
import subprocess
import sys
import threading
import webbrowser

PORT = 8123
URL = f"http://localhost:{PORT}/"


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        super().end_headers()


def open_browser():
    print(f"Ouverture du navigateur sur {URL} ...")
    try:
        if webbrowser.open(URL, new=2):
            return
    except Exception as exc:
        print(f"Ouverture automatique impossible ({exc}).")
    try:
        if sys.platform.startswith("linux"):
            subprocess.Popen(["xdg-open", URL])
        elif sys.platform == "darwin":
            subprocess.Popen(["open", URL])
        else:
            subprocess.Popen(["explorer", URL])
    except Exception as exc:
        print(f"Ouverture automatique impossible ({exc}).")
        print(f"Ouvrez manuellement : {URL}")


def main():
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    try:
        server = http.server.ThreadingHTTPServer(("", PORT), NoCacheHandler)
    except OSError:
        print(f"Le jeu tourne deja sur {URL}")
        open_browser()
        if sys.stdin.isatty():
            input("Appuyez sur Entree pour fermer cette fenetre...")
        return

    print("==================================================")
    print("   Cap sur la Rentree ! - Serveur pret")
    print(f"   Adresse : {URL}")
    print("   Laissez cette fenetre ouverte pour jouer.")
    print("==================================================")
    threading.Timer(0.4, open_browser).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nArret du serveur.")
        server.server_close()


if __name__ == "__main__":
    sys.exit(main())
