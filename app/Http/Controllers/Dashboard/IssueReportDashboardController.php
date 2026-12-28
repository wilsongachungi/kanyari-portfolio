<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Http\Requests\UpdateIssueReportRequest;
use App\Models\IssueReport;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class IssueReportDashboardController extends Controller
{
    /**
     * Display the private campaign team dashboard for sorting and tracking issue reports.
     */
    public function index(Request $request): Response
    {
        $statusFilter = (string) $request->query('status', 'all');
        $wardFilter = (string) $request->query('ward', 'all');
        $typeFilter = (string) $request->query('issue_type', 'all');
        $search = trim((string) $request->query('search', ''));
        $sort = (string) $request->query('sort', 'newest');

        $query = IssueReport::query();

        if ($statusFilter !== 'all' && array_key_exists($statusFilter, IssueReport::STATUSES)) {
            $query->where('status', $statusFilter);
        }

        if ($wardFilter !== 'all' && in_array($wardFilter, IssueReport::WARDS, true)) {
            $query->where('ward', $wardFilter);
        }

        if ($typeFilter !== 'all' && array_key_exists($typeFilter, IssueReport::ISSUE_TYPES)) {
            $query->where('issue_type', $typeFilter);
        }

        if ($search !== '') {
            $query->where(function ($builder) use ($search): void {
                $builder->where('reference_number', 'like', "%{$search}%")
                    ->orWhere('exact_area', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        match ($sort) {
            'oldest' => $query->orderBy('created_at', 'asc'),
            'status' => $query->orderBy('status', 'asc')->orderByDesc('created_at'),
            'ward' => $query->orderBy('ward', 'asc')->orderByDesc('created_at'),
            'issue_type' => $query->orderBy('issue_type', 'asc')->orderByDesc('created_at'),
            default => $query->orderByDesc('created_at'),
        };

        $reports = $query->paginate(20)->withQueryString()->through(
            fn (IssueReport $report): array => [
                'id' => $report->id,
                'reference_number' => $report->reference_number,
                'name' => $report->name,
                'phone' => $report->phone,
                'ward' => $report->ward,
                'exact_area' => $report->exact_area,
                'issue_type' => $report->issue_type,
                'issue_type_label' => IssueReport::ISSUE_TYPES[$report->issue_type] ?? $report->issue_type,
                'description' => $report->description,
                'has_photo' => $report->photo_path !== null,
                'photo_url' => $report->photo_path !== null
                    ? route('dashboard.reports.photo', $report)
                    : null,
                'photo_original_name' => $report->photo_original_name,
                'status' => $report->status,
                'status_label' => IssueReport::STATUSES[$report->status] ?? $report->status,
                'team_notes' => $report->team_notes,
                'resolved_at' => $report->resolved_at?->toIso8601String(),
                'created_at' => $report->created_at?->toIso8601String(),
            ],
        );

        $rawCounts = IssueReport::query()
            ->selectRaw('status, count(*) as aggregate')
            ->groupBy('status')
            ->pluck('aggregate', 'status');

        $counts = [
            'total' => IssueReport::query()->count(),
            'new' => (int) ($rawCounts['new'] ?? 0),
            'in_review' => (int) ($rawCounts['in_review'] ?? 0),
            'in_progress' => (int) ($rawCounts['in_progress'] ?? 0),
            'resolved' => (int) ($rawCounts['resolved'] ?? 0),
            'archived' => (int) ($rawCounts['archived'] ?? 0),
        ];

        return Inertia::render('dashboard', [
            'reports' => $reports,
            'counts' => $counts,
            'filters' => [
                'status' => $statusFilter,
                'ward' => $wardFilter,
                'issue_type' => $typeFilter,
                'search' => $search,
                'sort' => $sort,
            ],
            'wards' => IssueReport::WARDS,
            'issueTypes' => collect(IssueReport::ISSUE_TYPES)
                ->map(fn (string $label, string $value): array => [
                    'value' => $value,
                    'label' => $label,
                ])
                ->values()
                ->all(),
            'statuses' => collect(IssueReport::STATUSES)
                ->map(fn (string $label, string $value): array => [
                    'value' => $value,
                    'label' => $label,
                ])
                ->values()
                ->all(),
        ]);
    }

    /**
     * Update the workflow status and internal notes for an issue report.
     */
    public function update(UpdateIssueReportRequest $request, IssueReport $issueReport): RedirectResponse
    {
        $validated = $request->validated();

        $resolvedAt = $validated['status'] === 'resolved'
            ? ($issueReport->resolved_at ?? now())
            : null;

        $issueReport->update([
            'status' => $validated['status'],
            'team_notes' => $validated['team_notes'] ?? null,
            'resolved_at' => $resolvedAt,
        ]);

        return back()->with('success', "Report {$issueReport->reference_number} updated.");
    }

    /**
     * Stream a privately stored issue report photo only to authenticated campaign team users.
     */
    public function photo(IssueReport $issueReport): StreamedResponse
    {
        abort_if(
            $issueReport->photo_path === null || ! Storage::disk('local')->exists($issueReport->photo_path),
            404,
        );

        return Storage::disk('local')->response(
            $issueReport->photo_path,
            null,
            [
                'Cache-Control' => 'private, no-store, max-age=0',
                'X-Content-Type-Options' => 'nosniff',
            ],
        );
    }

    /**
     * Permanently delete an issue report and its private photo attachment.
     */
    public function destroy(IssueReport $issueReport): RedirectResponse
    {
        if ($issueReport->photo_path !== null && Storage::disk('local')->exists($issueReport->photo_path)) {
            Storage::disk('local')->delete($issueReport->photo_path);
        }

        $reference = $issueReport->reference_number;
        $issueReport->delete();

        return back()->with('success', "Report {$reference} deleted.");
    }
}
