<?php

namespace App\Models;

use Database\Factories\IssueReportFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

/**
 * @property int $id
 * @property string $reference_number
 * @property string|null $name
 * @property string|null $phone
 * @property string $ward
 * @property string $exact_area
 * @property string $issue_type
 * @property string $description
 * @property string|null $photo_path
 * @property string|null $photo_original_name
 * @property bool $consent_given
 * @property Carbon|null $consent_at
 * @property string $status
 * @property string|null $team_notes
 * @property Carbon|null $resolved_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'reference_number',
    'name',
    'phone',
    'ward',
    'exact_area',
    'issue_type',
    'description',
    'photo_path',
    'photo_original_name',
    'consent_given',
    'consent_at',
    'status',
    'team_notes',
    'resolved_at',
])]
#[Hidden(['photo_path'])]
class IssueReport extends Model
{
    /** @use HasFactory<IssueReportFactory> */
    use HasFactory;

    /**
     * @var array<int, string>
     */
    public const WARDS = [
        'Clay City',
        'Mwiki',
        'Kasarani',
        'Njiru',
        'Ruai',
        'Other / Not sure',
    ];

    /**
     * @var array<string, string>
     */
    public const ISSUE_TYPES = [
        'insecurity' => 'Insecurity',
        'water' => 'Water',
        'schools' => 'Schools',
        'roads' => 'Roads',
        'other' => 'Other',
    ];

    /**
     * @var array<string, string>
     */
    public const STATUSES = [
        'new' => 'New',
        'in_review' => 'In Review',
        'in_progress' => 'In Progress',
        'resolved' => 'Resolved',
        'archived' => 'Archived',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'consent_given' => 'boolean',
            'consent_at' => 'datetime',
            'resolved_at' => 'datetime',
        ];
    }

    /**
     * Generate a unique human-readable reference number for an issue report.
     */
    public static function generateReferenceNumber(): string
    {
        do {
            $candidate = 'KSR-2027-'.Str::upper(Str::random(6));
        } while (static::query()->where('reference_number', $candidate)->exists());

        return $candidate;
    }
}
