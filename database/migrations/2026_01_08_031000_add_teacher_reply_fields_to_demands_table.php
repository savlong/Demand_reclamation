<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('demands', function (Blueprint $table) {
            if (!Schema::hasColumn('demands', 'teacher_reply_text')) {
                $table->longText('teacher_reply_text')->nullable()->after('reply_text');
            }
            if (!Schema::hasColumn('demands', 'teacher_replied_at')) {
                $table->timestamp('teacher_replied_at')->nullable()->after('teacher_reply_text');
            }
        });
    }

    public function down(): void
    {
        Schema::table('demands', function (Blueprint $table) {
            if (Schema::hasColumn('demands', 'teacher_replied_at')) {
                $table->dropColumn('teacher_replied_at');
            }
            if (Schema::hasColumn('demands', 'teacher_reply_text')) {
                $table->dropColumn('teacher_reply_text');
            }
        });
    }
};
