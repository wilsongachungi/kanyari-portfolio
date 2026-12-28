<?php

namespace App\Models;

use Database\Factories\VolunteerFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $name
 * @property string $phone
 * @property string|null $email
 * @property string $ward
 * @property string $role
 * @property string|null $message
 * @property bool $consent_given
 * @property Carbon|null $consent_at
 * @property string $status
 * @property string|null $team_notes
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'name',
    'phone',
    'email',
    'ward',
    'role',
    'message',
    'consent_given',
    'consent_at',
    'status',
    'team_notes',
])]
class Volunteer extends Model
{
    /** @use HasFactory<VolunteerFactory> */
    use HasFactory;

    /**
     * @var array<string, string>
     */
    public const ROLES = [
        'door_to_door' => 'Door-to-Door Outreach',
        'youth_mobilization' => 'Youth Mobilization',
        'event_logistics' => 'Event Logistics & Support',
        'digital_media' => 'Digital & Social Media',
        'polling_station' => 'Polling Station Support',
        'general' => 'General Volunteer',
    ];

    /**
     * @var array<string, string>
     */
    public const STATUSES = [
        'new' => 'New',
        'contacted' => 'Contacted',
        'active' => 'Active',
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
        ];
    }
}
