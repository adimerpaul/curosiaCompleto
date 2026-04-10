<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\DB;

Route::get('/seed-users', function () {
    if (app()->environment('production')) {
        return response()->json(['error' => 'Not allowed in production'], 403);
    }

    try {
        DB::table('users')->delete();

        $users = [
            ['name' => 'Juan García', 'email' => 'juan.garcia@example.com'],
            ['name' => 'María Rodríguez', 'email' => 'maria.rodriguez@example.com'],
            ['name' => 'Carlos López', 'email' => 'carlos.lopez@example.com'],
            ['name' => 'Ana Martínez', 'email' => 'ana.martinez@example.com'],
            ['name' => 'Pedro Fernández', 'email' => 'pedro.fernandez@example.com'],
            ['name' => 'Laura Sánchez', 'email' => 'laura.sanchez@example.com'],
            ['name' => 'Diego Gómez', 'email' => 'diego.gomez@example.com'],
            ['name' => 'Sofia Morales', 'email' => 'sofia.morales@example.com'],
            ['name' => 'Miguel Hernández', 'email' => 'miguel.hernandez@example.com'],
            ['name' => 'Isabela Romero', 'email' => 'isabela.romero@example.com'],
        ];

        foreach ($users as $user) {
            $user['password'] = bcrypt('password123');
            DB::table('users')->insert($user);
        }

        return response()->json([
            'success' => true,
            'message' => '10 usuarios creados correctamente',
            'total' => count($users)
        ]);
    } catch (\Exception $e) {
        return response()->json([
            'success' => false,
            'error' => $e->getMessage()
        ], 500);
    }
});

// CRUD de usuarios
Route::get('/users', [UserController::class, 'index']);
Route::post('/users', [UserController::class, 'store']);
Route::get('/users/{id}', [UserController::class, 'show']);
Route::put('/users/{id}', [UserController::class, 'update']);
Route::delete('/users/{id}', [UserController::class, 'destroy']);

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
