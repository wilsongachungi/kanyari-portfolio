<?php

use App\Models\User;
use App\Models\Volunteer;
use Inertia\Testing\AssertableInertia as Assert;

test('residents can submit a volunteer sign-up with consent', function () {
    $response = $this->from('/get-involved')->post('/get-involved', [
        'name' => 'Jane Resident',
        'phone' => '0712345678',
        'email' => 'jane@example.com',
        'ward' => 'Mwiki',
        'role' => 'youth_mobilization',
        'message' => 'Available on weekends.',
        'consent_given' => true,
    ]);

    $response->assertRedirect('/get-involved')
        ->assertSessionHas('volunteerSuccess');

    $volunteer = Volunteer::query()->firstOrFail();

    expect($volunteer->name)->toBe('Jane Resident')
        ->and($volunteer->ward)->toBe('Mwiki')
        ->and($volunteer->role)->toBe('youth_mobilization')
        ->and($volunteer->status)->toBe('new');
});

test('volunteer sign-up requires consent and valid fields', function () {
    $this->post('/get-involved', [
        'name' => '',
        'phone' => '',
        'ward' => 'Unknown',
        'role' => 'invalid',
        'consent_given' => false,
    ])->assertSessionHasErrors([
        'name',
        'phone',
        'ward',
        'role',
        'consent_given',
    ]);
});

test('authenticated team members can manage volunteers while guests are redirected', function () {
    $volunteer = Volunteer::factory()->create(['status' => 'new']);
    $user = User::factory()->create();

    $this->get('/dashboard/volunteers')->assertRedirect('/login');

    $this->actingAs($user)
        ->get('/dashboard/volunteers')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard/volunteers')
            ->has('volunteers.data', 1)
        );

    $this->actingAs($user)
        ->patch("/dashboard/volunteers/{$volunteer->id}", [
            'status' => 'active',
            'team_notes' => 'Confirmed for ward outreach.',
        ])
        ->assertRedirect();

    $volunteer->refresh();
    expect($volunteer->status)->toBe('active')
        ->and($volunteer->team_notes)->toBe('Confirmed for ward outreach.');

    $this->actingAs($user)
        ->delete("/dashboard/volunteers/{$volunteer->id}")
        ->assertRedirect();

    expect(Volunteer::query()->find($volunteer->id))->toBeNull();
});
