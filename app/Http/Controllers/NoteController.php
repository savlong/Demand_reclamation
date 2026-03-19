<?php

namespace App\Http\Controllers;

use App\Models\Note;
use App\Models\User;
use Illuminate\Http\Request;

class NoteController extends Controller
{
    public function index(Request $request)
    {
        $this->authorizeScolarite($request);
        $notes = Note::with(['user:id,name,email'])->orderByDesc('created_at')->get();
        return response()->json($notes);
    }

    public function store(Request $request)
    {
        $this->authorizeScolarite($request);
        $data = $request->validate([
            'user_id' => ['required','exists:users,id'],
            'matiere' => ['required','string','max:255'],
            'valeur' => ['required','numeric','between:0,20'],
        ]);
        $note = Note::create($data);
        return response()->json($note->load('user:id,name,email'));
    }

    public function update(Request $request, $id)
    {
        $this->authorizeScolarite($request);
        $note = Note::findOrFail($id);
        $data = $request->validate([
            'matiere' => ['sometimes','required','string','max:255'],
            'valeur' => ['sometimes','required','numeric','between:0,20'],
            'user_id' => ['sometimes','required','exists:users,id'],
        ]);
        $note->update($data);
        return response()->json($note->load('user:id,name,email'));
    }

    public function students(Request $request)
    {
        $this->authorizeScolarite($request);
        // Étudiants uniquement
        $students = User::where('role', 'etudiant')->select('id','name','email')->orderBy('name')->get();
        return response()->json($students);
    }

    private function authorizeScolarite(Request $request)
    {
        $user = $request->user();
        if (!$user || $user->role !== 'scolarite') {
            abort(403);
        }
    }

    // Directeur: liste toutes les notes
    public function directorIndex(Request $request)
    {
        $user = $request->user();
        if (!$user || $user->role !== 'directeur') abort(403);
        $notes = Note::with(['user:id,name,email'])->orderByDesc('created_at')->get();
        return response()->json($notes);
    }

    // Enseignant: liste des notes pour sa matière
    public function teacherIndex(Request $request)
    {
        $user = $request->user();
        if (!$user || $user->role !== 'enseignant') abort(403);
        $matiere = $user->matiere;
        $notes = Note::with(['user:id,name,email'])
            ->where('matiere', $matiere)
            ->orderByDesc('created_at')->get();
        return response()->json($notes);
    }

    // Enseignant: modifier une note de sa matière
    public function teacherUpdate(Request $request, $id)
    {
        $user = $request->user();
        if (!$user || $user->role !== 'enseignant') abort(403);
        $note = Note::findOrFail($id);
        if ($note->matiere !== $user->matiere) abort(403);
        $data = $request->validate([
            'valeur' => ['required','numeric','between:0,20']
        ]);
        $note->update(['valeur' => $data['valeur']]);
        return response()->json($note->load('user:id,name,email'));
    }

    // Étudiant: ses propres notes
    public function studentIndex(Request $request)
    {
        $user = $request->user();
        if (!$user || $user->role !== 'etudiant') abort(403);
        $notes = Note::where('user_id', $user->id)
            ->orderByDesc('created_at')->get();
        return response()->json($notes);
    }
}
