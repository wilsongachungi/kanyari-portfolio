<?php

namespace Database\Factories;

use App\Models\IssueReport;
use App\Models\Volunteer;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Volunteer>
 */
class VolunteerFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'phone' => fake()->numerify('07########'),
            'email' => fake()->optional()->safeEmail(),
            'ward' => fake()->randomElement(IssueReport::WARDS),
            'role' => fake()->randomElement(array_keys(Volunteer::ROLES)),
            'message' => fake()->optional()->sentence(),
            'consent_given' => true,
            'consent_at' => now(),
            'status' => 'new',
            'team_notes' => null,
        ];
    }
}
