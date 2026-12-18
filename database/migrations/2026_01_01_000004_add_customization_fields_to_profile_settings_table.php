<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('profile_settings', function (Blueprint $table) {
            $table->string('site_name')->default('Developer Portfolio')->after('id');
            $table->string('role_title')->nullable()->after('full_name');
            $table->string('avatar_url')->nullable()->after('role_title');
            $table->string('accent_color', 24)->default('indigo')->after('avatar_url');
            $table->json('stats')->nullable()->after('skills');
            $table->json('services')->nullable()->after('stats');
            $table->string('footer_text')->nullable()->after('services');
        });
    }

    public function down(): void
    {
        Schema::table('profile_settings', function (Blueprint $table) {
            $table->dropColumn([
                'site_name',
                'role_title',
                'avatar_url',
                'accent_color',
                'stats',
                'services',
                'footer_text',
            ]);
        });
    }
};
