<?php

namespace Database\Factories;

use App\Models\IssueReport;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<IssueReport>
 */
class IssueReportFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'reference_number' => 'KSR-2027-'.Str::upper(Str::random(6)),
            'name' => fake()->optional()->name(),
            'phone' => fake()->optional()->numerify('07########'),
            'ward' => fake()->randomElement(IssueReport::WARDS),
            'exact_area' => fake()->streetName(),
            'issue_type' => fake()->randomElement(array_keys(IssueReport::ISSUE_TYPES)),
            'description' => fake()->paragraph(),
            'photo_path' => null,
            'photo_original_name' => null,
            'consent_given' => true,
            'consent_at' => now(),
            'status' => 'new',
            'team_notes' => null,
            'resolved_at' => null,
        ];
    }

    /**
     * Indicate that the report has been resolved.
     */
    public function resolved(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'resolved',
            'resolved_at' => now(),
        ]);
    }
}
