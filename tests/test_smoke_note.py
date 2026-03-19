from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

baseurl = "http://127.0.0.1:5173/login"
email = "scolarite@example.com"
password = "password"

mydriver = webdriver.Chrome()
mydriver.implicitly_wait(10)
mydriver.maximize_window()
mydriver.get(baseurl)
time.sleep(3)

# Connexion
wait = WebDriverWait(mydriver, 10)
champ_email = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[type='email']")))
champ_email.send_keys(email)
time.sleep(1)

champ_password = mydriver.find_element(By.CSS_SELECTOR, "input[type='password']")
champ_password.send_keys(password)
time.sleep(1)

bouton = mydriver.find_element(By.CSS_SELECTOR, "button[type='submit']")
bouton.click()
time.sleep(3)

# Aller sur la page des notes
mydriver.get("http://127.0.0.1:5173/scolarite/notes")
time.sleep(3)

print("=== TEST DE FUMÉE - VALIDATION DES NOTES ===")
print("Entrez une note dans le champ (vous avez 30 secondes)")
print("Testez avec une valeur > 20 pour vérifier le rejet")

# Attendre 30 secondes pour saisie manuelle
time.sleep(30)

# Vérifier le contenu après soumission
contenu = mydriver.find_element(By.TAG_NAME, "html").text

# Vérifier d'abord s'il y a une erreur
if "between 0 and 20" in contenu or "invalide" in contenu.lower() or "erreur" in contenu.lower():
    print("TEST OK - Note invalide rejetée (message d'erreur détecté)")
else:
    print("TEST ECHOUE - Aucun message d'erreur, note possiblement acceptée")

print("\nLaissez la fenêtre ouverte pour vérifier...")
time.sleep(60)
mydriver.close()
