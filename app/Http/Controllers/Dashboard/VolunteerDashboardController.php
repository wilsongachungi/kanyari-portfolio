<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Http\Requests\UpdateVolunteerRequest;
use App\Models\IssueReport;
use App\Models\Volunteer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class VolunteerDashboardController extends Controller
{
    /**
     * Display the private volunteer sign-ups management page.
     */
    public function index(Request $request): Response
    {
        $statusFilter = (string) $request->query('status', 'all');
        $wardFilter = (string) $request->query('ward', 'all');
        $roleFilter = (string) $request->query('role', 'all');
        $search = trim((string) $request->query('search', ''));

        $query = Volunteer::query()->orderByDesc('created_at');

        if ($statusFilter !== 'all' && array_key_exists($statusFilter, Volunteer::STATUSES)) {
            $query->where('status', $statusFilter);
        }

        if ($wardFilter !== 'all' && in_array($wardFilter, IssueReport::WARDS, true)) {
            $query->where('ward', $wardFilter);
        }

        if ($roleFilter !== 'all' && array_key_exists($roleFilter, Volunteer::ROLES)) {
            $query->where('role', $roleFilter);
        }

        if ($search !== '') {
            $query->where(function ($builder) use ($search): void {
                $builder->where('name', 'like', "%{$search}%")
                    ->orWhere('phone', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        $volunteers = $query->paginate(20)->withQueryString()->through(
            fn (Volunteer $volunteer): array => [
                'id' => $volunteer->id,
                'name' => $volunteer->name,
                'phone' => $volunteer->phone,
                'email' => $volunteer->email,
                'ward' => $volunteer->ward,
                'role' => $volunteer->role,
                'role_label' => Volunteer::ROLES[$volunteer->role] ?? $volunteer->role,
                'message' => $volunteer->message,
                'status' => $volunteer->status,
                'status_label' => Volunteer::STATUSES[$volunteer->status] ?? $volunteer->status,
                'team_notes' => $volunteer->team_notes,
                'created_at' => $volunteer->created_at?->toIso8601String(),
            ],
        );

        $rawCounts = Volunteer::query()
            ->selectRaw('status, count(*) as aggregate')
            ->groupBy('status')
            ->pluck('aggregate', 'status');

        $counts = [
            'total' => Volunteer::query()->count(),
            'new' => (int) ($rawCounts['new'] ?? 0),
            'contacted' => (int) ($rawCounts['contacted'] ?? 0),
            'active' => (int) ($rawCounts['active'] ?? 0),
            'archived' => (int) ($rawCounts['archived'] ?? 0),
        ];

        return Inertia::render('dashboard/volunteers', [
            'volunteers' => $volunteers,
            'counts' => $counts,
            'filters' => [
                'status' => $statusFilter,
                'ward' => $wardFilter,
                'role' => $roleFilter,
                'search' => $search,
            ],
            'wards' => IssueReport::WARDS,
            'roles' => collect(Volunteer::ROLES)
                ->map(fn (string $label, string $value): array => [
                    'value' => $value,
                    'label' => $label,
                ])
                ->values()
                ->all(),
            'statuses' => collect(Volunteer::STATUSES)
                ->map(fn (string $label, string $value): array => [
                    'value' => $value,
                    'label' => $label,
                ])
                ->values()
                ->all(),
        ]);
    }

    /**
     * Update a volunteer's status and internal team notes.
     */
    public function update(UpdateVolunteerRequest $request, Volunteer $volunteer): RedirectResponse
    {
        $validated = $request->validated();

        $volunteer->update([
            'status' => $validated['status'],
            'team_notes' => $validated['team_notes'] ?? null,
        ]);

        return back()->with('success', "Volunteer record for {$volunteer->name} updated.");
    }

    /**
     * Remove a volunteer record.
     */
    public function destroy(Volunteer $volunteer): RedirectResponse
    {
        $name = $volunteer->name;
        $volunteer->delete();

        return back()->with('success', "Volunteer record for {$name} deleted.");
    }
}
