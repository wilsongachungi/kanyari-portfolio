<?php

namespace App\Http\Requests;

use App\Models\IssueReport;
use App\Models\Volunteer;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreVolunteerRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:40'],
            'email' => ['nullable', 'email', 'max:160'],
            'ward' => ['required', 'string', Rule::in(IssueReport::WARDS)],
            'role' => ['required', 'string', Rule::in(array_keys(Volunteer::ROLES))],
            'message' => ['nullable', 'string', 'max:2000'],
            'consent_given' => ['accepted'],
        ];
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'consent_given.accepted' => 'Please confirm that you consent to the campaign team contacting you about volunteering.',
        ];
    }
}
