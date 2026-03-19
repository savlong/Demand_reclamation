<?php

namespace App\Http\Controllers;

use App\Models\Demand;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class DemandController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        if (!$user) {
            return response()->json(['message' => 'Unauthenticated'], 401);
        }
        $items = Demand::with(['enseignant:id,name,email'])
            ->where('user_id', $user->id)
            ->orderByDesc('created_at')
            ->get();
        return response()->json($items);
    }

    public function indexAll(Request $request)
    {
        $user = $request->user();
        if (!$user) {
            return response()->json(['message' => 'Unauthenticated'], 401);
        }
        $items = Demand::with([
            'enseignant:id,name,email',
            'user:id,name,email,ine'
        ])->orderByDesc('created_at')->get();
        return response()->json($items);
    }

    public function store(Request $request)
    {
        $user = $request->user();
        if (!$user) {
            return response()->json(['message' => 'Unauthenticated'], 401);
        }

        $data = $request->validate([
            'filiere' => ['required','string','max:255'],
            'objet' => ['required','string','max:255'],
            'motif' => ['nullable','string'],
            'niveau_etude' => ['required','string','max:255'],
            'matiere' => ['nullable','string','max:255'],
            'enseignant_coordonnees' => ['nullable','string','max:255'],
            'justification_text' => ['nullable','string'],
            'justification_file' => ['nullable','file','max:5120'], // 5MB
        ]);

        $path = null;
        if ($request->hasFile('justification_file')) {
            $path = $request->file('justification_file')->store('justifications', 'public');
        }

        $demand = Demand::create([
            'user_id' => $user->id,
            'filiere' => $data['filiere'],
            'objet' => $data['objet'],
            'motif' => $data['motif'] ?? null,
            'niveau_etude' => $data['niveau_etude'],
            'matiere' => $data['matiere'] ?? null,
            // Interdit: affectation d'un enseignant par l'étudiant lors de la création
            'enseignant_id' => null,
            'enseignant_coordonnees' => $data['enseignant_coordonnees'] ?? null,
            'justification_text' => $data['justification_text'] ?? null,
            'justification_path' => $path,
            'status' => 'en_attente',
        ]);

        return response()->json([
            'success' => true,
            'demand' => $demand,
            'message' => 'Demande envoyée à la scolarité.'
        ], 201);
    }

    public function show(Request $request, $id)
    {
        $user = $request->user();
        if (!$user) {
            return response()->json(['message' => 'Unauthenticated'], 401);
        }
        $d = Demand::with(['user:id,name,email,ine','enseignant:id,name,email'])->findOrFail($id);
        $isScolarite = $user->role === 'scolarite';
        $isOwnerStudent = $d->user_id === $user->id;
        $isAssignedTeacher = $user->role === 'enseignant' && $d->enseignant_id === $user->id && !empty($d->assigned_at);
        $isDirector = $user->role === 'directeur' && !empty($d->sent_to_director_at);
        if (!($isScolarite || $isOwnerStudent || $isAssignedTeacher || $isDirector)) {
            return response()->json(['message' => 'Forbidden'], 403);
        }
        // Ne pas exposer la réponse de l'enseignant ni du directeur à l'étudiant
        if ($user->role === 'etudiant' && $isOwnerStudent) {
            unset($d->teacher_reply_text, $d->teacher_replied_at, $d->director_reply_text, $d->director_replied_at);
        }
        // Si assignée par le directeur, masquer la réponse à la scolarité
        if ($user->role === 'scolarite' && ($d->assigned_by ?? null) === 'directeur') {
            unset($d->teacher_reply_text, $d->teacher_replied_at);
        }
        return response()->json($d);
    }

    public function destroy($id)
    {
        $d = Demand::findOrFail($id);
        if ($d->status !== 'repondu') {
            return response()->json([
                'message' => "La demande ne peut être supprimée qu'après avoir répondu à l'étudiant.",
            ], 422);
        }
        $d->delete();
        return response()->json(['success' => true]);
    }

    public function sendToDirector(Request $request, $id)
    {
        $user = $request->user();
        if (!$user || $user->role !== 'scolarite') {
            return response()->json(['message' => 'Forbidden'], 403);
        }
        $d = Demand::findOrFail($id);
        if (!empty($d->sent_to_director_at)) {
            return response()->json(['message' => 'Déjà envoyée au directeur.'], 422);
        }
        $d->sent_to_director_at = now();
        $d->save();
        return response()->json(['success' => true, 'sent_to_director_at' => $d->sent_to_director_at]);
    }

    public function directorReceived(Request $request)
    {
        $user = $request->user();
        if (!$user || $user->role !== 'directeur') {
            return response()->json(['message' => 'Forbidden'], 403);
        }
        $items = Demand::with(['user:id,name,email,ine', 'enseignant:id,name,email'])
            ->whereNotNull('sent_to_director_at')
            ->orderByDesc('sent_to_director_at')
            ->get();
        return response()->json($items);
    }

    public function reply(Request $request, $id)
    {
        $data = $request->validate([
            'reply_text' => ['required','string'],
            'reply_file' => ['nullable','file','max:5120']
        ]);
        $d = Demand::findOrFail($id);
        $d->reply_text = $data['reply_text'];
        $d->replied_at = now();
        if ($request->hasFile('reply_file')) {
            $path = $request->file('reply_file')->store('replies', 'public');
            $d->scolarite_reply_path = $path;
        }
        $d->status = 'repondu';
        $d->save();
        return response()->json(['success' => true, 'message' => 'Réponse envoyée.']);
    }

    /**
     * Liste des enseignants pour une matière donnée.
     */
    public function listTeachersByMatiere(Request $request)
    {
        $request->validate([
            'matiere' => ['required','string']
        ]);
        $matiere = $request->query('matiere');
        $teachers = User::where('role','enseignant')
            ->where('matiere', $matiere)
            ->orderBy('name')
            ->get(['id','name','email','matiere']);
        return response()->json($teachers);
    }

    /**
     * Assigner une demande à un enseignant.
     */
    public function assignTeacher(Request $request, $id)
    {
        $data = $request->validate([
            'enseignant_id' => ['required','integer','exists:users,id']
        ]);
        $demand = Demand::findOrFail($id);
        $teacher = User::where('id', $data['enseignant_id'])->where('role','enseignant')->firstOrFail();
        if ($demand->matiere && $teacher->matiere && $demand->matiere !== $teacher->matiere) {
            return response()->json(['message' => "L'enseignant choisi n'enseigne pas la matière de la demande."], 422);
        }
        $demand->enseignant_id = $teacher->id;
        $demand->assigned_at = now();
        $demand->assigned_by = 'scolarite';
        $demand->save();
        return response()->json(['success' => true]);
    }

    /**
     * Demandes assignées à l'enseignant connecté.
     */
    public function assignedToMe(Request $request)
    {
        $user = $request->user();
        if (!$user || $user->role !== 'enseignant') {
            return response()->json(['message' => 'Forbidden'], 403);
        }
        $items = Demand::with(['user:id,name,email,ine'])
            ->where('enseignant_id', $user->id)
            ->whereNotNull('assigned_at')
            ->where('assigned_by', 'directeur')
            ->when(!empty($user->matiere), function ($q) use ($user) {
                $q->where('matiere', $user->matiere);
            })
            ->orderByDesc('created_at')
            ->get();
        return response()->json($items);
    }

    /**
     * Affectation par le directeur vers un enseignant (même matière).
     */
    public function directorAssign(Request $request, $id)
    {
        $user = $request->user();
        if (!$user || $user->role !== 'directeur') {
            return response()->json(['message' => 'Forbidden'], 403);
        }
        $data = $request->validate([
            'enseignant_id' => ['required','integer','exists:users,id']
        ]);
        $demand = Demand::findOrFail($id);
        $teacher = User::where('id', $data['enseignant_id'])->where('role','enseignant')->firstOrFail();
        if ($demand->matiere && $teacher->matiere && $demand->matiere !== $teacher->matiere) {
            return response()->json(['message' => "L'enseignant choisi n'enseigne pas la matière de la demande."], 422);
        }
        $demand->enseignant_id = $teacher->id;
        $demand->assigned_at = now();
        $demand->assigned_by = 'directeur';
        $demand->save();
        return response()->json(['success' => true]);
    }

    /**
     * Réponse de l'enseignant vers la scolarité.
     */
    public function teacherReply(Request $request, $id)
    {
        $user = $request->user();
        if (!$user || $user->role !== 'enseignant') {
            return response()->json(['message' => 'Forbidden'], 403);
        }
        $data = $request->validate([
            'reply_text' => ['required','string'],
            'reply_file' => ['nullable','file','max:5120']
        ]);
        $d = Demand::findOrFail($id);
        if ($d->enseignant_id !== $user->id || empty($d->assigned_at)) {
            return response()->json(['message' => 'Forbidden'], 403);
        }
        $d->teacher_reply_text = $data['reply_text'];
        $d->teacher_replied_at = now();
        if ($request->hasFile('reply_file')) {
            $path = $request->file('reply_file')->store('replies', 'public');
            $d->teacher_reply_path = $path;
        }
        $d->save();
        return response()->json(['success' => true]);
    }

    /**
     * Réponse du directeur vers la scolarité.
     */
    public function directorReply(Request $request, $id)
    {
        $user = $request->user();
        if (!$user || $user->role !== 'directeur') {
            return response()->json(['message' => 'Forbidden'], 403);
        }
        $data = $request->validate([
            'reply_text' => ['required','string'],
            'reply_file' => ['nullable','file','max:5120']
        ]);
        $d = Demand::findOrFail($id);
        // Optionnel: vérifier qu'elle a été envoyée au directeur
        if (empty($d->sent_to_director_at)) {
            return response()->json(['message' => 'Demande non envoyée au directeur.'], 422);
        }
        $d->director_reply_text = $data['reply_text'];
        $d->director_replied_at = now();
        if ($request->hasFile('reply_file')) {
            $path = $request->file('reply_file')->store('replies', 'public');
            $d->director_reply_path = $path;
        }
        $d->save();
        return response()->json(['success' => true]);
    }
}
