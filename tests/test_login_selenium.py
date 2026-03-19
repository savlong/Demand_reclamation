from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

def test_saisie_url():
    """Test 1: Saisir l'url dans le navigateur"""
    print("\n=== TEST 1: Saisie URL ===")
    mydriver = webdriver.Chrome()
    mydriver.implicitly_wait(30)
    mydriver.maximize_window()
    mydriver.get("http://127.0.0.1:5173/login")
    time.sleep(2)
    
    contenu = mydriver.find_element(By.TAG_NAME, "html").text
    if "Email" in contenu and "Mot de passe" in contenu:
        print("TEST OK - Formulaire affiché")
    else:
        print("TEST ECHOUE - Formulaire non affiché")
    
    time.sleep(5)
    mydriver.close()

def test_remplir_formulaire():
    """Test 2: Remplir le formulaire avec informations valides"""
    print("\n=== TEST 2: Remplir formulaire ===")
    mydriver = webdriver.Chrome()
    mydriver.implicitly_wait(30)
    mydriver.maximize_window()
    mydriver.get("http://127.0.0.1:5173/login")
    time.sleep(2)
    
    wait = WebDriverWait(mydriver, 10)
    champ_email = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[type='email']")))
    champ_email.send_keys("scolarite@example.com")
    
    champ_password = mydriver.find_element(By.CSS_SELECTOR, "input[type='password']")
    champ_password.send_keys("password")
    
    bouton = mydriver.find_element(By.CSS_SELECTOR, "button[type='submit']")
    bouton.click()
    time.sleep(3)
    
    url_actuelle = mydriver.current_url
    if "login" not in url_actuelle:
        print("TEST OK - Connexion réussie")
    else:
        print("TEST ECHOUE - Redirection échouée")
    
    time.sleep(5)
    mydriver.close()

def test_mauvais_login_premiere_fois():
    """Test 3: Mauvais login première fois"""
    print("\n=== TEST 3: Mauvais login (1ère fois) ===")
    mydriver = webdriver.Chrome()
    mydriver.implicitly_wait(30)
    mydriver.maximize_window()
    mydriver.get("http://127.0.0.1:5173/login")
    time.sleep(2)
    
    wait = WebDriverWait(mydriver, 10)
    champ_email = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[type='email']")))
    champ_email.send_keys("scolarite@example.com")
    
    champ_password = mydriver.find_element(By.CSS_SELECTOR, "input[type='password']")
    champ_password.send_keys("mauvaispassword")
    
    bouton = mydriver.find_element(By.CSS_SELECTOR, "button[type='submit']")
    bouton.click()
    time.sleep(2)
    
    contenu = mydriver.find_element(By.TAG_NAME, "html").text
    url_actuelle = mydriver.current_url
    
    if "login" in url_actuelle and ("erreur" in contenu.lower() or "invalide" in contenu.lower() or "Identifiants" in contenu):
        print("TEST OK - Erreur affichée, échec enregistré")
    else:
        print("TEST ECHOUE - Erreur non détectée")
    
    time.sleep(5)
    mydriver.close()

def test_mauvais_login_deuxieme_fois():
    """Test 4: Mauvais login deuxième fois"""
    print("\n=== TEST 4: Mauvais login (2ème fois) ===")
    mydriver = webdriver.Chrome()
    mydriver.implicitly_wait(30)
    mydriver.maximize_window()
    mydriver.get("http://127.0.0.1:5173/login")
    time.sleep(2)
    
    wait = WebDriverWait(mydriver, 10)
    
    # Première tentative
    champ_email = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[type='email']")))
    champ_email.send_keys("scolarite@example.com")
    champ_password = mydriver.find_element(By.CSS_SELECTOR, "input[type='password']")
    champ_password.send_keys("mauvais1")
    bouton = mydriver.find_element(By.CSS_SELECTOR, "button[type='submit']")
    bouton.click()
    time.sleep(2)
    
    # Deuxième tentative
    champ_email = mydriver.find_element(By.CSS_SELECTOR, "input[type='email']")
    champ_email.clear()
    champ_email.send_keys("scolarite@example.com")
    champ_password = mydriver.find_element(By.CSS_SELECTOR, "input[type='password']")
    champ_password.clear()
    champ_password.send_keys("mauvais2")
    bouton = mydriver.find_element(By.CSS_SELECTOR, "button[type='submit']")
    bouton.click()
    time.sleep(2)
    
    contenu = mydriver.find_element(By.TAG_NAME, "html").text
    url_actuelle = mydriver.current_url
    
    if "login" in url_actuelle and ("erreur" in contenu.lower() or "invalide" in contenu.lower()):
        print("TEST OK - Erreur affichée, 2ème échec enregistré")
    else:
        print("TEST ECHOUE - Erreur non détectée")
    
    time.sleep(5)
    mydriver.close()

def test_deconnexion():
    """Test 5: Déconnexion"""
    print("\n=== TEST 5: Déconnexion ===")
    mydriver = webdriver.Chrome()
    mydriver.implicitly_wait(30)
    mydriver.maximize_window()
    mydriver.get("http://127.0.0.1:5173/login")
    time.sleep(2)
    
    # Connexion
    wait = WebDriverWait(mydriver, 10)
    champ_email = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[type='email']")))
    champ_email.send_keys("scolarite@example.com")
    champ_password = mydriver.find_element(By.CSS_SELECTOR, "input[type='password']")
    champ_password.send_keys("password")
    bouton = mydriver.find_element(By.CSS_SELECTOR, "button[type='submit']")
    bouton.click()
    time.sleep(3)
    
    # Déconnexion - bouton "Se déconnecter" en haut à droite
    try:
        bouton_deconnexion = wait.until(EC.element_to_be_clickable((By.XPATH, "//button[contains(text(), 'déconnecter')]")))
        bouton_deconnexion.click()
        time.sleep(2)
        
        url_actuelle = mydriver.current_url
        if "login" in url_actuelle:
            print("TEST OK - Session fermée, redirection vers login")
        else:
            print("TEST ECHOUE - Redirection échouée")
    except:
        print("TEST ECHOUE - Bouton déconnexion non trouvé")
    
    time.sleep(5)
    mydriver.close()

if __name__ == "__main__":
    test_saisie_url()
    test_remplir_formulaire()
    test_mauvais_login_premiere_fois()
    test_mauvais_login_deuxieme_fois()
    test_deconnexion()
    print("\n=== TESTS TERMINÉS ===")
