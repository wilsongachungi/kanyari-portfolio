<?php

use App\Http\Controllers\Dashboard\IssueReportDashboardController;
use App\Http\Controllers\Dashboard\VolunteerDashboardController;
use App\Http\Controllers\IssueReportController;
use App\Http\Controllers\VolunteerController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');
Route::inertia('/about', 'about')->name('about');
Route::inertia('/agenda', 'agenda')->name('agenda');
Route::inertia('/community-work', 'community-work')->name('community-work');
Route::inertia('/gallery', 'gallery')->name('gallery');

Route::get('/report-issue', [IssueReportController::class, 'create'])->name('report-issue.create');
Route::post('/report-issue', [IssueReportController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('report-issue.store');

Route::get('/get-involved', [VolunteerController::class, 'create'])->name('get-involved.create');
Route::post('/get-involved', [VolunteerController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('get-involved.store');

Route::middleware(['auth', 'admin'])->group(function () {
    Route::get('dashboard', [IssueReportDashboardController::class, 'index'])->name('dashboard');
    Route::patch('dashboard/reports/{issueReport}', [IssueReportDashboardController::class, 'update'])->name('dashboard.reports.update');
    Route::get('dashboard/reports/{issueReport}/photo', [IssueReportDashboardController::class, 'photo'])->name('dashboard.reports.photo');
    Route::delete('dashboard/reports/{issueReport}', [IssueReportDashboardController::class, 'destroy'])->name('dashboard.reports.destroy');

    Route::get('dashboard/volunteers', [VolunteerDashboardController::class, 'index'])->name('dashboard.volunteers.index');
    Route::patch('dashboard/volunteers/{volunteer}', [VolunteerDashboardController::class, 'update'])->name('dashboard.volunteers.update');
    Route::delete('dashboard/volunteers/{volunteer}', [VolunteerDashboardController::class, 'destroy'])->name('dashboard.volunteers.destroy');
});

require __DIR__.'/settings.php';
