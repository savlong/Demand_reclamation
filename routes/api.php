<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterController;
use App\Models\User;
use App\Http\Controllers\DemandController;
use App\Http\Controllers\NoteController;

Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'app' => config('app.name'),
        'env' => config('app.env'),
    ]);
});

// Auth API (session-based)
Route::post('/login', [LoginController::class, 'login']);
Route::post('/logout', [LoginController::class, 'logout']);
Route::post('/register/etudiant', [RegisterController::class, 'registerStudent']);
// Inscription enseignant (matiere requise)
Route::post('/register/enseignant', [RegisterController::class, 'registerTeacher']);

// Récupérer l'utilisateur courant
Route::get('/me', function (Request $request) {
    $user = $request->user();
    if (!$user) {
        return response()->json(['message' => 'Unauthenticated'], 401);
    }
    return response()->json([
        'id' => $user->id,
        'name' => $user->name,
        'email' => $user->email,
        'role' => $user->role,
    ]);
});

// Liste des enseignants (peut être filtrée par matière via ?matiere=)
Route::middleware('auth')->get('/enseignants', function (Request $request) {
    $q = User::where('role', 'enseignant');
    if ($request->filled('matiere')) {
        $q->where('matiere', $request->query('matiere'));
    }
    $teachers = $q->orderBy('name')->get(['id','name','email','matiere']);
    return response()->json($teachers);
});

// Création d'une demande par un étudiant
Route::middleware('auth')->post('/demandes', [DemandController::class, 'store']);

// Listing des demandes (étudiant courant)
Route::middleware('auth')->get('/demandes', [DemandController::class, 'index']);

// Listing de toutes les demandes (réservé à la scolarité)
Route::middleware(['auth','role:scolarite'])->get('/demandes/all', [DemandController::class, 'indexAll']);

// Détail d'une demande: accessible à la scolarité et à l'étudiant propriétaire (contrôlé dans le contrôleur)
Route::middleware(['auth'])->get('/demandes/{id}', [DemandController::class, 'show']);

// Suppression d'une demande (scolarité)
Route::middleware(['auth','role:scolarite'])->delete('/demandes/{id}', [DemandController::class, 'destroy']);

// Répondre à une demande (scolarité)
Route::middleware(['auth','role:scolarite'])->post('/demandes/{id}/reply', [DemandController::class, 'reply']);

// Assigner une demande à un enseignant (scolarité)
Route::middleware(['auth','role:scolarite'])->post('/demandes/{id}/assign', [DemandController::class, 'assignTeacher']);

// Demandes assignées à l'enseignant connecté
Route::middleware(['auth','role:enseignant'])->get('/demandes/assigned/me', [DemandController::class, 'assignedToMe']);

// Réponse de l'enseignant vers la scolarité
Route::middleware(['auth','role:enseignant'])->post('/demandes/{id}/teacher-reply', [DemandController::class, 'teacherReply']);

// Envoyer une demande au directeur (scolarité)
Route::middleware(['auth','role:scolarite'])->post('/demandes/{id}/send-to-director', [DemandController::class, 'sendToDirector']);

// Demandes reçues par le directeur (uniquement celles envoyées par la scolarité)
Route::middleware(['auth','role:directeur'])->get('/demandes/director/received', [DemandController::class, 'directorReceived']);

// Affectation par le directeur vers un enseignant
Route::middleware(['auth','role:directeur'])->post('/demandes/{id}/director-assign', [DemandController::class, 'directorAssign']);

// Réponse du directeur vers la scolarité
Route::middleware(['auth','role:directeur'])->post('/demandes/{id}/director-reply', [DemandController::class, 'directorReply']);

// Gestion des notes (scolarité)
Route::middleware(['auth','role:scolarite'])->group(function () {
    Route::get('/notes', [NoteController::class, 'index']);
    Route::post('/notes', [NoteController::class, 'store']);
    Route::put('/notes/{id}', [NoteController::class, 'update']);
    Route::get('/students', [NoteController::class, 'students']);
});

// Notes: vue directeur (lecture)
Route::middleware(['auth','role:directeur'])->get('/notes/director', [NoteController::class, 'directorIndex']);

// Notes: vue enseignant (lecture + maj valeur)
Route::middleware(['auth','role:enseignant'])->group(function () {
    Route::get('/notes/teacher', [NoteController::class, 'teacherIndex']);
    Route::put('/notes/{id}/teacher', [NoteController::class, 'teacherUpdate']);
});

// Notes: vue étudiant (lecture)
Route::middleware(['auth','role:etudiant'])->get('/notes/me', [NoteController::class, 'studentIndex']);

// TODO: Endpoints métier à ajouter ici (réclamations, tableaux de bord, ...)
