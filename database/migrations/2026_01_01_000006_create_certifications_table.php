<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('certifications', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('type', 32)->default('certification');
            $table->string('issuer');
            $table->string('issued_at', 40)->nullable();
            $table->string('credential_id', 120)->nullable();
            $table->string('credential_url')->nullable();
            $table->text('description')->nullable();
            $table->string('certificate_file')->nullable();
            $table->boolean('published')->default(true);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('certifications');
    }
};
