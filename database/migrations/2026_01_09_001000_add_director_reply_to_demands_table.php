<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('demands', function (Blueprint $table) {
            $table->text('director_reply_text')->nullable()->after('teacher_replied_at');
            $table->timestamp('director_replied_at')->nullable()->after('director_reply_text');
        });
    }

    public function down(): void
    {
        Schema::table('demands', function (Blueprint $table) {
            $table->dropColumn(['director_reply_text', 'director_replied_at']);
        });
    }
};
