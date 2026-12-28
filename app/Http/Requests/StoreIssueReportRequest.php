<?php

namespace App\Http\Requests;

use App\Models\IssueReport;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreIssueReportRequest extends FormRequest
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
            'name' => ['nullable', 'string', 'max:120'],
            'phone' => ['nullable', 'string', 'max:40'],
            'ward' => ['required', 'string', Rule::in(IssueReport::WARDS)],
            'exact_area' => ['required', 'string', 'max:180'],
            'issue_type' => ['required', 'string', Rule::in(array_keys(IssueReport::ISSUE_TYPES))],
            'description' => ['required', 'string', 'min:10', 'max:3000'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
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
            'consent_given.accepted' => 'Please confirm that you consent to the campaign office storing this report for follow-up.',
            'photo.max' => 'Please upload a photo smaller than 5 MB to keep submissions fast on mobile data.',
        ];
    }
}
