<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreVolunteerRequest;
use App\Models\IssueReport;
use App\Models\Volunteer;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class VolunteerController extends Controller
{
    /**
     * Display the public Get Involved & Contact page.
     */
    public function create(): Response
    {
        return Inertia::render('get-involved', [
            'wards' => IssueReport::WARDS,
            'roles' => collect(Volunteer::ROLES)
                ->map(fn (string $label, string $value): array => [
                    'value' => $value,
                    'label' => $label,
                ])
                ->values()
                ->all(),
        ]);
    }

    /**
     * Store a new volunteer sign-up.
     */
    public function store(StoreVolunteerRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        Volunteer::query()->create([
            'name' => $validated['name'],
            'phone' => $validated['phone'],
            'email' => $validated['email'] ?? null,
            'ward' => $validated['ward'],
            'role' => $validated['role'],
            'message' => $validated['message'] ?? null,
            'consent_given' => true,
            'consent_at' => now(),
            'status' => 'new',
        ]);

        return back()->with('volunteerSuccess', 'Thank you for stepping up! Your details have been received by the campaign team.');
    }
}
