<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterController;

Route::get('/', function () {
    return response()->json([
        'message' => 'API Laravel active. Utilisez le frontend React séparé.',
    ]);
});

// Auth (API-friendly)
Route::get('/login', [LoginController::class, 'showLogin'])->name('login');
Route::post('/login', [LoginController::class, 'login'])->name('login.post');
Route::post('/logout', [LoginController::class, 'logout'])->name('logout');

// Registration (students only)
Route::get('/register/etudiant', [RegisterController::class, 'showStudentRegister'])->name('register.etudiant');
Route::post('/register/etudiant', [RegisterController::class, 'registerStudent'])->name('register.etudiant.post');

// Role-based endpoints renvoyés en JSON (plus de vues)
Route::middleware(['auth','role:etudiant'])->get('/etudiant', function () {
    return response()->json(['role' => 'etudiant']);
})->name('home.etudiant');
Route::middleware(['auth','role:scolarite'])->get('/scolarite', function () {
    return response()->json(['role' => 'scolarite']);
})->name('home.scolarite');
Route::middleware(['auth','role:directeur'])->get('/directeur', function () {
    return response()->json(['role' => 'directeur']);
})->name('home.directeur');
Route::middleware(['auth','role:enseignant'])->get('/enseignant', function () {
    return response()->json(['role' => 'enseignant']);
})->name('home.enseignant');
