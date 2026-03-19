<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Demand extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'filiere',
        'objet',
        'motif',
        'niveau_etude',
        'matiere',
        'enseignant_id',
        'enseignant_coordonnees',
        'justification_text',
        'justification_path',
        'status',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function enseignant()
    {
        return $this->belongsTo(User::class, 'enseignant_id');
    }
}
