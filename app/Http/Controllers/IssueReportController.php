<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreIssueReportRequest;
use App\Models\IssueReport;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class IssueReportController extends Controller
{
    /**
     * Display the public issue reporting (petition) page.
     */
    public function create(Request $request): Response
    {
        $requestedType = (string) $request->query('type', '');
        $initialType = array_key_exists($requestedType, IssueReport::ISSUE_TYPES)
            ? $requestedType
            : '';

        return Inertia::render('report-issue', [
            'wards' => IssueReport::WARDS,
            'issueTypes' => collect(IssueReport::ISSUE_TYPES)
                ->map(fn (string $label, string $value): array => [
                    'value' => $value,
                    'label' => $label,
                ])
                ->values()
                ->all(),
            'initialType' => $initialType,
        ]);
    }

    /**
     * Store a newly submitted issue report on the server.
     */
    public function store(StoreIssueReportRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $photoPath = null;
        $photoOriginalName = null;

        if ($request->hasFile('photo')) {
            $file = $request->file('photo');
            $photoPath = Storage::disk('local')->putFile('issue-reports', $file);
            $photoOriginalName = $file->getClientOriginalName();
        }

        $report = IssueReport::query()->create([
            'reference_number' => IssueReport::generateReferenceNumber(),
            'name' => $validated['name'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'ward' => $validated['ward'],
            'exact_area' => $validated['exact_area'],
            'issue_type' => $validated['issue_type'],
            'description' => $validated['description'],
            'photo_path' => $photoPath ?: null,
            'photo_original_name' => $photoOriginalName,
            'consent_given' => true,
            'consent_at' => now(),
            'status' => 'new',
        ]);

        return back()->with('submittedReference', $report->reference_number);
    }
}
