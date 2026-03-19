<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class RoleUsersSeeder extends Seeder
{
    public function run(): void
    {
        // Scolarité
        User::updateOrCreate(
            ['email' => 'scolarite@example.com'],
            [
                'name' => 'Utilisateur Scolarité',
                'password' => Hash::make('password'),
                'role' => 'scolarite',
                'matiere' => null,
            ]
        );

        // Directeur
        User::updateOrCreate(
            ['email' => 'directeur@example.com'],
            [
                'name' => 'Utilisateur Directeur',
                'password' => Hash::make('password'),
                'role' => 'directeur',
                'matiere' => null,
            ]
        );

        // Enseignant
        User::updateOrCreate(
            ['email' => 'enseignant@example.com'],
            [
                'name' => 'Utilisateur Enseignant',
                'password' => Hash::make('password'),
                'role' => 'enseignant',
                'matiere' => 'Informatique',
            ]
        );
    }
}
