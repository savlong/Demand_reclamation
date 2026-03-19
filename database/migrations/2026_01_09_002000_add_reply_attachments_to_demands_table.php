<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('demands', function (Blueprint $table) {
            $table->string('scolarite_reply_path')->nullable()->after('replied_at');
            $table->string('teacher_reply_path')->nullable()->after('teacher_replied_at');
            $table->string('director_reply_path')->nullable()->after('director_replied_at');
        });
    }

    public function down(): void
    {
        Schema::table('demands', function (Blueprint $table) {
            $table->dropColumn(['scolarite_reply_path', 'teacher_reply_path', 'director_reply_path']);
        });
    }
};
