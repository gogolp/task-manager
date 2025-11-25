<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->file(base_path('frontend/index.html'));
});

Route::get('/frontend/{path}', function ($path) {
    $fullPath = base_path('frontend/'.$path);
    if (! file_exists($fullPath)) {
        abort(404);
    }

    return response()->file($fullPath);
})->where('path', '.*');
