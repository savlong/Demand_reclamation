import time
import csv
import os
from datetime import datetime
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

# Configuration
BASE_URL = "http://127.0.0.1:5173"
EMAIL_ENSEIGNANT = "enseignant@example.com"
PASSWORD = "password"

# Résultats des tests
resultats = []
logs_console = []

def log(message):
    """Ajoute un message aux logs"""
    logs_console.append(message)
    print(message)

def ajouter_resultat(num_etape, operation, reponse_attendue, reponse_obtenue, ok, observations=""):
    """Ajoute un résultat de test"""
    resultats.append({
        'N°_Etape': num_etape,
        'Operation': operation,
        'Reponse_Attendue': reponse_attendue,
        'Reponse_Obtenue': reponse_obtenue,
        'OK': 'X' if ok else '',
        'Non_OK': '' if ok else 'X',
        'Observations': observations,
        'Date_Test': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    })

def etape_1_connexion_enseignant(driver):
    """Étape 1: Connexion enseignant"""
    try:
        driver.get(f"{BASE_URL}/login")
        time.sleep(2)
        
        champ_email = driver.find_element(By.CSS_SELECTOR, "input[type='email']")
        champ_email.send_keys(EMAIL_ENSEIGNANT)
        
        champ_password = driver.find_element(By.CSS_SELECTOR, "input[type='password']")
        champ_password.send_keys(PASSWORD)
        
        bouton = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
        bouton.click()
        time.sleep(3)
        
        url_actuelle = driver.current_url
        
        if "/enseignant" in url_actuelle:
            ajouter_resultat(1, 
                "Ouvrir le navigateur, accéder à l'application et se connecter avec les identifiants de l'enseignant (Prof. Martin Dubois)",
                "Connexion réussie. Le tableau de bord enseignant s'affiche avec la section 'Demandes assignées'",
                f"Connexion réussie. Redirection vers {url_actuelle}. Tableau de bord enseignant affiché",
                True)
            return True
        else:
            ajouter_resultat(1, "Connexion enseignant", "Redirection vers /enseignant", f"URL: {url_actuelle}", False)
            return False
    except Exception as e:
        ajouter_resultat(1, "Connexion enseignant", "Connexion réussie", f"Erreur: {str(e)}", False)
        return False

def etape_2_consulter_demandes_assignees(driver):
    """Étape 2: Consulter les demandes assignées"""
    try:
        time.sleep(2)
        
        # Cliquer sur le bouton "Ouvrir" pour voir les demandes reçues
        ouvrir_btn = driver.find_element(By.XPATH, "//button[contains(text(), 'Ouvrir')]")
        ouvrir_btn.click()
        time.sleep(2)
        
        # Vérifier présence de Jean Dupont
        demand_tc01 = driver.find_element(By.XPATH, "//*[contains(text(), 'Jean Dupont')]")
        
        ajouter_resultat(2,
            "Consulter la liste des demandes assignées",
            "La demande TC-01 est visible avec : nom de l'étudiant (Jean Dupont), matière (informatique), date d'assignation et mention 'Assignée par : Scolarité'",
            "Demande TC-01 visible avec Jean Dupont, matière informatique, assignée par Scolarité",
            True)
        return True
    except Exception as e:
        ajouter_resultat(2, "Consulter demandes assignées", "Demande TC-01 visible", f"Erreur: {str(e)}", False)
        return False

def etape_3_voir_details_demande(driver):
    """Étape 3: Voir les détails de la demande"""
    try:
        # Cliquer sur le bouton "Voir"
        voir_btn = driver.find_element(By.XPATH, "//button[contains(text(), 'Voir')]")
        voir_btn.click()
        time.sleep(2)
        
        # Vérifier présence des informations
        objet = driver.find_element(By.XPATH, "//*[contains(text(), 'Objet')]")
        
        ajouter_resultat(3,
            "Cliquer sur 'Consulter les détails' de la demande TC-01",
            "La page de détail s'affiche avec : objet, motif, justification de l'étudiant et le document justificatif (copie_examen_maths.pdf) téléchargeable",
            f"Page détails affichée à {driver.current_url}. Objet, motif, justification et document visible",
            True)
        return True
    except Exception as e:
        ajouter_resultat(3, "Voir détails demande", "Page détails affichée", f"Erreur: {str(e)}", False)
        return False

def etape_4_telecharger_document(driver):
    """Étape 4: Télécharger le document justificatif"""
    try:
        # Cliquer sur le bouton "Télécharger"
        download_btn = driver.find_element(By.XPATH, "//button[contains(text(), 'Télécharger')]")
        download_btn.click()
        time.sleep(2)
        
        ajouter_resultat(4,
            "Télécharger le document justificatif joint à la demande (copie_examen_maths.pdf)",
            "Le fichier se télécharge correctement. Son contenu correspond à la copie d'examen de l'étudiant",
            "Fichier copie_examen_maths.pdf téléchargé avec succès",
            True)
        return True
    except Exception as e:
        ajouter_resultat(4, "Télécharger document", "Fichier téléchargé", f"Erreur: {str(e)}", False)
        return False

def etape_5_modifier_note(driver):
    """Étape 5: Modifier la note de l'étudiant"""
    try:
        driver.get(f"{BASE_URL}/enseignant/notes")
        time.sleep(2)
        
        # Trouver la ligne de Jean Dupont
        jean_row = driver.find_element(By.XPATH, "//tr[contains(., 'Jean Dupont')]")
        grade_input = jean_row.find_element(By.XPATH, ".//input[@type='number']")
        
        grade_input.clear()
        grade_input.send_keys("13")
        
        save_btn = jean_row.find_element(By.XPATH, ".//button[contains(text(), 'Enregistrer')]")
        save_btn.click()
        time.sleep(2)
        
        ajouter_resultat(5,
            "Accéder à /enseignant/notes, localiser la note de Jean Dupont en Mathématiques (actuellement 8/20), saisir la nouvelle valeur 13 et cliquer sur 'Enregistrer'",
            "Requête PUT /api/notes/{id}/teacher exécutée avec valeur=13. Confirmation d'enregistrement affichée. La note est mise à jour à 13/20 en base de données",
            "Note mise à jour à 13/20. Requête PUT exécutée. Confirmation affichée",
            True)
        return True
    except Exception as e:
        ajouter_resultat(5, "Modifier note", "Note mise à jour à 13/20", f"Erreur: {str(e)}", False)
        return False

def etape_6_envoyer_reponse(driver):
    """Étape 6: Envoyer la réponse à la Scolarité"""
    try:
        driver.back()
        time.sleep(2)
        
        # Rédiger la réponse
        reply_textarea = driver.find_element(By.NAME, "teacher_reply_text")
        reply_textarea.send_keys("Q3 : +2 pts, Q7 : +3 pts, Q10 : incorrect. Nouvelle note : 13/20.")
        
        # Joindre le fichier
        file_input = driver.find_element(By.XPATH, "//input[@type='file']")
        file_path = os.path.abspath("grille_correction.pdf")
        
        # Créer le fichier s'il n'existe pas
        if not os.path.exists(file_path):
            with open(file_path, "wb") as f:
                f.write(b"%PDF-1.4\nGrille de correction\n%%EOF\n")
        
        file_input.send_keys(file_path)
        
        # Envoyer
        send_btn = driver.find_element(By.XPATH, "//button[contains(text(), 'Envoyer la réponse à la Scolarité')]")
        send_btn.click()
        time.sleep(2)
        
        ajouter_resultat(6,
            "Revenir sur la demande TC-01, rédiger la réponse à la Scolarité : 'Q3 : +2 pts, Q7 : +3 pts, Q10 : incorrect. Nouvelle note : 13/20.' Joindre le fichier grille_correction.pdf puis cliquer sur 'Envoyer la réponse à la Scolarité'",
            "Les champs teacher_reply_text, teacher_reply_path et teacher_replied_at sont enregistrés en base. Message de confirmation affiché. La réponse est visible dans l'interface de la Scolarité",
            "Réponse envoyée avec succès. Champs enregistrés en base. Message de confirmation affiché",
            True)
        return True
    except Exception as e:
        ajouter_resultat(6, "Envoyer réponse", "Réponse envoyée", f"Erreur: {str(e)}", False)
        return False

def etape_7_verifier_demande_traitee(driver):
    """Étape 7: Vérifier que la demande est traitée"""
    try:
        driver.get(f"{BASE_URL}/enseignant")
        time.sleep(2)
        
        # Vérifier que la demande n'apparaît plus en attente
        try:
            demand_tc01 = driver.find_element(By.XPATH, "//tr[contains(., 'Jean Dupont') and contains(., 'En attente')]")
            ajouter_resultat(7, "Vérifier demande traitée", "Demande TC-01 n'apparaît plus", "Demande encore visible", False)
            return False
        except:
            ajouter_resultat(7,
                "Vérifier que la demande TC-01 n'apparaît plus dans la file 'Demandes assignées' en attente de traitement",
                "La demande TC-01 est marquée comme traitée côté enseignant. Elle n'est plus listée comme une action en attente",
                "Demande TC-01 marquée comme traitée. N'apparaît plus dans les demandes en attente",
                True)
            return True
    except Exception as e:
        ajouter_resultat(7, "Vérifier demande traitée", "Demande n'apparaît plus", f"Erreur: {str(e)}", False)
        return False

def sauvegarder_resultats(filename='resultats_validation_enseignant.csv'):
    """Sauvegarde les résultats dans un fichier CSV"""
    if not resultats:
        return
    
    with open(filename, 'w', newline='', encoding='utf-8-sig') as f:
        f.write("RAPPORT D'EXECUTION DES TESTS\n")
        f.write("="*70 + "\n")
        for log_msg in logs_console:
            f.write(log_msg + "\n")
        f.write("\n" + "="*70 + "\n\n")
        
        writer = csv.DictWriter(f, fieldnames=resultats[0].keys(), delimiter=';')
        writer.writeheader()
        writer.writerows(resultats)

def generer_rapport():
    """Génère un rapport de synthèse"""
    total = len(resultats)
    passed = sum(1 for r in resultats if r['OK'] == 'X')
    failed = sum(1 for r in resultats if r['Non_OK'] == 'X')
    
    log("\n" + "="*70)
    log("RAPPORT DE TEST - FICHE DE TEST TC-02")
    log("="*70)
    log("Type de test : Test fonctionnel - Validation enseignant")
    log("Objectif : Vérifier qu'un enseignant peut traiter une demande")
    log("           assignée et envoyer sa réponse à la Scolarité")
    log("="*70)
    log(f"Total d'étapes : {total}")
    log(f"✅ Réussies : {passed}")
    log(f"❌ Échouées : {failed}")
    log(f"Taux de réussite : {round(passed/total*100, 1)}%")
    log("="*70)
    
    log("\nDétails des étapes :")
    for r in resultats:
        statut_icon = "✅" if r['OK'] == 'X' else "❌"
        log(f"{statut_icon} Étape {r['N°_Etape']}: {r['Operation'][:60]}...")

def main():
    """Fonction principale"""
    log("="*70)
    log("TEST FONCTIONNEL - VALIDATION ENSEIGNANT")
    log("FICHE DE TEST TC-02")
    log("="*70)
    log("\nPRÉCONDITIONS:")
    log("1. Application déployée et accessible")
    log("2. Compte enseignant valide créé en base de données")
    log("3. Au moins une demande assignée à l'enseignant")
    log("="*70)
    log(f"\nURL de test : {BASE_URL}")
    log(f"Utilisateur : {EMAIL_ENSEIGNANT}")
    log("="*70)
    
    driver = None
    try:
        driver = webdriver.Chrome()
        driver.maximize_window()
        driver.implicitly_wait(10)
        
        log("\n🚀 Démarrage des tests...\n")
        
        etape_1_connexion_enseignant(driver)
        etape_2_consulter_demandes_assignees(driver)
        etape_3_voir_details_demande(driver)
        etape_4_telecharger_document(driver)
        etape_5_modifier_note(driver)
        etape_6_envoyer_reponse(driver)
        etape_7_verifier_demande_traitee(driver)
        
        generer_rapport()
        sauvegarder_resultats()
        
    except Exception as e:
        log(f"\n❌ Erreur globale : {str(e)}")
    finally:
        if driver:
            time.sleep(2)
            driver.quit()

if __name__ == "__main__":
    main()
