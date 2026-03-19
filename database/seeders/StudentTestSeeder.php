<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class StudentTestSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'etudiant@example.com'],
            [
                'name' => 'Etudiant Test',
                'password' => Hash::make('password'),
                'role' => 'etudiant',
            ]
        );
    }
}
