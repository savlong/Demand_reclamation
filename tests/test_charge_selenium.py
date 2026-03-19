import concurrent.futures
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time
import csv

def test_user(user_id, email, password):
    """Fonction de test pour un utilisateur"""
    driver = None
    result = {"user_id": user_id, "email": email, "status": "failure", "error": ""}

    try:
        driver = webdriver.Chrome()
        driver.implicitly_wait(15)
        driver.maximize_window()
        
        driver.get("http://127.0.0.1:5173/login")
        time.sleep(3)

        wait = WebDriverWait(driver, 20)
        
        email_field = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[type='email']")))
        password_field = driver.find_element(By.CSS_SELECTOR, "input[type='password']")
        
        email_field.clear()
        email_field.send_keys(email)
        time.sleep(0.5)
        
        password_field.clear()
        password_field.send_keys(password)
        time.sleep(0.5)
        
        submit_button = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
        submit_button.click()

        # Attendre activement que l'URL change (max 30 secondes)
        print(f"[User {user_id}] Attente de la redirection...")
        try:
            wait_redirect = WebDriverWait(driver, 30)
            wait_redirect.until(lambda d: "login" not in d.current_url or "scolarite" in d.current_url)
            time.sleep(2)
        except:
            print(f"[User {user_id}] Timeout - pas de redirection")
        
        url_actuelle = driver.current_url
        print(f"[User {user_id}] URL finale: {url_actuelle}")

        if "scolarite" in url_actuelle or ("login" not in url_actuelle and url_actuelle != "http://127.0.0.1:5173/login"):
            result["status"] = "success"
            result["error"] = ""
            print(f"✓ Utilisateur {user_id} : Connexion réussie")
            time.sleep(2)
            driver.quit()
        else:
            result["error"] = f"Toujours sur login - URL: {url_actuelle}"
            print(f"✗ Utilisateur {user_id} : Échec - Navigateur reste ouvert pour inspection")
            # NE PAS FERMER le navigateur en cas d'échec
            time.sleep(60)
            driver.quit()
        
    except Exception as e:
        result["error"] = str(e)[:200]
        print(f"✗ Utilisateur {user_id} : Exception: {str(e)[:100]}")
        if driver:
            try:
                time.sleep(2)
                driver.quit()
            except:
                pass
    
    return result

def save_results_to_csv(results, filename='test_results.csv'):
    """Fonction pour enregistrer les résultats dans un fichier CSV"""
    keys = results[0].keys()
    with open(filename, 'w', newline='', encoding='utf-8') as output_file:
        dict_writer = csv.DictWriter(output_file, fieldnames=keys)
        dict_writer.writeheader()
        dict_writer.writerows(results)
    print(f"\n✓ Résultats enregistrés dans {filename}")

users = [{"email": "scolarite@example.com", "password": "password"} for _ in range(10)]

if __name__ == "__main__":
    print("=" * 60)
    print("TEST DE CHARGE - 10 UTILISATEURS EN PARALLÈLE")
    print("=" * 60)
    print("\nServeur Laravel: http://localhost:8002")
    print("Frontend React: http://127.0.0.1:5173")
    print("=" * 60)
    input("\nAppuyez sur Entrée pour continuer...\n")

    results = []
    
    print("Démarrage des tests (10 utilisateurs en parallèle)...")
    print("Les navigateurs en échec resteront ouverts 60s pour inspection\n")
    
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as executor:
        futures = [executor.submit(test_user, i+1, users[i]["email"], users[i]["password"]) for i in range(10)]
        for future in concurrent.futures.as_completed(futures):
            results.append(future.result())

    save_results_to_csv(results, 'test_results_10_users.csv')
    
    succes = sum(1 for r in results if r["status"] == "success")
    echecs = sum(1 for r in results if r["status"] == "failure")
    
    print(f"\n{'=' * 60}")
    print(f"RÉSULTATS FINAUX")
    print(f"{'=' * 60}")
    print(f"Connexions réussies: {succes}/10")
    print(f"Connexions échouées: {echecs}/10")
    print(f"Taux de réussite: {round(succes/10*100, 1)}%")
    print(f"\n✅ Test terminé - Résultats dans test_results_10_users.csv")
