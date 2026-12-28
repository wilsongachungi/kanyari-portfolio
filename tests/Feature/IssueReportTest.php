<?php

use App\Models\IssueReport;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

test('residents can submit an anonymous issue report without name or phone', function () {
    $response = $this->from('/report-issue')->post('/report-issue', [
        'ward' => 'Njiru',
        'exact_area' => 'Njiru stage',
        'issue_type' => 'water',
        'description' => 'Water supply has been disrupted in this area for several days.',
        'consent_given' => true,
    ]);

    $response->assertRedirect('/report-issue')
        ->assertSessionHas('submittedReference');

    $report = IssueReport::query()->firstOrFail();

    expect($report->reference_number)->toStartWith('KSR-2027-')
        ->and($report->name)->toBeNull()
        ->and($report->phone)->toBeNull()
        ->and($report->ward)->toBe('Njiru')
        ->and($report->status)->toBe('new')
        ->and($report->consent_given)->toBeTrue();
});

test('uploaded issue photos are stored privately on the local disk and never on the public disk', function () {
    Storage::fake('local');
    Storage::fake('public');

    $photo = UploadedFile::fake()->image('road-issue.jpg', 640, 480);

    $response = $this->post('/report-issue', [
        'name' => 'Private Reporter',
        'phone' => '0700123456',
        'ward' => 'Kasarani',
        'exact_area' => 'Near main stage',
        'issue_type' => 'roads',
        'description' => 'A large pothole is blocking the main access road.',
        'photo' => $photo,
        'consent_given' => true,
    ]);

    $response->assertRedirect();

    $report = IssueReport::query()->firstOrFail();

    expect($report->photo_path)->not->toBeNull();
    Storage::disk('local')->assertExists($report->photo_path);
    expect(Storage::disk('public')->allFiles())->toBeEmpty();
});

test('issue report submission requires consent and valid fields', function () {
    $this->post('/report-issue', [
        'ward' => 'Invalid Ward',
        'exact_area' => '',
        'issue_type' => 'unknown',
        'description' => 'short',
        'consent_given' => false,
    ])->assertSessionHasErrors([
        'ward',
        'exact_area',
        'issue_type',
        'description',
        'consent_given',
    ]);

    expect(IssueReport::query()->count())->toBe(0);
});

test('guests cannot access the private dashboard or private report photos', function () {
    Storage::fake('local');
    $path = Storage::disk('local')->putFile('issue-reports', UploadedFile::fake()->image('evidence.jpg'));

    $report = IssueReport::factory()->create([
        'photo_path' => $path,
    ]);

    $this->get('/dashboard')->assertRedirect('/login');
    $this->get("/dashboard/reports/{$report->id}/photo")->assertRedirect('/login');
    $this->patch("/dashboard/reports/{$report->id}", ['status' => 'resolved'])->assertRedirect('/login');
    $this->delete("/dashboard/reports/{$report->id}")->assertRedirect('/login');
});

test('authenticated team members can filter, update status, view private photo, and delete reports', function () {
    Storage::fake('local');
    $path = Storage::disk('local')->putFile('issue-reports', UploadedFile::fake()->image('evidence.jpg'));

    $user = User::factory()->create();
    $waterReport = IssueReport::factory()->create([
        'ward' => 'Njiru',
        'issue_type' => 'water',
        'status' => 'new',
        'photo_path' => $path,
    ]);
    IssueReport::factory()->create([
        'ward' => 'Ruai',
        'issue_type' => 'schools',
        'status' => 'in_review',
    ]);

    $this->actingAs($user)
        ->get('/dashboard?ward=Njiru&issue_type=water')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->has('reports.data', 1)
            ->where('reports.data.0.reference_number', $waterReport->reference_number)
            ->where('counts.total', 2)
        );

    $this->actingAs($user)
        ->get("/dashboard/reports/{$waterReport->id}/photo")
        ->assertOk();

    $this->actingAs($user)
        ->patch("/dashboard/reports/{$waterReport->id}", [
            'status' => 'resolved',
            'team_notes' => 'Follow-up completed with local office.',
        ])
        ->assertRedirect();

    $waterReport->refresh();
    expect($waterReport->status)->toBe('resolved')
        ->and($waterReport->team_notes)->toBe('Follow-up completed with local office.')
        ->and($waterReport->resolved_at)->not->toBeNull();

    $this->actingAs($user)
        ->delete("/dashboard/reports/{$waterReport->id}")
        ->assertRedirect();

    expect(IssueReport::query()->find($waterReport->id))->toBeNull();
    Storage::disk('local')->assertMissing($path);
});
